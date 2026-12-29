let chromium=require('@sparticuz/chromium');chromium=chromium.default||chromium;const pp=require('puppeteer-core');
(async()=>{const b=await pp.launch({args:[...chromium.args,'--no-sandbox','--allow-file-access-from-files'],executablePath:await chromium.executablePath(),headless:'shell'});
const p=await b.newPage();await p.setViewport({width:1280,height:850});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/menekulesi-utvonal.html');await new Promise(r=>setTimeout(r,800));const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(const k of [0,1,2]){await p.evaluate(k=>sample(k),k);await sl(2400);
 const r=await p.evaluate(()=>{const o={};const S0=st,R0=routes,A0=alts;
  for(const mode of ['alle','egy']){if(mode=='egy'){st=[S0[0]];routes=[R0[0]];alts=[A0[0]]}$('#pdfsz').value=window.__sz||'a3';$('#o_lg').value='ende';renderSheet('hi');pmUpdate();o[mode]=[...document.querySelectorAll('#pm li')].filter(l=>!/Aktív/.test(l.textContent)).map(l=>(l.className=='warn'?'!':'ok')+' '+l.textContent.slice(2,34));st=S0;routes=R0;alts=A0}
  return o});
 console.log('sample',k,JSON.stringify(r))}
console.log('errors',JSON.stringify(errs));await b.close()})();
