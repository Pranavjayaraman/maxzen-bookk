const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const port = 5739;
const db = path.join(root, '.tmp', 'uat-demo-20261223-final.sqlite');
if (fs.existsSync(db) && process.env.UAT_RESUME !== '1') throw Error(`Refusing to reuse existing UAT database: ${db}`);
fs.mkdirSync(path.dirname(db), { recursive: true });
const server = spawn(process.execPath, ['server.js'], { cwd: root, env: { ...process.env, APP_ENV: 'test', APP_DB_PATH: db, PORT: String(port) }, stdio: ['ignore', 'ignore', 'pipe'] });
const chromePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profile = path.join(root, '.tmp', `uat-customer-chrome-${process.pid}`);
let chrome;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const base = `http://127.0.0.1:${port}`;
(async () => {
  let ready = false;
  for (let i = 0; i < 100; i++) { try { if ((await fetch(`${base}/healthz`)).ok) { ready = true; break; } } catch {} await wait(100); }
  if (!ready) throw Error('Isolated UAT server did not start.');
  chrome = spawn(chromePath, ['--headless=new', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  let stderr = ''; chrome.stderr.on('data', x => stderr += x.toString());
  let wsUrl;
  for (let i = 0; i < 100 && !wsUrl; i++) { wsUrl = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/)?.[1]; if (!wsUrl) await wait(100); }
  if (!wsUrl) throw Error('Chrome DevTools did not start.');
  const target = await fetch(`http://${new URL(wsUrl).host}/json/new?${encodeURIComponent(base)}`, { method: 'PUT' }).then(r => r.json());
  const ws = new WebSocket(target.webSocketDebuggerUrl), pending = new Map(), exceptions = []; let id = 0;
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.method === 'Runtime.exceptionThrown') exceptions.push(m.params.exceptionDetails.text || 'browser exception'); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(Error(m.error.message)) : p.resolve(m.result); } };
  const call = (method, params = {}) => new Promise((resolve, reject) => { const n = ++id; pending.set(n, { resolve, reject }); ws.send(JSON.stringify({ id: n, method, params })); });
  const evaluate = async expression => { const x = await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (x.exceptionDetails) throw Error(x.exceptionDetails.text); return x.result.value; };
  const chooseSelect = async (name, query) => {
    const ready = await evaluate(`(()=>{const s=document.querySelector('#cmForm select[name=${JSON.stringify(name)}]');const input=s?.parentElement?.querySelector('.shared-select-input');if(!input)return false;input.focus();input.click();return true})()`);
    if (!ready) throw Error(`No visible shared dropdown for ${name}`);
    await call('Input.insertText', { text: query });
    for (const [key, code] of [['ArrowDown','ArrowDown'],['Enter','Enter']]) { await call('Input.dispatchKeyEvent', { type:'keyDown', key, code, windowsVirtualKeyCode:key==='Enter'?13:40 }); await call('Input.dispatchKeyEvent', { type:'keyUp', key, code, windowsVirtualKeyCode:key==='Enter'?13:40 }); }
    const value = await evaluate(`document.querySelector('#cmForm select[name=${JSON.stringify(name)}]')?.value`);
    if (!value) throw Error(`Keyboard selection did not set ${name} from ${query}`);
    return value;
  };
  await call('Runtime.enable'); await call('Page.enable'); await call('Page.navigate', { url: base });
  for (let i = 0; i < 100 && !(await evaluate("!!window.SharedInputControls && !!document.querySelector('#main')").catch(() => false)); i++) await wait(100);
  await evaluate("page='customers';render()");
  for (let i = 0; i < 100 && !await evaluate("!!document.querySelector('#cmNew')"); i++) await wait(100);
  const records = [
    { perspective: 'P1 normal registered TN', name: '[TEST] Normal TN Traders', number: 'UT-CUS-001', gst: '33ABCDE1234F1Z5', treatment: 'Registered Business - Regular', state: 'Tamil Nadu' },
    { perspective: 'P2 stuck with credit terms and no email', name: '[TEST] Net30 NoEmail', number: 'UT-CUS-002', terms: 'Net 30' },
    { perspective: 'P3 unregistered inter-state', name: '[TEST] Inter-state Consumer', number: 'UT-CUS-003', treatment: 'Unregistered Business', state: 'Maharashtra' },
    { perspective: 'P4 reverse/status exception', name: '[TEST] Reverse Inactive', number: 'UT-CUS-004', deactivate: true },
    { perspective: 'P5 Unicode and special characters', name: '[TEST] தமிழ் & Sons <Demo>', number: 'UT-CUS-005', city: 'Chennai' },
  ];
  const screenshots = [];
  for (let index = 0; index < records.length; index++) {
    const record = records[index];
    const existing = await evaluate(`cmCustomers.find(c=>c.display_name===${JSON.stringify(record.name)}) ? {id:cmCustomers.find(c=>c.display_name===${JSON.stringify(record.name)}).id,active:!!cmCustomers.find(c=>c.display_name===${JSON.stringify(record.name)}).is_active} : null`);
    if (existing) {
      if (record.deactivate && existing.active) {
        await evaluate(`document.querySelector('[data-cm-open="'+${existing.id}+'"]')?.click()`);
        await evaluate("document.querySelector('#cmStatus').click()");
        for (let i=0;i<50&&await evaluate("!!cmCustomers.find(c=>c.display_name==='[TEST] Reverse Inactive')?.is_active");i++) await wait(50);
      }
      const shot = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      const file = `customers_${index+1}_${['p1_normal','p2_net30','p3_interstate','p4_inactive','p5_unicode'][index]}.png`;
      fs.writeFileSync(path.join(root, 'docs', 'uat_screens', file), Buffer.from(shot.data, 'base64')); screenshots.push(file);
      console.log(`PASS UI customer ${index+1}/5 existing isolated UI record verified`);
      continue;
    }
    await evaluate("document.querySelector('#cmNew').click()");
    for (let i = 0; i < 80 && !await evaluate("!!document.querySelector('#cmForm')"); i++) await wait(50);
    const fill = await evaluate(`(() => { const f=document.querySelector('#cmForm'); if(!f)return 'form missing'; const set=(name,value)=>{const e=f.elements[name];if(!e||value===undefined)return; if(e instanceof HTMLSelectElement)return; if(name==='customer_type'){const x=[...f.querySelectorAll('[name=customer_type]')].find(y=>y.value===value);if(x){x.checked=true;x.dispatchEvent(new Event('change',{bubbles:true}));}return;} e.value=value;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}; set('display_name',${JSON.stringify(record.name)});set('customer_number',${JSON.stringify(record.number)});set('company_name',${JSON.stringify(record.name)});set('customer_type','Business');set('gstin',${JSON.stringify(record.gst||'')});set('billing_city',${JSON.stringify(record.city||'')});return {ready:!!f.elements.display_name?.value,name:f.elements.display_name?.value,number:f.elements.customer_number?.value}; })()`);
    if (!fill?.ready || fill.name !== record.name || fill.number !== record.number) throw Error(`Could not enter Customer form values for ${record.perspective}: ${JSON.stringify(fill)}`);
    if (record.treatment) await chooseSelect('gst_treatment', record.treatment);
    if (record.state) await chooseSelect('place_of_supply', record.state);
    if (record.terms) await chooseSelect('payment_term_id', record.terms);
    await evaluate("document.querySelector('#cmSave').click()");
    let result;
    for (let i = 0; i < 100; i++) { await wait(50); result = await evaluate(`({mode:cmMode,found:cmCustomers.some(c=>c.display_name===${JSON.stringify(record.name)}),message:document.querySelector('#cmForm .cm-validation')?.innerText||'',rows:document.querySelectorAll('.cm-table tbody tr').length})`); if (result.found) break; if (result.message) throw Error(`Customer save rejected ${record.perspective}: ${result.message}`); }
    if (!result?.found) throw Error(`Customer was not listed after save: ${record.name}`);
    if (record.deactivate) {
      await evaluate(`document.querySelector('[data-cm-open="'+cmCustomers.find(c=>c.display_name===${JSON.stringify(record.name)}).id+'"]')?.click()`);
      for (let i=0;i<30&&!await evaluate("!!document.querySelector('#cmStatus')");i++) await wait(50);
      await evaluate("document.querySelector('#cmStatus').click()");
      for (let i=0;i<50&&await evaluate("!!cmCustomers.find(c=>c.display_name==='[TEST] Reverse Inactive')?.is_active");i++) await wait(50);
      if (await evaluate("!!cmCustomers.find(c=>c.display_name==='[TEST] Reverse Inactive')?.is_active")) throw Error('P4 customer did not become inactive.');
      await evaluate("document.querySelector('#cmBack')?.click()");
    }
    const shot = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    const file = `customers_${index+1}_${['p1_normal','p2_net30','p3_interstate','p4_inactive','p5_unicode'][index]}.png`;
    fs.writeFileSync(path.join(root, 'docs', 'uat_screens', file), Buffer.from(shot.data, 'base64')); screenshots.push(file);
    console.log(`PASS UI customer ${index+1}/5 ${record.perspective}`);
  }
  await evaluate(`document.querySelector('[data-cm-open="'+cmCustomers.find(c=>c.customer_number==='UT-CUS-001').id+'"]')?.click()`);
  for(let i=0;i<50&&!await evaluate("!!document.querySelector('#cmEdit')");i++) await wait(50);
  await evaluate("document.querySelector('#cmEdit').click()");
  for(let i=0;i<50&&!await evaluate("!!document.querySelector('#cmForm')");i++) await wait(50);
  const reopened = await evaluate("({name:document.querySelector('#cmForm [name=display_name]')?.value,state:document.querySelector('#cmForm select[name=place_of_supply]')?.value,stateLabel:document.querySelector('#cmForm select[name=place_of_supply]')?.parentElement?.querySelector('.shared-select-input')?.value,treatment:document.querySelector('#cmForm select[name=gst_treatment]')?.value})");
  if (reopened.name !== '[TEST] Normal TN Traders' || reopened.state !== 'Tamil Nadu' || !reopened.stateLabel.includes('Tamil Nadu') || reopened.treatment !== 'Registered Business - Regular') throw Error(`Customer edit/reopen round trip did not preserve selected labels: ${JSON.stringify(reopened)}`);
  await evaluate("document.querySelector('#cmClose').click()");
  await evaluate("document.querySelector('#cmBack')?.click()");
  await evaluate("document.querySelector('#cmNew').click()");
  await evaluate(`(()=>{const f=document.querySelector('#cmForm');f.elements.display_name.value='[TEST] தமிழ் & Sons <Demo>';f.elements.customer_number.value='UT-CUS-DUP';f.elements.display_name.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#cmSave').click()})()`);
  const duplicateMessage = await evaluate("document.querySelector('#cmForm .cm-validation')?.innerText||''");
  if (!duplicateMessage.includes('already exists')) throw Error(`Duplicate-name attempt was not rejected: ${duplicateMessage}`);
  const final = await evaluate("(async()=>({uiCount:cmCustomers.filter(c=>String(c.customer_number||'').startsWith('UT-CUS-')).length,apiCount:(await fetch('/api/customers').then(r=>r.json())).filter(c=>String(c.customer_number||'').startsWith('UT-CUS-')).length,duplicates:cmCustomers.filter(c=>c.display_name==='[TEST] தமிழ் & Sons <Demo>').length}))()");
  if (final.uiCount !== 5 || final.apiCount !== 5 || final.duplicates !== 1) throw Error(`UAT customer count mismatch: ${JSON.stringify(final)}`);
  if (exceptions.length) throw Error(`Browser exceptions: ${exceptions.join('; ')}`);
  console.log(JSON.stringify({ result: 'PASS', records: final, duplicateRejected: true, editReopen: reopened, screenshots, exceptions, database: db }));
  ws.close();
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => { if (chrome) chrome.kill(); server.kill(); });

