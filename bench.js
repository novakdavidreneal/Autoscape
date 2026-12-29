let chromium=require('@sparticuz/chromium');chromium=chromium.default||chromium;const pp=require('puppeteer-core');
(async()=>{const b=await pp.launch({args:[...chromium.args,'--no-sandbox','--allow-file-access-from-files'],executablePath:await chromium.executablePath(),headless:'shell'});
const p=await b.newPage();await p.setViewport({width:1280,height:850});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///mnt/user-data/outputs/menekulesi-utvonal.html');await new Promise(r=>setTimeout(r,800));const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(const k of [1]){await p.evaluate(k=>sample(k),k);await sl(2300);
const rows=await p.evaluate(async()=>{const O=document.createElement('canvas');O.width=src.width;O.height=src.height;O.getContext('2d').drawImage(src,0,0);const W0=O.width,H0=O.height;
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 init(O);scalePx=40;solve();await sleep(500);const truth=Uint8Array.from(wl);const T={open:openings.length};ex.length=0;suggestExits();T.ex=ex.length;
 const iou=()=>{let tp=0,fp=0,fn=0;for(let i=0;i<truth.length;i++){if(wl[i]&&truth[i])tp++;else if(wl[i])fp++;else if(truth[i])fn++}return +(tp/(tp+fp+fn||1)).toFixed(3)};
 const px=(c,f)=>{const x=c.getContext('2d'),d=x.getImageData(0,0,W0,H0);f(d.data,W0,H0);x.putImageData(d,0,0);return c};
 const cp=()=>{const c=document.createElement('canvas');c.width=W0;c.height=H0;c.getContext('2d').drawImage(O,0,0);return c};
 const V={
  'zaj+árnyék':()=>px(cp(),(a,w,h)=>{let s=5;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,f=(.4+.6*x/w)*(y>h*.6&&x<w*.5?.8:1),n=(r()+r()+r()-1.5)*22;for(let c=0;c<3;c++)a[i+c]=Math.max(0,Math.min(255,a[i+c]*f+n))}}),
  'dupla vonal':()=>px(cp(),(a,w,h)=>{const dark=new Uint8Array(w*h);for(let i=0;i<w*h;i++)dark[i]=a[i*4]<120?1:0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;let edge=0;if(dark[i]){for(let d=1;d<=3&&!edge;d++){if(x-d<0||!dark[i-d]||x+d>=w||!dark[i+d]||y-d<0||!dark[i-d*w]||y+d>=h||!dark[i+d*w])edge=1}}const v=edge?0:255;a[i*4]=a[i*4+1]=a[i*4+2]=dark[i]?v:255}}),
  'sraffozás+bútor':()=>px(cp(),(a,w,h)=>{for(let y=60;y<h-60;y++)for(let x=60;x<w-60;x++){if(((x+y)%9==0)&&a[(y*w+x)*4]>200&&x%200>20&&x%200<170&&y%250>20&&y%250<230){const i=(y*w+x)*4;a[i]=a[i+1]=a[i+2]=60}}}),
  'szöveg':()=>{const c=cp(),x=c.getContext('2d');x.fillStyle='#000';x.font='16px sans-serif';for(let i=0;i<14;i++)for(let j=0;j<3;j++)x.fillText('Iroda '+(i*3+j),70+i*64%880,110+j*190+i*7);return c},
  'alacsony felbontás':()=>{const c=document.createElement('canvas');c.width=W0/3;c.height=H0/3;c.getContext('2d').drawImage(O,0,0,c.width,c.height);const d=document.createElement('canvas');d.width=W0;d.height=H0;const x=d.getContext('2d');x.imageSmoothingEnabled=true;x.drawImage(c,0,0,W0,H0);return d}
 };
 const out=[];
 for(const[n,f]of Object.entries(V)){for(const [adp,cov] of [[false,0],[true,0],[false,.6],[true,.6]]){init(f());document.getElementById('o_adp').checked=adp;document.getElementById('cov').value=String(cov);calcBase();mask();solve();scalePx=40;solve();await sleep(400);const I=iou(),o=openings.length;autoClean();await sleep(300);const I2=iou();ex.length=0;suggestExits();out.push([n,(adp?'adapt':'global')+(cov?'+vékony-ki':''),I,I2,o+'/'+T.open,ex.length+'/'+T.ex])}}
 document.getElementById('o_adp').checked=false;document.getElementById('cov').value='0';return out});
console.log('sample',k);rows.forEach(r=>console.log(r.join(' | ')))}
console.log('errors',JSON.stringify(errs));await b.close()})();
