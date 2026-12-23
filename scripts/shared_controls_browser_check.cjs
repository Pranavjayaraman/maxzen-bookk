const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const base = process.env.WORKFLOW_BASE_URL || 'http://127.0.0.1:5000';
if (!fs.existsSync(chrome)) throw Error(`Chrome not found: ${chrome}`);
const profile = path.join(__dirname, '..', '.tmp', `chrome-combo-${process.pid}`);
fs.mkdirSync(path.dirname(profile), { recursive: true });
const child = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
let stderr = '';
child.stderr.on('data', chunk => { stderr += chunk.toString(); });
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
(async () => {
  let debuggerUrl;
  for (let i = 0; i < 100 && !debuggerUrl; i++) { debuggerUrl = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/)?.[1]; if (!debuggerUrl) await sleep(100); }
  if (!debuggerUrl) throw Error('Chrome DevTools did not start.');
  const host = new URL(debuggerUrl).host;
  const target = await fetch(`http://${host}/json/new?${encodeURIComponent(base)}`, { method: 'PUT' }).then(r => { if (!r.ok) throw Error('Could not open isolated app tab.'); return r.json(); });
  const ws = new WebSocket(target.webSocketDebuggerUrl), pending = new Map(); let id = 0;
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  ws.onmessage = event => { const message = JSON.parse(event.data); if (message.id && pending.has(message.id)) { const p = pending.get(message.id); pending.delete(message.id); message.error ? p.reject(Error(message.error.message)) : p.resolve(message.result); } };
  const call = (method, params = {}) => new Promise((resolve, reject) => { const next = ++id; pending.set(next, { resolve, reject }); ws.send(JSON.stringify({ id: next, method, params })); });
  const evaluate = async expression => { const response = await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (response.exceptionDetails) throw Error(response.exceptionDetails.text || response.exceptionDetails.exception?.description || 'Browser expression failed.'); return response.result.value; };
  await call('Page.enable'); await call('Runtime.enable'); await call('Page.navigate', { url: base });
  let ready = false;
  for (let i = 0; i < 100 && !ready; i++) { await sleep(100); ready = await evaluate("!!window.SharedInputControls && !!document.querySelector('#main')").catch(() => false); }
  if (!ready) throw Error('Shared controls were not loaded in the browser.');
  const result = await evaluate(`(async()=>{
    const form=document.createElement('form');form.id='combo-check-form';form.style.position='fixed';form.style.left='18px';form.style.bottom='2px';form.style.width='300px';form.style.zIndex='99999';
    const label=document.createElement('label');label.textContent='State';const select=document.createElement('select');select.name='state';select.required=true;
    select.innerHTML='<option value="">Choose a state</option><optgroup label="States"><option value="TN">Tamil Nadu (33)</option><option value="MH">Maharashtra (27)</option></optgroup>';
    label.append(select);form.append(label);document.body.append(form);await new Promise(r=>setTimeout(r,20));
    const input=form.querySelector('.shared-select-input');if(!input)throw Error('Select was not enhanced.');
    let changes=0;select.addEventListener('change',()=>changes++);input.focus();input.value='tamil';input.dispatchEvent(new Event('input',{bubbles:true}));
    const menu=document.getElementById(input.getAttribute('aria-controls')),matches=[...menu.querySelectorAll('[role=option]')].map(x=>x.innerText.trim());
    if(matches.length!==1||!matches[0].includes('Tamil Nadu'))throw Error('Type filtering did not narrow to Tamil Nadu: '+JSON.stringify(matches));
    input.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));input.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
    if(select.value!=='TN'||new FormData(form).get('state')!=='TN'||changes!==1)throw Error('Selection did not round-trip through the legacy form value.');
    input.focus();input.value='not-a-state';input.dispatchEvent(new Event('input',{bubbles:true}));
    if(input.checkValidity())throw Error('Required lookup accepted free text without a match.');
    input.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    if(input.getAttribute('aria-expanded')!=='false'||input.value!=='Tamil Nadu (33)')throw Error('Escape did not close and restore selected value.');
    input.focus();input.value='Mahar';input.dispatchEvent(new Event('input',{bubbles:true}));
    const box=input.getBoundingClientRect(),drop=menu.getBoundingClientRect();
    if(drop.left<0||drop.right>innerWidth||drop.top>=box.top)throw Error('Menu did not flip above and stay inside the mobile viewport.');
    const large=document.createElement('select');large.name='large';for(let i=0;i<10000;i++){const o=document.createElement('option');o.value=String(i);o.textContent='Account '+String(i).padStart(5,'0');large.append(o)}
    const largeForm=document.createElement('form');largeForm.append(large);document.body.append(largeForm);const started=performance.now();window.SharedInputControls.SearchableSelect.enhance(large);const largeInput=largeForm.querySelector('.shared-select-input');largeInput.focus();largeInput.value='Account 09999';largeInput.dispatchEvent(new Event('input',{bubbles:true}));const largeMenu=document.getElementById(largeInput.getAttribute('aria-controls'));const searchMs=Math.round(performance.now()-started);if(searchMs>=1000||largeMenu.querySelectorAll('[role=option]').length!==1)throw Error('10,000-option lookup exceeded 1 second or did not filter to one option: '+searchMs+'ms');
    form.remove();largeForm.remove();return {matches,selected:select.value,formValue:new FormData(form).get('state'),changeEvents:changes,flippedAbove:drop.top<box.top,ariaRole:input.getAttribute('role'),tenThousandSearchMs:searchMs};
  })()`);
  const variants = await evaluate(`(async()=>{
    const modeForm=document.createElement('form');const modeInput=document.createElement('input');modeInput.name='payment_mode';modeInput.setAttribute('list','prModes');modeInput.value='Cash';const modes=document.createElement('datalist');modes.id='prModes';modes.innerHTML='<option value="Cash"><option value="Bank Transfer">';modeForm.append(modeInput,modes);document.body.append(modeForm);await new Promise(r=>setTimeout(r,20));
    const mode=modeForm.querySelector('select[name=payment_mode]');if(!mode||mode.value!=='Cash'||!mode.parentElement.querySelector('.shared-select-input'))throw Error('Closed payment-mode datalist was not converted into a shared select.');
    const freeForm=document.createElement('form'),free=document.createElement('input'),list=document.createElement('datalist');free.name='carrier';free.setAttribute('list','carrier-check-list');list.id='carrier-check-list';list.innerHTML='<option value="Blue Dart"><option value="India Post">';freeForm.append(free,list);document.body.append(freeForm);await new Promise(r=>setTimeout(r,20));
    const create=freeForm.querySelector('input[role=combobox]');if(!create)throw Error('Free-text datalist did not become a CreatableCombobox.');create.focus();create.value='Local Courier';create.dispatchEvent(new Event('input',{bubbles:true}));const menu=document.getElementById(create.getAttribute('aria-controls'));const use=[...menu.querySelectorAll('[role=option]')].find(x=>x.textContent.includes('Use'));if(!use)throw Error('CreatableCombobox did not offer the typed value.');use.click();if(free.value!=='Local Courier'||new FormData(freeForm).get('carrier')!=='Local Courier')throw Error('CreatableCombobox did not preserve the custom text value.');modeForm.remove();freeForm.remove();return {paymentModeTypeahead:mode.parentElement.dataset.sharedControl,creatableRole:create.getAttribute('role'),customValue:free.value};
  })()`);
  const po = await evaluate(`(async()=>{page='purchase-orders';render();await new Promise(r=>setTimeout(r,400));poOpenForm();await new Promise(r=>setTimeout(r,20));const form=document.getElementById('poForm');if(!form)throw Error('Purchase Order form did not open.');if(form.querySelector('#poVendorSearch,[data-po-item-search]'))throw Error('Purchase Order retained separate text-search and dropdown controls.');if(!form.querySelector('[name=vendor_id]')?.parentElement.querySelector('.shared-select-input')||!form.querySelector('[data-po-line-field="item_id"]')?.parentElement.querySelector('.shared-select-input'))throw Error('Vendor or line-item input did not use the shared SearchableSelect.');return {vendorSearchField:false,lineSearchFields:form.querySelectorAll('[data-po-item-search]').length,sharedSearchControls:form.querySelectorAll('.shared-select-input').length}})()`);
  const customer = await evaluate(`(async()=>{page='customers';render();await new Promise(r=>setTimeout(r,400));cmOpenForm();await new Promise(r=>setTimeout(r,20));const form=document.getElementById('cmForm');if(!form)throw Error('Customer form did not open.');if(form.querySelector('[data-term-search]'))throw Error('Customer Payment Terms retained a second search input.');if(!form.elements.payment_term_id?.parentElement.querySelector('.shared-select-input'))throw Error('Customer Payment Terms did not use the shared SearchableSelect.');return {paymentTermsSearchInput:false,sharedPaymentTerms:!!form.elements.payment_term_id.parentElement.querySelector('.shared-select-input')}})()`);
  console.log(`PASS shared controls browser checks: ${JSON.stringify(result)}; variants: ${JSON.stringify(variants)}; Purchase Order: ${JSON.stringify(po)}; Customer: ${JSON.stringify(customer)}`);
  ws.close(); child.kill();
})().catch(error => { console.error(error); child.kill(); process.exitCode = 1; });
