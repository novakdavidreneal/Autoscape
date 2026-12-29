let chromium=require('@sparticuz/chromium');chromium=chromium.default||chromium;const pp=require('puppeteer-core');
(async()=>{const b=await pp.launch({args:[...chromium.args,'--no-sandbox','--allow-file-access-from-files'],executablePath:await chromium.executablePath(),headless:'shell'});
const p=await b.newPage();await p.setViewport({width:1280,height:850});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/menekulesi-utvonal.html');await new Promise(r=>setTimeout(r,800));const sl=ms=>new Promise(r=>setTimeout(r,ms));
await p.evaluate(()=>sample(1));await sl(2400);
for(const sz of ['a3','a2']){const r=await p.evaluate(sz=>{const S0=st,R0=routes,A0=alts;st=[S0[0]];routes=[R0[0]];alts=[A0[0]];$('#pdfsz').value=sz;$('#o_lg').value='ende';renderSheet('hi');pmUpdate();const o=[...document.querySelectorAll('#pm li')].filter(l=>!/Aktív/.test(l.textContent)).map(l=>(l.className=='warn'?'!':'ok')+' '+l.textContent.slice(2,30));st=S0;routes=R0;alts=A0;return o},sz);console.log(sz,JSON.stringify(r))}
console.log('errors',JSON.stringify(errs));await b.close()})();
