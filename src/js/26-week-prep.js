/* ===================== تجهيز الأسبوع: كليشات + نماذج مبدئية للطباعة + سؤال السجل ===================== */
var WP_EQ=[['MV Cable','كابل MV','MV Cable'],['TR','محول','TF'],['RMU','RMU','RMU'],['SMART RMU','Smart RMU','SMART RMU'],['MRMU','MRMU','MRMU'],['SMART MRMU','Smart MRMU','SMART MRMU'],['MV OVERHEAD LINES','خط هوائي','OHL'],['LV equipements check list','لوحة LV','LV Checklist']]
 .map(([f,l,r])=>({i:FORMS.findIndex(x=>x.name===f),l,r})).filter(x=>x.i>=0);
function wpTotal(q){return Object.values(q||{}).reduce((a,n)=>a+(+n||0),0)}
function wpN(n){return n===1?'نموذج واحد':n===2?'نموذجين':n<=10?n+' نماذج':n+' نموذج'}
function wpM(n){return n===1?'مقايسة واحدة':n===2?'مقايستين':n<=10?n+' مقايسات':n+' مقايسة'}
/* الوصف من المعدات بنفس صيغة القوالب */
function wpDesc(q){const n=r=>{const e=WP_EQ.find(x=>x.r===r);return e?+(q||{})[e.i]||0:0},p=[];
 if(n('TF'))p.push('محول');
 [['RMU','RMU'],['SMART RMU','Smart RMU'],['MRMU','MRMU'],['SMART MRMU','Smart MRMU']].forEach(([r,t])=>{if(n(r))p.push(t)});
 if(n('MV Cable'))p.push(n('MV Cable')===1?'كابل جهد متوسط':'كابلات جهد متوسط');if(n('OHL'))p.push('خطوط هوائية جهد متوسط');if(n('LV Checklist'))p.push('لوحة توزيع جهد منخفض');
 return p.length?'فحص '+p.join(' و'):''}
/* شغل على مقايسة من غير ما نغيّر المقايسة المفتوحة قدامك */
function wpCtx(d,fn){const k=[headers,approved,quantities,values];try{headers=d.h;approved=d.row;quantities=d.q;values=d.v;return fn()}finally{[headers,approved,quantities,values]=k}}
function wpRow(c){const r=xlRowOf(c.est,c.branch);if(r)return {h:headers.slice(),row:Object.assign({},r)};
 const v={estimate:c.est,branch:c.branch,station:c.station,region:c.region,consultant:c.consultant,coord:c.coords,notice:c.notice},row={__manual:true},h=[];MAN_F.forEach(([k,,n])=>{h.push(n);row[n]=v[k]||''});return {h,row}}
/* النماذج الموجودة قبل كده: المفتوح دلوقتي ← مسودة الجهاز ← المحفوظ في الشيت. لو تعذر فتح المحفوظ بنقول ومش بنكتب فوقه */
async function wpExisting(c){const k=eqKey(c.est),it=svAll().filter(x=>x.kind==='main'&&eqKey(x.est)===k).sort((a,b)=>(b.ts||0)-(a.ts||0))[0]||null,b=wpRow(c);let saved=null,err=false;
 if(it){let loc=SVL[it.key];if(loc)await svData(loc);
  if(!loc||loc.data==null||(it.ts||0)>(loc.ts||0)){loc=null;if(SYNC_URL)try{const j=await (await fetchT(svUrl('saved=get&key='+encodeURIComponent(it.key)))).json();if(j.ok&&j.item){loc=j.item;SVL[it.key]=loc;svStore()}}catch(e){}}
  try{saved=loc&&loc.data?JSON.parse(loc.data):null}catch(e){}if(!saved)err=true}
 const live=approved&&eqKey(approved[cols().estimate])===k&&wpTotal(quantities)?{q:quantities,v:values}:null;
 let dr=null;try{dr=JSON.parse(localStorage.getItem(wpCtx({h:b.h,row:b.row,q:{},v:{}},draftKey))||'null')}catch(e){}if(dr&&!wpTotal(dr.q))dr=null;
 const s=live||dr||saved,cp=x=>JSON.parse(JSON.stringify(x||{}));
 return {key:it?it.key:null,h:b.h,row:b.row,q:cp(s&&s.q),v:cp(s&&s.v),err:err&&!live&&!dr,saved:!!saved}}
/* بيانات الكليشة اللي بتتعدّل بإيدك (الملف ساعات بيبقى ناقص) */
var WP_F=[['consultant','الاستشاري',1],['region','الحي',1],['station','رقم المحطة',1],['branch','الكود الداخلي للفرع',1],['coords','الأحداثيات',1],['phone','رقم التواصل',1],['link','الموقع (رابط)',0],['notice','رقم الأشعار / الفصل',0]];
function wpInfo(c,e){e=e||{};const o={est:c.est};WP_F.forEach(([k])=>o[k]=e[k]||c[k]||'');o.phone=phFor(o.consultant,o.phone);if(!o.link)o.link=coLink(o.coords);return o}
/* اللي اتعدّل في الكليشة ينزل في النماذج كمان، إلا لو الخانة مكتوب فيها حاجة تانية بإيدك */
function wpApply(x,d){const c=colsFor(x.h);let ch=false;[['branch','branch'],['station','station'],['consultant','consultant'],['region','region'],['coord','coords']].forEach(([k,f])=>{const nv=String(d[f]||'').trim();if(!nv)return;
  let col=c[k];if(!col){col=MAN_F.find(z=>z[0]===k)[2];x.h.push(col)}const old=String(x.row[col]||'').trim();if(k==='consultant'&&cleanConsultant(old)===nv)return;
  if(old!==nv){x.row[col]=nv;ch=true;if(k==='station'&&flOf(old))Object.entries(x.v).forEach(([u,st])=>{const fm=FORMS[+u.split(':')[0]];((fm&&fm.pre)||[]).forEach(a=>{if(st[a]===flOf(old))st[a]=flOf(nv)||SS_PREFIX})})}
  Object.entries(x.v).forEach(([u,st])=>{const fm=FORMS[+u.split(':')[0]];if(!fm)return;(k==='coord'?fm.co||[]:[(fm.footer||{})[k]].filter(Boolean)).forEach(a=>{if(st[a]===undefined)return;const v=String(st[a]).trim();if(v!==nv&&(v===''||v===old)){st[a]=nv;ch=true}})})});return ch}
function wpInfoRow(v,m,onCh){const d=document.createElement('div');d.className='wpinfo';const I=v.info,need=document.createElement('div'),more=document.createElement('details'),sm=document.createElement('summary'),g=document.createElement('div');need.className=g.className='wpgrid';sm.textContent='عدّل بيانات الكليشة';more.append(sm,g);
 WP_F.forEach(([k,l,req])=>{const w=document.createElement('label'),i=document.createElement('input');w.append(l,i);i.type='text';i.autocomplete='off';i.dataset.f=k;i.value=I[k]||'';if(k==='consultant')i.setAttribute('list','wpCons');if(k==='phone')i.inputMode='tel';if(k==='coords'){i.placeholder='24.71234, 46.67512';try{coHook(i)}catch(e){}}
  const pt=()=>w.classList.toggle('miss',!!req&&!i.value.trim());pt();
  i.addEventListener('input',()=>{I[k]=i.value.trim();if(k==='coords'){I.link=coLink(I.coords);const z=d.querySelector('[data-f=link]');if(z)z.value=I.link}if(k==='consultant'){const p=phFor(I.consultant,I.phone);if(p!==I.phone){I.phone=p;const z=d.querySelector('[data-f=phone]');if(z){z.value=p;z.parentElement.classList.toggle('miss',!p)}}}pt();onCh()});
  /* الرقم بيتحفظ لاستشاري المقايسة، وباقي المقايسات المختارة لنفس الاستشاري بتاخده */
  if(k==='phone')i.addEventListener('change',()=>{if(!I.phone)return;phLearn(I.consultant,I.phone);m.querySelectorAll('.wpinfo').forEach(z=>{if(z!==d&&z._ph)z._ph()})});
  (req&&!I[k]?need:g).append(w)});
 if(need.children.length)d.append(need);d.append(more);d._ph=()=>{const p=phFor(I.consultant,I.phone),z=d.querySelector('[data-f=phone]');if(z&&p!==I.phone){I.phone=p;z.value=p;z.parentElement.classList.toggle('miss',!p);onCh()}};return d}
/* نفس التعديلات تبان لو فتحت المقايسة من البحث */
function wpKeepMsg(x,d){try{const k='secmsg:'+wpCtx({h:x.h,row:x.row,q:{},v:{}},draftKey),o=JSON.parse(localStorage.getItem(k)||'{}')||{};[['date','date'],['time','time'],['desc','desc'],['consultant','consultant'],['region','district'],['coords','coords'],['link','link'],['notice','notice']].forEach(([a,b])=>{if(d[a])o[b]=d[a]});localStorage.setItem(k,JSON.stringify(o))}catch(e){}}
(function(){const l=document.createElement('datalist');l.id='wpCons';SEL.consultant.forEach(c=>{const o=document.createElement('option');o.value=c;l.append(o)});document.body.append(l)})();
/* يحفظ النماذج بالعدد المطلوب، وأي قراءات مكتوبة قبل كده بتفضل زي ما هي */
async function wpSaveForms(c,q,d){const x=await wpExisting(c);if(x.err)return {err:true};const ed=d?wpApply(x,d):false;if(d){wpKeepMsg(x,d);c=Object.assign({},c,{branch:d.branch||c.branch,station:d.station||c.station})}const n=wpTotal(q);if(!n&&!x.key)return {n:0};
 const same=!ed&&x.saved&&WP_EQ.every(e=>(+x.q[e.i]||0)===(+q[e.i]||0));Object.assign(x.q,q);
 wpCtx(x,()=>{prefillAll();lsSet(draftKey(),JSON.stringify({q:quantities,v:values}))});
 if(!same){const key=x.key||'main|'+c.est+'|'+(c.branch||'');svPut({key,kind:'main',est:c.est,branch:c.branch||'',station:c.station||'',label:n+' نموذج ما قبل التشغيل'},{h:x.h,row:x.row,q:x.q,v:x.v})}
 if(approved&&eqKey(approved[cols().estimate])===eqKey(c.est)){quantities=x.q;values=x.v;renderChoices()}
 return {n}}
/* زراير المعدات لكل مقايسة: ضغطة تزوّد، و− تنقّص */
function wpEqRow(v,onCh){const d=document.createElement('div');d.className='wpeq';
 const paint=()=>{d.replaceChildren();if(v.err){const e=document.createElement('small');e.className='bad';e.textContent='ليها نماذج محفوظة وتعذر فتحها دلوقتي، فمش هنغيّر فيها. جرّب تاني والنت شغال.';d.append(e);return}
  WP_EQ.forEach(e=>{const n=+v.q[e.i]||0,w=document.createElement('span');w.className='wpe'+(n?' on':'');
   const a=document.createElement('button');a.type='button';a.className='add';a.textContent=e.l+(n?' × '+n:'');a.setAttribute('aria-label','زوّد '+e.l+(n?'، العدد '+n:''));a.onclick=()=>{v.q[e.i]=Math.min(30,n+1);paint();onCh()};w.append(a);
   if(n){const m=document.createElement('button');m.type='button';m.className='sub';m.textContent='−';m.setAttribute('aria-label','نقّص '+e.l);m.onclick=()=>{v.q[e.i]=n-1;paint();onCh()};w.append(m)}d.append(w)})};
 paint();return d}
/* نص كليشة أي مقايسة من الجدول */
function wpText(d){const k=M,g=mgLoad();try{M={contractor:g.contractor||'الأساس العريض',office:g.office||'الخرج',phone:phFor(d.consultant,d.phone),consultant:d.consultant||'',reqNo:d.est,district:d.region||'',link:d.link||(d.coords?buildLink('',d.coords):''),coords:d.coords||'',notice:d.notice||'',desc:d.desc||'',date:d.date||'',time:d.time||''};return msgText()}finally{M=k}}
function wpMiss(d){return [['date','التاريخ'],['time','الموعد'],['desc','الوصف'],['consultant','الاستشاري'],['region','الحي'],['coords','الأحداثيات']].filter(([k])=>!String(d[k]||'').trim()).map(x=>x[1]).concat(phFor(d.consultant,d.phone)?[]:['رقم التواصل'])}
/* كل كليشة لوحدها: نسخ أو واتساب، من أي شاشة */
async function clxCopy(d,done){if(await copyText(wpText(d))){wpSent(d.key||d.est,1);const m=wpMiss(d);toast('اتنسخت كليشة '+cdText(String(d.est))+(m.length&&!done?'. ناقص: '+m.join('، '):''));if(done)done();return true}toast('تعذر النسخ','bad');return false}
function clxWa(d,done){open('https://wa.me/?text='+encodeURIComponent(wpText(d)),'_blank','noopener');wpSent(d.key||d.est,1);if(done)done()}
function wpSent(k,set){let m={};try{m=JSON.parse(localStorage.getItem('secpc:wpsent')||'{}')||{}}catch(e){}if(set){m[k]=Date.now();Object.keys(m).forEach(x=>{if(Date.now()-m[x]>30*864e5)delete m[x]});lsSet('secpc:wpsent',JSON.stringify(m))}return !!m[k]}
/* السجل: الإضافة بعد ما توافق، واللي متسجل قبل كده مش بيتلمس */
function wpRegRec(o){const x=xlRowOf(o.d.est,o.d.branch),i=x?xlInfo(x):{},eq={};WP_EQ.forEach(e=>{if(+o.q[e.i])eq[e.r]='req'});const cab=+o.q[(WP_EQ.find(e=>e.r==='MV Cable')||{}).i]||0,cons=cleanConsultant(o.d.consultant||'');
 return Object.assign(blankRec(),{est:o.d.est,branch:o.d.branch||i.branch||'',wtype:i.wtype||'',date:o.d.date||'',consultant:SEL.consultant.includes(cons)?cons:i.consultant||'',region:o.d.region||i.region||'',station:o.d.station||i.station||'',eq,cabTotal:cab?String(cab):'',cabDone:cab?'0':'',ts:Date.now()})}
function wpRegAdd(L){const ok=[];L.forEach(o=>{const r=wpRegRec(o);if(findDup(r,null))return;LOG[r.est]=r;qOp({type:'upsert',entry:r});ok.push(r)});logSave();try{renderLog();cbPaint();if(approved)paintRegAlert()}catch(e){}
 toast('✔ اتضافت '+wpM(ok.length)+' في السجل','ok',{label:'↶ تراجع',fn:()=>{ok.forEach(r=>{delete LOG[r.est];qOp({type:'delete',est:r.est})});logSave();renderLog();const b=$('wpModal');if(b&&b._paint)b._paint()}});return ok.length}
/* صفحات كل النماذج بترتيب اليوم والموعد */
function wpPages(L){return L.flatMap(o=>wpCtx({h:o.h,row:o.row,q:o.q,v:o.v},()=>{prefillAll();return units().map(u=>({f:u.f,s:buildSheet(u,true)}))}))}
async function wpPrint(L){const old=$('printRoot');if(old)old.remove();const root=document.createElement('div');root.id='printRoot';
 const P=wpPages(L).map(x=>{const pg=document.createElement('div');pg.className='ppage'+(x.f.land?' land':'');pg.append(x.s.wrap);root.append(pg);return Object.assign(x,{pg})});document.body.append(root);
 P.forEach(({pg,s,f})=>{const pb=pageBox(f);fitWrap(s);pg.style.width=s.w+'px';pg.style.zoom=Math.min(pb.cw/s.w,pb.ch/s.h)});
 await Promise.all([...root.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):0));
 addEventListener('afterprint',()=>{const r=$('printRoot');if(r)r.remove()},{once:true});await new Promise(r=>setTimeout(r,150));print()}
async function wpPdf(L,name){progStart('نماذج الأسبوع PDF');const host=document.createElement('div');host.dir='ltr';host.style.cssText='position:fixed;left:-30000px;top:0;background:#fff;direction:ltr;font-family:Cairo,Tahoma,Arial,sans-serif';document.body.append(host);
 try{const P=wpPages(L),out=[];for(let i=0;i<P.length;i++){const {s,f}=P[i];progSet(5+90*i/P.length,'بيجهّز النموذج '+(i+1)+' من '+P.length+'…');host.replaceChildren(s.wrap);fitWrap(s);
   await Promise.all([...host.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):0));
   const cv=await domToCanvas(s.wrap,2),W=f.land?842:595,H=f.land?595:842,k=Math.min((W-40)/cv.width,(H-40)/cv.height),w=cv.width*k,h=cv.height*k;
   out.push({w:W,h:H,ops:[{img:{bytes:dataUrlBytes(cv.toDataURL('image/jpeg',.88)),iw:cv.width,ih:cv.height},x:(W-w)/2,y:H-20-h,w,h}]});cv.width=cv.height=1}
  saveBlob(buildPdf(out),name);progEnd(true,'✔ اتحمّل '+name)}
 catch(e){console.error(e);progEnd(false,'⚠ تعذر عمل PDF: '+(e.message||e))}finally{host.remove()}}
/* إكسيل بالقالب الرسمي لكل مقايسة (ملف لكل واحدة، ولو أكتر من مقايسة في zip واحد) وبعده الطباعة على طول */
var WPX=false;
async function wpXlsx(L,print){if(WPX)return;WPX=true;if(FD.h&&FD.exp)await fdPerm(true);progStart('Excel'+(print?' + طباعة':''));try{await libs;if(typeof JSZip==='undefined')throw Error('مكتبة Excel مش متاحة، افتح النت مرة وجرّب تاني');
  const files=[],saved=[];for(let i=0;i<L.length;i++){const o=L[i];progSet(5+85*i/L.length,cdText('بيجهّز Excel للمقايسة '+o.d.est)+' ('+(i+1)+' من '+L.length+')…');
   const [arr,name]=wpCtx({h:o.h,row:o.row,q:o.q,v:o.v},()=>{prefillAll();return [units(),baseName()+'.xlsx']});const bl=await makeXlsx(arr,o),fx=await fdSave(bl,name,o.d,{q:o.q,quiet:true});if(fx)saved.push(fx);else files.push([name,bl])}
  if(saved.length)toast(saved.length===1?'اتحفظ '+saved[0].file+' في فولدر '+saved[0].folder:'اتحفظ '+nAr(saved.length,'ملف واحد','ملفين','ملفات','ملف')+' Excel، كل واحد في فولدر المقايسة بتاعته');if(!files.length){}else if(files.length===1)saveBlob(files[0][1],files[0][0]);else{const z=new JSZip();files.forEach(([n,b])=>z.file(n,b));saveBlob(await z.generateAsync({type:'blob'}),'نماذج-الأسبوع-Excel-'+(fmtDateRaw(L[0].d.date)||'')+'.zip')}
  pipeFormsDone(L.map(o=>o.d.est));progEnd(true,'✔ ملف Excel اتحمّل');if(print)await wpPrint(L)}
 catch(e){console.error(e);progEnd(false,'⚠ '+(e.message||e));toast('تعذر التصدير: '+(e.message||e),'bad')}finally{WPX=false}}
/* شاشة «الأسبوع جاهز»: السجل ← الطباعة ← إرسال الكليشات */
async function wpOpen(items){const old=$('wpModal');if(old)old.remove();
 items=items.slice().sort((a,b)=>((a.date||'9')+(a.time||'99')).localeCompare((b.date||'9')+(b.time||'99')));
 const m=document.createElement('div');m.className='svmodal';m.id='wpModal';m._items=items;m.innerHTML='<div class="svbox wpbox"><div class="svhead"><h2>الأسبوع جاهز</h2><button class="ghost sm" type="button" data-x aria-label="قفل">✕</button></div><div class="wpbody"><p class="mnote">بيجمّع نماذج الأسبوع…</p></div></div>';
 document.body.append(m);const close=()=>m.remove();m.querySelector('[data-x]').onclick=close;m.addEventListener('click',e=>{if(e.target===m)close()});
 const seen=new Set(),L=[];for(const d of items){const k=eqKey(d.est);if(seen.has(k))continue;seen.add(k);const x=await wpExisting(d);wpApply(x,d);L.push(Object.assign(x,{d}))}
 if(!document.body.contains(m))return;const box=m.querySelector('.wpbody');let later=false;
 const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},btn=(t,c,f)=>{const b=el('button',c,t);b.type='button';b.onclick=f;return b};
 const paint=m._paint=()=>{box.replaceChildren();const F=L.filter(o=>!o.err&&wpTotal(o.q)),n=F.reduce((a,o)=>a+wpTotal(o.q),0),none=L.filter(o=>!o.err&&!wpTotal(o.q)),bad=L.filter(o=>o.err);
  const isReg=o=>regFind(o.d.est)||findDup(wpRegRec(o),null),nr=F.filter(o=>!isReg(o)),inr=L.length-L.filter(o=>!isReg(o)).length;
  if(nr.length&&!later){const s=el('section','wpsec ask');s.append(el('h3','','تضيف '+wpM(nr.length)+' في سجل الاختبارات؟'),el('p','','هتتسجل بالمعدات «مطلوبة» ويوم الفحص. '+(inr?wpM(inr)+' في السجل من قبل، ومش هنغيّر فيها.':'')));
   const r=el('div','wpbtns');r.append(btn('أيوه، ضيفهم','',()=>{wpRegAdd(nr);paint()}),btn('مش دلوقتي','ghost',()=>{later=true;paint()}));s.append(r);box.append(s)}
  const s1=el('section','wpsec');s1.append(el('h3','',n?'النماذج: '+wpN(n)+' لـ '+wpM(F.length):'مفيش نماذج لسه'));
  if(n){s1.append(el('p','','مترتبة باليوم والموعد، وبيانات المقايسة مكتوبة فيها.'));const r=el('div','wpbtns');
   r.append(btn('اطبع نماذج الأسبوع','',()=>wpPrint(F).catch(e=>toast('تعذرت الطباعة: '+e.message,'bad'))),btn('Excel + طباعة','ghost',()=>wpXlsx(F,true)),btn('PDF','ghost',()=>wpPdf(F,'نماذج-الأسبوع-'+(fmtDateRaw((F.find(o=>o.d.date)||F[0]).d.date)||'')+'.pdf')));s1.append(r)}
  /* تعبئة نماذج كل مقايسة قبل الطباعة */
  F.forEach(o=>{const [f,t]=wpCtx({h:o.h,row:o.row,q:o.q,v:o.v},()=>{prefillAll();return units().map(unitProg).reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0])}),r=el('div','wpcl'),tx=el('div'),b=el('b');b.append(wkBdi('',o.d.est),cdLine(o.d.est,o.d));
   tx.append(b,el('small','',WP_EQ.filter(e=>+o.q[e.i]).map(e=>e.l+(+o.q[e.i]>1?' × '+o.q[e.i]:'')).join('، ')+'، اتملى '+f+' من '+t+' خانة'));const bs=el('div','wpacts');bs.append(btn('تعبئة النماذج','ghost sm',()=>wpFill(o,F.map(z=>z.d),items)),btn('Excel + طباعة','ghost sm',()=>wpXlsx([o],true)));r.append(tx,bs);s1.append(r)});
  if(none.length)s1.append(el('p','bad','من غير معدات: '+none.map(o=>cdText(String(o.d.est))).join('، ')+'. ارجع لـ «تجهيز الأسبوع» وحدّد معداتها.'));
  if(bad.length)s1.append(el('p','bad','تعذر فتح نماذج: '+bad.map(o=>cdText(String(o.d.est))).join('، ')+'. جرّب تاني والنت شغال.'));box.append(s1);
  const s2=el('section','wpsec');s2.append(el('h3','','الكليشات'));const G={};items.forEach(d=>(G[d.consultant||'من غير استشاري']=G[d.consultant||'من غير استشاري']||[]).push(d));
  Object.entries(G).forEach(([c,D])=>{const h=el('div','wpcons');h.append(el('b','',c+' ('+D.length+')'),btn('انسخ الـ '+D.length+' مع بعض','ghost sm',async()=>{if(await copyText(D.map(wpText).join('\n\n--------------------\n\n'))){D.forEach(d=>wpSent(d.key||d.est,1));toast('✔ اتنسخت كليشات '+c);paint()}else toast('تعذر النسخ','bad')}));if(D.length<2)h.lastChild.remove();s2.append(h);
   D.forEach(d=>{const k=d.key||d.est,ms=wpMiss(d),r=el('div','wpcl'+(wpSent(k)?' sent':'')),t=el('div','');const b=el('b');b.append(wkBdi('',d.est));if(wpSent(k))b.append(el('span','ok','✔ اتاخدت'));b.append(cdLine(d.est,d));t.append(b);
    const sm=el('small');sm.append(d.date?WK_DAYS[new Date(d.date+'T00:00').getDay()]+' ':'من غير تاريخ ',wkBdi('',[fmtDate(d.date),fmtTime(d.time)].filter(Boolean).join('  ')));t.append(sm);if(ms.length)t.append(el('small','bad','ناقص: '+ms.join('، ')));
    const ac=el('div','wpacts');ac.append(btn('انسخ','sm wp-copy',()=>clxCopy(d,paint)),btn('واتساب','wa sm',()=>clxWa(d,paint)),btn('عدّل','ghost sm',()=>{close();clxOpen(d)}));r.append(t,ac);s2.append(r)})});
  box.append(s2);try{fdSection(box,items)}catch(e){if(window.logErr)logErr('folders: '+e.message)}};paint()}
(function(){const b=$('bcOpenWk');if(!b)return;const p=document.createElement('button');p.type='button';p.className='ghost sm';p.id='wkPrep';p.textContent='🖨 اطبع وابعت الأسبوع';p.onclick=()=>{const r=wkRows();if(!r.length){toast('مفيش مقايسات في الأسبوع ده','bad');return}wpOpen(r)};b.after(p)})();

/* ===== تعبئة النماذج من شاشة الأسبوع، والرجوع للطباعة ===== */
var WPF=null;
function wpFill(o,list,items){['wpModal','bcModal'].forEach(i=>{const x=$(i);if(x)x.remove()});['gsModal','ppModal','tdModal','wkModal'].forEach(i=>{const x=$(i);if(x)x.classList.add('hidden')});try{edModal('edcard',false);edModal('lvrEd',false)}catch(e){}
 CLX.key=o.d.key||null;WPF=null;svRestoreMain({h:o.h,row:o.row,q:o.q,v:o.v});WPF={est:o.d.est,list,items};setExportMsg('');wpfPaint();setTimeout(()=>{$('s3').scrollIntoView({block:'start'});scrollBy(0,-130)},80)}
/* يحفظ اللي اتكتب (على الجهاز والشيت) من غير ما يعمل نسخة تانية من نفس المقايسة */
function wpfSave(){if(!approved||!WPF)return;const c=cols(),est=String(approved[c.estimate]||'').trim();if(eqKey(est)!==eqKey(WPF.est))return;const n=units().length,br=String(approved[c.branch]||'').trim(),old=svAll().filter(x=>x.kind==='main'&&eqKey(x.est)===eqKey(est)).sort((a,b)=>(b.ts||0)-(a.ts||0))[0];
 lsSet(draftKey(),JSON.stringify({q:quantities,v:values}));svPut({key:old?old.key:'main|'+est+'|'+br,kind:'main',est,branch:br,station:String(approved[c.station]||''),label:n+' نموذج ما قبل التشغيل'},{h:headers,row:approved,q:quantities,v:values})}
function wpfBack(){const it=WPF.items;if(hxOrigin('wp'))return hxReturn();wpfSave();WPF=null;wpfPaint();wpOpen(it)}
async function wpfNext(){const L=WPF.list,items=WPF.items,i=L.findIndex(d=>eqKey(d.est)===eqKey(WPF.est)),d=L[i+1];if(!d)return;wpfSave();const x=await wpExisting(d);if(x.err){toast('تعذر فتح نماذج '+d.est+' دلوقتي','bad');return}wpApply(x,d);wpFill(Object.assign(x,{d}),L,items)}
function wpfPaint(){let b=$('wpfBar');if(!b){b=document.createElement('div');b.id='wpfBar';b.innerHTML='<div><b></b><small></small></div><button type="button" class="ghost" data-n>المقايسة اللي بعدها</button><button type="button" data-b>رجوع للطباعة</button>';$('exportbar').prepend(b);b.querySelector('[data-b]').onclick=wpfBack;b.querySelector('[data-n]').onclick=wpfNext}
 const on=!!(WPF&&approved&&eqKey(approved[cols().estimate])===eqKey(WPF.est));document.body.classList.toggle('wpfill',on);if(!on){b.className='hidden';return}b.className='';
 const i=WPF.list.findIndex(d=>eqKey(d.est)===eqKey(WPF.est));b.querySelector('b').textContent=cdText('نماذج '+WPF.est);b.querySelector('small').textContent=(i+1)+' من '+WPF.list.length+' في الأسبوع';b.querySelector('[data-n]').classList.toggle('hidden',i<0||i>=WPF.list.length-1)}
var wpfCb0=cbPaint;cbPaint=function(){wpfCb0();try{wpfPaint()}catch(e){}};
