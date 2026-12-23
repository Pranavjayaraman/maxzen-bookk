const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const base = process.env.WORKFLOW_BASE_URL || 'http://127.0.0.1:5000';
if (!fs.existsSync(chrome)) throw Error(`Chrome not found: ${chrome}`);
const root = path.join(__dirname, '..');
const tmp = path.join(root, '.tmp');
fs.mkdirSync(tmp, { recursive: true });
const profile = path.join(tmp, `chrome-interactions-${process.pid}`);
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
  const host = new URL(debuggerUrl).host;
  const created = await fetch(`http://${host}/json/new?${encodeURIComponent(base)}`, { method: 'PUT' });
  if (!created.ok) throw Error('Chrome did not create the interaction audit tab.');
  const target = await created.json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  const pending = new Map();
  const exceptions = [];
  const failures = [];
  let requestCount = 0;
  let downloads = 0;
  let fileChoosers = 0;
  let dialogs = 0;
  let id = 0;
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const callId = ++id;
    pending.set(callId, { resolve, reject });
    ws.send(JSON.stringify({ id: callId, method, params }));
  });
  ws.onmessage = event => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails.text || message.params.exceptionDetails.exception?.description || 'Browser exception');
    if (message.method === 'Network.requestWillBeSent') requestCount++;
    if (message.method === 'Network.loadingFailed') failures.push(message.params.errorText);
    if (message.method === 'Page.downloadWillBegin' || message.method === 'Browser.downloadWillBegin') downloads++;
    if (message.method === 'Page.fileChooserOpened') fileChoosers++;
    if (message.method === 'Page.javascriptDialogOpening') {
      dialogs++;
      const accept = message.params.type === 'confirm' || message.params.type === 'prompt';
      call('Page.handleJavaScriptDialog', { accept, ...(message.params.type === 'prompt' ? { promptText: '[TEST] audit value' } : {}) }).catch(() => {});
    }
    if (message.id && pending.has(message.id)) {
      const request = pending.get(message.id);
      pending.delete(message.id);
      message.error ? request.reject(Error(message.error.message)) : request.resolve(message.result);
    }
  };
  const evaluate = async expression => (await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
  await call('Runtime.enable'); await call('Page.enable'); await call('Network.enable');
  await call('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: tmp }).catch(() => {});
  await call('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: tmp, eventsEnabled: true }).catch(() => {});
  await call('Page.setInterceptFileChooserDialog', { enabled: true });
  let routes = [];
  for (let attempt = 0; attempt < 40 && !routes.length; attempt++) {
    await sleep(100);
    routes = [...new Set(await evaluate("Array.from(document.querySelectorAll('.nav-item[data-page]')).map(el=>el.dataset.page)"))];
  }
  if (!routes.length) throw Error('Application routes were not found.');
  const checks = [];
  const dropdownChecks = [];
  let controlId = 0;
  const renderRoute = async route => {
    await evaluate(`page=${JSON.stringify(route)};render()`);
    for (let n = 0; n < 20; n++) {
      await sleep(25);
      if (await evaluate("!!document.getElementById('main')?.innerText.trim()")) break;
    }
  };
  const resetRoute = async route => {
    await evaluate(`(() => {
      const visible=e=>{const s=getComputedStyle(e);return e.getClientRects().length>0&&s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)!==0};
      const overlays=[...document.querySelectorAll('[role=dialog],dialog[open],[class*=modal],[class*=drawer],[class*=popover]')].filter(visible);
      for(const box of overlays){const close=[...box.querySelectorAll('button,[role=button]')].find(b=>visible(b)&&/^(close|cancel|×|x|done)$/i.test((b.getAttribute('aria-label')||b.innerText||b.title||'').trim()));close?.click()}
      document.querySelectorAll('#closeModal,[data-close],button[aria-label="Close"]').forEach(b=>{if(visible(b))b.click()});
      document.querySelectorAll('[aria-expanded="true"]').forEach(b=>{if(visible(b))b.click()});
      document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    })()`);
    await renderRoute(route);
  };
  const snapshot = () => evaluate(`(() => ({text:document.body?.innerText||'',toast:document.getElementById('toast')?.innerText||'',dialogs:[...document.querySelectorAll('[role=dialog],dialog[open],.modal.open,.drawer.open')].filter(e=>e.getClientRects().length).length,popups:[...document.querySelectorAll('[role=menu],[role=listbox],[class*=menu],[class*=dropdown],[class*=popover]')].filter(e=>e.getClientRects().length).length,expanded:[...document.querySelectorAll('[aria-expanded=true]')].filter(e=>e.getClientRects().length).length,route:typeof page==='undefined'?'':page}))()`);
  const visibleControls = () => evaluate(`Array.from(document.querySelectorAll('#main button,#main a[href]')).filter(e=>{const s=getComputedStyle(e);return e.getClientRects().length&&s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)!==0&&!e.disabled&&e.getAttribute('aria-disabled')!=='true'}).map((e,index)=>({index,tag:e.tagName.toLowerCase(),label:(e.getAttribute('aria-label')||e.innerText||e.title||e.getAttribute('href')||'').trim().replace(/\\s+/g,' ').slice(0,120)}))`);
  const clickAt = async index => evaluate(`(() => {const els=Array.from(document.querySelectorAll('#main button,#main a[href]')).filter(e=>{const s=getComputedStyle(e);return e.getClientRects().length&&s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)!==0&&!e.disabled&&e.getAttribute('aria-disabled')!=='true'});els[${index}]?.click();return !!els[${index}]})()`);
  for (const route of routes) {
    await renderRoute(route);
    const controls = await visibleControls();
    for (let i = 0; i < controls.length; i++) {
      await resetRoute(route);
      const current = await visibleControls();
      if (!current[i]) continue;
      const control = current[i];
      const before = await snapshot();
      const networkBefore = requestCount;
      const downloadBefore = downloads;
      const chooserBefore = fileChoosers;
      const dialogBefore = dialogs;
      await clickAt(i);
      // Let async list refreshes, validation banners and generated downloads settle
      // before deciding that a click had no observable effect.
      await sleep(100);
      const after = await snapshot();
      const network = requestCount > networkBefore;
      const changed = before.text !== after.text || before.toast !== after.toast || before.dialogs !== after.dialogs || before.popups !== after.popups || before.expanded !== after.expanded || before.route !== after.route;
      const outcome = changed ? 'visible-change' : downloads > downloadBefore ? 'download' : fileChoosers > chooserBefore ? 'file-chooser' : dialogs > dialogBefore ? 'browser-dialog' : network ? 'network-only' : 'no-observed-outcome';
      checks.push({ id: ++controlId, route, label: control.label, tag: control.tag, outcome, beforeDialogs: before.dialogs, afterDialogs: after.dialogs, beforeExpanded: before.expanded, afterExpanded: after.expanded, bodyLengthDelta: after.text.length-before.text.length });
      const nativeDropdowns = await evaluate(`(() => {const visible=e=>{const s=getComputedStyle(e);return e.getClientRects().length>0&&s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)!==0};const out=[];for(const select of [...document.querySelectorAll('#main select')].filter(visible)){const options=[...select.options].map(o=>({value:o.value,label:o.textContent.trim()})),original=select.value;let tested=0,retained=0;for(const option of options){if(!select.isConnected)break;select.value=option.value;select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}));tested++;if(select.isConnected&&select.value===option.value)retained++}if(select.isConnected){select.value=original;select.dispatchEvent(new Event('change',{bubbles:true}))}out.push({label:select.getAttribute('aria-label')||select.name||select.id||'select',optionCount:options.length,tested,retained,options})}return out})()`);
      for (const dropdown of nativeDropdowns) dropdownChecks.push({ route, openedBy: control.label, ...dropdown });
      if (after.dialogs > before.dialogs || after.popups > before.popups) {
        const openedControls = await visibleControls();
        const originalLabels = new Set(controls.map(x => x.label));
        const modalButtons = openedControls.filter(x => x.label && !originalLabels.has(x.label));
        for (const nested of modalButtons.slice(0, 12)) {
          const label = nested.label;
          if (!label) continue;
          await resetRoute(route);
          await clickAt(i);
          await sleep(120);
          const prior = await snapshot();
          const nestedNetwork = requestCount;
          const nestedDownload = downloads;
          const nestedChooser = fileChoosers;
          const nestedDialog = dialogs;
          await evaluate(`(() => {const es=Array.from(document.querySelectorAll('#main button,#main a[href]')).filter(e=>{const s=getComputedStyle(e);return e.getClientRects().length&&s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)!==0&&!e.disabled});const e=es.find(x=>(x.getAttribute('aria-label')||x.innerText||x.title||x.getAttribute('href')||'').trim().replace(/\\s+/g,' ').slice(0,120)===${JSON.stringify(label)});e?.click();return !!e})()`);
          await sleep(100);
          const currentState = await snapshot();
          const nestedChanged = prior.text !== currentState.text || prior.toast !== currentState.toast || prior.dialogs !== currentState.dialogs || prior.popups !== currentState.popups || prior.expanded !== currentState.expanded || prior.route !== currentState.route;
          const nestedOutcome = nestedChanged ? 'visible-change' : downloads > nestedDownload ? 'download' : fileChoosers > nestedChooser ? 'file-chooser' : dialogs > nestedDialog ? 'browser-dialog' : requestCount > nestedNetwork ? 'network-only' : 'no-observed-outcome';
          checks.push({ id: ++controlId, route, label: `inside ${control.label}: ${label}`, tag: 'nested-button', outcome: nestedOutcome });
        }
      }
    }
  }
  ws.close(); child.kill();
  const dead = checks.filter(check => check.outcome === 'no-observed-outcome');
  const result = { generatedAt: new Date().toISOString(), base, routes: routes.length, controlsAttempted: checks.length, visibleChange: checks.filter(x=>x.outcome==='visible-change').length, networkOnly: checks.filter(x=>x.outcome==='network-only').length, noObservedOutcome: dead.length, nativeDropdownChecks: dropdownChecks.length, nativeOptionsChecked: dropdownChecks.reduce((sum,x)=>sum+x.tested,0), dropdownChecks, exceptions, failedRequests: failures, checks };
  const output = path.join(tmp, `ui-interaction-audit-${process.pid}.json`);
  fs.writeFileSync(output, JSON.stringify(result, null, 2));
  console.log(`UI INTERACTION AUDIT: ${routes.length} routes; ${checks.length} control attempts; native dropdowns=${dropdownChecks.length}; options checked=${result.nativeOptionsChecked}; visible=${result.visibleChange}; network-only=${result.networkOnly}; no-observed-outcome=${dead.length}; exceptions=${exceptions.length}; failed-requests=${failures.length}; result=${output}`);
  if (dead.length) console.log('Controls with no observed outcome (review in report):', dead.slice(0, 35).map(x=>`${x.route}: ${x.label}`).join(' | '));
  if (exceptions.length || failures.length) process.exitCode = 1;
})().catch(error => { child.kill(); console.error(error); process.exitCode = 1; });
