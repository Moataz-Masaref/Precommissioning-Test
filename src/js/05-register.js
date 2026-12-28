/* ---------- Tab 3: assets register (table + editor) ---------- */
const LOG_KEY='secpc:log';let LOG={};
function logLoad(){try{LOG=JSON.parse(localStorage.getItem(LOG_KEY)||'{}')||{}}catch(e){LOG={}}}
function logSave(){tickClear();lsSet(LOG_KEY,JSON.stringify(LOG))}
logLoad();
function matchVals(vals,q){const qn=norm(q);if(!qn)return true;const qz=qn.replace(/^0+/,'');return vals.some(v=>{const n=norm(v);return n.includes(qn)||(qz&&n.replace(/^0+/,'').includes(qz))})}
const eqKey=v=>norm(v).replace(/^0+/,'');
const SEL={net:['OH','UG','OH/UG'],consultant:['المكيال السعودي','سعود كونسلت','الصخرة'],supervisor:['محمد راجح','طلال','مسفر','عبد الرحمن العتيق']};
const EQS=['RMU','MRMU','SMART RMU','SMART MRMU','TF','MV Cable','OHL','LV Checklist'];
const FIELDS=[['est','رقم المقايسة','text'],['branch','الكود الداخلي للفرع','text'],['wtype','نوع أمر العمل','text'],['net','نوع الشبكة','net'],['date','تاريخ الفحص','date'],['consultant','الأستشاري','consultant'],['region','المنطقة','text'],['station','رقم المحطة','text'],['supervisor','مشرف الأصول','supervisor']];
const OKF=[['sigC','توقيع الأستشاري'],['stampC','ختم الأستشاري'],['sigA','توقيع الأصول'],['email','إرسال الأيميل لأعتماد الأصول'],['odoo','إضافة البنود وكشف الإنجاز في Odoo'],['done','تم الأنتهاء']];
function blankRec(){return {est:'',branch:'',wtype:'',net:'',date:'',consultant:'',region:'',station:'',supervisor:'',eq:{},cabTotal:'',cabDone:'',sigC:'',stampC:'',sigA:'',email:'',odoo:'',done:'',note:''}}
function recStatus(r){
 const miss=[];FIELDS.forEach(([k,l])=>{if(!String(r[k]||'').trim())miss.push(l)});
 const eq=r.eq||{},req=EQS.filter(e=>eq[e]);if(!req.length)miss.push('المعدات المطلوب اختبارها (لم تتحدد)');
 let untested=req.filter(e=>eq[e]!=='done');
 if(eq['MV Cable']){const tot=parseInt(r.cabTotal,10)||0,dn=parseInt(r.cabDone,10)||0;
  if(!tot)miss.push('عدد الكابلات');
  else{untested=untested.filter(e=>e!=='MV Cable');if(dn>tot)miss.push('عدد الكابلات المختبرة أكبر من الإجمالي');else if(dn<tot)untested.push('MV Cable ('+dn+' من '+tot+' كابلات)')}}
 OKF.forEach(([k,l])=>{const v=r[k]||'';if(v!=='OK')miss.push(l+(v==='NOT OK'?' (NOT OK)':''))});
 return {miss,untested,req,complete:!miss.length&&!untested.length}}
function wtCode(s){s=String(s||'').trim();const m=/-\s*(\d{2,4})/.exec(s);return m?m[1]:s}
/* ===== الكود الداخلي مع كل رقم مقايسة =====
   cdOf = الكود من أي مصدر، cdLine = سطر تحت الرقم في أي كارت، cdText = جوه أي رسالة أو عنوان */
function cdOf(est,rec){est=String(est||'').trim();if(!est)return '';const v=x=>String((x&&x.branch)||'').trim();let c=v(rec)||v(regFind(est))||v(lvrFind(est));if(c)return c;try{const r=xlRowOf(est);c=r?String(r[cols().branch]||'').trim():''}catch(e){}return c||v(pipeMap()[eqKey(est)])}
function cdLine(est,rec){const c=cdOf(est,rec);if(!c)return '';const s=document.createElement('bdi');s.className='cdl';s.textContent=c;return s}
function cdText(t){if(typeof t!=='string')return t;try{return t.replace(/(^|[^\d.,\-\/])(\d{6,12})(?![\d.\-\/])/g,(m,a,est,i)=>{const c=cdOf(est);return c&&!t.includes(c)?a+est+' ('+c+')':m})}catch(e){return t}}
/* نوع أمر العمل بالاسم كامل، من ملف المقايسات أو من كود السجل */
function wtTidy(s){return String(s||'').replace(/\s+/g,' ').trim()}
var WTN=null;function wtName(code){code=String(code||'').trim();if(!code)return '';if(!WTN||WTN.rows!==dataRows){const m=new Map(),c=cols();if(c.wtype)dataRows.forEach(r=>{const t=wtTidy(r[c.wtype]),k=(/^\d{2,4}/.exec(t)||/\d{2,4}/.exec(t)||[''])[0];if(k&&!m.has(k))m.set(k,t)});WTN={rows:dataRows,m}}return WTN.m.get(code)||code}
function wtOf(est,rec){const r=xlRowOf(est),c=cols(),t=r&&c.wtype?wtTidy(r[c.wtype]):'';return t||wtName((rec||LOG[est]||LVREG[est]||{}).wtype)}
function xlRow(est){if(!est||!dataRows.length)return null;const c=cols();return xlIndex(c.estimate).raw.get(String(est).trim())||null}
/* فهرس بأرقام المقايسات بدل اللف على الملف كله مع كل بحث */
var XLI=null;function xlIndex(col){if(XLI&&XLI.rows===dataRows&&XLI.col===col&&XLI.n===dataRows.length)return XLI;const raw=new Map(),key=new Map();dataRows.forEach(r=>{const v=String(r[col]||'').trim(),k=eqKey(r[col]);if(!raw.has(v))raw.set(v,r);if(!key.has(k))key.set(k,r)});return XLI={rows:dataRows,col,n:dataRows.length,raw,key}}
function xlInfo(r){const c=cols(),cons=cleanConsultant(r[c.consultant]);return {est:String(r[c.estimate]||'').trim(),branch:String(r[c.branch]||'').trim(),station:String(r[c.station]||'').trim(),region:String(r[c.region]||'').trim(),consultant:SEL.consultant.includes(cons)?cons:'',wtype:wtCode(r[c.wtype])}}
function xlFind(field,val){const v=eqKey(val);if(!v||!dataRows.length)return [];const c=cols(),col=c[field];if(!col)return [];return dataRows.filter(r=>eqKey(r[col])===v&&String(r[c.estimate]||'').trim())}
function logBackfill(){let n=0;Object.values(LOG).forEach(l=>{const r=xlRow(l.est);if(!r)return;const x=xlInfo(r);let ch=false;['branch','station','region','consultant','wtype'].forEach(k=>{if(!String(l[k]||'').trim()&&x[k]){l[k]=x[k];ch=true}});if(ch){l.ts=Date.now();qOp({type:'upsert',entry:l});n++}});if(n)logSave();return n}
function findDup(rec,exceptEst){const e=eqKey(rec.est),b=norm(rec.branch);return Object.values(LOG).find(l=>l.est!==exceptEst&&((e&&eqKey(l.est)===e)||(b&&norm(l.branch)===b)))||null}

/* ---- editor ---- */
let ED={mode:'add',rec:blankRec(),orig:null};
function openEditor(rec,mode){ED={mode,rec:JSON.parse(JSON.stringify(rec)),orig:rec.est};renderEditor();$('edcard').scrollIntoView({behavior:'smooth',block:'start'});edModal('edcard',true)}
function newEditor(){ED={mode:'add',rec:blankRec(),orig:null};renderEditor()}
function statusBanner(){
 const r=ED.rec,s=recStatus(r),b=$('edBanner');b.replaceChildren();
 if(ED.mode==='add'&&!r.est&&!r.branch&&!r.station){b.className='edbanner new';b.textContent='اكتب رقم المقايسة أو الكود الداخلي أو رقم المحطة وباقي البيانات بتتملا من الملف. اختار المعدات (أصفر = مطلوبة، أخضر = تم الاختبار).';return}
 if(s.complete){b.className='edbanner ok';b.innerHTML='<b>✔ تم الانتهاء</b> كل البيانات مكتملة وتم الأختبار لكل المعدات.';return}
 b.className='edbanner bad';const h=document.createElement('b');h.textContent='⚠ ناقصة:';b.append(h);
 s.untested.forEach(e=>{const c=document.createElement('span');c.className='mchip u';c.textContent='معدة لم تُختبر: '+e;b.append(c)});
 s.miss.forEach(m=>{const c=document.createElement('span');c.className='mchip m';c.textContent=m;b.append(c)});missFold(b,s.untested.length+s.miss.length)}
/* صندوق الناقص: سطر واحد «⚠ ناقص N» ويتفتح بدوسة (الحالة بتتفتكر) */
var MISS_OPEN=false;try{MISS_OPEN=localStorage.getItem('secpc:missOpen')==='1'}catch(e){}
function missFold(b,n){const h=b.querySelector('b');if(!h)return;b.classList.add('fold');b.classList.toggle('open',MISS_OPEN);h.textContent='⚠ ناقص '+(n===2?'حاجتين':n+(n>=3&&n<=10?' حاجات':' حاجة'));
 const t=document.createElement('span');t.className='mtog';t.textContent=MISS_OPEN?'إخفاء ▴':'اعرض ▾';h.after(t);
 b.onclick=e=>{if(e.target.closest('.mchip'))return;MISS_OPEN=!MISS_OPEN;try{localStorage.setItem('secpc:missOpen',MISS_OPEN?'1':'0')}catch(x){}document.querySelectorAll('.edbanner.fold').forEach(x=>{x.classList.toggle('open',MISS_OPEN);const tt=x.querySelector('.mtog');if(tt)tt.textContent=MISS_OPEN?'إخفاء ▴':'اعرض ▾'})}}
function paintEditor(){
 statusBanner();
 document.querySelectorAll('#edForm .edf[data-k]').forEach(w=>{const k=w.dataset.k,v=ED.rec[k]||'';const isOk=OKF.some(o=>o[0]===k);
  w.classList.toggle('miss',!isOk&&!String(v).trim());w.classList.toggle('okv',isOk&&v==='OK');w.classList.toggle('nok',isOk&&v==='NOT OK')});
 const dup=ED.mode==='add'?findDup(ED.rec,null):null,box=$('edDup');if(box){box.replaceChildren();if(dup){box.style.display='';const sp=document.createElement('span');sp.textContent='⚠ فيه صف مطابق: المقايسة '+dup.est+' · الكود '+(dup.branch||'—')+'. مينفعش تتضاف تاني.';const bt=document.createElement('button');bt.textContent='فتحه للتعديل';bt.onclick=()=>openEditor(dup,'edit');box.append(sp,bt)}else box.style.display='none'}}
function aLookup(src){
 if(ED.mode!=='add')return;
 const col={est:'estimate',branch:'branch',station:'station'}[src],val=ED.rec[src],hint=$('edHint');hint.replaceChildren();
 const setAuto=(k,v)=>{ED.rec[k]=v;const el=$('ed_'+k);if(el){el.value=v;el.parentElement.classList.toggle('autof',!!v)}};
 const clearAuto=ex=>FIELDS.forEach(([k])=>{if(k!==ex&&['est','branch','station','region','consultant','wtype'].includes(k)){const el=$('ed_'+k);if(el&&el.parentElement.classList.contains('autof')){setAuto(k,'');el.parentElement.classList.remove('autof')}}});
 const ms=xlFind(col,val);
 if(!ms.length){clearAuto(src);hint.textContent=dataRows.length?(eqKey(val)?'مفيش مقايسة بالقيمة دي في ملف المقايسات — اكتب البيانات بإيدك.':''):'ارفع ملف المقايسات (في أول الصفحة) عشان البيانات تتملا تلقائي.';paintEditor();return}
 if(ms.length===1){const x=xlInfo(ms[0]);Object.keys(x).forEach(k=>{setAuto(k,x[k])});hint.textContent='✔ اتجابت البيانات من الملف — راجعها.';paintEditor();return}
 clearAuto(src);hint.append('فيه '+ms.length+' مقايسات بنفس القيمة، اختار: ');
 ms.slice(0,6).forEach(r=>{const x=xlInfo(r),b=document.createElement('button');b.type='button';b.className='ghost sm';b.textContent=x.est+' · '+(x.branch||'—')+' · '+(x.station||'—');b.onclick=()=>{Object.keys(x).forEach(k=>setAuto(k,x[k]));hint.textContent='✔ اتجابت البيانات من الملف.';paintEditor()};hint.append(b)});paintEditor()}
function cabShow(){const c=$('edCab');if(!c)return;const on=!!(ED.rec.eq||{})['MV Cable'];c.style.display=on?'':'none';cabSync(true)}
function cabSync(quiet){const r=ED.rec;if(!(r.eq||{})['MV Cable']){return}
 const tot=parseInt(r.cabTotal,10)||0,dn=parseInt(r.cabDone,10)||0;
 if(tot>0&&!quiet){const ns=dn>=tot?'done':'req';if(r.eq['MV Cable']!==ns){r.eq['MV Cable']=ns;const b=document.querySelector('#edForm .eqchip[data-eq="MV Cable"]');if(b&&b._paint)b._paint()}}
 const st=$('edCabSt');if(st)st.textContent=tot>0?(dn>=tot?'✔ كل الكابلات ('+tot+') تم الأختبار':'متبقي '+Math.max(0,tot-dn)+' كابل من '+tot+' لم يتم اختباره'):'اكتب عدد الكابلات الكلي في المقايسة'}
function renderEditor(){renderEditor0();edHeroPaint('edcard');locPaint('edcard',ED.rec.est);lockPaint('edcard',ED.mode==='edit'&&!ED.unlocked&&isDoneMV(LOG[ED.orig]||ED.rec),'المقايسة '+(ED.rec.est||'')+' تم الانتهاء منها',()=>{ED.unlocked=true;renderEditor()},()=>newEditor())}
function renderEditor0(){
 const r=ED.rec,box=$('edForm');box.replaceChildren();
 $('edTitle').textContent=ED.mode==='add'?'إضافة مقايسة جديدة':cdText('تعديل المقايسة '+r.est);$('edcard').classList.toggle('edit',ED.mode==='edit');
 FIELDS.forEach(([k,l,type])=>{
  const w=document.createElement('label');w.className='edf';w.dataset.k=k;w.append(l);let el;
  if(SEL[type]){el=document.createElement('select');[''].concat(SEL[type]).forEach(o=>{const op=document.createElement('option');op.value=o;op.textContent=o||'— اختار —';el.append(op)});el.value=r[k]||''}
  else{el=document.createElement('input');el.type=type;el.value=r[k]||'';el.autocomplete='off';if(k==='est'&&ED.mode==='edit')el.readOnly=true}
  el.id='ed_'+k;
  el.addEventListener('input',()=>{r[k]=el.value;w.classList.remove('autof');if(['est','branch','station'].includes(k))aLookup(k);else paintEditor()});
  el.addEventListener('change',()=>{r[k]=el.value;paintEditor()});
  w.append(el);box.append(w)});
 const hint=document.createElement('div');hint.id='edHint';hint.className='lgfillnote';hint.style.gridColumn='1/-1';box.append(hint);
 const dup=document.createElement('div');dup.id='edDup';dup.className='dupwarn';dup.style.display='none';box.append(dup);
 const s1=document.createElement('div');s1.className='edsec';s1.textContent='المعدات المطلوب اختبارها (اضغط: أصفر = مطلوبة ← أصفر ✔ = تم الأختبار ← إلغاء)';box.append(s1);
 const row=document.createElement('div');row.className='eqrow';
 EQS.forEach(e=>{const b=document.createElement('button');b.type='button';
  const paint=()=>{const s=(r.eq||{})[e]||'';b.className='eqchip '+s;b.innerHTML='';b.append(e);const sm=document.createElement('small');sm.textContent=s==='done'?'تم الأختبار':(s==='req'?'مطلوبة':'—');b.append(sm)};
  b.onclick=()=>{r.eq=r.eq||{};const s=r.eq[e]||'';if(!s)r.eq[e]='req';else if(s==='req')r.eq[e]='done';else delete r.eq[e];paint();cabShow();paintEditor()};b._paint=paint;b.dataset.eq=e;paint();row.append(b)});box.append(row);
 const cab=document.createElement('div');cab.id='edCab';cab.className='cabbox';cab.style.display='none';
 cab.innerHTML='<b>🔌 كابلات الاختبار (MV Cable)</b>';
 const mkc=(k,lbl)=>{const w=document.createElement('label');w.className='edf';w.dataset.k=k;w.append(lbl);const i=document.createElement('input');i.type='number';i.min=0;i.step=1;i.inputMode='numeric';i.value=r[k]||'';i.id='ed_'+k;
  i.addEventListener('input',()=>{r[k]=i.value;cabSync();paintEditor()});w.append(i);cab.append(w)};
 mkc('cabTotal','عدد الكابلات في المقايسة');mkc('cabDone','عدد الكابلات اللي اتختبرت');
 const cs=document.createElement('div');cs.id='edCabSt';cs.className='lgfillnote';cab.append(cs);box.append(cab);cabShow();
 const s2=document.createElement('div');s2.className='edsec';s2.textContent='الاعتمادات';box.append(s2);
 OKF.forEach(([k,l])=>{const w=document.createElement('label');w.className='edf';w.dataset.k=k;w.append(l);const el=document.createElement('select');['','OK','NOT OK'].forEach(o=>{const op=document.createElement('option');op.value=o;op.textContent=o||'— اختار —';el.append(op)});el.value=r[k]||'';
  el.onchange=()=>{r[k]=el.value;paintEditor()};w.append(el);box.append(w)});
 const wn=document.createElement('label');wn.className='edf';wn.style.gridColumn='1/-1';wn.append('ملاحظات');const nt=document.createElement('input');nt.type='text';nt.value=r.note||'';nt.oninput=()=>{r.note=nt.value};wn.append(nt);box.append(wn);
 const bt=document.createElement('div');bt.className='edbtns';
 const sv=document.createElement('button');sv.textContent=ED.mode==='add'?'➕ إضافة للسجل':'💾 حفظ التعديل';sv.onclick=saveEditor;bt.append(sv);
 if(ED.mode==='edit'){const nw=document.createElement('button');nw.className='ghost';nw.textContent='＋ مقايسة جديدة';nw.onclick=newEditor;bt.append(nw);
  const dl=document.createElement('button');dl.className='ghost';dl.style.color='#a4281b';dl.textContent='🗑 حذف';dl.onclick=()=>{const rec=LOG[r.est]||r,k=rec.est;delete LOG[k];logSave();newEditor();renderLog();edModal('edcard',false);undoable('🗑 اتحذفت المقايسة '+k,()=>{LOG[k]=rec;logSave();renderLog()},()=>qOp({type:'delete',est:k}),'mv',k)};bt.append(dl)}
 else{const cl=document.createElement('button');cl.className='ghost';cl.textContent='مسح الخانات';cl.onclick=newEditor;bt.append(cl)}
 const ph=document.createElement('div');ph.className='lgfillnote';ph.id='edMsg';bt.append(ph);box.append(bt);
 paintEditor()}
function isDoneMV(r){return !!r&&(r.done==='OK'||recStatus(r).complete)}
function isDoneLV(r){return !!r&&(r.done==='OK'||lvrStatus(r).complete)}
function lockPaint(card,locked,label,onUnlock,onNew){const c=$(card);if(!c)return;c.classList.toggle('locked',locked);let b=c.querySelector('.lockbar');if(b)b.remove();
 c.querySelectorAll('input,select,textarea,button').forEach(el=>{if(el.classList.contains('edclose')||el.closest('.edhero'))return;if(locked){if(!el.disabled){el.disabled=true;el.dataset.lk='1'}}else if(el.dataset.lk){el.disabled=false;delete el.dataset.lk}});if(!locked)return;
 b=document.createElement('div');b.className='lockbar';b.append('🔒 '+label+' — مقفولة عشان ما تتعدلش بالغلط');
 const u=document.createElement('button');u.type='button';u.className='ghost sm';u.textContent='🔓 فتح للتعديل';u.onclick=()=>{if(confirm('المقايسة دي تم الانتهاء منها. متأكد إنك عايز تعدّل فيها؟'))onUnlock()};
 const n=document.createElement('button');n.type='button';n.className='ghost sm';n.textContent='＋ مقايسة جديدة';n.onclick=onNew;b.append(u,n);const bn=c.querySelector('.edbanner');if(bn)bn.after(b);else c.append(b)}
function saveEditor(){
 const r=ED.rec;r.est=String(r.est||'').trim();
 if(!r.est){alert('اكتب رقم المقايسة (أو الكود الداخلي أو رقم المحطة وهيتجاب من الملف)');return}
 const dup=findDup(r,ED.mode==='edit'?ED.orig:null);
 if(dup){if(confirm('في صف مطابق (المقايسة '+dup.est+' · الكود '+(dup.branch||'—')+').\nمينفعش تتضاف مقايسة برقم أو كود متكرر.\n\nهل تريد التعديل على الصف الموجود؟'))openEditor(dup,'edit');return}
 const rec=Object.assign({},r,{est:r.est,ts:Date.now()});
 if(ED.mode==='edit'&&ED.orig&&ED.orig!==rec.est){delete LOG[ED.orig];qOp({type:'delete',est:ED.orig})}
 LOG[rec.est]=rec;logSave();qOp({type:'upsert',entry:rec});
 const wasAdd=ED.mode==='add';
 if(wasAdd){newEditor();toast('✔ اتضافت المقايسة '+rec.est)}else{ED.orig=rec.est;ED.unlocked=false;renderEditor();toast('✔ اتحفظ تعديل المقايسة '+rec.est)}edModal('edcard',false);try{if(approved)paintRegAlert()}catch(e){}
 renderLog()}

/* ---- search + table ---- */
let lgFilter='all';
function badge(s){const d=document.createElement('span');d.className='sbdg '+(s.complete?'ok':'bad');d.textContent=s.complete?'✔ تم الانتهاء':(s.untested.length?'⚠ معدات لم تُختبر':'⚠ ناقصة');return d}
function renderSearch(){
 const q=$('lgq').value.trim(),res=$('lgres');res.replaceChildren();if(!q)return;
 const hit=Object.values(LOG).filter(l=>matchVals([l.est,l.branch,l.station],q));
 hit.slice(0,8).forEach(l=>{const s=recStatus(l),d=document.createElement('div');d.className='sres '+(s.complete?'full':'part');
  const a=document.createElement('div');a.innerHTML='<b></b><small></small>';a.children[0].textContent='المقايسة '+l.est;a.children[1].textContent='الكود: '+(l.branch||'—')+' · المحطة: '+(l.station||'—')+(l.region?' · '+l.region:'');{const w=wtOf(l.est,l);if(w){const z=document.createElement('small');z.textContent=w;a.append(z)}}
  const m=document.createElement('div');
  if(s.complete){m.textContent='كل البيانات مكتملة وتم الأختبار لكل المعدات'}
  else{const p=[];if(s.untested.length)p.push('⚠ معدات لم تُختبر: '+s.untested.join('، '));if(s.miss.length)p.push('ناقص: '+s.miss.join('، '));m.className='why';m.textContent=p.join(' — ')}
  d.append(a,m,badge(s));d.onclick=()=>openEditor(l,'edit');res.append(d)});
 if(hit.length>8){const d=document.createElement('div');d.className='lgcount';d.textContent='و '+(hit.length-8)+' نتيجة تانية في الجدول تحت';res.append(d)}
 const cc=cols(),inLog=new Set(Object.values(LOG).map(l=>l.est)),xs=[];for(const r of dataRows)if(matchVals([r[cc.estimate],r[cc.branch],r[cc.station]],q)&&!inLog.has(String(r[cc.estimate]||'').trim())&&xs.push(r)>=3)break;
 if(!hit.length){const d=document.createElement('div');d.className='lgbanner no';d.textContent='✘ مفيش تسجيل للمقايسة دي — لم يتم الاختبار/الإدخال';res.append(d)}
 xs.slice(0,3).forEach(r=>{const x=xlInfo(r),d=document.createElement('div');d.className='lgbanner maybe';d.innerHTML='<span></span><small></small><button></button>';
  d.children[0].textContent='موجودة في ملف المقايسات: '+x.est;d.children[1].textContent='الكود: '+(x.branch||'—')+' · المحطة: '+(x.station||'—')+' · '+(x.region||'')+(wtTidy(r[cc.wtype])?' · '+wtTidy(r[cc.wtype]):'');
  const bt=d.querySelector('button');bt.textContent='إضافتها للسجل';bt.onclick=()=>{ED={mode:'add',rec:Object.assign(blankRec(),x),orig:null};renderEditor();edModal('edcard',true);$('ed_est').parentElement.classList.add('autof');$('edcard').scrollIntoView({behavior:'smooth'})};res.append(d)})}
/* بيترسم الظاهر بس: كروت على الموبايل أو جدول على الكمبيوتر، و100 مقايسة في المرة */
const CARDS=matchMedia('(max-width:700px)'),CAP={mv:{k:'',n:100},lv:{k:'',n:100}};
function rowCap(kind,rows,k){const c=CAP[kind];k+='|'+((typeof SCOPE!=='undefined'&&SCOPE&&SCOPE[kind])||'');if(c.k!==k){c.k=k;c.n=CARDS.matches?40:100}return rows.length>c.n?rows.slice(0,c.n):rows}
function capMore(kind,total,render){const host=$(kind==='mv'?'lgcards':'lvrcards');if(!host)return;let b=$(kind+'More');if(!b){b=document.createElement('button');b.type='button';b.id=kind+'More';b.className='ghost capmore';host.after(b)}const left=total-CAP[kind].n;const step=CARDS.matches?40:100;b.classList.toggle('hidden',left<=0);b.textContent='اعرض '+Math.min(step,left)+' كمان (باقي '+left+')';b.onclick=()=>{CAP[kind].n+=step;render()}}
CARDS.addEventListener('change',()=>{renderTable();lvrRender()});
function renderTable(){
 const all=Object.values(LOG),sm=new Map(),st=l=>{let s=sm.get(l);if(!s)sm.set(l,s=recStatus(l));return s};
 const nDone=all.filter(l=>st(l).complete).length,nUn=all.filter(l=>st(l).untested.length).length;
 $('lgcount').textContent=all.length?all.length+' مقايسة · مكتملة '+nDone+' · ناقصة '+(all.length-nDone)+' · فيها معدات لم تُختبر '+nUn:'';if((MV_DF||{})[lgFilter])fltChip($('lgcount'),MV_DF[lgFilter].label,()=>{lgFilter='all';renderTable()});mvDash();
 document.querySelectorAll('#lgfilt button').forEach(b=>b.classList.toggle('on',b.dataset.f===lgFilter));
 let rows=scopeRows('mv',all.filter(l=>matchVals([l.est,l.branch,l.station,l.region,l.consultant,l.note],$('lgtq').value)),$('lgtq').value,lgFilter);scopePaint('mv');
 if(lgFilter==='open')rows=rows.filter(l=>!st(l).complete);else if(lgFilter==='untested')rows=rows.filter(l=>st(l).untested.length);else if(lgFilter==='done')rows=rows.filter(l=>st(l).complete);else{const fx=(MV_DF||{})[lgFilter];if(fx)rows=rows.filter(fx.fn)}
 rows=rtSort('mv',rows);
 const shown=rowCap('mv',rows,$('lgtq').value+'|'+lgFilter);capMore('mv',rows.length,renderTable);
 if(CARDS.matches){$('lgthead').replaceChildren();$('lgbody').replaceChildren();mvCards(shown,all.length);return}
 $('lgcards').replaceChildren();rtBuild('mv',shown,{head:$('lgthead'),body:$('lgbody'),open:l=>openEditor(l,'edit'),
  empty:all.length?(scopeInit(),SCOPE.mv==='act'&&!$('lgtq').value.trim()?'✔ مفيش مقايسات شغالة — كله في 📦 الأرشيف':'مفيش نتائج'):'لسه مفيش مقايسات مسجلة — ضيف أول مقايسة من فوق'})}
function renderLog(){renderSearch();renderTable()}
$('lgq').addEventListener('input',renderSearch);$('lgtq').addEventListener('input',renderTable);
document.querySelectorAll('#lgfilt button').forEach(b=>b.onclick=()=>{lgFilter=b.dataset.f;renderTable()});
function dl(name,blob){const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000)}
$('lgcsv').onclick=()=>{const q=s=>'"'+String(s??'').replace(/"/g,'""')+'"';
 const rows=[['الكود الداخلي للفرع','رقم المقايسه','نوع أمر العمل','نوع الشبكة','تاريخ الفحص','الأستشاري','المنطقة','رقم المحطة','مشرف الأصول'].concat(EQS,['عدد الكابلات','تم أختبار','توقيع الأستشاري','ختم الأستشاري','توقيع الأصول','أرسال الأيميل لأعتماد الأصول','إضافة البنود وكشف الإنجاز في Odoo','تم الأنتهاء','ملاحظات','الحالة'])];
 Object.values(LOG).sort((a,b)=>(b.ts||0)-(a.ts||0)).forEach(l=>{const s=recStatus(l);rows.push([l.branch,l.est,l.wtype,l.net,fmtDateRaw(l.date)||l.date,l.consultant,l.region,l.station,l.supervisor].concat(EQS.map(e=>{const v=(l.eq||{})[e];return v==='done'?'✔':(v==='req'?'مطلوب':'')}),[l.cabTotal,l.cabDone,l.sigC,l.stampC,l.sigA,l.email,l.odoo,l.done,l.note,s.complete?'مكتملة':'ناقصة']))});
 dl('سجل-الأصول.csv',new Blob(['\ufeff'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))};
$('lgjson').onclick=()=>dl('سجل-الأصول-نسخة-احتياطية.json',new Blob([JSON.stringify(LOG)],{type:'application/json'}));
$('lgimp').onclick=()=>$('lgfile').click();
$('lgfile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());let n=0;Object.values(d).forEach(l=>{if(l&&l.est){const cur=LOG[l.est];if(!cur||(l.ts||0)>=(cur.ts||0)){LOG[l.est]=l;n++;qOp({type:'upsert',entry:l})}}});logSave();renderLog();alert('تم استرجاع '+n+' مقايسة')}catch(err){alert('الملف مش نسخة احتياطية صالحة')}e.target.value=''};
renderEditor();
