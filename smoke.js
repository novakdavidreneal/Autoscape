let chromium=require('@sparticuz/chromium');chromium=chromium.default||chromium;const pp=require('puppeteer-core');
(async()=>{const b=await pp.launch({args:[...chromium.args,'--no-sandbox','--allow-file-access-from-files'],executablePath:await chromium.executablePath(),headless:'shell'});
const p=await b.newPage();await p.setViewport({width:1280,height:850});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/menekulesi-utvonal.html');await new Promise(r=>setTimeout(r,800));const sl=ms=>new Promise(r=>setTimeout(r,ms));
const res={};
for(const k of [0,1,2]){await p.evaluate(k=>sample(k),k);await sl(2300);res['sample'+k]=await p.evaluate(()=>({routes:routes.filter(Boolean).length,alts:alts.filter(Boolean).length,openings:openings.length,leak:leakN,pre:document.querySelectorAll('#pre li').length}))}
res.export=await p.evaluate(async()=>{exp();const open=!document.getElementById('md').hidden;const pm=document.getElementById('pm').innerText.length>50;const pg=renderReport();const by=await pdfBytesN(pg,[210,297]);
 window.saveFile=(n,bl)=>{window.__f={n,size:bl.size}};document.getElementById('appr').checked=true;await document.getElementById('pdfZip').onclick();const z=window.__f;await document.getElementById('pdfRep').onclick();const r=window.__f;
 return{open,pm,reportPages:pg.length,zip:z&&z.size>1e5,rep:r&&r.n.endsWith('szamitasi-lap.pdf')}});
res.levels=await p.evaluate(async()=>{await lvAdd();const a=levels.length;sample(2);await new Promise(r=>setTimeout(r,2200));await lvGo(0);await new Promise(r=>setTimeout(r,1800));return{levels:a,back:$('#bName').value}});
res.theme=await p.evaluate(()=>{document.getElementById('thm').click();return document.documentElement.getAttribute('data-theme')});
console.log(JSON.stringify(res));console.log('errors',JSON.stringify(errs));await b.close()})();
