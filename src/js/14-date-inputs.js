/* ===================== خانات التاريخ: تظهر DD-MM-YYYY مهما كانت لغة الجهاز ===================== */
/* الخانة نفسها بتفضل خانة تاريخ عادية (والتقويم بيفتح زي ما هو)، بس الرقم المكتوب جواها بيتعرض بصيغتنا */
(function(){let ok=false;try{ok=CSS.supports('selector(::-webkit-datetime-edit)')}catch(e){}if(!ok)return;
 document.documentElement.classList.add('dfx');
 const VD=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');
 const ro=typeof ResizeObserver==='function'?new ResizeObserver(es=>es.forEach(e=>place(e.target))):null;
 function place(i){const o=i._dov;if(!o)return;if(!i.isConnected||!i.offsetWidth){o.style.display='none';return}
  const cs=getComputedStyle(i),rtlIn=cs.direction==='rtl';o.style.display='';
  o.style.left=i.offsetLeft+'px';o.style.top=i.offsetTop+'px';o.style.width=i.offsetWidth+'px';o.style.height=i.offsetHeight+'px';
  o.style.fontSize=cs.fontSize;o.style.fontFamily=cs.fontFamily;o.style.fontWeight=cs.fontWeight;o.style.color=cs.color;
  const pl=parseFloat(cs.paddingLeft)+parseFloat(cs.borderLeftWidth),pr=parseFloat(cs.paddingRight)+parseFloat(cs.borderRightWidth);
  o.style.paddingLeft=(pl+(rtlIn?26:0))+'px';o.style.paddingRight=(pr+(rtlIn?0:26))+'px';
  const ta=cs.textAlign;o.style.justifyContent=ta==='center'?'center':(ta==='left'||(ta==='start'&&!rtlIn)||(ta==='end'&&rtlIn))?'flex-start':'flex-end'}
 function paint(i){const o=i._dov;if(!o)return;const v=VD.get.call(i);const t=fmtDateRaw(v);o.textContent=t||'يوم-شهر-سنة';o.classList.toggle('ph',!t);place(i)}
 function hook(i){if(i._dov||i.type!=='date')return;const par=i.parentElement;if(par&&getComputedStyle(par).position==='static')par.style.position='relative';const o=document.createElement('span');o.className='dfov';o.setAttribute('aria-hidden','true');i._dov=o;i.after(o);
  Object.defineProperty(i,'value',{configurable:true,get(){return VD.get.call(this)},set(v){VD.set.call(this,v);paint(this)}});
  i.addEventListener('input',()=>paint(i));i.addEventListener('change',()=>paint(i));
  i.addEventListener('click',()=>{try{if(!i.disabled&&!i.readOnly)i.showPicker()}catch(e){}});
  if(ro)ro.observe(i);paint(i)}
 const scan=root=>{if(root.matches&&root.matches('input[type=date]'))hook(root);if(root.querySelectorAll)root.querySelectorAll('input[type=date]').forEach(hook)};
 scan(document.body);
 new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)scan(n)}))).observe(document.body,{childList:true,subtree:true});
 addEventListener('resize',()=>document.querySelectorAll('input[type=date]').forEach(i=>{if(i._dov)place(i)}))})();
/* ☁ الدرايف: أول ما التطبيق يفتح، وكل 10 دقايق وهو مفتوح، ولما ترجعله */
(function(){const a=document.querySelector('.asaslogo'),c=$('crLogo');if(a&&c)c.src=a.getAttribute('src')})();
(function(){const l=$('lvDrive');if(l)l.onclick=()=>{if(!SYNC_URL){toast('اربط المزامنة الأول من الإعدادات','bad');return}try{localStorage.setItem('secpc:lvsrc','drive')}catch(e){}xlDriveCheck(true,'lv')}})();
(function(){const b=$('xlDrive');if(b)b.onclick=()=>{if(!SYNC_URL){toast('اربط المزامنة الأول من الإعدادات','bad');return}xlDriveCheck(true)};
 setTimeout(()=>xlDriveCheck(false),4000);setInterval(()=>{if(document.visibilityState==='visible')xlDriveCheck(false)},60e3);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')xlDriveCheck(false)});addEventListener('online',()=>xlDriveCheck(false))})();
/* لما نموذج يتصدّر (Excel أو PDF) مرحلة «النماذج» في المسار بتتعلّم لوحدها */
function pipeFormsDone(ests){try{[...new Set((ests||[]).map(e=>String(e||'').trim()).filter(Boolean))].forEach(e=>{const o=pipeFor(e);if(o&&o.raw&&o.raw.forms)return;pipeMark(e,'forms',true)})}catch(e){}}
function pipeFormsMV(){try{if(approved)pipeFormsDone([approved[cols().estimate]])}catch(e){}}
function pipeFormsLV(){try{pipeFormsDone((lvForms||[]).map(f=>lvCur(f).est))}catch(e){}}
$('ppBtn').onclick=()=>ppOpen();$('wkBtn').onclick=()=>wkOpen();
/* الشريط بتاع المقايسة يفضل ظاهر فوق وانت بتنزل (من غير ما نغيّر سلوك باقي الصفحة) */
(function(){const bar=$('curBar');if(!bar)return;const ph=document.createElement('div');ph.id='curBarPh';bar.before(ph);let raf=0;
 const upd=()=>{raf=0;if(bar.classList.contains('hidden')||document.body.classList.contains('focusmode')){if(bar.classList.contains('pin'))bar.classList.remove('pin');ph.style.height='0px';return}
  const pin=ph.getBoundingClientRect().top<0;if(pin!==bar.classList.contains('pin'))bar.classList.toggle('pin',pin);ph.style.height=pin?bar.offsetHeight+'px':'0px'};
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);
 try{new MutationObserver(()=>{if(!raf)raf=requestAnimationFrame(upd)}).observe(bar,{attributes:true,attributeFilter:['class']})}catch(e){}upd()})();

/* فتح كليشة مقايسة من جدول الأسبوع */
function clxOpen(d){['gsModal','ppModal','tdModal','wkModal'].forEach(i=>{const x=$(i);if(x)x.classList.add('hidden')});try{edModal('edcard',false);edModal('lvrEd',false)}catch(e){}let row=xlRow(d.est,d.branch);
 if(!row){row={};const vals={estimate:d.est,branch:d.branch,station:d.station,region:d.region,consultant:d.consultant};   /* الملف مش مرفوع أو المقايسة مش فيه */
  MAN_F.forEach(([k,,canon])=>{if(vals[k]==null||vals[k]==='')return;let name=cols()[k];if(!name){name=canon;if(!headers.includes(name))headers.push(name)}row[name]=vals[k]});row.__manual=true}
 $('wkModal').classList.add('hidden');chosen=row;$('approve').disabled=false;$('approve').click();
 ['date','time','desc','coords','link','notice','phone','consultant'].forEach(k=>{if(d[k]){M[k]=d[k];EDITED[k]=true}});if(d.region){M.district=d.region;EDITED.district=true}if(d.coords&&!d.link&&!EDITED.link)M.link=buildLink('',d.coords);M.phone=phFor(M.consultant,d.phone);if(M.phone!==(d.phone||''))delete EDITED.phone;try{mgSave()}catch(e){}
 CLX.key=d.key;renderMsg(true);setTab('msg');setTimeout(()=>{const m=$('mfields');if(m)m.scrollIntoView({behavior:'smooth',block:'start'})},150)}
/* جدول الأسبوع PDF (A4 بالعرض، نفس ترتيب وألوان الإكسيل) */
async function wkPdf(){const rows=wkRows();if(!rows.length)return;const [a,b]=wkRange();progStart('جدول الأسبوع PDF');
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-30000px;top:0;direction:ltr;font-family:Cairo,Tahoma,Arial,sans-serif';document.body.append(host);
 const PW=1123,PH=794,H=['اليوم','التاريخ','موعد الفحص','رقم الأساس','رقم المقايسة','رقم المحطة','المنطقة','الأستشاري','وصف الفحص'],W=[80,92,88,96,104,84,118,118,0];
 const lg=document.querySelector('.asaslogo'),sl=document.querySelector('.seclogo');
 const page=(chunk,pn,pt)=>{const pg=document.createElement('div');pg.style.cssText='width:'+PW+'px;height:'+PH+'px;box-sizing:border-box;padding:26px 30px 20px;background:#fff;color:#1b2a3a;display:flex;flex-direction:column;font-family:Cairo,Tahoma,Arial,sans-serif';
  const hd=document.createElement('div');hd.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:16px;border-bottom:3px solid #1f3a68;padding-bottom:10px;margin-bottom:14px';
  const im=(el,h)=>{const i=document.createElement('img');if(el)i.src=el.src;i.style.cssText='height:'+h+'px;width:auto;max-width:170px;object-fit:contain';return i};
  const mid=document.createElement('div');mid.style.cssText='text-align:center;flex:1';mid.innerHTML='<div style="font-size:22px;font-weight:800;color:#1f3a68">الجدول الأسبوعي لاختبارات ما قبل التشغيل</div><div style="font-size:15px;margin-top:2px"></div><div style="font-size:12.5px;color:#5b6b7c"></div>';
  mid.children[1].textContent='من السبت '+fmtDate(a)+' إلى الخميس '+fmtDate(b);mid.children[2].textContent='شركة الأساس العريض للمقاولات - الخرج';
  hd.append(sl?im(sl,54):document.createElement('span'),mid,lg?im(lg,54):document.createElement('span'));pg.append(hd);
  const t=document.createElement('table');t.style.cssText='width:100%;border-collapse:collapse;table-layout:fixed;font-size:13px';
  const cg=document.createElement('colgroup');W.forEach(w=>{const c=document.createElement('col');if(w)c.style.width=w+'px';cg.append(c)});t.append(cg);
  const tr0=document.createElement('tr');H.forEach(h=>{const th=document.createElement('th');th.textContent=h;th.style.cssText='background:#1f3a68;color:#fff;padding:8px 6px;border:1px solid #b8c2d1;font-weight:700;text-align:center';tr0.append(th)});t.append(tr0);
  let gi=0;while(gi<chunk.length){let gj=gi;while(gj+1<chunk.length&&chunk[gj+1].date===chunk[gi].date)gj++;
   for(let k=gi;k<=gj;k++){const d=chunk[k],di=new Date(d.date+'T00:00').getDay(),bg='#'+WK_COL[di],tr=document.createElement('tr');
    const cell=(v,al,rs)=>{const td=document.createElement('td');td.textContent=v||'';td.style.cssText='background:'+bg+';border:1px solid #b8c2d1;padding:6px 6px;text-align:'+(al||'center')+';vertical-align:middle;word-break:break-word'+(al==='right'?';direction:rtl':'');if(rs>1)td.rowSpan=rs;tr.append(td);return td};
    if(k===gi){cell(WK_DAYS[di],0,gj-gi+1).style.fontWeight='800';cell(fmtDate(d.date),0,gj-gi+1).style.fontWeight='700'}
    cell(fmtTime(d.time));cell(d.branch);cell(d.est).style.fontWeight='700';cell(d.station);cell(d.region);cell(d.consultant);cell(d.desc,'right');t.append(tr)}gi=gj+1}
  pg.append(t);const ft=document.createElement('div');ft.style.cssText='margin-top:auto;display:flex;justify-content:space-between;font-size:11.5px;color:#7a8796;padding-top:8px';
  const f1=document.createElement('span');f1.textContent=rows.length+' مقايسة في '+new Set(rows.map(r=>r.date)).size+' يوم';const f2=document.createElement('span');f2.textContent='صفحة '+pn+' من '+pt+' · اتعمل '+fmtDate(ymd(new Date()));ft.append(f2,f1);pg.append(ft);return pg};
 try{progSet(10,'بيقسّم الصفحات…');
  /* قياس: نحط الصفوف واحد ورا التاني لحد ما الصفحة تتملى */
  const chunks=[];let cur=[];const fits=list=>{host.replaceChildren(page(list,1,1));const pg=host.firstChild,t=pg.querySelector('table'),ft=pg.lastChild;return t.offsetTop+t.offsetHeight<=ft.offsetTop-4};
  rows.forEach(r=>{cur.push(r);if(cur.length>1&&!fits(cur)){cur.pop();chunks.push(cur);cur=[r]}});if(cur.length)chunks.push(cur);
  const pages=[];for(let i=0;i<chunks.length;i++){progSet(20+70*i/chunks.length,'بيرسم صفحة '+(i+1)+' من '+chunks.length+'…');host.replaceChildren(page(chunks[i],i+1,chunks.length));
   await Promise.all([...host.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):0));
   const cv=await domToCanvas(host.firstChild,2);pages.push({w:842,h:595,ops:[{img:{bytes:dataUrlBytes(cv.toDataURL('image/jpeg',0.9)),iw:cv.width,ih:cv.height},x:0,y:0,w:842,h:595}]});cv.width=cv.height=1}
  const fn='جدول-الأسبوع-'+fmtDateRaw(a)+'.pdf';saveBlob(buildPdf(pages),fn);progEnd(true,'✔ اتحمّل '+fn);toast('✔ اتحمّل جدول الأسبوع PDF ('+pages.length+' صفحة)')}
 catch(e){console.error(e);progEnd(false,'⚠ تعذر عمل PDF: '+(e.message||e))}finally{host.remove()}}
$('wkXlsx').onclick=wkXlsx;$('wkPdf').onclick=wkPdf;$('wkClose').onclick=()=>$('wkModal').classList.add('hidden');$('wkModal').onclick=e=>{if(e.target.id==='wkModal')$('wkModal').classList.add('hidden')};
['wkOpenMsg','wkOpenMain'].forEach(i=>{const b=$(i);if(b)b.onclick=wkOpen});
$('clxAdd').onclick=()=>clxSave();
$('clxAddDay').onclick=()=>{const est=String(M.reqNo||'').trim();if(!est)return;const E=clxEntries(est),cur=E.find(x=>x.key===clxCurKey());
 const base=[cur&&cur.date,M.date,...E.map(x=>x.date)].filter(Boolean).sort().pop()||'';let nd=clxNextDay(base>ymd(new Date())?base:ymd(new Date()));while(E.some(x=>x.date===nd))nd=clxNextDay(nd);
 M.date=nd;EDITED.date=true;const i=document.querySelector('#mfields .mf[data-k=date] input');if(i)i.value=nd;paintMsg();clxSave(false,'new')};
['mcopy','mwa'].forEach(i=>$(i).addEventListener('click',()=>clxSave()));
setIc('#wkOpenMain','chart','جدول الأسبوع');

var clxT=null;function clxAuto(){clxT=null;if(!approved)return;if(clxCurKey())clxSave(true);else{const d=clxData();if(d.est&&clxEntries(d.est).length)clxSyncEst(d,null)}}
/* لو خرجت من الكليشة قبل ما الحفظ التلقائي يشتغل، احفظ الأول */
function clxFlush(){if(clxT){clearTimeout(clxT);clxAuto()}}
$('mfields').addEventListener('input',()=>{clearTimeout(clxT);clxT=setTimeout(clxAuto,800)});

/* ---------- صور جاية من «مشاركة» في الاستوديو ---------- */
(async function(){const q=new URLSearchParams(location.search);if(!q.has('shared')||!('caches' in window))return;
 try{history.replaceState(null,'',location.pathname)}catch(e){}
 try{const c=await caches.open('share-inbox'),ks=await c.keys();let n=0;
  for(const k of ks){const r=await c.match(k);if(r){const b=await r.blob();const d=await phShrink(new File([b],'shared.jpg',{type:b.type||'image/jpeg'}));if(d){photos.push(d);n++}}await c.delete(k)}
  window.PH_KEEP=n>0;phUpdate();setTab('lv');const fb=document.querySelector('[data-lvt=form]');if(fb)fb.click();
  toast(n?'🖼 اتضافت '+n+' صورة من الاستوديو لنموذج LV':'⚠ ما وصلتش صور',n?'ok':'bad');
  if(n&&!lvForms.length)setTimeout(()=>toast('اختار المقايسة أو اعمل نموذج يدوي — الصور هتفضل موجودة'),2800)}catch(e){toast('⚠ تعذر استلام الصور','bad')}})();
