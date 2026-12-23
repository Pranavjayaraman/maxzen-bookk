const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const base = process.env.WORKFLOW_BASE_URL || 'http://127.0.0.1:5000';
if (!fs.existsSync(chrome)) throw Error(`Chrome not found: ${chrome}`);
const root = path.join(__dirname, '..');
const tmp = path.join(root, '.tmp');
fs.mkdirSync(tmp, { recursive: true });
const profile = path.join(tmp, `chrome-crawl-${process.pid}`);
const child = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
let stderr = '';
child.stderr.on('data', chunk => { stderr += chunk.toString(); });
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  let debuggerUrl;
  for (let i = 0; i < 100 && !debuggerUrl; i++) {
    debuggerUrl = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/)?.[1];
    if (!debuggerUrl) await sleep(100);
  }
  if (!debuggerUrl) throw Error('Chrome DevTools did not start.');
  const devtools = new URL(debuggerUrl);
  const targetResponse = await fetch(`http://${devtools.host}/json/new?${encodeURIComponent(base)}`, { method: 'PUT' });
  if (!targetResponse.ok) throw Error('Chrome did not create the crawl tab.');
  const target = await targetResponse.json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  const pending = new Map();
  const exceptions = [];
  const failedRequests = [];
  let commandId = 0;
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  ws.onmessage = event => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails.text || message.params.exceptionDetails.exception?.description || 'Browser exception');
    if (message.method === 'Network.loadingFailed') failedRequests.push({ requestId: message.params.requestId, error: message.params.errorText, canceled: message.params.canceled });
    if (message.id && pending.has(message.id)) {
      const request = pending.get(message.id);
      pending.delete(message.id);
      message.error ? request.reject(Error(message.error.message)) : request.resolve(message.result);
    }
  };
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++commandId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async expression => (await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
  await call('Runtime.enable');
  await call('Page.enable');
  await call('Network.enable');
  let pages=[];
  for(let attempt=0;attempt<100&&!pages?.length;attempt++){
    await sleep(100);
    pages=await evaluate("Array.from(document.querySelectorAll('.nav-item[data-page]')).map(x=>x.dataset.page)");
  }
  if (!pages?.length) throw Error('No application navigation pages found.');
  const uniquePages = [...new Set(pages)];
  const controlTotals = { buttons: 0, links: 0, inputs: 0, selects: 0, selectOptions: 0, customDropdowns: 0, optionItems: 0, textareas: 0, tabs: 0, menus: 0, visible: 0, disabled: 0, internalHrefs: 0 };
  const pageRows = [];
  const viewportRows = [];
  const screenshots = [];
  for (const page of uniquePages) {
    await evaluate(`page=${JSON.stringify(page)};render()`);
    let hasContent = false;
    for (let attempt = 0; attempt < 20 && !hasContent; attempt++) {
      await sleep(100);
      hasContent = await evaluate("!!document.getElementById('main')?.innerText.trim()");
    }
    const details = await evaluate(`(() => {
      const main=document.getElementById('main'); if(!main) return {error:'main region missing'};
      const visible=e=>!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length);
      const els=[...main.querySelectorAll('button,a,input,select,textarea,[role="tab"],[role="menuitem"]')];
      const count=(selector)=>[...main.querySelectorAll(selector)].filter(visible).length;
      return {title:main.querySelector('h1,h2,h3')?.textContent?.trim()||'', textLength:main.innerText.trim().length,
        buttons:count('button'), links:count('a'), inputs:count('input'), selects:count('select'), selectOptions:[...main.querySelectorAll('select')].filter(visible).reduce((n,s)=>n+s.options.length,0), textareas:count('textarea'),
        customDropdowns:count('[role="combobox"],button[aria-haspopup], [data-dropdown-trigger]'), optionItems:count('[role="option"]'),
        tabs:count('[role="tab"]'), menus:count('[role="menuitem"]'), visible:els.filter(visible).length,
        disabled:els.filter(e=>visible(e)&&(e.disabled||e.getAttribute('aria-disabled')==='true')).length,
        controlInventory:els.filter(visible).map(e=>({tag:e.tagName.toLowerCase(),role:e.getAttribute('role')||'',label:(e.getAttribute('aria-label')||e.innerText||e.getAttribute('placeholder')||e.name||'').trim().slice(0,120),disabled:!!e.disabled||e.getAttribute('aria-disabled')==='true'})),
        internalHrefs:[...main.querySelectorAll('a[href]')].filter(a=>visible(a)&&a.getAttribute('href')?.startsWith('/')).map(a=>a.getAttribute('href')).slice(0,80)};
    })()`);
    if (details.error || !details.textLength) throw Error(`${page} rendered no page content.`);
    pageRows.push({ page, title: details.title, ...details, internalHrefs: undefined });
    for (const key of Object.keys(controlTotals)) {
      if (key === 'internalHrefs') controlTotals[key] += details.internalHrefs?.length || 0;
      else controlTotals[key] += details[key] || 0;
    }
    for (const viewport of [{ name: 'desktop', width: 1440, height: 1000 }, { name: 'tablet', width: 768, height: 1024 }, { name: 'mobile', width: 390, height: 844 }]) {
      await call('Emulation.setDeviceMetricsOverride', { width: viewport.width, height: viewport.height, deviceScaleFactor: 1, mobile: viewport.width < 600 });
      await sleep(120);
      const layout = await evaluate(`(() => { const m=document.getElementById('main'); return {viewportWidth:innerWidth, documentWidth:document.documentElement.scrollWidth, mainWidth:m?.clientWidth||0, mainScrollWidth:m?.scrollWidth||0, horizontalOverflow:document.documentElement.scrollWidth>innerWidth+2}; })()`);
      viewportRows.push({ page, viewport: viewport.name, ...layout });
      const screenshot = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      const fileName = `${page}-${viewport.name}.png`;
      fs.writeFileSync(path.join(tmp, `ui-crawl-${process.pid}-${fileName}`), Buffer.from(screenshot.data, 'base64'));
      screenshots.push(fileName);
    }
    await call('Emulation.clearDeviceMetricsOverride');
  }
  await evaluate("page='home';render()");
  let dashboardReady = false;
  for (let attempt = 0; attempt < 30 && !dashboardReady; attempt++) {
    await sleep(100);
    dashboardReady = await evaluate("[...document.querySelectorAll('[data-dashboard-metric]')].length===5&&[...document.querySelectorAll('[data-dashboard-metric]')].every(e=>e.textContent.trim()!=='Loading…')");
  }
  if (!dashboardReady) throw Error('Dashboard metrics did not finish loading.');
  const dashboard = await evaluate(`(async()=>{const [invoices,bills,items]=await Promise.all(['invoices','bills','items'].map(async x=>(await fetch('/api/'+x)).json()));const money=n=>'₹'+Number(n||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});const active=rows=>rows.filter(x=>!['draft','void'].includes(String(x.status||'').toLowerCase()));const tracked=items.filter(x=>Boolean(x.track_inventory??x.track));const expected={receivables:money(active(invoices).reduce((s,x)=>s+Math.max(0,Number(x.balance_due??x.total??0)),0)),payables:money(active(bills).reduce((s,x)=>s+Math.max(0,Number(x.balance_due??x.total??0)),0)),stock:tracked.reduce((s,x)=>s+Number(x.stock_on_hand??x.stock??0),0).toLocaleString('en-IN'),inventoryValue:money(tracked.reduce((s,x)=>s+Number(x.stock_on_hand??x.stock??0)*Number(x.cost_price??x.purchase_rate??x.selling_price??x.price??0),0)),lowStock:String(tracked.filter(x=>Number(x.stock_on_hand??x.stock??0)<=Number(x.reorder_point??x.reorder_level??x.reorder??0)).length)};const actual={receivables:document.querySelector('[data-dashboard-metric=receivables]').textContent.trim(),payables:document.querySelector('[data-dashboard-metric=payables]').textContent.trim(),stock:document.querySelector('[data-dashboard-metric=stock]').textContent.trim(),inventoryValue:document.querySelector('[data-dashboard-metric=inventory-value]').textContent.trim(),lowStock:document.querySelector('[data-dashboard-metric=low-stock]').textContent.trim()};return {expected,actual,ok:Object.keys(expected).every(k=>expected[k]===actual[k])}})()`);
  if (!dashboard.ok) throw Error(`Dashboard values do not match source APIs: ${JSON.stringify(dashboard)}`);
  ws.close();
  child.kill();
  const result = { generatedAt: new Date().toISOString(), base, pages: pageRows.length, pageRows, controlTotals, viewportRows, screenshots, dashboard, exceptions, failedRequests };
  const output = path.join(tmp, `ui-crawl-${process.pid}.json`);
  fs.writeFileSync(output, JSON.stringify(result, null, 2));
  console.log(`PASS UI crawl inventory: ${pageRows.length} routes; ${controlTotals.visible} visible controls counted; ${controlTotals.selectOptions} native dropdown options; ${viewportRows.length} viewport observations; ${screenshots.length} screenshots; dashboard cross-check=${dashboard.ok}; ${exceptions.length} exceptions; ${failedRequests.length} failed requests; result=${output}`);
  if (exceptions.length || failedRequests.some(request => !request.canceled)) throw Error(`UI crawl observed ${exceptions.length} browser exception(s) and ${failedRequests.filter(request => !request.canceled).length} non-canceled failed request(s).`);
})().catch(error => {
  child.kill();
  console.error(error);
  process.exitCode = 1;
});
