let chromium=require('@sparticuz/chromium');chromium=chromium.default||chromium;const pp=require('puppeteer-core');
(async()=>{const b=await pp.launch({args:[...chromium.args,'--no-sandbox','--allow-file-access-from-files'],executablePath:await chromium.executablePath(),headless:'shell'});
const p=await b.newPage();await p.setViewport({width:1280,height:850});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/menekulesi-utvonal.html');await new Promise(r=>setTimeout(r,800));const sl=ms=>new Promise(r=>setTimeout(r,ms));
await p.evaluate(()=>sample(1));await sl(2400);
const r=await p.evaluate(async()=>{const orig=document.createElement('canvas');orig.width=src.width;orig.height=src.height;orig.getContext('2d').drawImage(src,0,0);
 const rot=a=>{const th=a*Math.PI/180,w=orig.width,h=orig.height,w1=Math.ceil(Math.abs(w*Math.cos(th))+Math.abs(h*Math.sin(th))),h1=Math.ceil(Math.abs(w*Math.sin(th))+Math.abs(h*Math.cos(th))),c=document.createElement('canvas');c.width=w1;c.height=h1;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w1,h1);x.translate(w1/2,h1/2);x.rotate(th);x.drawImage(orig,-w/2,-h/2);return c};
 const out={};init(orig);scalePx=40;solve();await new Promise(r=>setTimeout(r,800));out.straight=openings.length;
 for(const a of [2.3,-3.1,5]){init(rot(a));scalePx=40;solve();await new Promise(r=>setTimeout(r,900));const o1=openings.length;const d=deskew();await new Promise(r=>setTimeout(r,1200));out[a]={detected:+d.toFixed(2),openingsBefore:o1,openingsAfter:openings.length}}
 return out});
console.log(JSON.stringify(r));console.log('errors',JSON.stringify(errs));await b.close()})();
