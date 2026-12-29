let chromium=require('@sparticuz/chromium');chromium=chromium.default||chromium;const pp=require('puppeteer-core');
(async()=>{const b=await pp.launch({args:[...chromium.args,'--no-sandbox','--allow-file-access-from-files'],executablePath:await chromium.executablePath(),headless:'shell'});
const p=await b.newPage();await p.setViewport({width:1280,height:850});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/menekulesi-utvonal.html');await new Promise(r=>setTimeout(r,800));const sl=ms=>new Promise(r=>setTimeout(r,ms));
await p.evaluate(()=>sample(1));await sl(2400);
const r=await p.evaluate(async()=>{const orig=document.createElement('canvas');orig.width=src.width;orig.height=src.height;orig.getContext('2d').drawImage(src,0,0);const mk=(clutter)=>{const c=document.createElement('canvas');c.width=1100;c.height=800;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1100,800);x.drawImage(orig,50,50);
  if(clutter){x.strokeStyle='#000';x.lineWidth=5;x.strokeRect(10,10,1080,780);x.strokeRect(880,730,200,50);x.fillStyle='#000';x.font='14px sans-serif';for(let i=0;i<6;i++)x.fillText('Rajzszám 12/'+i+' tervező',890,748+i*0);x.fillText('M 1:100  A3  2026.10.14',890,770);
   for(let k=0;k<40;k++){x.fillRect(60+k*24,12,3,3)}x.beginPath();x.moveTo(60,730);x.lineTo(400,730);x.lineWidth=2;x.stroke();for(let t=0;t<12;t++){x.moveTo(60+t*30,724);x.lineTo(60+t*30,736)}x.stroke()}
  return c};
 init(mk(0));await new Promise(r=>setTimeout(r,900));const base0=(()=>{let n=0;for(const v of wl)if(v)n++;return n})();
 init(mk(1));await new Promise(r=>setTimeout(r,900));const before=(()=>{let n=0;for(const v of wl)if(v)n++;return n})();
 document.getElementById('acBtn').click();await new Promise(r=>setTimeout(r,900));const after=(()=>{let n=0;for(const v of wl)if(v)n++;return n})();
 const n=GW*GH,lab=new Int32Array(n).fill(-1),C=[];for(let i=0;i<n;i++){if(!wl[i]||lab[i]>=0)continue;const id=C.length,q=[i];lab[i]=id;let x0=GW,y0=GH,x1=0,y1=0;for(let h=0;h<q.length;h++){const j=q[h],xx=j%GW,y=j/GW|0;if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=xx+dx,Y=y+dy;if(X<0||Y<0||X>=GW||Y>=GH)continue;const m=Y*GW+X;if(wl[m]&&lab[m]<0){lab[m]=id;q.push(m)}}}C.push({n:q.length,b:[x0,y0,x1,y1]})}
 return{base0,before,after,undo:undo.length,rest:C.sort((a,b)=>b.n-a.n).slice(0,6)}});
console.log(JSON.stringify(r),'diff vs clean %',(100*(r.after-r.base0)/r.base0).toFixed(2));
console.log('errors',JSON.stringify(errs));await b.close()})();
