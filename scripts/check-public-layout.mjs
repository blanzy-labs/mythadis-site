/** Browser smoke test of the actual static dist, using the installed Chromium/Chrome and Node's built-in WebSocket. */
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, mkdtemp, rm, stat } from 'node:fs/promises';
import { join, extname, resolve, sep } from 'node:path';
import { tmpdir } from 'node:os';
import assert from 'node:assert/strict';
const root = resolve('dist');
const mime = { '.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.mp4':'video/mp4' };
const server=createServer(async (req,res)=>{
 try{
  const path=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  let file=resolve(root,'.'+path); if(file!==root&&!file.startsWith(root+sep)) throw Error('path');
  if((await stat(file)).isDirectory()) file=join(file,'index.html');
  res.setHeader('content-type',mime[extname(file)]||'application/octet-stream');res.end(await readFile(file));
 }catch{res.statusCode=404;res.end('Not found');}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const temp=await mkdtemp(join(tmpdir(),'mythadis-brand-'));
const chrome=spawn(process.env.CHROME_BIN || 'google-chrome',['--headless=new','--disable-dev-shm-usage','--no-first-run','--no-default-browser-check','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--user-data-dir='+temp,'about:blank'],{stdio:['ignore','ignore','pipe']});
let stderr=''; chrome.stderr.on('data',d=>stderr=(stderr+d).slice(-6000));
let ws;
try{
 let port;
 for(let i=0;i<100;i++){try{port=(await readFile(join(temp,'DevToolsActivePort'),'utf8')).split('\n')[0];break}catch{if(chrome.exitCode!==null)break;await new Promise(r=>setTimeout(r,100))}}
 assert.ok(port,'Chrome failed to launch: '+stderr);
 const [page]=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 ws=new WebSocket(page.webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',fail,{once:true})});
 let seq=0; const pending=new Map(), listeners=new Map();
 ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p?.reject(Error(JSON.stringify(m.error))):p?.resolve(m.result)} else if(listeners.has(m.method)){const fn=listeners.get(m.method);listeners.delete(m.method);fn(m.params)}});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq; const timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout '+method))},15000);pending.set(id,{resolve:x=>{clearTimeout(timer);resolve(x)},reject:e=>{clearTimeout(timer);reject(e)}});ws.send(JSON.stringify({id,method,params}))});
 const loaded=()=>new Promise((resolve,reject)=>{const t=setTimeout(()=>{listeners.delete('Page.loadEventFired');reject(Error('navigation timed out'))},15000);listeners.set('Page.loadEventFired',data=>{clearTimeout(t);resolve(data)})});
 const evaluate=async (expression)=>(await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
 await send('Page.enable');await send('Runtime.enable');
 const pages=['/','/hos/','/wire/','/before-you-buy/','/before-you-buy/check-an-online-shop/','/before-you-buy/check-a-social-media-offer/','/before-you-buy/connected-device-privacy/','/before-you-buy/subscription-cost/','/before-you-buy/repairability-and-support/','/lab/','/about/','/privacy/','/wire/editorial/'];
 const failures=[];
 for(const width of [1440,820,390,320]) {
  await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
  for(const path of pages){
   const ready=loaded();await send('Page.navigate',{url:origin+path});await ready;
   const check=await evaluate(`(async()=>{await document.fonts.ready;const min=0,max=innerWidth;const site=document.querySelector('.site');const bounds=site.getBoundingClientRect();const clipping=[];for(const el of document.querySelectorAll('h1,h2,h3,.relaunch-nav a,.rl-monitor strong,.rl-channel strong')){const range=document.createRange();range.selectNodeContents(el);for(const r of range.getClientRects()){if(r.width>0&&(r.left<bounds.left-2||r.right>bounds.right+2)){clipping.push(el.textContent.trim().slice(0,75));break;}}}return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,clipping,nav:[...document.querySelectorAll('.relaunch-nav a')].map(a=>Math.round(a.getBoundingClientRect().height)),broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth&&!i.loading.includes('lazy')).map(i=>i.getAttribute('src')),canonical:!!document.querySelector('link[rel=canonical]')}})()`);
   if(!check||check.scrollWidth>width+1||check.h1!==1||check.clipping.length||check.nav.some(n=>n<43)||check.broken.length||!check.canonical)failures.push({width,path,check});
   console.log(width,path,check?.clipping?.length?'CLIPPED':check?.scrollWidth>width+1?'OVERFLOW':'checked',JSON.stringify(check));
  }
 }
 await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
 const ready=loaded();await send('Page.navigate',{url:origin+'/'});await ready;
 await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
 const focus=await evaluate('({text:document.activeElement?.textContent?.trim(),href:document.activeElement?.getAttribute("href")})');
 if(focus?.href!=='#main')failures.push({keyboard:focus});
 console.log('Keyboard first Tab:',JSON.stringify(focus));
 assert.deepEqual(failures,[],'Responsive smoke failures');
 console.log('Passed 52 page/viewport checks and keyboard skip-link check.');
} finally { ws?.close();chrome.kill();server.close();await rm(temp,{recursive:true,force:true,maxRetries:3,retryDelay:200}); }
