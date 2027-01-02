/* ================= الحركة والاهتزاز ================= */
function applyMotion(){document.documentElement.classList.toggle('nomotion',!MOTION);const a=$('optMotion'),b=$('optHaptic');if(a)a.checked=MOTION;if(b)b.checked=HAPTIC}
function hap(ms){if(HAPTIC&&navigator.vibrate)try{navigator.vibrate(ms||12)}catch(e){}}
$('optMotion').onchange=e=>{MOTION=e.target.checked;try{localStorage.setItem('secpc:motion',MOTION?'1':'0')}catch(x){}applyMotion();if(MOTION)okAnim()};
$('optHaptic').onchange=e=>{HAPTIC=e.target.checked;try{localStorage.setItem('secpc:haptic',HAPTIC?'1':'0')}catch(x){}if(HAPTIC)hap(30)};
applyMotion();
/* 1) علامة ✔ بتترسم */
function okAnim(){if(!MOTION)return;const d=document.createElement('div');d.className='okanim';d.innerHTML='<svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27l7.5 7.5L38 18"/></svg>';document.body.append(d);setTimeout(()=>d.classList.add('out'),750);setTimeout(()=>d.remove(),1100)}
/* 3) شريط التقدّم وقت التصدير */
function progStart(title){let p=$('progBox');if(!p){p=document.createElement('div');p.id='progBox';p.className='progbox';p.innerHTML='<div class="pg-t"></div><div class="pg-bar"><i></i></div><div class="pg-s"></div>';document.body.append(p)}
 p.querySelector('.pg-t').textContent=title;p.classList.remove('done','fail');p.classList.add('show');progSet(4,'بيبدأ…')}
function progSet(pct,label){const p=$('progBox');if(!p)return;p.querySelector('.pg-bar i').style.width=Math.max(0,Math.min(100,pct))+'%';if(label)p.querySelector('.pg-s').textContent=label}
function progEnd(ok,label){const p=$('progBox');if(!p)return;if(ok!==false){progSet(100,label||'✔ جاهز');p.classList.add('done')}else{p.classList.add('fail');p.querySelector('.pg-s').textContent=label||'⚠ حصلت مشكلة'}setTimeout(()=>p.classList.remove('show'),ok===false?2500:1200)}
/* 4) المزامنة بتلف */
/* 5) انتقال ناعم بين التبويبات */
function tabAnim(els,dir){if(!MOTION)return;els.forEach(el=>{if(!el)return;el.classList.remove('tin-a','tin-b');void el.offsetWidth;el.classList.add(dir>0?'tin-a':'tin-b')})}
document.querySelectorAll('.lvsubtabs button').forEach(b=>b.addEventListener('click',()=>tabAnim([$(b.dataset.lvt==='reg'?'lvRegPane':'lvFormPane')],b.dataset.lvt==='reg'?1:-1)));
/* 6) نافذة التعديل تطلع من تحت + سحبها لتحت يقفلها */
document.querySelectorAll('.edmodal>.card').forEach(card=>{const h=document.createElement('div');h.className='sheethandle';h.innerHTML='<i></i>';card.prepend(h);
 let y0=null,dy=0;const id=card.id;
 h.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;dy=0;card.style.transition='none'},{passive:true});
 h.addEventListener('touchmove',e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);card.style.transform='translateY('+dy+'px)'},{passive:true});
 h.addEventListener('touchend',()=>{card.style.transition='';card.style.transform='';if(dy>110)edModal(id,false);y0=null;dy=0})});
/* 7) اسحب لتحت للتحديث */
(function(){const ptr=document.createElement('div');ptr.className='ptr';ptr.innerHTML=ic('swap',20);document.body.append(ptr);let y0=null,x0=0,d=0,dx=0;
 const ok=()=>innerWidth<=700&&SYNC_URL&&!document.body.classList.contains('modalopen')&&(tab==='log'||(tab==='lv'&&!$('lvRegPane').classList.contains('hidden')))&&scrollY<=0;
 addEventListener('touchstart',e=>{y0=ok()?e.touches[0].clientY:null;x0=y0==null?0:e.touches[0].clientX;d=0;dx=0},{passive:true});
 addEventListener('touchmove',e=>{if(y0==null)return;d=e.touches[0].clientY-y0;dx=Math.abs(e.touches[0].clientX-x0);/* v87: السحب الجانبي في الجدول أو أي سكرول مش تحديث */if(scrollY>0||(dx>10&&dx>Math.abs(d))){y0=null;ptr.style.opacity=0;ptr.style.transform='';return}if(d<=0){ptr.style.opacity=0;return}const k=Math.min(d,130);ptr.style.opacity=Math.min(1,k/80);ptr.style.transform='translate(-50%,'+(k*.55)+'px) rotate('+(k*3)+'deg)'},{passive:true});
 addEventListener('touchend',()=>{if(y0==null)return;y0=null;if(d>140&&dx<40){ptr.classList.add('spin');ptr.style.transform='translate(-50%,46px)';hap(15);syncPull();const w=setInterval(()=>{if(!syncBusy){clearInterval(w);ptr.classList.remove('spin');ptr.style.opacity=0;ptr.style.transform=''}},250)}else{ptr.style.opacity=0;ptr.style.transform=''}})})();
/* 12) اهتزاز عند العلامات والحذف */
document.addEventListener('click',e=>{if(e.target.closest('#lvPaper div[title],.fl-okb button,.eqchip'))hap(10)},true);
/* 8) الأرقام بتعدّ */
var DASH_LAST={};
function countTo(el,to,key){const from=DASH_LAST[key]!=null?DASH_LAST[key]:0;DASH_LAST[key]=to;if(!MOTION||from===to){el.textContent=to;return}
 const t0=performance.now(),dur=650;const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=Math.round(from+(to-from)*e);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
function ringEl(pct,key,label){const w=document.createElement('div');w.className='ringtile';const r=34,c=2*Math.PI*r;
 w.innerHTML='<svg viewBox="0 0 80 80"><circle class="rg-bg" cx="40" cy="40" r="'+r+'"/><circle class="rg-fg" cx="40" cy="40" r="'+r+'" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+c.toFixed(1)+'"/></svg><div><b></b><span></span></div>';
 const fg=w.querySelector('.rg-fg'),prev=DASH_LAST[key+'%']!=null?DASH_LAST[key+'%']:0;fg.style.stroke='hsl('+Math.round(pct*1.25)+',70%,45%)';
 if(MOTION){fg.style.strokeDashoffset=(c*(1-prev/100)).toFixed(1);requestAnimationFrame(()=>requestAnimationFrame(()=>fg.style.strokeDashoffset=(c*(1-pct/100)).toFixed(1)))}else fg.style.strokeDashoffset=(c*(1-pct/100)).toFixed(1);
 const b=w.querySelector('b');w.querySelector('span').textContent=label;const pfx=key+'%';const from=DASH_LAST[pfx]||0;DASH_LAST[pfx]=pct;
 if(!MOTION)b.textContent=pct+'%';else{const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/800);b.textContent=Math.round(from+(pct-from)*(1-Math.pow(1-k,3)))+'%';if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}return w}
function dashFx(box){if(!box)return;box.querySelectorAll('.tile').forEach(t=>{const b=t.querySelector('b'),n=+b.textContent;countTo(b,n,box.id+'|'+t.querySelector('span').textContent)})}
/* 9) شريط تقدّم على كل كارت */
function progOf(eq,okKeys,r){const req=Object.keys(eq||{}).filter(k=>eq[k]),dn=req.filter(k=>eq[k]==='done').length,ok=okKeys.filter(k=>r[k]==='OK').length;return {d:dn+ok,t:req.length+okKeys.length}}
function cardBar(c,p,i){const pct=p.t?Math.round(p.d*100/p.t):0;const w=document.createElement('div');w.className='rc-p';w.innerHTML='<div class="rc-pb"><i></i></div><small>'+p.d+' من '+p.t+'</small>';const b=w.querySelector('i');b.style.background='hsl('+Math.round(pct*1.25)+',70%,45%)';
  if(MOTION){b.style.width='0';c.style.animationDelay=Math.min(i,12)*35+'ms';c.classList.add('rc-in');setTimeout(()=>b.style.width=pct+'%',60+Math.min(i,12)*35)}else b.style.width=pct+'%';c.append(w)}


/* ---------- بحث شامل ---------- */
/* ملاحظة السجل تحت نتيجة البحث */
function noteOf(est){const l=est&&regFind(est),v=est&&lvrFind(est);return String((l&&l.note)||(v&&v.note)||'').trim()}
function noteEl(t){t=String(t||'').trim();if(!t)return null;const d=document.createElement('div');d.className='resnote';d.textContent='📝 '+t;d.title=t;return d}
function gsRender(){const q=$('gsQ').value,box=$('gsRes');box.replaceChildren();if(!norm(q))return;
 const grp=(title,items,mk)=>{if(!items.length)return;const h=document.createElement('div');h.className='gsgrp';h.textContent=title+' ('+items.length+')';box.append(h);const w=document.createElement('div');w.className='lgres';items.slice(0,12).forEach(x=>w.append(mk(x)));box.append(w)};
 const ppShown=new Set(),row=(a,b,c,badgeEl,fn,note)=>{const d=document.createElement('div');d.className='res';d.innerHTML='<span><small>المقايسة</small></span><span><small>الكود الداخلي</small></span><span><small>تفاصيل</small></span>';d.children[0].append(a||'—');if(badgeEl)d.children[0].append(badgeEl);d.children[1].append(b||'—');d.children[2].append(c||'');{const ne=!ppShown.has(eqKey(a))&&noteEl(note);if(ne)d.append(ne)}d.onclick=()=>{$('gsModal').classList.add('hidden');fn()};return d};
 const bd=(ok,t)=>{const s=document.createElement('span');s.className='bdg bl '+(ok?'ok':'bad');s.textContent=t;return s};
 try{const pl=ppList().filter(o=>matchVals([o.est,o.branch,o.station,o.region],q));if(pl.length){PP.hl='';const h=document.createElement('div');h.className='gsgrp';h.textContent='🧭 مسار المقايسة ('+pl.length+')';box.append(h);
  const w=document.createElement('div');w.className='pplist gspp';pl.slice(0,4).forEach(o=>{ppShown.add(o.k);w.append(ppRow(o))});box.append(w);
  if(pl.length>4){const b=document.createElement('button');b.type='button';b.className='ghost sm';b.textContent='🧭 اعرض الكل في المسار ('+pl.length+')';b.onclick=()=>{$('gsModal').classList.add('hidden');ppOpen({q,f:'all'})};box.append(b)}}}catch(e){}
 grp('سجل الأصول MV',Object.values(LOG).filter(l=>matchVals([l.est,l.branch,l.station,l.region],q)),l=>{const st=recStatus(l);return row(l.est,l.branch,[wtOf(l.est,l),l.station&&'محطة '+l.station,l.region,fmtDate(l.date)||l.date].filter(Boolean).join(' · '),bd(st.complete,st.complete?'✔ تم الانتهاء':'⚠ ناقصة'),()=>{setTab('log');openEditor(l,'edit')},l.note)});
 grp('سجل LV',Object.values(LVREG).filter(r=>matchVals([r.est,r.branch,r.station],q)),r=>{const st=lvrStatus(r);return row(r.est,r.branch,[wtOf(r.est,r),r.station&&'محطة '+r.station,r.region].filter(Boolean).join(' · '),bd(st.complete,st.complete?'✔ مكتمل':'⚠ ناقص'),()=>{setTab('lv');document.querySelector('[data-lvt=reg]').click();lvrOpen(r,'edit')},r.note)});
 grp('النماذج المحفوظة',Object.values(SVL).filter(x=>x.kind!=='clx'&&x.kind!=='cfg'&&x.kind!=='pipe'&&matchVals([x.est,x.branch,x.station],q)),x=>row(x.est,x.branch,(wtOf(x.est)?wtOf(x.est)+' · ':'')+(x.label||'')+' · '+(x.savedAt||''),null,()=>svOpenItem(x)));
 if(!box.children.length){const d=document.createElement('div');d.className='res none';d.textContent='لا توجد نتائج';box.append(d)}
 gsAddBox(box,q)}
/* لو المقايسة (أو الكود الداخلي) مش في السجل → زرار إضافة لـ MV أو LV */
function gsAddBox(box,q){const v=String(q||'').trim();if(v.length<3)return;const isEst=/^\d{6,}$/.test(v.replace(/\s/g,'')),val=isEst?v.replace(/\s/g,''):v,f=isEst?'est':'branch',n=norm(val);
 const inMv=Object.values(LOG).some(l=>norm(l[f])===n),inLv=Object.values(LVREG).some(r=>norm(r[f])===n);if(inMv&&inLv)return;
 const w=document.createElement('div');w.className='gsadd';const t=document.createElement('div');t.textContent=(isEst?'المقايسة ':'الكود الداخلي ')+val+(isEst?' مش موجودة':' مش موجود')+(inMv?' في سجل LV':inLv?' في سجل MV':' في السجلات')+' — تضيفه؟';w.append(t);
 const bt=document.createElement('div');bt.className='gsaddb';const mk=(lbl,fn)=>{const b=document.createElement('button');b.type='button';b.className='sm';b.textContent=lbl;b.onclick=()=>{$('gsModal').classList.add('hidden');fn()};bt.append(b)};
 if(!inMv)mk('＋ أضف لسجل الأصول MV',()=>{setTab('log');newEditor();ED.rec[f]=val;renderEditor();edModal('edcard',true);aLookup(f)});
 if(!inLv)mk('＋ أضف لسجل LV',()=>{setTab('lv');const t=document.querySelector('[data-lvt=reg]');if(t)t.click();lvrNew();LVE.rec[f]=val;lvrRenderEd();edModal('lvrEd',true);lvrLookup(f)});
 w.append(bt);box.append(w)}
$('gsBtn').onclick=()=>{$('gsModal').classList.remove('hidden');$('gsQ').value='';gsRender();setTimeout(()=>$('gsQ').focus(),50);if(SYNC_URL)syncPull()};
$('gsQ').oninput=gsRender;$('gsClose').onclick=()=>$('gsModal').classList.add('hidden');/* v87: شاشة البحث بتتقفل من ✕ بس، مش لما تدوس براها */
/* ---------- تنبيه النسخة الجديدة ---------- */
(function(){if(!('serviceWorker' in navigator)||!/^https?:$/.test(location.protocol))return;
 const had=!!navigator.serviceWorker.controller;let shown=false;
 const show=()=>{if(shown||!had)return;shown=true;const b=document.createElement('div');b.className='updbar';b.append('✨ فيه نسخة جديدة من الأداة');const x=document.createElement('button');x.type='button';x.textContent='تحديث دلوقتي';x.onclick=()=>location.reload();b.append(x);document.body.append(b)};
 navigator.serviceWorker.addEventListener('controllerchange',show);
 const chk=()=>navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{});
 setInterval(chk,30*60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk()})})();
/* شاشة البدء: بتقفل مرة واحدة لما الشعار يخلص رسم والأداة تبقى جاهزة تحتها، وبحد أقصى 4 ثواني */
(function(){const D=document.documentElement,sp=$('splash');if(!sp)return;if(!D.classList.contains('standalone')){sp.remove();return}
 const w=n=>new Promise(r=>setTimeout(r,n)),idle=()=>new Promise(r=>window.requestIdleCallback?requestIdleCallback(r,{timeout:900}):setTimeout(r,120));
 const anim=D.classList.contains('nomotion')?w(700):Promise.all((sp.getAnimations?sp.getAnimations({subtree:true}):[]).map(a=>a.finished.catch(()=>{}))).then(()=>w(250));
 const ready=w(0).then(idle);
 Promise.race([Promise.all([anim,ready]),w(4000)]).then(()=>{D.classList.add('booted');sp.classList.add('out');setTimeout(()=>sp.remove(),450)})})();
/* ---------- تحميل PDF مباشر (النموذج بالعرض + الصور بالطول) — بيتعمل جوه الأداة من غير نافذة طباعة ---------- */
const RAST_PROPS=['display','position','left','top','right','bottom','width','height','min-width','min-height','max-width','max-height','margin-top','margin-right','margin-bottom','margin-left','padding-top','padding-right','padding-bottom','padding-left','border-top-width','border-right-width','border-bottom-width','border-left-width','border-top-style','border-right-style','border-bottom-style','border-left-style','border-top-color','border-right-color','border-bottom-color','border-left-color','border-top-left-radius','border-top-right-radius','border-bottom-left-radius','border-bottom-right-radius','border-collapse','border-spacing','table-layout','background-color','color','font-family','font-size','font-weight','font-style','line-height','text-align','vertical-align','white-space','word-break','overflow-wrap','overflow','box-sizing','z-index','text-decoration-line','letter-spacing','direction','unicode-bidi','align-items','justify-content','flex-direction','object-fit','opacity','transform','transform-origin','text-indent','visibility'];
function rastInline(src,dst){const cs=getComputedStyle(src);let t='';RAST_PROPS.forEach(p=>{const v=cs.getPropertyValue(p);if(v!=='')t+=p+':'+v+';'});dst.setAttribute('style',t);dst.removeAttribute('class');
 for(let i=0;i<src.children.length;i++)rastInline(src.children[i],dst.children[i])}
async function domToCanvas(node,scale){
 const w=Math.ceil(node.scrollWidth),h=Math.ceil(node.scrollHeight),cl=node.cloneNode(true);rastInline(node,cl);
 const si=node.querySelectorAll('img'),ci=cl.querySelectorAll('img');si.forEach((im,i)=>{const s=im.getAttribute('src')||'';if(!s||s.startsWith('data:')||!im.naturalWidth||!ci[i])return;try{const k=/\.svg(\?|$)/i.test(s)?4:1,c=document.createElement('canvas');c.width=im.naturalWidth*k;c.height=im.naturalHeight*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);ci[i].setAttribute('src',c.toDataURL('image/png'))}catch(e){}});cl.style.margin='0';cl.style.position='relative';cl.style.left='0';cl.style.top='0';
 const xml=new XMLSerializer().serializeToString(cl);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><foreignObject x="0" y="0" width="'+w+'" height="'+h+'">'+xml+'</foreignObject></svg>';
 const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();
 const c=document.createElement('canvas');c.width=Math.round(w*scale);c.height=Math.round(h*scale);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);return c}
function dataUrlBytes(u){const b=atob(u.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
function imgSize(u){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res([i.naturalWidth,i.naturalHeight]);i.onerror=rej;i.src=u})}
function buildPdf(pages){ // pages: [{w,h,ops:[{img:{bytes,iw,ih}|null,x,y,w,h,rect}]}]
 const enc=new TextEncoder(),parts=[],offs=[];let len=0;
 const put=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
 put(new Uint8Array([37,80,68,70,45,49,46,52,10,37,226,227,207,211,10]));
 let n=2;const pageIds=[],objs=[];
 pages.forEach(pg=>{const pid=++n,cid=++n;pageIds.push(pid);let res='',cs='';
  pg.ops.forEach((o,k)=>{if(o.rect)cs+='q 0.78 0.82 0.87 RG 0.6 w '+o.x.toFixed(2)+' '+o.y.toFixed(2)+' '+o.w.toFixed(2)+' '+o.h.toFixed(2)+' re S Q\n';
   if(o.img){const iid=++n,nm='Im'+k;res+='/'+nm+' '+iid+' 0 R ';cs+='q '+o.w.toFixed(2)+' 0 0 '+o.h.toFixed(2)+' '+o.x.toFixed(2)+' '+o.y.toFixed(2)+' cm /'+nm+' Do Q\n';
    objs.push([iid,'<< /Type /XObject /Subtype /Image /Width '+o.img.iw+' /Height '+o.img.ih+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+o.img.bytes.length+' >>',o.img.bytes])}});
  objs.push([pid,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pg.w+' '+pg.h+'] /Resources << /XObject << '+res+'>> >> /Contents '+cid+' 0 R >>']);
  const cb=enc.encode(cs);objs.push([cid,'<< /Length '+cb.length+' >>',cb])});
 objs.push([1,'<< /Type /Catalog /Pages 2 0 R >>']);objs.push([2,'<< /Type /Pages /Kids ['+pageIds.map(i=>i+' 0 R').join(' ')+'] /Count '+pageIds.length+' >>']);
 objs.sort((a,b)=>a[0]-b[0]).forEach(([id,dict,stream])=>{offs[id]=len;put(id+' 0 obj\n'+dict+'\n');if(stream){put('stream\n');put(stream);put('\nendstream\n')}put('endobj\n')});
 const x=len;let xr='xref\n0 '+(n+1)+'\n0000000000 65535 f \n';for(let i=1;i<=n;i++)xr+=String(offs[i]||0).padStart(10,'0')+' 00000 n \n';
 put(xr+'trailer\n<< /Size '+(n+1)+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'})}
async function lvDownloadPdf(){
 const f=lvForms[0];if(!f)return;if(!(await reviewOk(lvIssues(f))))return;const sv=await svAuto('lv'),b=$('lvPdf');b.disabled=true;$('lvMsg').textContent='⏳ بيجهّز ملف PDF…';progStart('تحميل PDF');progSet(10,'بيجهّز النموذج…');
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-30000px;top:0;background:#fff;direction:ltr;font-family:Cairo,Tahoma,Arial,sans-serif';host.dir='ltr';document.body.append(host);
 try{
  const s=lvBuildSheet(f,true);host.append(s.wrap);fitWrap(s);
  await Promise.all([...host.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):0));
  const cv=await domToCanvas(s.wrap,2.5),fu=cv.toDataURL('image/jpeg',0.92);progSet(photos.length?50:85,photos.length?'بيضيف الصور ('+photos.length+')…':'بيجهّز الملف…');
  const pages=[],PW=842,PH=595,M=20,k=Math.min((PW-2*M)/cv.width,(PH-2*M)/cv.height),fw=cv.width*k,fh=cv.height*k;
  pages.push({w:PW,h:PH,ops:[{img:{bytes:dataUrlBytes(fu),iw:cv.width,ih:cv.height},x:(PW-fw)/2,y:PH-M-fh,w:fw,h:fh}]});
  const QW=595,QH=842,QM=24,G=10,cw=(QW-2*QM-G)/2,ch=(QH-2*QM-G)/2;
  for(let i=0;i<photos.length;i+=4){const ops=[];
   for(let j=0;j<4&&i+j<photos.length;j++){const u=photos[i+j],[iw,ih]=await imgSize(u),col=j%2,row=Math.floor(j/2);
    const cx=QW-QM-(col+1)*cw-col*G,cy=QH-QM-(row+1)*ch-row*G,r=Math.min((cw-8)/iw,(ch-8)/ih),w=iw*r,h=ih*r;
    ops.push({rect:true,x:cx,y:cy,w:cw,h:ch});ops.push({img:{bytes:dataUrlBytes(u),iw,ih},x:cx+(cw-w)/2,y:cy+(ch-h)/2,w,h})}
   pages.push({w:QW,h:QH,ops});progSet(50+40*Math.min(1,(i+4)/photos.length),'بيضيف الصور ('+Math.min(i+4,photos.length)+' من '+photos.length+')…')}
  const fx=await fdOut(buildPdf(pages),lvFname(f)+'.pdf',lvCur(f),fdLvT(f)),ms=fx?'✔ اتحفظ '+fx.file+' في فولدر '+fx.folder:'✔ اتحمّل '+lvFname(f)+'.pdf';progEnd(true,ms);pipeFormsLV();if(!fx)toast(ms);$('lvMsg').textContent=ms+' ('+pages.length+' صفحة).'+sv}
 catch(e){console.error(e);progEnd(false,'⚠ تعذر عمل PDF');$('lvMsg').textContent='⚠ تعذر عمل PDF: '+(e.message||e)+' — استخدم زرار الطباعة'}
 finally{host.remove();b.disabled=false}}
$('lvPdf').onclick=lvDownloadPdf;

/* ---------- اقتراحات الكتابة + التحقق من الإحداثيات + مراجعة قبل التصدير ---------- */
var AC_KEY='secpc:ac';var ACD={};try{ACD=JSON.parse(localStorage.getItem(AC_KEY)||'{}')||{}}catch(e){}
/* أرقام المحطات في الـ Functional Location مش بتتحفظ في الاقتراحات، واللي اتحفظ قبل كده بيتشال */
(function(){let n=0;Object.keys(ACD).forEach(k=>{const p=k.split('|'),l=p[0]==='m'?(FIELD_LABELS[p[1]]||{})[p[2]]:p[0]==='l'?(LVD.labels||{})[p[1]]:'';if(/functional/i.test(l||'')){delete ACD[k];n++}});if(n)try{localStorage.setItem(AC_KEY,JSON.stringify(ACD))}catch(e){}})();
var AC_SKIP=/functional|work order|coordinat|\(X\s*,\s*Y\)|serial/i,CO_RE=/coordinat(?!e?\s*\((?:from|to)\))|\(X\s*,\s*Y\)/i /* coordinate (from)/(to) في نموذج الكابل = رقم المحطة، مش إحداثية */,IMP_RE=/serial|coordinat|\(X\s*,\s*Y\)|date|manufacturer|work order/i;
function acHook(inp,key,label){label=label||'';if(!CO_RE){setTimeout(()=>acHook(inp,key,label),0);return}if(CO_RE.test(label))coHook(inp);if(AC_SKIP.test(label))return;
 inp.addEventListener('focus',()=>{const dl=$('acdl');dl.replaceChildren();(ACD[key]||[]).forEach(v=>{const o=document.createElement('option');o.value=v;dl.append(o)});inp.setAttribute('list','acdl')});
 inp.addEventListener('change',()=>{const v=inp.value.trim();if(!v||v.length>60||v===SS_PREFIX)return;const a=(ACD[key]||[]).filter(x=>x!==v);a.unshift(v);ACD[key]=a.slice(0,15);try{localStorage.setItem(AC_KEY,JSON.stringify(ACD))}catch(e){}})}
function coParse(v){v=String(v||'').trim();if(!v)return {empty:true};
 const n=v.replace(/[()°NEne]/g,' ').split(/[\s,;،]+/).filter(Boolean).map(Number);
 if(n.length!==2||n.some(x=>isNaN(x)))return {bad:'الصيغة مش مظبوطة — اكتبها رقمين بينهم فاصلة، مثلاً: 24.71234, 46.67512'};
 const sa=(lat,lng)=>lat>=16&&lat<=33&&lng>=34&&lng<=56;
 if(sa(n[0],n[1]))return {ok:true,lat:n[0],lng:n[1]};if(sa(n[1],n[0]))return {ok:true,lat:n[1],lng:n[0]};
 return {bad:'الإحداثيات دي برا السعودية — راجع الأرقام'}}
var coT=null;
function coPaint(inp,show){const r=coParse(inp.value);inp.classList.toggle('cobad',!!r.bad);inp.title=r.bad||'';
 const tip=$('coTip');if(!show){return}
 tip.replaceChildren();tip.className='cotip'+(r.bad?' bad':'');
 if(r.empty){tip.classList.add('hidden');return}
 const sp=document.createElement('span');sp.textContent=r.bad?'⚠ '+r.bad:'✔ الإحداثيات مظبوطة';tip.append(sp);
 if(r.ok){const a=document.createElement('a');a.href='https://www.google.com/maps?q='+r.lat+','+r.lng;a.target='_blank';a.rel='noopener';a.textContent='🗺 افتح على الخريطة';tip.append(a)}
 const b=inp.getBoundingClientRect();tip.style.top=Math.min(innerHeight-60,b.bottom+6)+'px';tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,b.left))+'px';tip.classList.remove('hidden');
 const w=tip.offsetWidth;tip.style.left=Math.max(8,Math.min(innerWidth-w-8,b.left))+'px'}
function coHook(inp){inp._co=1;setTimeout(()=>coPaint(inp,false),0);
 inp.addEventListener('input',()=>coPaint(inp,true));inp.addEventListener('focus',()=>{clearTimeout(coT);coPaint(inp,true)});
 inp.addEventListener('blur',()=>{coT=setTimeout(()=>$('coTip').classList.add('hidden'),250)})}
window.addEventListener('scroll',()=>{const a=document.activeElement;if(a&&a.tagName==='INPUT'&&a._co&&!$('coTip').classList.contains('hidden'))coPaint(a,true);else $('coTip').classList.add('hidden')},true);
function mainIssues(){const out=[];out.go=[];units().forEach(u=>{const st=values[u.key]||{},lab=FIELD_LABELS[u.f.name]||{},imp=[],oth=[],bad=[];
 u.f.fields.forEach(a=>{let v=String(st[a]??'').trim();if((u.f.pre||[]).includes(a)&&v===SS_PREFIX)v='';const l=(lab[a]||a).replace(/[:=]\s*$/,'');
  if(!v)(IMP_RE.test(l)?imp:oth).push(l);else if(CO_RE.test(l)&&coParse(v).bad)bad.push(l)});
 const nm=(AR_NAME[u.f.name]||u.f.name)+(quantities[u.i]>1?' #'+(u.j+1):'');
 const go=()=>{setTab('forms');selectedKey=u.key;renderUnits();renderForm();setTimeout(()=>{const t=document.querySelector('#paper td.need');($('s3')||document.body).scrollIntoView({behavior:'smooth',block:'start'});if(t){const i=t.querySelector('input');if(i)i.focus({preventScroll:true})}},120)};
 if(imp.length){out.push(nm+': فاضي — '+imp.join('، '));out.go.push(go)}if(bad.length){out.push(nm+': إحداثيات غلط — '+bad.join('، '));out.go.push(go)}if(oth.length){out.push(nm+': '+oth.length+' خانة تانية فاضية');out.go.push(go)}});return out}
var LV_IMP={D5:'Main work order No',D6:'S/S Functional Loc',I6:'Feeder',D7:'الإحداثيات',I7:'Serial no.',D27:'Date',H29:'الكود الداخلي',H30:'الاستشاري',H31:'رقم المحطة'};
function lvIssues(f){const out=[],v=f.vals||{};
 const emp=Object.keys(LV_IMP).filter(a=>{let x=String(v[a]||'').trim();if(a==='D6'&&x===SS_PREFIX)x='';return !x}).map(a=>LV_IMP[a]);
 if(emp.length)out.push('خانات فاضية: '+emp.join('، '));if(String(v.D7||'').trim()&&coParse(v.D7).bad)out.push('الإحداثيات: '+coParse(v.D7).bad);
 const rows={};LVD.layout.imgs.filter(m=>m.cb).forEach(m=>{const rk=m.r0+'|'+m.o0;(rows[rk]=rows[rk]||new Set()).add(lvCbKey(m))});
 let both=0,none=0;Object.values(rows).forEach(ks=>{const n=[...ks].filter(k=>(f.chk||{})[k]).length;if(n>1)both++;else if(!n)none++});
 if(both)out.push(both+' سطر متعلّم فيه OK و NOT OK مع بعض');if(none)out.push(none+' بند من غير علامة');
 const go=()=>{setTab('lv');const t=document.querySelector('[data-lvt=form]');if(t)t.click();if(lvSel!==f.key){lvSel=f.key;lvRenderSheet()}setTimeout(()=>{const n=document.querySelector('#lvPaper td.need')||$('lvPaper');if(n)n.scrollIntoView({behavior:'smooth',block:'center'})},120)};out.go=out.map(()=>go);return out}

/* ---------- لوحات المتابعة ---------- */
var STALE_DAYS=7;
function ageDays(r){let t=0;const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(r.date||'');if(m)t=new Date(+m[1],+m[2]-1,+m[3]).getTime();else if(r.ts)t=r.ts;return t?(Date.now()-t)/864e5:0}
function fltChip(el,label,clear){const c=document.createElement('span');c.className='fltchip';c.append('فلتر: '+label);const x=document.createElement('button');x.type='button';x.className='ghost sm';x.textContent='✕';x.title='إلغاء الفلتر';x.onclick=clear;c.append(x);el.append(c)}
var dashOpen={};
function dashDraw(box,rows,cur,pick){box.replaceChildren();rows.forEach(rw=>{const d=document.createElement('div');d.className='dashrow';let host=box;if(rw.h){const det=document.createElement('details');det.className='dashmore';const k=box.id;det.open=dashOpen[k]!=null?dashOpen[k]:false;det.ontoggle=()=>dashOpen[k]=det.open;const sm=document.createElement('summary');sm.textContent='الناقص بالتفصيل';det.append(sm,d);box.append(det);host=null}
 rw.t.forEach(t=>{const b=document.createElement('button');b.type='button';b.className='tile '+(t.cls||'')+(t.n?'':' zero')+(cur===t.f?' on':'');const n=document.createElement('b');n.textContent=t.n;const l=document.createElement('span');l.textContent=t.label;b.append(n,l);b.onclick=()=>pick(t.f);d.append(b)});if(host)host.append(d)})}
var MV_DF={stale:{label:'متأخرة أكتر من '+STALE_DAYS+' أيام',fn:l=>!recStatus(l).complete&&ageDays(l)>STALE_DAYS},data:{label:'بيانات أساسية ناقصة',fn:l=>FIELDS.some(([k])=>!String(l[k]||'').trim())}};
OKF.forEach(([k,lbl])=>MV_DF['k:'+k]={label:lbl+' مش OK',fn:l=>(l[k]||'')!=='OK'});
function mvDash(){const box=$('mvDash');if(!box||!MV_DF)return;const all=Object.values(LOG),st=all.map(l=>[l,recStatus(l)]),cnt=fn=>all.filter(fn).length;
 const pick=f=>{lgFilter=lgFilter===f?'all':f;renderTable();$('lgthead').closest('.card').scrollIntoView({behavior:'smooth',block:'start'})};
 dashDraw(box,[{t:[{label:'كل المقايسات',n:all.length,f:'all'},{label:'مكتملة',n:st.filter(x=>x[1].complete).length,f:'done',cls:'ok'},{label:'ناقصة',n:st.filter(x=>!x[1].complete).length,f:'open',cls:'bad'},{label:'فيها معدات لم تُختبر',n:st.filter(x=>x[1].untested.length).length,f:'untested',cls:'warn'},{label:MV_DF.stale.label,n:cnt(MV_DF.stale.fn),f:'stale',cls:'bad'}]},
  {h:'الناقص بالتفصيل (اضغط على أي رقم تشوف المقايسات)',t:OKF.map(([k,l])=>({label:l,n:cnt(MV_DF['k:'+k].fn),f:'k:'+k,cls:'warn'})).concat([{label:MV_DF.data.label,n:cnt(MV_DF.data.fn),f:'data',cls:'warn'}])}],lgFilter,pick);
 const d=st.filter(x=>x[1].complete).length;dashFx(box);box.prepend(ringEl(all.length?Math.round(d*100/all.length):0,'mv','نسبة الإنجاز ('+d+' من '+all.length+')'))}
var LV_DF={untested:{label:'فيها معدات لم تُختبر',fn:r=>lvrStatus(r).un.length>0},stale:{label:'متأخرة أكتر من '+STALE_DAYS+' أيام',fn:r=>!lvrStatus(r).complete&&r.ts&&(Date.now()-r.ts)/864e5>STALE_DAYS}};
LVR_OK.forEach(([k,lbl])=>LV_DF['k:'+k]={label:lbl+' مش OK',fn:r=>(r[k]||'')!=='OK'});
function lvDash(){const box=$('lvDash');if(!box||!LV_DF)return;const all=Object.values(LVREG),cnt=fn=>all.filter(fn).length;
 const pick=f=>{lvrFlt=lvrFlt===f?'all':f;lvrRender();$('lvrBody').closest('.card').scrollIntoView({behavior:'smooth',block:'start'})};
 dashDraw(box,[{t:[{label:'كل المقايسات',n:all.length,f:'all'},{label:'مكتملة',n:cnt(r=>lvrStatus(r).complete),f:'done',cls:'ok'},{label:'ناقصة',n:cnt(r=>!lvrStatus(r).complete),f:'open',cls:'bad'},{label:LV_DF.untested.label,n:cnt(LV_DF.untested.fn),f:'untested',cls:'warn'},{label:LV_DF.stale.label,n:cnt(LV_DF.stale.fn),f:'stale',cls:'bad'}]},
  {h:'الناقص بالتفصيل (اضغط على أي رقم تشوف المقايسات)',t:LVR_OK.map(([k,l])=>({label:l,n:cnt(LV_DF['k:'+k].fn),f:'k:'+k,cls:'warn'}))}],lvrFlt,pick);
 const d=cnt(r=>lvrStatus(r).complete);dashFx(box);box.prepend(ringEl(all.length?Math.round(d*100/all.length):0,'lv','نسبة الإنجاز ('+d+' من '+all.length+')'))}

try{lvrRender();if(tab==='log')renderTable()}catch(e){}

/* ---------- الإعدادات: الشكل + النسخ الاحتياطي ---------- */
const THEMES=[['blue','أزرق (الافتراضي)',['#143c68','#0b84a5','#eef2f7']],['asas','الأساس العريض',['#1730c9','#f26522','#f2f4fb']],['green','أخضر',['#13594a','#1f8a5b','#eef5f1']],['purple','بنفسجي',['#43307a','#7b4fc9','#f3f0fa']],['slate','رمادي',['#323f4b','#3e7c87','#eef0f2']],['dark','ليلي (داكن)',['#0f1722','#1d3a5c','#2a9fc4']],
 ['royal','✨ ملكي ذهبي',['#0a1430','#142a5c','#c8a24a']],['onyx','✨ أونيكس',['#0b0b0d','#1f1d1a','#c8a97e']],['emerald','✨ زمردي',['#06352a','#0b4d3c','#c9a548']],
 ['pearl','✨ لؤلؤي',['#4b5468','#f7f7f9','#9aa6bf']],['sand','✨ رمال',['#3d2c1a','#a0672c','#f7f1e6']],['graphite','✨ جرافيت',['#15191e','#232a33','#14b8a6']],['violet','ليلي بنفسجي',['#06040c','#1c1929','#8b5cff']],['violetday','نهاري بنفسجي',['#7c41bc','#f1ebfa','#f8f8f6']]];
const THEME_DARK={onyx:1,graphite:1,violet:1},THEME_LUX={royal:1,onyx:1,emerald:1,pearl:1,sand:1,graphite:1};
function applyTheme(t){if(!THEMES.some(x=>x[0]===t))t='blue';const D=document.documentElement;
 if(t==='blue')D.removeAttribute('data-theme');else D.setAttribute('data-theme',THEME_DARK[t]?'dark':t);
 if(THEME_DARK[t])D.setAttribute('data-tone',t);else D.removeAttribute('data-tone');if(THEME_LUX[t])D.setAttribute('data-lux','1');else D.removeAttribute('data-lux');
 try{localStorage.setItem('secpc:theme',t)}catch(e){}const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(document.documentElement).getPropertyValue('--navy2').trim()||'#143c68';
 document.querySelectorAll('#themes button').forEach(b=>b.classList.toggle('on',b.dataset.t===t))}

