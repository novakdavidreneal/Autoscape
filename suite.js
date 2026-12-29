let chromium=require('@sparticuz/chromium');chromium=chromium.default||chromium;const puppeteer=require('puppeteer-core');
process.env.AWS_EXECUTION_ENV='AWS_Lambda_nodejs20.x';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=0,bad=0;const T=(n,c,d)=>{if(c){ok++;console.log('PASS',n)}else{bad++;console.log('FAIL',n,d===undefined?'':JSON.stringify(d))}};
(async()=>{
 const b=await puppeteer.launch({args:[...chromium.args,'--no-sandbox','--allow-file-access-from-files'],executablePath:await chromium.executablePath(),headless:'shell'});
 const p=await b.newPage();await p.setViewport({width:1280,height:800});const _c=p.click.bind(p);p.click=async(q,op)=>{await p.$eval(q,e=>e.scrollIntoView({block:'center'})).catch(()=>{});return _c(q,op)};
 const errs=[];p.on('pageerror',e=>errs.push('pageerror: '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
 await p.goto('file:///mnt/user-data/outputs/menekulesi-utvonal.html',{waitUntil:'load'});await sleep(400);
 const txt=s=>p.$eval(s,e=>e.textContent);
 const W2P=(wx,wy)=>p.evaluate((wx,wy)=>{const r=cv.getBoundingClientRect();return[r.left+v.x+wx*v.k,r.top+v.y+wy*v.k]},wx,wy);
 const drag=async(a,c)=>{const[x0,y0]=await W2P(...a),[x1,y1]=await W2P(...c);await p.mouse.move(x0,y0);await p.mouse.down();await p.mouse.move((x0+x1)/2,(y0+y1)/2,{steps:4});await p.mouse.move(x1,y1,{steps:4});await p.mouse.up();await sleep(150)};
 const click=async(w)=>{const[x,y]=await W2P(...w);await p.mouse.click(x,y);await sleep(150)};
 const pal=m=>p.click(`#pal .pb[data-m="${m}"]`);
 const menu=async(i,sel)=>{await p.click(`.mn:nth-child(${i})>button`);await sleep(60);await p.click(sel);await sleep(150)};
 const edn=()=>p.evaluate(()=>ed.reduce((q,x)=>q+(x?1:0),0));
 const ed2=()=>p.evaluate(()=>ed.reduce((q,x)=>q+(x==2?1:0),0));
 const undo=async()=>{await p.keyboard.down('Control');await p.keyboard.press('KeyZ');await p.keyboard.up('Control');await sleep(450)};
 const rmPix=(wx,wy)=>p.evaluate((wx,wy)=>{const d=rmc.getContext('2d').getImageData(Math.floor(wx/cs),Math.floor(wy/cs),1,1).data;return[d[0],d[1],d[2],d[3]]},wx,wy);
 const RED=[220,50,60,255],AMB=[245,180,40,255],GRN=[16,163,90,255];const same=(a,c)=>JSON.stringify(a)==JSON.stringify(c);

 // ---- startup
 T('startup: Alaprajz panel visible',await p.$eval('.s[data-s="1"]',e=>getComputedStyle(e).display!=='none'));
 T('startup: tools disabled before a plan is loaded',await p.$eval('#pal .pb[data-m="3:l"]',e=>e.disabled));
 T('startup: Export disabled',await p.$eval('.dd .exp',e=>e.disabled));

 // ---- sample + routes
 await menu(1,'.mn.open .smp');await sleep(900);
 let res=await txt('#res');
 T('sample: A routed',/A5,7 m/.test(res),res);T('sample: B routed',/B9,2 m/.test(res),res);T('sample: C flagged',/CNincs innen elérhető kijárat/.test(res),res);
 T('sample: view fitted',await p.evaluate(()=>v.k>0.3&&v.k<3));

 // ---- alternative routes
 const al=await p.evaluate(()=>alts.map(a=>a?{ex:a.ex,len:+(a.len/scalePx).toFixed(1),common:+(a.common/scalePx).toFixed(1)}:null));
 T('alt: A has an alternative to exit 2 (18-32 m)',al[0]&&al[0].ex==1&&al[0].len>18&&al[0].len<32,al);
 T('alt: A common segment is short (1-5 m)',al[0]&&al[0].common>0.5&&al[0].common<5,al);
 T('alt: B has an alternative to exit 1',al[1]&&al[1].ex==0&&al[1].len>18,al);
 T('alt: sealed room C has none',al[2]===null,al);
 T('alt: results list shows the alternative line',/alternatíva: \d+,\d m a 2\. kijáratig/.test(await txt('#res')),await txt('#res'));
 T('alt: no false independence warning in the sample',!/nagyrészt közös/.test(await txt('#res')));
 // both exits on the same side -> dependent alternative must be flagged
 await p.evaluate(()=>{ex=[{x:40,y:340},{x:130,y:345}];st=[{x:700,y:345}];eq=[];solve()});await sleep(2200);
 T('alt: exits side by side -> "nagyrészt közös" warning',/nagyrészt közös/.test(await txt('#res')),await txt('#res'));
 // restore the sample
 await menu(1,'.mn.open .smp');await sleep(900);

 // ---- reachability map
 await p.click('#o_rm');await sleep(200);
 T('reach map: sealed storage room is red',same(await rmPix(195,500),RED),await rmPix(195,500));
 T('reach map: corridor centre is green (2 exits)',same(await rmPix(500,340),GRN),await rmPix(500,340));
 T('reach map: dining room is green',same(await rmPix(850,540),GRN),await rmPix(850,540));
 T('reach map: wall cells are transparent',(await rmPix(40,200))[3]===0,await rmPix(40,200));
 await pal('3:l');await drag([250,296],[250,384]);
 T('reach map: corridor cut -> left part has one exit (amber)',same(await rmPix(100,340),AMB),await rmPix(100,340));
 T('reach map: corridor cut -> right part has one exit (amber)',same(await rmPix(700,340),AMB),await rmPix(700,340));
 T('reach map: storage still red',same(await rmPix(195,500),RED));
 await undo();
 T('reach map: undo restores green',same(await rmPix(100,340),GRN),await rmPix(100,340));
 await p.screenshot({path:'s_reach.png'});
 await p.click('#o_rm');

 // ---- line tool, undo/redo
 T('mode: line tool active',await p.evaluate(()=>step==3&&tool=='l'));
 const e0=await edn();await drag([772,380],[842,380]);
 res=await txt('#res');T('line tool: door sealed, B unreachable',/BNincs innen elérhető kijárat/.test(res),res);
 T('line tool: forced-wall cells added',(await edn())>e0);
 await undo();res=await txt('#res');T('undo (Ctrl+Z): B routed again',/B9,2 m/.test(res),res);
 await p.keyboard.down('Control');await p.keyboard.press('KeyY');await p.keyboard.up('Control');await sleep(450);
 T('redo (Ctrl+Y): B unreachable again',/BNincs innen elérhető kijárat/.test(await txt('#res')));
 await menu(2,'.mn.open #undo');T('undo via menu',/B9,2 m/.test(await txt('#res')));

 // ---- thickness is in real units, independent of the zoom level
 await drag([400,520],[500,520]);const c1=await edn();await undo();
 await p.evaluate(()=>zoom(2.2,CW/2,CH/2));await sleep(150);
 await p.evaluate(()=>{v.x=CW/2-450*v.k;v.y=CH/2-520*v.k;dirty=1});await sleep(100);
 await drag([400,520],[500,520]);const c2=await edn();await undo();
 T('thickness: same world-length line gives ~same wall size at 2.2x zoom',c1>0&&Math.abs(c2-c1)/c1<.2,[c1,c2]);
 T('thickness: label shows centimetres',/cm/.test(await txt('#brv')),await txt('#brv'));
 await p.evaluate(()=>{autoFit=1;fit()});await sleep(150);

 // ---- door tool + configurable door width
 await pal('3:d');await click([350,500]);const d1=await ed2();await undo();
 await p.$eval('#dw',e=>{e.value='1.8';e.dispatchEvent(new Event('input'))});await click([350,500]);const d2=await ed2();await undo();
 await p.$eval('#dw',e=>{e.value='0.9'});
 T('door width: 1.8 m opening is clearly larger than 0.9 m',d1>0&&d2>3*d1,[d1,d2]);
 await click([200,380]);res=await txt('#res');T('door tool: C now has a route',/C\d+,\d m/.test(res),res);
 await undo();T('undo door: C flagged again',/CNincs innen elérhető kijárat/.test(await txt('#res')));

 // ---- markers
 await pal('4:p');T('mode: extinguisher',await p.evaluate(()=>step==4&&etool=='p'));
 const n0=await txt('#nx');await click([420,345]);const n1=await txt('#nx');
 T('marker: extinguisher added (count line lists every category)',/2 poroltó/.test(n1)&&/elsősegély/.test(n1)&&/gyülekezési pont/.test(n1),n1);
 await click([420,345]);T('marker: click again removes it',(await txt('#nx'))===n0);

 // ---- manual-only workflow
 await p.click('#pal .pb[data-m="3:w"]');await p.click('#auto');await sleep(300);
 T('auto off: wall share ~0%',/~0%/.test(await txt('#wpct')),await txt('#wpct'));
 T('auto off + no walls: safety warning',/Nincs megrajzolt fal/.test(await txt('#res')),await txt('#res'));
 await pal('3:l');
 for(const[a,c]of[[[60,420],[340,420]],[[340,420],[340,640]],[[340,640],[60,640]],[[60,640],[60,420]]])await drag(a,c);
 res=await txt('#res');T('manual walls: C inside the drawn box is cut off',/CNincs innen elérhető kijárat/.test(res),res);
 T('manual walls: A outside the box still routed',/A\d+,\d m/.test(res),res);
 T('manual walls: warning gone once walls exist',!/Nincs megrajzolt fal/.test(res));
 await pal('3:d');await click([200,420]);res=await txt('#res');T('manual box + door: C routed',/C\d+,\d m/.test(res),res);

 // ---- export dialog (with alternative route legend), PDF
 await p.click('#auto');await sleep(300);
 await menu(1,'.mn.open .exp');await sleep(400);
 T('export dialog opens with preview',await p.evaluate(()=>!md.hidden&&eimg.src.startsWith('data:image/png')&&eimg.naturalWidth>500));
 await p.screenshot({path:'s_export.png'});
 await p.evaluate(()=>{document.getElementById('appr').checked=true});await p.click('#pdf');await sleep(1500);
 T('PDF save ran without an error toast',!(await p.$eval('#toast',e=>e.classList.contains('err'))),await txt('#toast'));
 T('PDF export is blocked until the approval statement is ticked',await p.evaluate(()=>{document.getElementById('appr').checked=false;let called=0;const o=window.saveFile;window.saveFile=()=>{called++};document.getElementById('pdf').click();window.saveFile=o;document.getElementById('appr').checked=true;return called===0}));
 await p.keyboard.press('Escape');T('Escape closes dialog',await p.evaluate(()=>md.hidden));
 await menu(3,'.mn.open [data-dlg="help"]');T('help opens',await p.evaluate(()=>!help.hidden));
 await p.click('#help [data-close]');T('help closes',await p.evaluate(()=>help.hidden));

 // ---- project round-trip, reload restore, resize
 const rt=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(projectData()));const before=[ex.length,st.length,eq.length,edn_(),$('#auto').checked,br];
  function edn_(){return ed.reduce((q,x)=>q+(x?1:0),0)}ex=[];st=[];eq=[];ed.fill(0);return applyProject(o).then(()=>[before,[ex.length,st.length,eq.length,edn_(),$('#auto').checked,br]])});
 T('project round-trip identical',JSON.stringify(rt[0])===JSON.stringify(rt[1]),rt);
 await sleep(1200);await p.reload({waitUntil:'load'});await sleep(1000);
 T('reload: session restored',await p.evaluate(()=>!!src&&st.length>0));
 T('reload: view fitted (not blank)',await p.evaluate(()=>v.k>0.3&&v.k<3),await p.evaluate(()=>v.k));
 await p.evaluate(()=>{autoFit=1});const k0=await p.evaluate(()=>v.k);await p.setViewport({width:900,height:700});await sleep(500);
 T('resize: view re-fitted',(await p.evaluate(()=>v.k))!==k0);await p.setViewport({width:1280,height:800});await sleep(300);

 // ---- DXF + calibration by hand on an image
 await p.evaluate(()=>{localStorage.clear()});
 await(await p.$('#fd')).uploadFile('/home/claude/harness/test.dxf');await sleep(900);
 T('DXF: scale 50 px/m taken from the file',await p.evaluate(()=>Math.abs(scalePx-50)<1.5),await p.evaluate(()=>scalePx));
 await pal('4:x');await click([420,180]);await pal('5');await click([200,190]);await sleep(500);
 res=await txt('#res');const mm=res.match(/A(\d+),(\d) m a 1\. kijáratig/);const metres=mm?+(mm[1]+'.'+mm[2]):0;
 T('DXF: route length in real metres (about 4.4 m)',metres>4&&metres<5.2,res);
 await p.evaluate(()=>{localStorage.clear()});
 await(await p.$('#f')).uploadFile('/home/claude/harness/plan.png');await sleep(900);
 T('image: plan loaded, walls found',await p.evaluate(()=>!!src&&step==2)&&/Fal: ~[1-9]/.test(await txt('#wpct')),await txt('#wpct'));
 await click([100,100]);await click([400,100]);await p.$eval('#len',e=>{e.value='6'});await p.focus('#len');await p.keyboard.press('Enter');await sleep(300);
 T('calibration: Enter confirms, 300 px / 6 m = 50 px/m',await p.evaluate(()=>Math.abs(scalePx-50)<1),await p.evaluate(()=>scalePx));

 // ---- performance on a large plan
 const perf=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=2400;c.height=1700;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,2400,1700);g.fillStyle='#111';
  for(let x=100;x<2400;x+=400)g.fillRect(x,100,14,1500);for(let y=100;y<1700;y+=350)g.fillRect(100,y,2200,14);
  setAuto(true);init(c);scalePx=60;ex=[{x:60,y:60},{x:2340,y:1640}];st=[{x:300,y:300},{x:1500,y:900}];
  let t0=performance.now();solve();const ts=performance.now()-t0;t0=performance.now();const a=altFor(0);const ta=performance.now()-t0;
  return{grid:GW+'x'+GH,solveMs:Math.round(ts),altMs:Math.round(ta),alt:!!a}});
 console.log('perf',JSON.stringify(perf));
 T('perf: full recompute on a 2400x1700 plan under 3 s',perf.solveMs<3000,perf);
 T('perf: one alternative route under 2 s',perf.altMs<2000,perf);

 console.log('\nerrors:',JSON.stringify(errs));console.log(`${ok} passed, ${bad} failed`);await b.close();process.exit(bad||errs.length?1:0);
})().catch(e=>{console.log('FAIL',e.stack.slice(0,800));process.exit(1)});
