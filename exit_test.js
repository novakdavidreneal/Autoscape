let chromium=require('@sparticuz/chromium');chromium=chromium.default||chromium;const pp=require('puppeteer-core');
(async()=>{const b=await pp.launch({args:[...chromium.args,'--no-sandbox','--allow-file-access-from-files'],executablePath:await chromium.executablePath(),headless:'shell'});
const p=await b.newPage();await p.setViewport({width:1280,height:850});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/menekulesi-utvonal.html');await new Promise(r=>setTimeout(r,800));const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(const k of [0,1,2]){await p.evaluate(k=>sample(k),k);await sl(2200);
 const r=await p.evaluate(async()=>{const orig=ex.map(e=>[Math.round(e.x),Math.round(e.y)]);ex.length=0;solve();await new Promise(r=>setTimeout(r,600));document.getElementById('exBtn').click();await new Promise(r=>setTimeout(r,900));return{orig,found:ex.map(e=>[Math.round(e.x),Math.round(e.y)])}});
 console.log('sample',k,JSON.stringify(r))}
console.log('errors',JSON.stringify(errs));await b.close()})();
