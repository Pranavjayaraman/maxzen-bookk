const fs = require('node:fs');
const path = require('node:path');
const base = process.env.WORKFLOW_BASE_URL || 'http://127.0.0.1:5001';
const dbPath = process.env.TEST_DB_PATH;
const request = async (url, method = 'GET', body) => {
  const response = await fetch(`${base}${url}`, { method, headers: body === undefined ? undefined : { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
  const contentType = response.headers.get('content-type') || '';
  return { response, data: contentType.includes('application/json') ? await response.json() : Buffer.from(await response.arrayBuffer()) };
};
const assert = (value, message) => { if (!value) throw Error(message); };

(async () => {
  assert(dbPath, 'TEST_DB_PATH is required to verify isolated file storage.');
  const tag = Date.now();
  const sharedDir = path.join(__dirname, '..', 'data', 'invoice-attachments');
  const sharedBefore = new Set(fs.existsSync(sharedDir) ? fs.readdirSync(sharedDir) : []);
  const customer = await request('/api/customers', 'POST', { display_name: `[TEST] Attachment customer ${tag}` });
  assert(customer.response.status === 201, `Customer fixture failed (${customer.response.status}).`);
  const item = await request('/api/items', 'POST', { name: `[TEST] Attachment item ${tag}`, sku: `ATT-${tag}`, selling_price: 10, cost_price: 5 });
  assert(item.response.status === 201, `Item fixture failed (${item.response.status}): ${JSON.stringify(item.data)}`);
  const invoice = await request('/api/invoices', 'POST', {
    customer_id: customer.data.id,
    invoice_number: `TEST-ATT-${tag}`,
    invoice_date: '2026-12-22',
    status: 'draft',
    items: [{ item_id: item.data.id, quantity: 1, rate: 10, tax_rate: 0 }],
  });
  assert(invoice.response.status === 201, `Invoice fixture failed (${invoice.response.status}): ${JSON.stringify(invoice.data)}`);
  const content = Buffer.from(`[TEST] attachment payload ${tag}`, 'utf8');
  const uploaded = await request(`/api/invoices/${invoice.data.id}/attachments`, 'POST', { file_name: `audit-${tag}.txt`, data: content.toString('base64') });
  assert(uploaded.response.status === 201, `Attachment upload failed (${uploaded.response.status}): ${JSON.stringify(uploaded.data)}`);
  const storage = path.join(path.dirname(path.resolve(dbPath)), `${path.basename(dbPath, path.extname(dbPath))}.files`, 'invoice-attachments');
  const storedFiles = fs.readdirSync(storage);
  assert(storedFiles.length > 0, 'Uploaded file was not stored beside the isolated test DB.');
  const sharedAfter = fs.existsSync(sharedDir) ? fs.readdirSync(sharedDir) : [];
  assert(sharedAfter.every(name => sharedBefore.has(name)), 'Test upload leaked into the shared production attachment directory.');
  const downloaded = await request(uploaded.data.url);
  assert(downloaded.response.status === 200, `Attachment download failed (${downloaded.response.status}).`);
  assert(Buffer.compare(downloaded.data, content) === 0, 'Downloaded attachment bytes differ from upload.');
  const removed = await request(`/api/invoices/${invoice.data.id}/attachments/${uploaded.data.id}`, 'DELETE', {});
  assert(removed.response.status === 200, 'Attachment delete failed.');
  const missing = await request(uploaded.data.url);
  assert(missing.response.status === 404, 'Deleted attachment remained downloadable.');
  assert(!fs.readdirSync(storage).includes(storedFiles[0]), 'Deleted attachment file remained in isolated storage.');
  console.log('PASS attachment flow: upload, metadata, isolated storage, byte-identical download, delete and 404 after delete');
})().catch(error => { console.error(error); process.exitCode = 1; });
