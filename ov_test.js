let chromium=require('@sparticuz/chromium');chromium=chromium.default||chromium;const pp=require('puppeteer-core'),fs=require('fs');
(async()=>{const b=await pp.launch({args:[...chromium.args,'--no-sandbox','--allow-file-access-from-files'],executablePath:await chromium.executablePath(),headless:'shell'});
const p=await b.newPage();await p.setViewport({width:1280,height:850});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/menekulesi-utvonal.html');await new Promise(r=>setTimeout(r,800));const sl=ms=>new Promise(r=>setTimeout(r,ms));
await p.evaluate(()=>sample(1));await sl(2400);
const r=await p.evaluate(async()=>{const S0=st,R0=routes,A0=alts;st=[S0[0]];routes=[R0[0]];alts=[A0[0]];$('#rot').value='180';document.getElementById('o_ov').checked=true;$('#o_lg').value='en';const c=renderSheet('hi');const png=c.toDataURL('image/png').slice(22);st=S0;routes=R0;alts=A0;$('#rot').value='0';document.getElementById('o_ov').checked=false;return{size:[c.width,c.height],png}});
fs.writeFileSync('/home/claude/shots/ov_sheet.png',Buffer.from(r.png,'base64'));console.log(r.size);console.log('errors',JSON.stringify(errs));await b.close()})();
