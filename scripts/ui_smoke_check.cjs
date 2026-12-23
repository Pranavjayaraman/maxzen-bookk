const { spawn }=require('node:child_process');
const fs=require('node:fs');
const path=require('node:path');
const chrome=process.env.CHROME_PATH||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const base=process.env.WORKFLOW_BASE_URL||'http://127.0.0.1:5000';
if(!fs.existsSync(chrome)){console.log('SKIP browser UI smoke: Chrome was not found.');process.exit(0)}
const profile=path.join(__dirname,'..','.tmp',`chrome-ui-${process.pid}`);fs.mkdirSync(profile,{recursive:true});
const child=spawn(chrome,['--headless=new','--disable-gpu','--no-sandbox','--remote-debugging-port=0',`--user-data-dir=${profile}`,'about:blank'],{stdio:['ignore','ignore','pipe']});
let stderr='';child.stderr.on('data',b=>stderr+=b.toString());
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  let debuggerUrl='';for(let n=0;n<80&&!debuggerUrl;n++){const match=stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);if(match)debuggerUrl=match[1];else await sleep(100)}if(!debuggerUrl)throw Error('Chrome DevTools did not start.');
  const devtools=new URL(debuggerUrl),versionUrl=`http://${devtools.host}/json/new?${encodeURIComponent(base)}`;
  const targetResponse=await fetch(versionUrl,{method:'PUT'});if(!targetResponse.ok)throw Error('Chrome did not create the UI test tab.');const target=await targetResponse.json();
  const ws=new WebSocket(target.webSocketDebuggerUrl),pending=new Map(),errors=[];let commandId=0;
  await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject});
  ws.onmessage=e=>{const msg=JSON.parse(e.data);if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.text||msg.params.exceptionDetails.exception?.description||'Browser exception');if(msg.id&&pending.has(msg.id)){const p=pending.get(msg.id);pending.delete(msg.id);msg.error?p.reject(Error(msg.error.message)):p.resolve(msg.result)}};
  const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++commandId;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))});
  await call('Runtime.enable');await call('Page.enable');await sleep(1200);
  const pages=(await call('Runtime.evaluate',{expression:"Array.from(document.querySelectorAll('.nav-item[data-page]')).map(x=>x.dataset.page)",returnByValue:true})).result.value;
  if(!pages?.length)throw Error('No application navigation pages were rendered.');
  const unique=[...new Set(pages)];
  for(const page of unique){await call('Runtime.evaluate',{expression:`page=${JSON.stringify(page)};render()`,awaitPromise:true});await sleep(350);const state=(await call('Runtime.evaluate',{expression:"({page:typeof page==='undefined'?'':page,text:document.getElementById('main')?.innerText||''})",returnByValue:true})).result.value;if(state.page!==page||!state.text.trim())throw Error(`Page ${page} did not render visible content.`)}
  ws.close();child.kill();if(errors.length)throw Error(`Browser JS exceptions: ${errors.join(' | ')}`);console.log(`PASS browser UI smoke: ${unique.length} navigation pages rendered without JavaScript exceptions`);
})().catch(error=>{child.kill();console.error(error);process.exitCode=1});
