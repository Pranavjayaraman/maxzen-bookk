const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const base = process.env.WORKFLOW_BASE_URL || 'http://127.0.0.1:5384';
const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
if (!fs.existsSync(chrome)) throw Error(`Chrome not found: ${chrome}`);
const tmp = path.join(__dirname, '..', '.tmp');
fs.mkdirSync(tmp, { recursive: true });
const child = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=0', `--user-data-dir=${path.join(tmp, `chrome-pdf-output-${process.pid}`)}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
let stderr = '';
child.stderr.on('data', chunk => { stderr += chunk.toString(); });
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const assert = (condition, message) => { if (!condition) throw Error(message); };

(async () => {
  let debuggerUrl;
  for (let i = 0; i < 100 && !debuggerUrl; i++) {
    debuggerUrl = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/)?.[1];
    if (!debuggerUrl) await sleep(100);
  }
  assert(debuggerUrl, 'Chrome DevTools did not start.');
  const host = new URL(debuggerUrl).host;
  const created = await fetch(`http://${host}/json/new?${encodeURIComponent(base)}`, { method: 'PUT' });
  assert(created.ok, 'Could not open the app in Chrome.');
  const target = await created.json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  const pending = new Map();
  let id = 0;
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  ws.onmessage = event => {
    const message = JSON.parse(event.data);
    if (!message.id || !pending.has(message.id)) return;
    const item = pending.get(message.id); pending.delete(message.id);
    message.error ? item.reject(Error(message.error.message)) : item.resolve(message.result);
  };
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const callId = ++id; pending.set(callId, { resolve, reject });
    ws.send(JSON.stringify({ id: callId, method, params }));
  });
  const evaluate = async expression => (await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;
  await call('Runtime.enable');
  await call('Page.enable');
  for (let i = 0; i < 100; i++) {
    try { if (await evaluate("typeof ptPrintDocument==='function'")) break; } catch {}
    await sleep(100);
  }
  assert(await evaluate("typeof ptPrintDocument==='function'"), 'Shared print renderer did not load.');
  const types = ['quote', 'sales_order', 'invoice', 'purchase_order', 'bill'];
  const profile = await fetch(`${base}/api/organization-profile`).then(response => response.json());
  assert(profile.name, 'Organization profile name is missing.');
  const templateCounts = {};
  for (const type of types) {
    const response = await fetch(`${base}/api/pdf-templates?document_type=${type}`);
    assert(response.ok, `${type}: template list request failed (${response.status}).`);
    const rows = await response.json();
    assert(rows.length && rows.filter(row => row.is_default).length === 1, `${type}: expected templates and exactly one default.`);
    templateCounts[type] = rows.length;
  }
  const output = {};
  for (const type of types) {
    const doc = {
      quote_number: 'TEST-Q-001', sales_order_number: 'TEST-SO-001', order_number: 'TEST-PO-001',
      invoice_number: 'TEST-INV-001', bill_number: 'TEST-BILL-001', status: 'draft',
      quote_date: '2026-12-22', sales_order_date: '2026-12-22', order_date: '2026-12-22', invoice_date: '2026-12-22', bill_date: '2026-12-22',
      customer: { display_name: '[TEST] Output Customer', place_of_supply: 'Tamil Nadu' },
      vendor: { display_name: '[TEST] Output Vendor' },
      items: [{ item_name: '[TEST] Output Item', description: 'PDF output verification line', quantity: 2, unit: 'PCS', item_unit: 'PCS', rate: 500, tax_rate: 18, gst_rate: 18, hsn_sac: '0000', amount: 1000 }],
      sub_total: 1000, cgst_amount: 90, sgst_amount: 90, igst_amount: 0, total: 1180,
      customer_notes: '[TEST] Output note', terms_and_conditions: '[TEST] Output terms', total_in_words: 'One Thousand One Hundred Eighty Rupees Only',
    };
    const html = await evaluate(`ptPrintDocument(${JSON.stringify(type)},${JSON.stringify(doc)},true).then(root=>root.outerHTML)`);
    assert(typeof html === 'string' && html.includes('[TEST] Output Item'), `${type}: line item missing from preview.`);
    assert(html.includes('1,180.00'), `${type}: INR total missing from preview.`);
    assert(html.includes(type === 'quote' ? 'Quote' : type === 'sales_order' ? 'Sales Orders' : type === 'purchase_order' ? 'Purchase Orders' : type === 'customer_statement' ? 'Customer Statement' : type === 'bill' ? 'Bills' : 'Invoices'), `${type}: document heading missing.`);
    const expectedParty = ['purchase_order', 'bill'].includes(type) ? '[TEST] Output Vendor' : '[TEST] Output Customer';
    assert(html.includes(expectedParty), `${type}: expected party missing.`);
    assert(html.includes(profile.name), `${type}: organization name missing.`);
    if (profile.logo) assert(html.includes(profile.logo), `${type}: organization logo missing.`);
    const pdfResult = await evaluate(`(async()=>{const original=window.print;window.print=()=>{};try{await ptPrintDocument(${JSON.stringify(type)},${JSON.stringify(doc)},false);return true}finally{window.print=original}})()`);
    assert(pdfResult === true, `${type}: printable render did not complete.`);
    const printablePdf = await call('Page.printToPDF', { printBackground: true, paperWidth: 8.27, paperHeight: 11.69 });
    const pdfBytes = Buffer.from(printablePdf.data, 'base64');
    assert(pdfBytes.subarray(0, 5).toString() === '%PDF-' && pdfBytes.length > 1000, `${type}: browser could not generate a non-empty PDF output.`);
    output[type] = { previewBytes: html.length, pdfBytes: pdfBytes.length, item: true, total: true, party: true };
    await evaluate("document.querySelectorAll('#ptInlinePreview').forEach(node=>node.remove())");
    await evaluate("document.querySelectorAll('#ptPrintRoot').forEach(node=>node.remove())");
  }
  const mailCheck = await evaluate(`(async()=>{let downloads=0,opened='';const original=window.open;window.open=url=>{opened=String(url);return {}};const modal=await openSharedEmailComposer({documentType:'[TEST] Invoice',documentNumber:'TEST-INV-001',recipientName:'[TEST] Output Customer',recipientEmail:'customer@example.test',attachmentName:'Invoice-TEST-INV-001.pdf',onDownloadPdf:()=>{downloads++}});modal.querySelector('[data-download-pdf]').click();modal.querySelector('[data-open-gmail]').click();const parsed=new URL(opened);window.open=original;return {downloads,opened,hasManualAttachNote:/attach the saved file in Gmail/i.test(modal.innerText),to:parsed.searchParams.get('to'),subject:parsed.searchParams.get('su'),body:parsed.searchParams.get('body'),closed:!modal.isConnected}})()`);
  assert(mailCheck.downloads === 1, 'Email composer PDF action did not invoke its document download/print callback.');
  assert(mailCheck.to === 'customer@example.test' && mailCheck.subject?.includes('TEST-INV-001'), 'Gmail draft recipient/subject did not carry through.');
  assert(mailCheck.hasManualAttachNote && mailCheck.closed, 'Gmail draft manual attachment guidance or close behavior is missing.');
  ws.close(); child.kill();
  console.log(`PASS PDF/email output smoke: ${types.length} PDF previews, template defaults=${JSON.stringify(templateCounts)}, content checks=${JSON.stringify(output)}, Gmail draft checks=${JSON.stringify({ downloadCallback: mailCheck.downloads, recipient: mailCheck.to, subject: mailCheck.subject, manualPdfAttachment: mailCheck.hasManualAttachNote, composerClosed: mailCheck.closed })}`);
})().catch(error => { child.kill(); console.error(error); process.exitCode = 1; });
