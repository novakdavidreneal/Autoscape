let chromium=require('@sparticuz/chromium');chromium=chromium.default||chromium;const pp=require('puppeteer-core');
(async()=>{const b=await pp.launch({args:[...chromium.args,'--no-sandbox','--allow-file-access-from-files'],executablePath:await chromium.executablePath(),headless:'shell'});
const p=await b.newPage();await p.setViewport({width:1280,height:850});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/menekulesi-utvonal.html');await new Promise(r=>setTimeout(r,800));const sl=ms=>new Promise(r=>setTimeout(r,ms));
const rows=[];for(const k of [0,1,2]){await p.evaluate(k=>sample(k),k);await sl(2300);
 for(const [mode,lg] of [['alle','en'],['egy','ende']])for(const sz of ['a3','a2']){const r=await p.evaluate((mode,lg,sz)=>{const S0=st,R0=routes,A0=alts;if(mode=='egy'){st=[S0[0]];routes=[R0[0]];alts=[A0[0]]}$('#pdfsz').value=sz;$('#o_lg').value=lg;renderSheet('hi');pmUpdate();const bad=[...document.querySelectorAll('#pm li.warn')].length;st=S0;routes=R0;alts=A0;return bad},mode,lg,sz);rows.push('s'+k+' '+mode+' '+sz+': '+(r?r+' hiba':'minden ok'))}}
console.log(rows.join(' | '));console.log('errors',JSON.stringify(errs));await b.close()})();
