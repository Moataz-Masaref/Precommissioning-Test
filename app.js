
const LAYOUT=DATA.layout,IMGS=DATA.imgs;
/* ================= فهرس الكود =================
  1. Step 1: data file
  2. التخزين: localStorage للصغير، IndexedDB للبيانات الكبيرة
  3. draft persistence
  4. Step 2: choose forms
  5. progress
  6. Excel-like sheet rendering
  7. Export (Excel keeps the original workbook; PDF is rendered from the same layout)
  8. Tab 2: consultant WhatsApp message
  9. Tab 3: assets register (table + editor)
 10. editor
 11. search + table
 12. cross-device sync via Google Apps Script (optional)
 13. تعارض: نفس المقايسة اتعدلت من جهازين
 14. تنبيه: المقايسة دي موجودة في سجل الأصول؟
 15. تبويب LV (مستقل عن باقي الأداة)
 16. سجل اختبارات LV (متزامن مع شيت «سجل LV»)
 17. النماذج المحفوظة (منفصلة عن السجلات — متزامنة مع شيت «النماذج المحفوظة»)
 18. مقايسة MV يدوي (من غير ملف)
 19. واجهة v44: أيقونات + رسائل منبثقة + نوافذ التعديل + كروت + شريط سفلي
 20. رسائل منبثقة
 21. نوافذ إضافة/تعديل المقايسة
 22. كروت السجل على الموبايل
 23. تحميل السجل (شكل رمادي بدل الفاضي)
 24. الشريط السفلي
 25. الهيدر بيصغر مع النزول (موبايل)
 26. زرار التصدير المجمّع (موبايل)
 27. أزرار «مقايسة جديدة»
 28. الأيقونات
 29. وضع القايمة (إدخال سهل على الموبايل)
 30. علامة المزامنة
 31. تراجع بعد الحذف
 32. جدول الأسبوع من الكليشات
 33. صور جاية من «مشاركة» في الاستوديو
 34. الحركة والاهتزاز
 35. بحث شامل
 36. تنبيه النسخة الجديدة
 37. تحميل PDF مباشر (النموذج بالعرض + الصور بالطول) — بيتعمل جوه الأداة من غير نافذة طباعة
 38. اقتراحات الكتابة + التحقق من الإحداثيات + مراجعة قبل التصدير
 39. لوحات المتابعة
 40. الإعدادات: الشكل + النسخ الاحتياطي
 41. صفحة النهارده
 42. الأرشيف (المكتمل يتخفى من السجل)
 43. وضع التركيز
 44. دليل الاستخدام
 45. جدول السجل الذكي (أعمدة ثابتة + ترتيب + إخفاء أعمدة)
 46. شريط المقايسة الحالية
 47. تنبيه الخانات الناقصة في النموذج نفسه
 48. شكل الواجهة + الخط
   (دوّر على عنوان القسم عشان توصله)
================================================= */
const META={"labels":{"MV Cable":{"B2":"City/Area","E2":"Rated Voltage (KV)","B4":"Main work order No","E4":"Testing work order No","E5":"Feeder Functional Location","B6":"Date of cable Installation","E6":"Number of joint","C7":"Length (m)","B8":"Number of cores","B9":"Site coordinate (from)","E9":"Site coordinate (to)"},"RMU":{"C3":"Main work order No","I3":"Testing work order No","C4":"S/S Functional location","I4":"Feeder Functional Location","C5":"Substation NO","I5":"Rated voltage (KV)","C6":"Substation coordinates: (X,Y)","I6":"Serial No.","C7":"RMU Manufacturer","B27":"Substation rating( KVA)","D27":"Protection relay type","G27":"CT Ratio Available","J27":"CT Ratio Connected","A31":"O/C — Over-current (A)","C31":"O/C — Curve","D31":"O/C — Time/ TMS","E31":"O/C — Instantaneous (A)","F31":"O/C — Inst. Time (S)","G31":"E/F — Over-current (A)","H31":"E/F — Curve","I31":"E/F — Time/ TMS","J31":"E/F — Instantaneous (A)","K31":"E/F — Inst. Time (S)"},"MRMU":{"D4":"Main work order No","I4":"Testing work order No","D5":"Substation NO","I5":"Rated voltage (KV)","D6":"Substation coordinates: (X ,Y)","I6":"Serial No.","D7":"RMU Manufacturer"},"TR":{"C4":"Main work order No","G4":"Testing work order No","C5":"Manufacturer","G5":"Primary Rated voltage (KV)","C6":"Rated power (kVA)","G6":"Secondary rated voltage (V)","C7":"Location (X,Y)","G7":"Serial No.","G8":"Functional Location"},"MV OVERHEAD LINES":{"C4":"Main work order No","F4":"Testing work order No","C5":"Rated voltage (KV)","F5":"Main SS & Feeder","C6":"Site coordinate (from)","F6":"Site coordinate (to)"},"SMART MRMU":{"C3":"Main work order No","I3":"Testing work order No","C4":"Main Substaion/Feeder","I4":"Feeder Functional Location","C5":"Substation NO","I5":"Rated voltage (KV)","C6":"Substation coordinates: (X,Y)","I6":"Serial No.","C7":"RMU Manufacturer"},"SMART RMU":{"D4":"Main work order No","J4":"Testing work order No","D5":"Main Substaion/Feeder","J5":"Feeder Functional Location","D6":"Substation NO","J6":"Rated voltage (KV)","D7":"Substation coordinates: (X,Y)=","J7":"Serial No.","D8":"RMU Manufacturer"},"LV equipements check list":{"D5":"Main work order No","I5":"Testing work order No","D6":"Substation Functional Loc","D7":"site coordinates: (X,Y)","I7":"Serial no."}},"forms":[{"name":"MV Cable","index":1,"fields":["B2","E2","B4","E4","E5","B6","E6","C7","B8","B9","E9"],"footer":{"branch":"E48","consultant":"E49","station":"E50"},"wo":["B4","E4"],"co":[],"grp":{"E5":"feeder"},"pre":[],"pa":"$A$1:$E$51","land":false,"box":[1,1,5,51]},{"name":"RMU","index":2,"fields":["C3","I3","C4","I4","C5","I5","C6","I6","C7","B27","D27","G27","J27","A31","C31","D31","E31","F31","G31","H31","I31","J31","K31"],"footer":{"branch":"H47","consultant":"H48","station":"H49"},"wo":["C3","I3"],"co":["C6"],"grp":{"C6":"coord","I4":"feeder"},"pre":["C4"],"pa":"$A$1:$K$50","land":false,"box":[1,1,11,50]},{"name":"MRMU","index":3,"fields":["D4","I4","D5","I5","D6","I6","D7"],"footer":{"branch":"I57","consultant":"I58","station":"I59"},"wo":["D4","I4"],"co":["D6"],"grp":{"D6":"coord"},"pre":[],"pa":"$B$2:$K$61","land":false,"box":[2,2,11,61]},{"name":"TR","index":4,"fields":["C4","G4","C5","G5","C6","G6","C7","G7","G8"],"footer":{"branch":"G36","consultant":"G37","station":"G38"},"wo":["C4","G4"],"co":["C7"],"grp":{"C7":"coord"},"pre":["G8"],"pa":"$B$2:$I$39","land":true,"box":[2,2,9,39]},{"name":"MV OVERHEAD LINES","index":5,"fields":["C4","F4","C5","F5","C6","F6"],"footer":{"branch":"F26","consultant":"F27","station":"F28"},"wo":["C4","F4"],"co":[],"grp":{},"pre":[],"pa":"$B$2:$G$30","land":true,"box":[2,2,7,30]},{"name":"SMART MRMU","index":6,"fields":["C3","I3","C4","I4","C5","I5","C6","I6","C7"],"footer":{"branch":"I43","consultant":"I44","station":"I45"},"wo":["C3","I3"],"co":["C6"],"grp":{"C6":"coord","I4":"feeder"},"pre":[],"pa":"$A$1:$K$46","land":true,"box":[1,1,11,46]},{"name":"SMART RMU","index":7,"fields":["D4","J4","D5","J5","D6","J6","D7","J7","D8"],"footer":{"branch":"J40","consultant":"J41","station":"J42"},"wo":["D4","J4"],"co":["D7"],"grp":{"D7":"coord","J5":"feeder"},"pre":[],"pa":"$B$2:$L$43","land":true,"box":[2,2,12,43]},{"name":"LV equipements check list","index":8,"fields":["D5","I5","D6","D7","I7"],"footer":{"branch":"H29","consultant":"H30","station":"H31"},"wo":["D5","I5"],"co":["D7"],"grp":{"D7":"coord"},"pre":["D6"],"pa":"$B$3:$L$32","land":true,"box":[2,3,12,32]}]};
const FORMS=META.forms,FIELD_LABELS=META.labels;
const TEMPLATE='';
const AR_NAME={'MV Cable':'كابل أرضي جهد متوسط','RMU':'RMU تقليدي','MRMU':'RMU بعدّاد (Metered)','TR':'محوّل توزيع','MV OVERHEAD LINES':'خطوط هوائية جهد متوسط','SMART MRMU':'Smart RMU بعدّاد','SMART RMU':'Smart RMU','LV equipements check list':'قائمة فحص جهد منخفض (LV)'};
const $=id=>document.getElementById(id);
let dataRows=[],headers=[],chosen=null,approved=null,values={},quantities={},selectedKey=null,zoom=1,fitMode=true;

function norm(x){return String(x??'').trim().toLowerCase().replace(/[\s_\-–—:：/\\()]+/g,'').replace(/أ|إ|آ/g,'ا').replace(/ة/g,'ه')}
function column(keys){return headers.find(h=>keys.some(k=>norm(h)===norm(k)))||headers.find(h=>keys.some(k=>norm(h).includes(norm(k))))}
/* نتيجة التعرّف على الأعمدة بتتحفظ لكل ملف بدل ما تتحسب مع كل صف */
const COLS_C=new WeakMap();
const cols=()=>{let x=COLS_C.get(headers);if(!x||x.n!==headers.length){x={n:headers.length,c:Object.freeze(colsFind())};COLS_C.set(headers,x)}return x.c};
/* ذاكرة قصيرة: نفس الحسبة ما تتعادش جوه نفس اللحظة، وبتتمسح مع أي حفظ */
var TICK=null;function tickClear(){TICK=null}
function tickGet(k,fn){if(!TICK){TICK={};queueMicrotask(tickClear)}return k in TICK?TICK[k]:(TICK[k]=fn())}
const colsFind=()=>({estimate:column(['العنوان','رقم المقايسة','المقايسة']),branch:column(['الكود الداخلي للفرع','رقم الكود الداخلي للفرع']),consultant:column(['الاستشاري','الأستشاري']),station:column(['رقم المحطة']),coord:column(['الاحداثيات','احداثيات','الإحداثيات','coordinates','coordinate']),region:column(['المنطقة','الحي']),loc:column(['الموقع','رابط']),wtype:column(['نوع أمر العمل','نوع العمل']),notice:column(['رقم الفصل','رقم الأشعار','الفصل'])});
const SS_PREFIX='4100-KKS-';
const FOOT_LBL={branch:'الكود الداخلي للفرع',consultant:'الاستشاري',station:'رقم المحطة'};
function note(t,cls){const m=$('message');m.textContent=cdText(t);m.className='note '+(cls||'')}
function setStep(n){document.querySelectorAll('.step').forEach(s=>{const k=+s.dataset.s;s.classList.toggle('on',k===n);s.classList.toggle('done',k<n)})}

/* ---------- Step 1: data file ---------- */
async function readFile(file){
 try{
  await libs; if(typeof XLSX==='undefined')throw Error('مكتبة قراءة Excel غير متاحة، اتصل بالإنترنت');
  const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});
  const sheet=xlLinks(wb.Sheets[wb.SheetNames[0]]);
  loadGrid(XLSX.utils.sheet_to_json(sheet,{header:1,defval:'',raw:false}),file.name);
 }catch(err){note('خطأ: '+err.message,'bad')}
}
/* تحميل جدول المقايسات (من ملف على الجهاز أو من الدرايف). silent = تحديث في الخلفية من غير ما يلغي المقايسة المفتوحة */
function loadGrid(grid,name,o){o=o||{};let oldXl=null;try{oldXl=clxXlMap(dataRows)}catch(e){}
 const idx=grid.findIndex(r=>r.some(v=>['العنوان','الكودالداخليللفرع','رقمالمقايسة'].includes(norm(v))));
 if(idx<0)throw Error('لم أجد صف عناوين المقايسات في أول شيت');
 headers=grid[idx].map((v,i)=>String(v).trim()||'عمود '+i);
 dataRows=grid.slice(idx+1).filter(r=>r.some(v=>String(v).trim())).map(r=>Object.fromEntries(headers.map((h,i)=>[h,String(r[i]??'').trim()])));
 const geo=geoMv();
 if(!o.silent){chosen=approved=null;$('search').focus()}$('search').disabled=false;$('dropTitle').textContent='✔ '+name+(o.drive?' (من الدرايف)':'');
 note((o.drive?'☁ اتحدّث ملف المقايسات من الدرايف: ':'')+'تم تحميل '+dataRows.length+' صف. ابحث برقم المقايسة أو الكود الداخلي أو رقم المحطة.','good');
 try{idbSet('mvdata',{f:name,h:headers,r:dataRows,t:Date.now(),dt:o.dt||0,geo}).catch(()=>{})}catch(e){}try{if(window.bcRefresh)bcRefresh()}catch(e){}
 {const nb=logBackfill(),nl=lvrBackfill();if(nl)lvrRender();if(nb)note('تم تحميل '+dataRows.length+' صف، وكمّلت بيانات '+nb+' مقايسة في السجل.','good')}renderLog();
 try{const nc=clxFromExcel(oldXl);if(nc)note('📅 اتحدّثت بيانات '+nc+' كليشة في جدول الأسبوع من ملف المقايسات الجديد.','good')}catch(e){}
 if(!o.silent&&$('search').value)try{$('search').oninput()}catch(e){}
 geoDone(geo)}
/* ☁ ملف المقايسات من فولدر على Google Drive: الأداة بتسحب أحدث ملف لوحدها */
var XLD={busy:false,last:0};try{XLD.t=Number(localStorage.getItem('secpc:xldt')||0)}catch(e){XLD.t=0}
function xldSt(t,link){const e=$('xlDriveSt');if(e){e.textContent=t||'';if(link){const a=document.createElement('a');a.href=link;a.target='_blank';a.rel='noopener';a.textContent=' 📂 افتح الفولدر';e.appendChild(a)}e.classList.toggle('hidden',!t)}}
/* LV بياخد نفس ملف المقايسات من الدرايف، إلا لو إنت اخترت ملف LV تاني بإيدك */
function lvSrc(){try{return localStorage.getItem('secpc:lvsrc')||''}catch(e){return ''}}
function lvWantsDrive(){return lvSrc()!=='file'||!lvRows.length}
function lvDriveT(){try{return Number(localStorage.getItem('secpc:lvdt')||0)}catch(e){return 0}}
function lvdSt(t,link){const e=$('lvDriveSt');if(e){e.textContent=t||'';if(link){const a=document.createElement('a');a.href=link;a.target='_blank';a.rel='noopener';a.textContent=' 📂 افتح الفولدر';e.appendChild(a)}e.classList.toggle('hidden',!t)}}
async function xlDriveCheck(force,which){if(XLD.busy||!SYNC_URL||!navigator.onLine)return;if(!force&&Date.now()-XLD.last<10*60e3)return;XLD.busy=true;XLD.last=Date.now();
 const forLv=which==='lv';
 try{const m=await (await fetchT(svUrl('xl=meta'),null,20000)).json();if(!m.ok)throw Error(m.error==='unauthorized'?AUTH_MSG:(m.error||'سكريبت جوجل محتاج تحديث'));
  XLD.folder=m.folder||'';const f=m.file;if(!f){const t='☁ فولدر الدرايف فاضي — حط ملف المقايسات (Excel) في فولدر «ملف المقايسات - Precommissioning» على الدرايف.';xldSt(t,XLD.folder);lvdSt(t,XLD.folder);if(force)toast('الفولدر لسه فاضي','bad');return}
  const okT='☁ آخر ملف من الدرايف: '+f.name+' · '+fmtDate(ymd(new Date(f.t)));
  const needMV=!forLv&&(force||f.t>XLD.t),needLV=lvWantsDrive()&&(forLv||(force&&!forLv&&lvSrc()!=='file')||f.t>lvDriveT());
  if(!needMV&&!needLV){xldSt(okT);if(lvSrc()!=='file')lvdSt(okT);return}
  (needMV?xldSt:lvdSt)('☁ بيحمّل '+f.name+' من الدرايف…');const j=await (await fetchT(svUrl('xl=get'),null,60000)).json();if(!j.ok)throw Error(j.error||'');
  let grid=j.grid,lvGrid=j.grid;if(!grid){await libs;if(typeof XLSX==='undefined')throw Error('مكتبة قراءة Excel غير متاحة');const bin=atob(j.b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
   const wb=XLSX.read(u,{type:'array'}),sh=xlLinks(wb.Sheets[wb.SheetNames[0]]);grid=XLSX.utils.sheet_to_json(sh,{header:1,defval:'',raw:false});lvGrid=XLSX.utils.sheet_to_json(sh,{header:1,defval:'',raw:false,dateNF:'dd-mm-yyyy'})}
  const doneT='☁ آخر ملف من الدرايف: '+j.name+' · '+fmtDate(ymd(new Date(j.t)));
  if(needMV){loadGrid(grid,j.name,{silent:true,drive:true,dt:j.t});XLD.t=j.t;try{localStorage.setItem('secpc:xldt',String(j.t))}catch(e){}xldSt(doneT);if(force||dataRows.length)toast('☁ ملف المقايسات اتحدّث من الدرايف ('+dataRows.length+' صف)')}
  if(needLV){try{lvLoadGrid(lvGrid,j.name+' (من الدرايف)');try{localStorage.setItem('secpc:lvdt',String(j.t));localStorage.setItem('secpc:lvsrc','drive')}catch(e){}lvdSt(doneT);if(forLv)toast('☁ ملف LV اتحدّث من الدرايف ('+lvRows.length+' صف)')}catch(e){lvdSt('⚠ ملف الدرايف مش مناسب لـ LV: '+e.message)}}}
 catch(e){const t='☁ مش قادر يوصل لفولدر الدرايف: '+(e.message||e);(forLv?lvdSt:xldSt)(t);if(force)toast('⚠ '+(e.message||e),'bad')}
 finally{XLD.busy=false}}
$('source').onchange=e=>{if(e.target.files[0])readFile(e.target.files[0])};
const drop=$('drop');
['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over')}));
['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('over')}));
drop.addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f)readFile(f)});

function sp3(d,t){d.children[3].append(t||'—')}
$('search').oninput=()=>{
 const q=norm($('search').value),c=cols(),box=$('results');box.replaceChildren();chosen=null;$('approve').disabled=true;if(!q)return;
 const hits=dataRows.filter(r=>matchVals([r[c.estimate],r[c.branch],r[c.station]],$('search').value));
 last801(hits,r=>r[c.wtype]).slice(0,40).forEach(r=>{
  const d=document.createElement('div');d.className='res wt';
  d.innerHTML='<span><small>المقايسة</small></span><span><small>الكود الداخلي</small></span><span><small>المحطة</small></span><span><small>نوع أمر العمل</small></span>';sp3(d,wtTidy(r[c.wtype]));mark801(d,r[c.wtype],d.children[3]);
  const sp=d.children;sp[0].append(r[c.estimate]||'—');{const L=regFind(r[c.estimate]);if(L){const s=recStatus(L),bd=document.createElement('span');bd.className='bdg bl '+(s.complete?'ok':'bad');bd.textContent=s.complete?'✔ في السجل — تم الانتهاء':'⚠ في السجل — ناقصة';sp[0].append(bd)}}sp[1].append(r[c.branch]||'—');sp[2].append(r[c.station]||'—');{const ne=noteEl(noteOf(r[c.estimate]));if(ne)d.append(ne)}
  d.title='اضغط لاعتماد المقايسة';d.onclick=()=>{box.querySelectorAll('.res').forEach(x=>x.classList.remove('sel'));d.classList.add('sel');chosen=r;$('approve').disabled=false;$('approve').click()};
  box.append(d)});
 if(!hits.length){const d=document.createElement('div');d.className='res none';d.textContent='لا توجد نتائج';box.append(d)}
 else if(hits.length>40){const d=document.createElement('div');d.className='res none';d.textContent='يوجد '+hits.length+' نتيجة، أول 40 معروضة — دقّق البحث';box.append(d)}
};

/* ---------- التخزين: localStorage للصغير، IndexedDB للبيانات الكبيرة ---------- */
var LS_WARNED=false,IDB=null;
function lsSet(k,v){try{localStorage.setItem(k,v);return true}catch(e){if(window.logErr)logErr('تخزين '+k+' ('+Math.round(String(v).length/1024)+'KB): '+(e&&e.name));
 if(!LS_WARNED){LS_WARNED=true;setTimeout(()=>{if(typeof toast==='function')toast('⚠ مساحة التخزين على الجهاز قربت تخلص — افتح ⚙ الإعدادات','bad')},0)}return false}}
function idbOpen(){if(!IDB){IDB=new Promise((res,rej)=>{try{const r=indexedDB.open('secpc',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});IDB.catch(e=>{if(window.logErr)logErr('IndexedDB: '+(e&&e.message||e))})}return IDB}
function idbReq(mode,fn){return idbOpen().then(db=>new Promise((res,rej)=>{const tx=db.transaction('kv',mode),st=tx.objectStore('kv'),r=fn(st);tx.oncomplete=()=>res(r&&r.result);tx.onerror=tx.onabort=()=>rej(tx.error)}))}
function idbGet(k){return idbReq('readonly',st=>st.get(k))}
function idbSet(k,v){return idbReq('readwrite',st=>st.put(v,k))}
function idbDel(k){return idbReq('readwrite',st=>st.delete(k))}
function idbKeys(){return idbReq('readonly',st=>st.getAllKeys())}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(x=>{if(!x)navigator.storage.persist()}).catch(()=>{})}catch(e){}
/* ---------- draft persistence ---------- */
function draftKey(){const c=cols();return 'secpc:'+norm(approved[c.estimate])+'|'+norm(approved[c.branch])}
let saveT=null;
/* المفتاح والبيانات بيتاخدوا وقت الكتابة، عشان لو فتحت مقايسة تانية بسرعة آخر تعديل ما يضيعش ولا يروح لغيرها */
let saveP=null;function draftFlush(){clearTimeout(saveT);if(saveP){const p=saveP;saveP=null;lsSet(p.k,JSON.stringify({q:p.q,v:p.v}))}}
function saveDraft(){if(!approved)return;const k=draftKey();if(saveP&&saveP.k!==k)draftFlush();clearTimeout(saveT);saveP={k,q:quantities,v:values};saveT=setTimeout(draftFlush,300)}
function loadDraft(){draftFlush();try{const d=JSON.parse(localStorage.getItem(draftKey())||'null');if(d){quantities=d.q||{};values=d.v||{};return true}}catch(e){}return false}

$('approve').onclick=()=>{
 if(!chosen)return;approved=chosen;values={};quantities={};selectedKey=null;
 const restored=loadDraft(),c=cols();
 $('approvedBadge').replaceChildren('المقايسة: '+(approved[c.estimate]||'—'),cdLine(approved[c.estimate],{branch:approved[c.branch]}));
 $('sumChips').innerHTML='';
 [['المقايسة',approved[c.estimate]],['الكود الداخلي',approved[c.branch]],['الاستشاري',approved[c.consultant]],['المحطة',approved[c.station]]].concat(c.coord?[['الإحداثيات',approved[c.coord]]]:[]).forEach(([k,v])=>{const s=document.createElement('span');s.className='chip';const b=document.createElement('b');b.textContent=k;s.append(b,v||'—');$('sumChips').append(s)});
 $('s1').classList.add('hidden');$('sum').classList.remove('hidden');$('s2').classList.remove('hidden');$('exportbar').classList.remove('hidden');
 renderChoices();setStep(2);showTabs();
 note('','');setExportMsg(restored?'تم استرجاع بيانات محفوظة لنفس المقايسة.':'');
 if(tab==='forms')$('s2').scrollIntoView({behavior:'smooth',block:'start'});
};
$('toggleTypes').onclick=()=>{const c=$('choices'),h=c.classList.toggle('hidden');$('toggleTypes').textContent=h?'▼ تعديل الكميات':'▲ طي'};
$('change').onclick=()=>{approved=null;chosen=null;$('approvedBadge').textContent='';setTab(tab==='log'||tab==='lv'?'msg':tab);setTimeout(()=>{const q=$('search');if(q){q.value='';q.scrollIntoView({behavior:'smooth',block:'center'});try{q.focus({preventScroll:true})}catch(e){}}},120);$('choices').classList.remove('hidden');$('toggleTypes').textContent='▲ طي';$('s1').classList.remove('hidden');$('sum').classList.add('hidden');$('s2').classList.add('hidden');$('s3').classList.add('hidden');$('exportbar').classList.add('hidden');setStep(1)};

/* ---------- Step 2: choose forms ---------- */
function units(){return FORMS.flatMap((f,i)=>Array.from({length:quantities[i]||0},(_,j)=>({i,j,f,key:i+':'+j})))}
function renderChoices(){
 const box=$('choices');box.replaceChildren();
 FORMS.forEach((f,i)=>{
  const t=document.createElement('div');t.className='type'+(quantities[i]?' has':'');
  const info=document.createElement('div');info.innerHTML='<strong></strong><small></small>';info.children[0].textContent=AR_NAME[f.name]||f.name;info.children[1].textContent=f.name+' · '+f.fields.length+' خانة إدخال';
  const q=document.createElement('div');q.className='qty';
  const minus=document.createElement('button');minus.textContent='−';minus.setAttribute('aria-label','إنقاص');
  const inp=document.createElement('input');inp.type='number';inp.min=0;inp.max=30;inp.value=quantities[i]||0;inp.setAttribute('aria-label','عدد '+f.name);
  const plus=document.createElement('button');plus.textContent='+';plus.setAttribute('aria-label','زيادة');
  const set=n=>{n=Math.max(0,Math.min(30,Math.floor(Number(n))||0));quantities[i]=n;inp.value=n;t.classList.toggle('has',n>0);afterQty();};
  minus.onclick=()=>set((quantities[i]||0)-1);plus.onclick=()=>set((quantities[i]||0)+1);inp.onchange=()=>set(inp.value);
  q.append(minus,inp,plus);t.append(info,q);box.append(t)});
 afterQty(true);
}
function afterQty(first){
 prefillAll();const arr=units();if(typeof onQtyChange==='function')onQtyChange();
 if(!arr.length){$('s3').classList.add('hidden');$('toggleTypes').classList.add('hidden');selectedKey=null;setStep(2);updateExport();saveDraft();return}
 if(!arr.find(u=>u.key===selectedKey))selectedKey=arr[0].key;
 $('s3').classList.remove('hidden');$('toggleTypes').classList.remove('hidden');setStep(3);renderUnits();renderForm();updateExport();saveDraft();
}

/* ---------- progress ---------- */
function unitProg(u){const st=values[u.key]||{},fs=u.f.fields.filter(a=>!(u.f.wo||[]).includes(a));const n=fs.filter(a=>{const v=String(st[a]??'').trim();return v!==''&&!((u.f.pre||[]).includes(a)&&v===SS_PREFIX)}).length;return [n,fs.length]}
function renderUnits(){
 const box=$('units');box.replaceChildren();
 units().forEach(u=>{
  const b=document.createElement('button');b.className='unit'+(u.key===selectedKey?' on':'');b.dataset.key=u.key;
  const [n,t]=unitProg(u);
  b.innerHTML='<span></span><small><span></span><span></span></small><div class="bar"><i></i></div>';
  b.children[0].textContent=(AR_NAME[u.f.name]||u.f.name)+' — '+(u.j+1);
  b.querySelector('small').children[0].textContent=u.f.name;b.querySelector('small').children[1].textContent=n+'/'+t;
  b.querySelector('i').style.width=(t?n/t*100:0)+'%';
  b.onclick=()=>{selectedKey=u.key;renderUnits();renderForm();$('s3').scrollIntoView({behavior:'smooth',block:'start'})};
  box.append(b)});
}
function refreshProg(){
 const arr=units();document.querySelectorAll('#units .unit').forEach(b=>{const u=arr.find(x=>x.key===b.dataset.key);if(!u)return;const [n,t]=unitProg(u);b.querySelector('small').children[1].textContent=n+'/'+t;b.querySelector('i').style.width=(t?n/t*100:0)+'%'});
 updateExport();
}
function setExportMsg(extra){
 const arr=units();let n=0,t=0;arr.forEach(u=>{const p=unitProg(u);n+=p[0];t+=p[1]});
 $('exportMsg').innerHTML='<b>'+arr.length+'</b> نموذج · تم ملء <b>'+n+'</b> من <b>'+t+'</b> خانة'+(extra?' — '+extra:'');
}
function updateExport(){setExportMsg('');const no=!units().length;['exportBoth','exportXlsx','exportPdf','exportPdfDl','expToggle','svSaveMain'].forEach(i=>$(i).disabled=no);$('exportbar').classList.toggle('none',no)}

/* ---------- Excel-like sheet rendering ---------- */
const BORD={thin:'1px solid',hair:'1px solid',medium:'2px solid',thick:'3px solid',dashed:'1px dashed',dotted:'1px dotted',double:'3px double',mediumDashed:'2px dashed',dashDot:'1px dashed',slantDashDot:'2px dashed',mediumDashDot:'2px dashed',dashDotDot:'1px dotted',mediumDashDotDot:'2px dotted'};
function bcss(v){if(!v)return null;const [s,c]=v.split('|');return (BORD[s]||'1px solid')+' #'+c}
const HMAP={left:'left',right:'right',center:'center',centerContinuous:'center',justify:'justify',general:'left',fill:'left'};
const VMAP={center:'middle',top:'top',bottom:'bottom',justify:'middle',distributed:'middle'};
function colPx(w){return w===0?0:Math.round(w*7+5)}
function rowPx(h){return Math.max(0,Math.round(h*96/72))}
function buildSheet(u,static){
 const L=LAYOUT[u.f.name],store=values[u.key]||(values[u.key]={});
 const fields=new Set(u.f.fields);const fmap={};Object.entries(u.f.footer).forEach(([k,a])=>fmap[a]=k);
 const wrap=document.createElement('div');wrap.className='sheet';wrap.style.position='relative';wrap.style.overflow='hidden';
 const tbl=document.createElement('table');
 const cg=document.createElement('colgroup');let tw=0,th=0;
 L.cols.forEach(w=>{const c=document.createElement('col');const px=colPx(w);c.style.width=px+'px';tw+=px;cg.append(c)});
 tbl.append(cg);tbl.style.width=tw+'px';
 const order=[];
 L.rows.forEach(r=>{
  const tr=document.createElement('tr');const hp=rowPx(r.h);tr.style.height=hp+'px';th+=hp;
  r.c.forEach(c=>{
   const td=document.createElement('td');
   if(c.rs)td.rowSpan=c.rs;if(c.cs)td.colSpan=c.cs;
   let s='';
   if(c.bg)s+='background:#'+c.bg+';';
   if(c.fc)s+='color:#'+c.fc+';';
   if(c.b)s+='font-weight:700;';if(c.i)s+='font-style:italic;';
   if(c.sz)s+='font-size:'+Math.round(c.sz*96/72*10)/10+'px;';
   if(c.fn)s+='font-family:"'+c.fn+'",Arial,sans-serif;';
   s+='text-align:'+(HMAP[c.h]||'left')+';vertical-align:'+(VMAP[c.va]||'bottom')+';';
   s+='white-space:'+(c.wr?'pre-wrap':'pre')+';';
   const bl=bcss(c.bl),br=bcss(c.br),bt=bcss(c.bt),bb=bcss(c.bb);
   if(bl)s+='border-left:'+bl+';';if(br)s+='border-right:'+br+';';if(bt)s+='border-top:'+bt+';';if(bb)s+='border-bottom:'+bb+';';
   td.style.cssText=s;
   if(fields.has(c.a)){
    if(static){
     td.style.color='#0a3a8a';td.style.fontWeight='700';td.style.textAlign=HMAP[c.h]||'center';td.style.verticalAlign='middle';
     td.textContent=store[c.a]??'';
    }else{
     td.className='f';td.title=(FIELD_LABELS[u.f.name]||{})[c.a]||c.a;
     const inp=document.createElement('input');inp.type='text';inp.value=store[c.a]??'';inp.dataset.a=c.a;
     inp.style.textAlign=HMAP[c.h]||'center';inp.setAttribute('aria-label',td.title);inp.autocomplete='off';acHook(inp,'m|'+u.f.name+'|'+c.a,(FIELD_LABELS[u.f.name]||{})[c.a]);
     inp.addEventListener('input',()=>{store[c.a]=inp.value;if((u.f.grp||{})[c.a])syncGroup(u,u.f.grp[c.a],inp.value);refreshProg();saveDraft()});
     if((u.f.pre||[]).includes(c.a)){
      const P=SS_PREFIX;if(!inp.value.startsWith(P))inp.value=P+inp.value;store[c.a]=inp.value;
      inp.addEventListener('keydown',e=>{const s=inp.selectionStart,en=inp.selectionEnd;if((e.key==='Backspace'&&en<=P.length)||(e.key==='Delete'&&s<P.length))e.preventDefault()});
      inp.addEventListener('input',()=>{let v=inp.value;if(!v.startsWith(P)){let k=0;while(k<P.length&&k<v.length&&v[k]===P[k])k++;v=P+v.slice(k);inp.value=v;store[c.a]=v;refreshProg();saveDraft()}});
      inp.addEventListener('focus',()=>setTimeout(()=>{if(inp.selectionStart<P.length&&inp.selectionStart===inp.selectionEnd)inp.setSelectionRange(inp.value.length,inp.value.length)},0));
     }
     order.push(inp);td.append(inp);
    }
   }else if(fmap[c.a]&&approved){
    const val=store[c.a]??(approved[cols()[fmap[c.a]]]||'');
    if(static)td.textContent=val;
    else{
     td.className='fa';td.title=FOOT_LBL[fmap[c.a]]+' (قابل للتعديل لهذا النموذج فقط)';
     const inp=document.createElement('input');inp.type='text';inp.value=val;inp.dataset.a=c.a;inp.style.textAlign=HMAP[c.h]||'center';inp.autocomplete='off';inp.setAttribute('aria-label',td.title);
     inp.addEventListener('input',()=>{store[c.a]=inp.value;saveDraft()});
     order.push(inp);td.append(inp);
    }
   }
   else td.textContent=c.v||'';
   tr.append(td)});
  tbl.append(tr)});
 order.forEach((inp,k)=>inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const n=order[e.shiftKey?k-1:k+1];if(n){n.focus();n.select();n.scrollIntoView({block:'center',inline:'center',behavior:'smooth'})}}}));
 wrap.append(tbl);wrap.style.width=tw+'px';wrap.style.height=th+'px';wrap._tbl=tbl;
 wrap._ims=[];(L.imgs||[]).forEach(m=>{
  if(m.cb){const d=document.createElement('div');d.style.cssText='position:absolute;pointer-events:none;box-sizing:border-box;width:13px;height:13px;border:1px solid #444;background:#fff;left:'+(m.l+(m.dx||0)+1)+'px;font:700 12px/11px Arial;text-align:center;color:#000;';if(m.chk)d.textContent='✔';wrap.append(d);wrap._ims.push({el:d,m});return}
  const im=document.createElement('img');im.src=IMGS[m.i];im.style.cssText='position:absolute;pointer-events:none;left:'+m.l+'px;top:'+m.t+'px;width:'+m.w+'px;height:'+m.h+'px;';wrap.append(im);wrap._ims.push({el:im,m})});
 return {wrap,w:tw,h:th};
}
function placeImgs(s){const tb=s.wrap._tbl,rows=tb.rows;const top=i=>i<0?0:(i<rows.length?rows[i].offsetTop:tb.offsetHeight+(i-rows.length)*20);
 (s.wrap._ims||[]).forEach(({el,m})=>{const a=top(m.r0)+m.o0,b=top(m.r1)+m.o1;if(m.cb){el.style.top=Math.round((a+b)/2-6.5)+'px';return}el.style.top=a+'px';el.style.height=Math.max(1,b-a)+'px'})}
function fitWrap(s){const tb=s.wrap._tbl;placeImgs(s);s.w=Math.ceil(tb.getBoundingClientRect().width)+2;s.h=Math.ceil(tb.getBoundingClientRect().height)+2;s.wrap.style.width=s.w+'px';s.wrap.style.height=s.h+'px'}
function pageBox(f){const L=f.land;return {pw:L?1123:794,ph:L?794:1123,cw:L?1063:734,ch:L?734:1063}}
function renderSheet(u){
 const paper=$('paper'),pb=pageBox(u.f);
 paper.replaceChildren();paper.style.zoom=1;paper.style.width=pb.pw+'px';paper.style.height=pb.ph+'px';
 const s=buildSheet(u,false),box=document.createElement('div');box.append(s.wrap);paper.append(box);
 fitWrap(s);
 const z=Math.min(pb.cw/s.w,pb.ch/s.h);box.style.zoom=z;box.style.width=s.w+'px';box.style.marginLeft=Math.max(0,(pb.cw/z-s.w)/2)+'px';
 paper.dataset.w=pb.pw;
 applyZoom();mainListBuild();needPaint();
}
function syncGroup(src,g,v){units().forEach(o=>{if(o.key===src.key)return;const st=values[o.key]||(values[o.key]={});Object.entries(o.f.grp||{}).forEach(([a,gg])=>{if(gg===g)st[a]=v})})}
/* Functional Location: البادئة الثابتة ورقم المحطة 6 أرقام، زي 4100-KKS-000152 */
function flOf(station){const m=/^(?:S\s*\/?\s*S[\s\-]*)?(\d{3,6})$/i.exec(String(station??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim());return m&&+m[1]?SS_PREFIX+m[1].padStart(6,'0'):''}
function ensureDefaults(u){const st=values[u.key]||(values[u.key]={});const est=approved?approved[cols().estimate]:'';(u.f.wo||[]).forEach(a=>{if(st[a]===undefined&&est)st[a]=est});
 if(approved)Object.entries(u.f.footer).forEach(([k,a])=>{if(st[a]===undefined)st[a]=approved[cols()[k]]||''});
 (u.f.pre||[]).forEach(a=>{const v=String(st[a]??'').trim();if(!v||v===SS_PREFIX)st[a]=(approved&&flOf(approved[cols().station]))||SS_PREFIX;else if(!v.startsWith(SS_PREFIX))st[a]=SS_PREFIX+v});
 const crd=approved?(approved[cols().coord]||''):'';(u.f.co||[]).forEach(a=>{if(st[a]===undefined&&crd)st[a]=crd});
 Object.entries(u.f.grp||{}).forEach(([a,g])=>{if(st[a]!==undefined)return;for(const o of units()){if(o.key===u.key)continue;for(const [b,gg] of Object.entries(o.f.grp||{})){const v=(values[o.key]||{})[b];if(gg===g&&v){st[a]=v;return}}}})}
function prefillAll(){units().forEach(ensureDefaults)}
function renderForm(){
 const u=units().find(x=>x.key===selectedKey);if(!u)return;ensureDefaults(u);
 $('curTitle').textContent=(AR_NAME[u.f.name]||u.f.name)+' — الوحدة '+(u.j+1);
 $('curSub').textContent=u.f.name;
 const ab=$('autobar'),c=cols();ab.replaceChildren();
 const l=document.createElement('span');l.className='lbl';l.textContent='من المقايسة (تلقائي):';ab.append(l);
 if(u.f.wo&&u.f.wo.length){const s=document.createElement('span');s.className='chip';const b=document.createElement('b');b.textContent='Work order (Main / Testing)';s.append(b,approved[c.estimate]||'—');ab.append(s)}
 if((u.f.co||[]).length&&c.coord){const s=document.createElement('span');s.className='chip';const b=document.createElement('b');b.textContent='الإحداثيات';s.append(b,approved[c.coord]||'—');ab.append(s)}
 Object.keys(u.f.footer).forEach(k=>{const s=document.createElement('span');s.className='chip';const b=document.createElement('b');b.textContent=FOOT_LBL[k];s.append(b,approved[c[k]]||'—');ab.append(s)});
 $('copyPrev').disabled=!units().some(x=>x.i===u.i&&x.j<u.j);
 renderSheet(u);
}
function applyZoom(){
 const p=$('paper');if(!p.firstChild)return;
 const w=+p.dataset.w,avail=$('paperwrap').clientWidth-(window.innerWidth<900?20:44);
 if(fitMode)zoom=Math.max(.35,Math.min(1.5,avail/w));
 p.style.zoom=zoom;$('zVal').textContent=Math.round(zoom*100)+'%';
}
$('zIn').onclick=()=>{fitMode=false;zoom=Math.min(2,zoom+.1);applyZoom()};
$('zOut').onclick=()=>{fitMode=false;zoom=Math.max(.3,zoom-.1);applyZoom()};
$('zFit').onclick=()=>{fitMode=true;applyZoom()};
window.addEventListener('resize',()=>{if(fitMode)applyZoom()});
$('copyPrev').onclick=()=>{
 const arr=units(),u=arr.find(x=>x.key===selectedKey);const prev=arr.filter(x=>x.i===u.i&&x.j<u.j).pop();if(!prev)return;
 values[u.key]=Object.assign({},values[prev.key]||{});renderUnits();renderForm();refreshProg();saveDraft();
};
$('clearUnit').onclick=()=>{if(!confirm('مسح كل الخانات المدخلة في هذا النموذج؟'))return;values[selectedKey]={};renderUnits();renderForm();refreshProg();saveDraft()};

/* ---------- Export (Excel keeps the original workbook; PDF is rendered from the same layout) ---------- */
function b64bytes(s){const bin=atob(s),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return bytes}
function xmlParse(s){return new DOMParser().parseFromString(s,'application/xml')}
function xmlString(doc){return new XMLSerializer().serializeToString(doc)}
const NS='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
function setCell(doc,address,value){
 const cell=Array.from(doc.getElementsByTagNameNS(NS,'c')).find(x=>x.getAttribute('r')===address);
 if(!cell)throw Error('الخلية '+address+' غير موجودة في النموذج');
 for(const el of Array.from(cell.children)){if(['v','is','f'].includes(el.localName))cell.removeChild(el)}
 cell.removeAttribute('t');
 if(value===undefined||value===null||String(value).trim()==='')return; /* empty = blank cell, never 0 */
 cell.setAttribute('t','inlineStr');
 const is=doc.createElementNS(NS,'is'),t=doc.createElementNS(NS,'t');t.textContent=String(value);t.setAttribute('xml:space','preserve');is.append(t);cell.append(is);
}
function safe(s){return String(s||'').replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').trim()}
function msg(t){$('exportMsg').textContent=t}
function baseName(){const c=cols();return safe(approved[c.branch]||'بدون-كود')+'-'+safe(approved[c.estimate]||'بدون-مقايسة')+'-Equip. Test'}
function saveBlob(blob,name){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)}

/* X اختياري: بيانات مقايسة تانية غير المفتوحة قدامك {h,row,v} */
async function makeXlsx(arr,X){
 const vals=X?X.v:values,app=X?X.row:approved;
 await libs;if(typeof JSZip==='undefined')throw Error('مكتبة تصدير Excel غير متاحة؛ يلزم إنترنت');
 const c=X?colsFor(X.h):cols(),zip=await JSZip.loadAsync(await getTpl('main')),parser=xmlParse;
 const workbook=parser(await zip.file('xl/workbook.xml').async('string'));
 const rels=parser(await zip.file('xl/_rels/workbook.xml.rels').async('string'));
 const types=parser(await zip.file('[Content_Types].xml').async('string'));
 const rns='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
 const pns='http://schemas.openxmlformats.org/package/2006/relationships';
 const tns='http://schemas.openxmlformats.org/package/2006/content-types';
 const sheets=[...workbook.getElementsByTagNameNS(NS,'sheet')],sheetsNode=sheets[0].parentNode;
 let nextSheet=Math.max(...Object.keys(zip.files).map(x=>/^xl\/worksheets\/sheet(\d+)\.xml$/.exec(x)?.[1]||0).map(Number))+1;
 let nextId=Math.max(...sheets.map(x=>Number(x.getAttribute('sheetId'))||0))+1;
 let nextRid=Math.max(...[...rels.getElementsByTagNameNS(pns,'Relationship')].map(x=>Number((x.getAttribute('Id')||'').replace('rId',''))||0))+1;
 for(let i=0;i<FORMS.length;i++){const original=sheets.find(x=>x.getAttribute('name')===FORMS[i].name)||sheets[i];if(original)original.setAttribute('state','hidden');}
 for(const u of arr){
  const f=u.f,basePath='xl/worksheets/sheet'+f.index+'.xml';
  const doc=parser(await zip.file(basePath).async('string'));
  for(const a of f.fields)setCell(doc,a,vals[u.key]?.[a]);
  for(const [k,a] of Object.entries(f.footer))setCell(doc,a,vals[u.key]?.[a]??(app[c[k]]||''));
  const ps=doc.getElementsByTagNameNS(NS,'pageSetup')[0];
  if(ps){ps.removeAttributeNS(rns,'id');ps.setAttribute('fitToWidth','1');ps.setAttribute('fitToHeight','1');ps.setAttribute('paperSize','9');ps.setAttribute('copies','1')}
  const newPath='xl/worksheets/sheet'+nextSheet+'.xml';zip.file(newPath,xmlString(doc));
  const baseRel='xl/worksheets/_rels/sheet'+f.index+'.xml.rels';
  if(zip.file(baseRel)){
   const relDoc=parser(await zip.file(baseRel).async('string'));
   for(const r of Array.from(relDoc.getElementsByTagNameNS(pns,'Relationship'))){
    if(r.getAttribute('TargetMode')==='External')continue;
    if(/printerSettings/.test(r.getAttribute('Target'))){r.parentNode.removeChild(r);continue}
    const abs='xl/'+r.getAttribute('Target').replace(/^\.\.\//,''),m=/^(.*\/)([A-Za-z]+)(\d+)\.(\w+)$/.exec(abs);
    if(!m||!['drawing','vmlDrawing','ctrlProp','printerSettings'].includes(m[2])||!zip.file(abs))continue;
    let mx=0;for(const k of Object.keys(zip.files)){const mm=new RegExp('/'+m[2]+'(\\d+)\\.\\w+$').exec(k);if(mm)mx=Math.max(mx,+mm[1])}
    const newAbs=m[1]+m[2]+(mx+1)+'.'+m[4];
    zip.file(newAbs,await zip.file(abs).async('uint8array'));
    const pr=m[1]+'_rels/'+m[2]+m[3]+'.'+m[4]+'.rels';
    if(zip.file(pr))zip.file(m[1]+'_rels/'+m[2]+(mx+1)+'.'+m[4]+'.rels',await zip.file(pr).async('uint8array'));
    const ov=Array.from(types.getElementsByTagNameNS(tns,'Override')).find(o=>o.getAttribute('PartName')==='/'+abs);
    if(ov){const o2=types.createElementNS(tns,'Override');o2.setAttribute('PartName','/'+newAbs);o2.setAttribute('ContentType',ov.getAttribute('ContentType'));types.documentElement.append(o2)}
    r.setAttribute('Target','../'+newAbs.replace(/^xl\//,''));
   }
   zip.file('xl/worksheets/_rels/sheet'+nextSheet+'.xml.rels',xmlString(relDoc));
  }
  const newName=(f.name+' '+(u.j+1)).slice(0,31);
  const sIdx=sheetsNode.children.length;
  let dn=workbook.getElementsByTagNameNS(NS,'definedNames')[0];if(!dn){dn=workbook.createElementNS(NS,'definedNames');sheetsNode.after(dn)}
  const dnode=workbook.createElementNS(NS,'definedName');dnode.setAttribute('name','_xlnm.Print_Area');dnode.setAttribute('localSheetId',String(sIdx));dnode.textContent="'"+newName+"'!"+f.pa;dn.append(dnode);
  const sh=workbook.createElementNS(NS,'sheet');sh.setAttribute('name',newName);sh.setAttribute('sheetId',String(nextId++));sh.setAttributeNS(rns,'r:id','rId'+nextRid);sheetsNode.append(sh);
  const rel=rels.createElementNS(pns,'Relationship');rel.setAttribute('Id','rId'+nextRid++);rel.setAttribute('Type',rns+'/worksheet');rel.setAttribute('Target','worksheets/sheet'+nextSheet+'.xml');rels.documentElement.append(rel);
  const over=types.createElementNS(tns,'Override');over.setAttribute('PartName','/'+newPath);over.setAttribute('ContentType','application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml');types.documentElement.append(over);
  nextSheet++;
 }
 const views=workbook.getElementsByTagNameNS(NS,'workbookView');if(views.length)views[0].setAttribute('activeTab',String(sheets.length));
 zip.file('xl/workbook.xml',xmlString(workbook));zip.file('xl/_rels/workbook.xml.rels',xmlString(rels));zip.file('[Content_Types].xml',xmlString(types));
 await fixVmlIds(zip);return zip.generateAsync({type:'blob',compression:'DEFLATE'});
}

let photos=[];
function phUpdate(){const t=photos.length?photos.length+' صورة ('+Math.ceil(photos.length/4)+' صفحة)':'بدون صور';['phCnt','lvPhCnt'].forEach(i=>{const e=$(i);if(e)e.textContent=t});['phClr','lvPhClr'].forEach(i=>{const e=$(i);if(e)e.hidden=!photos.length});const tb=$('lvThumbs');if(tb){tb.replaceChildren();photos.forEach((u,i)=>{const d=document.createElement('div');d.className='th';const im=new Image();im.src=u;const x=document.createElement('button');x.type='button';x.textContent='✕';x.title='شيل الصورة دي';x.onclick=()=>{photos.splice(i,1);phUpdate()};d.append(im,x);tb.append(d)})}}
function phPages(root,land){for(let i=0;i<photos.length;i+=4){const pg=document.createElement('div');pg.className='ppage'+(land?' land':'');const g=document.createElement('div');g.className='pgrid'+(land?' land':'');photos.slice(i,i+4).forEach(d=>{const c=document.createElement('div');c.className='ph';const im=new Image();im.src=d;c.append(im);g.append(c)});pg.append(g);root.append(pg)}}
function phShrink(file){return new Promise(res=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.85))};im.onerror=()=>{URL.revokeObjectURL(u);res(null)};im.src=u})}
$('lvCam').onchange=$('lvPhIn').onchange=async e=>{let ok=0,bad=0;for(const f of [...e.target.files]){const d=await phShrink(f);if(d){photos.push(d);ok++}else bad++}e.target.value='';phUpdate();if(ok&&typeof toast==='function')toast('🖼 اتضافت '+ok+' صورة');if(bad&&typeof toast==='function')toast('⚠ '+bad+' صورة ما اتفتحتش (ممكن تكون HEIC) — غيّر صيغة الكاميرا لـ JPG','bad')};
$('lvPhClr').onclick=()=>{photos=[];phUpdate()};
async function printPdf(arr){
 const old=$('printRoot');if(old)old.remove();
 const root=document.createElement('div');root.id='printRoot';
 const pages=arr.map(u=>{const pg=document.createElement('div');pg.className='ppage'+(u.f.land?' land':'');const s=buildSheet(u,true);pg.append(s.wrap);root.append(pg);return {pg,s}});
 document.body.append(root);
 pages.forEach(({pg,s},k)=>{const pb=pageBox(arr[k].f);fitWrap(s);pg.style.width=s.w+'px';pg.style.zoom=Math.min(pb.cw/s.w,pb.ch/s.h)});
 await Promise.all([...root.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):0));
 window.addEventListener('afterprint',()=>{const r=$('printRoot');if(r)r.remove()},{once:true});
 await new Promise(r=>setTimeout(r,150));
 window.print();
}
async function runExport(wantX,wantP){
 const arr=units();if(!arr.length){msg('حدد كمية نموذج واحد على الأقل');return}if(!approved){msg('اعتمد سجل المقايسة أولًا');return}
 prefillAll();if(!(await reviewOk(mainIssues())))return;
 const btns=['exportBoth','exportXlsx','exportPdf','exportPdfDl'].map($),sv=await svAuto('main');btns.forEach(b=>b.disabled=true);
 try{
  const base=baseName(),done=[];let fx=null;
  progStart(wantX&&wantP?'تصدير Excel + PDF':wantX?'تصدير Excel':'تجهيز PDF');
  if(wantX){msg('جارٍ إنشاء ملف Excel مع الحفاظ على التنسيق الأصلي…');progSet(20,'بيجهّز ملف Excel ('+arr.length+' نموذج)…');fx=await fdOut(await makeXlsx(arr),base+'.xlsx',fdCur(),{q:quantities});done.push('Excel');progSet(wantP?65:95,fx?'✔ Excel اتحفظ في فولدر '+fx.folder:'✔ ملف Excel اتحمّل')}
  if(wantP){msg('افتح نافذة الطباعة واختار الوجهة Save as PDF (حفظ كـ PDF)');progSet(80,'بيجهّز صفحات الـ PDF…');await printPdf(arr);done.push('PDF')}
  progEnd(true,'✔ جاهز: '+done.join(' + '));pipeFormsMV();
  setStep(4);msg('✔ تم '+done.join(' + ')+' ('+arr.length+' نموذج).'+(wantP&&photos.length?' + '+photos.length+' صورة':'')+(fx?' الإكسيل في فولدر '+fx.folder+'.':'')+(wantP?' في نافذة الطباعة اختار الوجهة «Save as PDF» عشان تحفظ الـ PDF.':'')+sv);
 }catch(err){console.error(err);msg('تعذر التصدير: '+err.message);progEnd(false,'⚠ '+err.message)}
 finally{btns.forEach(b=>b.disabled=!units().length)}
}
$('exportBoth').onclick=()=>runExport(true,true);
$('exportXlsx').onclick=()=>runExport(true,false);
$('exportPdf').onclick=()=>runExport(false,true);
/* تحميل PDF مباشر لنماذج MV (كل نموذج بصفحته بالطول أو بالعرض زي الإكسيل) */
async function mvDownloadPdf(){
 const arr=units();if(!arr.length){msg('حدد كمية نموذج واحد على الأقل');return}if(!approved){msg('اعتمد سجل المقايسة أولًا');return}
 prefillAll();if(!(await reviewOk(mainIssues())))return;
 const btns=['exportBoth','exportXlsx','exportPdf','exportPdfDl'].map($),sv=await svAuto('main');btns.forEach(b=>{if(b)b.disabled=true});
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-30000px;top:0;background:#fff;direction:ltr;font-family:Cairo,Tahoma,Arial,sans-serif';host.dir='ltr';document.body.append(host);
 const name=baseName()+'.pdf';progStart('تحميل PDF');
 try{const pages=[];
  for(let i=0;i<arr.length;i++){const u=arr[i];progSet(5+85*i/arr.length,'بيجهّز النموذج '+(i+1)+' من '+arr.length+'…');
   host.replaceChildren();const s=buildSheet(u,true);host.append(s.wrap);fitWrap(s);
   await Promise.all([...host.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):0));
   const cv=await domToCanvas(s.wrap,2),PW=u.f.land?842:595,PH=u.f.land?595:842,M=20,k=Math.min((PW-2*M)/cv.width,(PH-2*M)/cv.height),fw=cv.width*k,fh=cv.height*k;
   pages.push({w:PW,h:PH,ops:[{img:{bytes:dataUrlBytes(cv.toDataURL('image/jpeg',0.88)),iw:cv.width,ih:cv.height},x:(PW-fw)/2,y:PH-M-fh,w:fw,h:fh}]});cv.width=cv.height=1}
  const fx=await fdOut(buildPdf(pages),name,fdCur(),{q:quantities}),ms=fx?'✔ اتحفظ '+fx.file+' في فولدر '+fx.folder:'✔ اتحمّل '+name;progEnd(true,ms);pipeFormsMV();if(!fx)toast(ms);setStep(4);msg(ms+' ('+pages.length+' صفحة).'+sv)}
 catch(e){console.error(e);progEnd(false,'⚠ تعذر عمل PDF');msg('⚠ تعذر عمل PDF مباشر: '+(e.message||e)+' — استخدم «PDF بالطباعة»')}
 finally{host.remove();btns.forEach(b=>{if(b)b.disabled=!units().length})}}
$('exportPdfDl').onclick=mvDownloadPdf;

/* ---------- Tab 2: consultant WhatsApp message ---------- */
let tab='forms',M={},EDITED={};
let lastMv='forms';
var MOTION=true,HAPTIC=true,TAB_ORDER={msg:0,forms:1,log:2,lv:3},lastTabIdx=null;
try{const m=localStorage.getItem('secpc:motion');MOTION=m?m==='1':!matchMedia('(prefers-reduced-motion: reduce)').matches;const h=localStorage.getItem('secpc:haptic');HAPTIC=h?h==='1':true}catch(e){}
function setTab(x){const was=tab;tab=x;if((x==='log'&&was!=='log')&&typeof SYNC_URL!=='undefined'&&SYNC_URL)setTimeout(syncPull,50);if(typeof lvTitle==='function')try{lvTitle()}catch(e){}if(x!=='lv')lastMv=x;document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===x));document.querySelectorAll('#toptabs button').forEach(b=>b.classList.toggle('on',b.dataset.top===(x==='lv'?'lv':'mv')));$('tabs').classList.toggle('hidden',x==='lv');
 const ok=!!approved;
 $('panelLV').classList.toggle('hidden',x!=='lv');['s1','sum'].forEach(i=>{const e=$(i);if(e)e.classList.toggle('lvhide',x==='lv')});
 $('panelForms').classList.toggle('hidden',x!=='forms'||!ok);$('panelMsg').classList.toggle('hidden',x!=='msg'||!ok);$('panelLog').classList.toggle('hidden',x!=='log');
 $('panelNeed').classList.toggle('hidden',!((x==='forms'||x==='msg')&&!ok));
 $('steps').classList.toggle('hidden',x!=='forms');$('exportbar').classList.toggle('hidden',!(ok&&x==='forms'));
 if((x==='msg'||x==='forms')&&ok)paintRegAlert();if(x==='msg'&&ok)renderMsg();if(x==='log')renderLog();if(x==='lv')lvRender();
 document.body.dataset.tab=x;['s1','sum'].forEach(i=>{const e=$(i);if(e)e.classList.toggle('tabhide',x==='log')});bnPaint();
 const prev=lastTabIdx,i=TAB_ORDER[x];lastTabIdx=i;
 cbPaint();
 if(prev!=null&&prev!==i)tabAnim([...document.querySelectorAll('main.wrap > section')].filter(s=>!s.classList.contains('hidden')&&!s.classList.contains('tabhide')&&s.id!=='s1'&&s.id!=='sum'),i>prev?1:-1)}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
document.querySelectorAll('#toptabs button').forEach(b=>b.onclick=()=>setTab(b.dataset.top==='lv'?'lv':lastMv));
function showTabs(){initMsg();setTab(tab==='forms'?'forms':'msg')}
const MG='secmsg:global';
function mgLoad(){try{return JSON.parse(localStorage.getItem(MG)||'{}')}catch(e){return{}}}
function mgSave(){try{const g=mgLoad();['contractor','office'].forEach(k=>{if(EDITED[k])g[k]=M[k]});localStorage.setItem(MG,JSON.stringify(g));
 const r={};Object.keys(EDITED).forEach(k=>{if(!['contractor','office'].includes(k))r[k]=M[k]});localStorage.setItem('secmsg:'+draftKey(),JSON.stringify(r))}catch(e){}}
function cleanConsultant(s){s=String(s||'');if(/مكيال/.test(s))return 'المكيال السعودي';if(/سعود/.test(s))return 'سعود كونسلت';if(/الصخر/.test(s))return 'الصخرة';return cleanConsultant0(s)}
function cleanConsultant0(s){return String(s||'').replace(/شركة\s*تطوير\s*المشاريع/g,' ').replace(/PDC/gi,' ').replace(/\b\d{4,}\b/g,' ').replace(/\s+/g,' ').trim()}
/* إحداثيات مكتوبة «0» أو فاضية في ملف المقايسات = مش موجودة */
function coClean(v){v=String(v==null?'':v).trim();return /^[0٠\s.,،-]*$/.test(v)?'':v}
/* أي شكل للإحداثيات (فاصلة، مسافة، درجات ودقايق، أرقام عربي) ← «خط العرض,خط الطول» أو فاضي لو مش مفهومة */
function geoOf(v){v=coClean(v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.');if(!v)return '';const r=coParse(v);if(r.ok)return r.lat+','+r.lng;
 const D=[...v.matchAll(/(\d{1,3})\s*°\s*(\d{1,2})\s*['’′]\s*(\d{1,2}(?:\.\d+)?)?/g)].map(m=>+(+m[1]+m[2]/60+(m[3]||0)/3600).toFixed(6));if(D.length===2){const q=coParse(D.join(','));if(q.ok)return q.lat+','+q.lng}
 /* أرقام اتكتبت غلط: لازقة في بعض، أو الفاصلة العشرية فاصلة عادية، أو العلامة العشرية واقعة، أو معاها كلام */
 const s=v.replace(/[^\d.,،;\s]/g,' ').trim(),T=[];let m;
 if(m=/^(\d{2}\.\d+)[\s.,،;]*(\d{2}\.\d+)$/.exec(s))T.push([m[1],m[2]]);
 if(m=/^(\d{2})\s*[,،]\s*(\d{2,9})\s*[,،;\s]\s*(\d{2})\s*[,،]\s*(\d{2,9})$/.exec(s))T.push([m[1]+'.'+m[2],m[3]+'.'+m[4]]);
 const w=s.split(/[\s,،;]+/).filter(Boolean);if(w.length===2)T.push(w.map(x=>/^\d{6,10}$/.test(x)?x.slice(0,2)+'.'+x.slice(2):x));
 for(const x of T){const q=coParse(x.join(','));if(q.ok)return q.lat+','+q.lng}return ''}
/* إحداثيات ولينك الكليشة المحفوظة: معكوسة تتعدل، واللينك يمشي على الإحداثيات */
function coPair(o){o.coords=coClean(o.coords);const g=geoOf(o.coords);if(g&&!geoTidy(o.coords,g))o.coords=g.replace(',',', ');const q=linkQ(o.link);if(linkBad(o.link)||(g&&q!=null&&/^[\d٠-٩\s.,،-]*$/.test(q)&&!geoLinkOk(o.link,g)))o.link=buildLink('',o.coords);return o}
/* اللي جوه لينك خرايط جوجل: مكان مكتوب بالأرقام، ولو الأرقام غلط (زي 0) يبقى اللينك مكسور */
function linkQ(l){const m=/^https?:\/\/(?:www\.|maps\.)?google\.[a-z.]+\/(?:maps\/?)?(?:search\/([^/?]*)\/?$|(?:search\/)?\?(?:.*&)?(?:q|query)=([^&]*))/i.exec(String(l||'').trim());if(!m)return null;try{return decodeURIComponent((m[1]||m[2]||'').replace(/\+/g,' '))}catch(e){return m[1]||m[2]||''}}
function linkBad(l){const q=linkQ(l);return q!=null&&/^[\d٠-٩\s.,،-]*$/.test(q)&&!geoOf(q)}
function buildLink(loc,coord){loc=String(loc||'').trim();if(linkBad(loc))loc='';const bad=!loc||/[\s"'°]/.test(loc);
 if(!bad&&!(linkQ(loc)!=null&&geoLink(loc)&&!geoLinkOk(loc,geoLink(loc))))return loc;const g=geoOf(coord)||geoOf(linkQ(loc)||'');return g?'https://www.google.com/maps?q='+g:loc}
/* لينك الموقع من الإحداثية: بيتعمل لما الإحداثية تبقى مظبوطة */
function coLink(v){const r=coParse(v);return r.ok?'https://www.google.com/maps?q='+r.lat+','+r.lng:''}
function initMsg(){
 const c=cols(),a=approved,g=mgLoad();let saved={};try{saved=JSON.parse(localStorage.getItem('secmsg:'+draftKey())||'{}')}catch(e){}
 EDITED={};
 M={contractor:g.contractor||'الأساس العريض',office:g.office||'الخرج',phone:'',time:'',date:'',desc:'',
  consultant:cleanConsultant(a[c.consultant]),reqNo:a[c.estimate]||'',district:a[c.region]||'',link:buildLink(a[c.loc],a[c.coord]),coords:coClean(a[c.coord]),notice:a[c.notice]||''};
 ['contractor','office'].forEach(k=>{if(g[k])EDITED[k]=true});
 Object.keys(saved).forEach(k=>{M[k]=saved[k];EDITED[k]=true});
 {const p=phFor(M.consultant,M.phone);if(p!==M.phone){M.phone=p;delete EDITED.phone}}
 coPair(M);
 if(saved.coords&&!saved.link)M.link=coLink(saved.coords);
 renderMsg(true)}
function onQtyChange(){}
function fmtDateRaw(d){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(d||'');return m?m[3]+'-'+m[2]+'-'+m[1]:''}
/* صيغة التاريخ في الأداة كلها: DD-MM-YYYY (العلامة الخفية في الأول بتمنع إن التاريخ يتقلب جنب الكلام العربي) */
function fmtDate(d){const r=fmtDateRaw(d);return r?'\u200E'+r.replace(/-/g,'\u2011'):''}
function fmtDateMsg(d){const r=fmtDateRaw(d);return r?'\u200E'+r:''}  /* للرسايل والإكسيل: شرطة عادية */
function fmtTime(t){const m=/^(\d{1,2}):(\d{2})$/.exec(t||'');if(!m)return '';let h=+m[1];const ap=h>=12?'PM':'AM';h=h%12||12;return h+':'+m[2]+' '+ap}
function msgText(){return ['طلب اختبار ما قبل التشغيل','المقاول: '+M.contractor,'الاستشاري : '+M.consultant,'رقم الطلب: '+M.reqNo,'المكتب : '+M.office,'الحي: '+M.district,
 'الموقع ( رابط ):',M.link||'','الأحداثيات: ',M.coords||'',' وصف الفحص: '+M.desc,'رقم الأشعار: '+(M.notice||''),'رقم التواصل: '+M.phone,'تاريخ الفحص: '+fmtDateMsg(M.date),'موعد الفحص: '+fmtTime(M.time)].join('\n')}
const MFIELDS=[['consultant','الاستشاري','text'],['reqNo','رقم الطلب (المقايسة)','text'],['district','الحي','text'],['notice','رقم الأشعار (رقم الفصل)','text'],['link','الموقع (رابط)','text','full'],['coords','الأحداثيات','text','full'],
 ['desc','وصف الفحص (اكتبه أنت)','text','full'],['phone','رقم التواصل','text'],['date','تاريخ الفحص','date'],['time','موعد الفحص','time'],['office','المكتب (ثابت)','text'],['contractor','المقاول (ثابت)','text']];
const FROM_XL=['consultant','reqNo','district','link','coords','notice'];
function renderMsg(rebuild){
 if(!approved)return;
 const box=$('mfields');
 if(rebuild||!box.children.length){
  box.replaceChildren();
  MFIELDS.forEach(([k,lbl,type,full,eq])=>{
   const w=document.createElement('label');w.className='mf'+(full?' full':'');w.dataset.k=k;
   const sp=document.createElement('span');sp.textContent=lbl;
   const inp=document.createElement('input');inp.type=type;inp.value=M[k]||'';inp.autocomplete='off';
   inp.addEventListener('input',()=>{M[k]=inp.value;EDITED[k]=true;
    if(k==='coords'){M.link=coLink(M.coords);delete EDITED.link;const l=box.querySelector('.mf[data-k=link] input');if(l)l.value=M.link}
    mgSave();paintMsg()});
   w.append(sp,inp);
   box.append(w);if(k==='desc')box.append(dtplRow(inp))})}
 paintMsg()}
function paintMsg(){try{clxStrip()}catch(e){}
 document.querySelectorAll('#mfields .mf').forEach(w=>{const k=w.dataset.k;w.classList.toggle('edited',!!EDITED[k]);w.classList.toggle('auto',!EDITED[k]&&FROM_XL.includes(k)&&!!M[k])});
 if(!String(M.link||'').trim()&&String(M.coords||'').trim())M.link=buildLink('',M.coords);
 $('mpreview').textContent=msgText();
 {const a=$('mloc'),u=mapUrl(M.link,M.coords);if(a){a.classList.toggle('hidden',!u);if(u)a.href=u}}
 const need=[['consultant','الاستشاري'],['reqNo','رقم الطلب'],['district','الحي'],['coords','الأحداثيات'],['desc','وصف الفحص'],['phone','رقم التواصل'],['date','تاريخ الفحص'],['time','موعد الفحص']].filter(([k])=>!String(M[k]||'').trim()).map(x=>x[1]);
 $('mwarn').textContent=need.length?'⚠ ناقص: '+need.join('، '):''}
async function copyText(s){try{await navigator.clipboard.writeText(s);return true}catch(e){const ta=document.createElement('textarea');ta.value=s;ta.style.cssText='position:fixed;left:-9999px';document.body.append(ta);ta.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}ta.remove();return ok}}
$('mcopy').onclick=async()=>{const ok=await copyText(msgText());const b=$('mcopy'),old='📋 نسخ للواتساب';b.textContent=ok?'✔ تم النسخ':'تعذر النسخ';setTimeout(()=>b.textContent=old,1800)};
$('mwa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(msgText()),'_blank','noopener');
$('mreset').onclick=()=>{if(!confirm('مسح التعديلات اليدوية وإعادة الملء من الإكسيل؟'))return;try{localStorage.removeItem('secmsg:'+draftKey())}catch(e){}initMsg()};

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
function wtOf(est,rec){const R=rec||LOG[est]||LVREG[est]||{},r=xlRowOf(est,R.branch),c=cols(),t=r&&c.wtype?wtTidy(r[c.wtype]):'';if(t&&R.wtype&&R.branch&&norm(r[c.branch])!==norm(R.branch))return wtName(wtTidy(R.wtype));return t||wtName(R.wtype)}
/* المقايسة ممكن تبقى مكتوبة مرتين في الملف: صف 801 (تركيب عداد) وصف الشغل نفسه (802 أو 803 أو 804 أو 805) بكود داخلي تاني.
   الأداة بتاخد الصف اللي كوده مطابق للكود المعروف، ولو مفيش كود بتاخد صف الشغل */
function isMeter(t){return /^\s*801(?!\d)/.test(String(t||''))}
/* صف 801 مش بيتاخد: في أي قايمة اختيار بيظهر بلون مختلف وعليه علامة، وبينزل آخر القايمة */
function mark801(e,type,at){if(!isMeter(type))return e;e.classList.add('is801');const s=document.createElement('span');s.className='tag801';s.textContent='عداد بس';(at||e).prepend(s);e.title='أمر عمل 801 (تركيب عداد)';return e}
function last801(L,type){return L.filter(x=>!isMeter(type(x))).concat(L.filter(x=>isMeter(type(x))))}
function xlRow(est,branch){return xlRowOf(est,branch)}
/* فهرس بأرقام المقايسات بدل اللف على الملف كله مع كل بحث */
var XLI=null;function xlIndex(col){if(XLI&&XLI.rows===dataRows&&XLI.col===col&&XLI.n===dataRows.length)return XLI;const key=new Map(),all=new Map(),w=cols().wtype;dataRows.forEach(r=>{const k=eqKey(r[col]);if(!k)return;const o=key.get(k);if(!o){key.set(k,r);all.set(k,[r]);return}all.get(k).push(r);if(isMeter(o[w])&&!isMeter(r[w]))key.set(k,r)});return XLI={rows:dataRows,col,n:dataRows.length,key,all}}
function xlInfo(r){const c=cols(),cons=cleanConsultant(r[c.consultant]);return {est:String(r[c.estimate]||'').trim(),branch:String(r[c.branch]||'').trim(),station:String(r[c.station]||'').trim(),region:String(r[c.region]||'').trim(),consultant:SEL.consultant.includes(cons)?cons:'',wtype:wtCode(r[c.wtype])}}
function xlFind(field,val){const v=eqKey(val);if(!v||!dataRows.length)return [];const c=cols(),col=c[field];if(!col)return [];return dataRows.filter(r=>eqKey(r[col])===v&&String(r[c.estimate]||'').trim())}
function logBackfill(){let n=0;Object.values(LOG).forEach(l=>{const r=xlRow(l.est,l.branch);if(!r)return;const x=xlInfo(r);let ch=false;['branch','station','region','consultant','wtype'].forEach(k=>{if(!String(l[k]||'').trim()&&x[k]){l[k]=x[k];ch=true}});if(ch){l.ts=Date.now();qOp({type:'upsert',entry:l});n++}});if(n)logSave();return n}
/* سجل LV: نفس تكميل الفاضي اللي في سجل MV (مش بيغيّر أي حاجة مكتوبة) */
function lvrBackfill(){let n=0;const F=['branch','wtype','station','region','consultant','coords'].concat(['ssloc','feeder'].filter(k=>lvCol(k)));Object.values(LVREG).forEach(l=>{if(F.every(k=>String(l[k]||'').trim()))return;const x=estSeed('lv',l,true);let ch=false;F.forEach(k=>{if(!String(l[k]||'').trim()&&x[k]){l[k]=x[k];ch=true}});if(ch){l.ts=Math.max(Date.now(),(l.ts||0)+1);lvrQ(l);n++}});if(n)lvrSave();return n}

/* ===== ملء بيانات المقايسة من الملفات: طريقة واحدة للسجلين ولكل أماكن الإضافة ===== */
function lvClean(x){const c=cleanConsultant(x.consultant);if(SEL.consultant.includes(c))x.consultant=c;x.instdate=lvDate(x.instdate);if(/^0+$/.test(x.coords||''))x.coords='';return x}
function estMain(kind,r){const x=xlInfo(r);if(kind==='lv'){const c=cols();x.wtype=wtTidy(r[c.wtype]);x.ssloc=flOf(x.station);x.coords=c.coord?coClean(r[c.coord]):'';if(!x.consultant)x.consultant=cleanConsultant(r[c.consultant]);if(/^0+$/.test(x.coords))x.coords=''}return x}
/* كل الصفوف اللي فيها القيمة دي: ملف LV الأول، والناقص منه بيتكمل من ملف المقايسات */
function estInfos(kind,field,val){const k=eqKey(val);if(!k)return [];const out=[],has=x=>out.find(o=>eqKey(o.est)===eqKey(x.est)&&(!o.branch||!x.branch||norm(o.branch)===norm(x.branch)));
 const add=x=>{if(!x.est)return;const o=has(x);if(!o)return out.push(x);Object.keys(x).forEach(q=>{if(!String(o[q]||'').trim())o[q]=x[q]})};
 if(kind==='lv')lvRows.forEach(r=>{const c=lvCol(field);if(c&&eqKey(r[c])===k)add(lvClean(lvInfo(r)))});
 const seen=out.slice();seen.forEach(o=>{const r=xlRowOf(o.est,o.branch);if(r){const m=estMain(kind,r);if(!o.branch||norm(o.branch)===norm(m.branch))add(m)}});
 xlFind({est:'estimate',branch:'branch',station:'station'}[field],val).forEach(r=>add(estMain(kind,r)));return out}
/* {x: الصف الصح, alt: صفوف تانية لنفس المقايسة} أو {list: لازم تختار} */
function estPick(L){if(L.length===1)return {x:L[0],alt:[]};const G=new Map(),list=[],alt=[];L.forEach(x=>{const k=eqKey(x.est);G.has(k)?G.get(k).push(x):G.set(k,[x])});
 G.forEach(g=>{const w=g.filter(x=>!isMeter(x.wtype));if(w.length&&w.length<g.length){list.push(...w);alt.push(...g.filter(x=>isMeter(x.wtype)))}else list.push(...g)});
 return list.length===1?{x:list[0],alt}:{list,alt:[]}}
/* كمّل الفاضي في مقايسة قبل ما تتفتح للإضافة */
function estSeed(kind,x,sure){x=Object.assign({},x||{});const f=['est','branch','station'].find(k=>eqKey(x[k]));if(!f||(sure&&f!=='est'))return x;let L=estInfos(kind,f,x[f]);if(f!=='branch'&&x.branch){const m=L.filter(o=>norm(o.branch)===norm(x.branch));if(m.length)L=m;else if(sure)return x}
 const p=estPick(L);if(p.x)Object.keys(p.x).forEach(k=>{if(!String(x[k]||'').trim())x[k]=p.x[k]});return x}
function recNew(x){return Object.assign(blankRec(),estSeed('mv',x))}
/* وانت بتكتب الرقم أو الكود أو المحطة في نموذج الإضافة */
function estFill(kind,src,rec,pre,keys,hint,paint){
 const put=(k,v)=>{rec[k]=v;const el=$(pre+k);if(el){if(el.localName==='select'&&v&&![...el.options].some(o=>o.value===v)){const op=document.createElement('option');op.value=op.textContent=v;el.append(op)}el.value=v;el.parentElement.classList.toggle('autof',!!v)}};
 const isAuto=k=>{const el=$(pre+k);return !!el&&el.parentElement.classList.contains('autof')},clear=()=>keys.forEach(k=>{if(k!==src&&isAuto(k))put(k,'')});
 const fill=x=>{keys.forEach(k=>{if(x[k])put(k,x[k]);else if(k!==src&&isAuto(k))put(k,'')})};
 const say=(t,cls)=>{hint.className='lgfillnote'+(cls?' '+cls:'');hint.replaceChildren(t)};
 const opt=(x,full)=>{const b=document.createElement('button');b.type='button';b.className='ghost sm';b.textContent=[full&&x.est,wtTidy(x.wtype),x.branch&&'كود '+x.branch,full&&x.station&&'محطة '+x.station].filter(Boolean).join(' · ')||x.est;return mark801(b,x.wtype)};
 const done=(x,alt)=>{fill(x);if(isMeter(x.wtype))say('⚠ دي بيانات صف 801 (تركيب عداد)'+(alt.length?'. صف الشغل:':'، ومفيش صف شغل تاني للمقايسة دي في الملف.'),'est-801');else say('✔ اتجابت البيانات من الملف'+(alt.length?' (صف الشغل: '+wtTidy(x.wtype)+'). المقايسة ليها صف تاني:':'، راجعها.'),alt.length?'est-alt':'');alt.forEach(a=>{const b=opt(a);b.onclick=()=>done(a,[x].concat(alt.filter(z=>z!==a)));hint.append(b)});paint()};
 if(!eqKey(rec[src])){clear();say('');paint();return}
 if(!dataRows.length&&!(kind==='lv'&&lvRows.length)){clear();say('ارفع ملف المقايسات الأول عشان البيانات تتملا لوحدها.');paint();return}
 const L=estInfos(kind,src,rec[src]);if(!L.length){clear();say('مفيش مقايسة بالقيمة دي في الملف. اكتب البيانات بإيدك.');paint();return}
 const p=estPick(L);if(p.x)return done(p.x,p.alt);
 /* أكتر من مقايسة: املا المشترك بينهم، والباقي بعد ما تختار */
 clear();const same={};keys.forEach(k=>{if(k!==src&&p.list.every(x=>x[k]&&norm(x[k])===norm(p.list[0][k])))same[k]=p.list[0][k]});Object.keys(same).forEach(k=>put(k,same[k]));
 say('اختار المقايسة (فيه '+p.list.length+' بنفس القيمة):','est-pick');last801(p.list,x=>x.wtype).slice(0,8).forEach(x=>{const b=opt(x,true);b.onclick=()=>done(x,[]);hint.append(b)});paint()}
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
function aLookup(src){if(ED.mode==='add')estFill('mv',src,ED.rec,'ed_',['est','branch','station','region','consultant','wtype'],$('edHint'),paintEditor)}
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
 const cc=cols(),inLog=new Set(Object.values(LOG).map(l=>l.est)),xs=[];for(const r of dataRows)if(matchVals([r[cc.estimate],r[cc.branch],r[cc.station]],q)&&!inLog.has(String(r[cc.estimate]||'').trim())&&xs.push(r)>=40)break;
 if(!hit.length){const d=document.createElement('div');d.className='lgbanner no';d.textContent='✘ مفيش تسجيل للمقايسة دي — لم يتم الاختبار/الإدخال';res.append(d)}
 last801(xs,r=>r[cc.wtype]).slice(0,3).forEach(r=>{const x=xlInfo(r),d=document.createElement('div');d.className='lgbanner maybe';d.innerHTML='<span></span><small></small><button></button>';
  d.children[0].textContent='موجودة في ملف المقايسات: '+x.est;d.children[1].textContent='الكود: '+(x.branch||'—')+' · المحطة: '+(x.station||'—')+' · '+(x.region||'')+(wtTidy(r[cc.wtype])?' · '+wtTidy(r[cc.wtype]):'');mark801(d,r[cc.wtype],d.children[1]);
  const bt=d.querySelector('button');bt.textContent='إضافتها للسجل';bt.onclick=()=>{ED={mode:'add',rec:recNew(x),orig:null};renderEditor();edModal('edcard',true);$('ed_est').parentElement.classList.add('autof');$('edcard').scrollIntoView({behavior:'smooth'})};res.append(d)})}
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
/* ---------- cross-device sync via Google Apps Script (optional) ---------- */
const GS_CODE="// ===== سجل الأصول — Google Apps Script =====\n// بيبني الجدول لوحده أول ما الأداة تتصل بيه. ترتيب الأعمدة من الشمال لليمين.\n// مفتاح سري (اختياري): لو كتبت مفتاح هنا، لازم نفس المفتاح يتكتب في الأداة على كل جهاز. سيبه فاضي = من غير مفتاح.\nconst SECRET_KEY = '';\nfunction authOk_(k) { return !SECRET_KEY || String(k || '') === SECRET_KEY; }\nconst SHEET_NAME = 'سجل الأصول';\nconst LAYOUT_VERSION = '4';\nconst EQ = ['RMU', 'MRMU', 'SMART RMU', 'SMART MRMU', 'TF', 'MV Cable', 'OHL', 'LV Checklist'];\nconst KEYS = ['branch', 'est', 'wtype', 'net', 'date', 'consultant', 'region', 'station', 'supervisor']\n  .concat(EQ, ['cabTotal', 'cabDone', 'sigC', 'stampC', 'sigA', 'email', 'odoo', 'done', 'note', 'ts']);\nconst FIRST = 3, MAXROWS = 1500, NCOL = KEYS.length;   // NCOL = 27\nconst C = { EQ1: 10, CAB: 18, OK1: 20, OKN: 6, NOTE: 26, TS: 27 };\n\nfunction sheet_() {\n  const ss = SpreadsheetApp.getActiveSpreadsheet();\n  let s = ss.getSheetByName(SHEET_NAME);\n  if (!s) s = ss.insertSheet(SHEET_NAME);\n  const props = PropertiesService.getDocumentProperties();\n  const v = props.getProperty('setup_done');\n  if (v !== LAYOUT_VERSION) {\n    // ترحيل من نسخ قديمة: بنقرا العناوين الفعلية في الشيت (مش رقم النسخة) عشان ما نضيفش عمود موجود أصلاً\n    if (s.getLastRow() >= FIRST && s.getLastColumn() >= 1) {\n      const h = s.getRange(1, 1, 1, s.getLastColumn()).getValues()[0].map(String);\n      const hasCab = h.some(x => x.indexOf('كابلات الاختبار') >= 0);\n      const hasOdoo = h.some(x => /odoo/i.test(x));\n      if (!hasCab) s.insertColumnsAfter(C.CAB - 1, 2);               // أعمدة الكابلات\n      if (!hasOdoo) s.insertColumnsAfter(C.OK1 + 3, 1);              // عمود Odoo بعد الأيميل\n    }\n    setup_(s);\n    props.setProperty('setup_done', LAYOUT_VERSION);\n  }\n  return s;\n}\nfunction setup() { setup_(sheet_()); }   // تشغيل يدوي لإعادة التنسيق\n\n// إصلاح مرة واحدة: لو بيانات Odoo / تم الأنتهاء / الملاحظات اتزحت عمود لليمين (عمود فاضي اتضاف بعد الأيميل)\n// شغّلها يدوي من Apps Script (اختار repairShift وادوس Run) — بتتأكد الأول إن العمود 24 فاضي قبل ما تحذفه.\nfunction repairShift() {\n  const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);\n  const last = s.getLastRow();\n  if (last < FIRST) { Logger.log('مفيش بيانات'); return 'مفيش بيانات'; }\n  const n = last - FIRST + 1, col = c => s.getRange(FIRST, c, n, 1).getValues().map(r => String(r[0]));\n  const c24 = col(C.OK1 + 4), emptyHere = c24.every(x => x === '');\n  const tsCol = s.getRange(FIRST, NCOL + 1, n, 1).getValues().map(r => Number(r[0]) || 0);\n  const shifted = tsCol.some(x => x > 0);   // الـ ts المفروض يبقى في عمود 27؛ لو لقيناه في 28 يبقى فيه إزاحة\n  if (!emptyHere || !shifted) { const m = 'مفيش إزاحة واضحة (عمود Odoo فيه بيانات أو ts مكانه صح) — محدش اتغير'; Logger.log(m); return m; }\n  s.deleteColumn(C.OK1 + 4);\n  setup_(s);\n  PropertiesService.getDocumentProperties().setProperty('setup_done', LAYOUT_VERSION);\n  Logger.log('تم: اتحذف العمود الفاضي ورجعت الأعمدة لمكانها');\n  return 'تم';\n}   // تشغيل يدوي لإعادة التنسيق\n\nfunction setup_(s) {\n  const need = FIRST + MAXROWS - 1;\n  if (s.getMaxRows() < need) s.insertRowsAfter(s.getMaxRows(), need - s.getMaxRows());\n  if (s.getMaxColumns() < NCOL) s.insertColumnsAfter(s.getMaxColumns(), NCOL - s.getMaxColumns());\n  s.setRightToLeft(false);                       // الأعمدة من الشمال لليمين\n  s.getRange(1, 1, 2, NCOL).breakApart();\n  s.getRange(FIRST, 1, MAXROWS, NCOL).clearDataValidations();\n  const H = ['الكود الداخلي للفرع', 'رقم المقايسه', 'نوع أمر العمل', 'نوع الشبكة', 'تاريخ الفحص', 'الأستشاري', 'المنطقة', 'رقم المحطة', 'مشرف الأصول'];\n  s.getRange(1, 1, 1, 9).setValues([H]);\n  s.getRange(1, C.EQ1).setValue('المعدات المطلوب أختبارها');\n  s.getRange(2, C.EQ1, 1, 8).setValues([EQ]);\n  s.getRange(1, C.CAB).setValue('كابلات الاختبار (MV Cable)');\n  s.getRange(2, C.CAB, 1, 2).setValues([['عدد الكابلات', 'تم أختبار']]);\n  s.getRange(1, C.OK1).setValue('توقيع و ختم الأستشاري');\n  s.getRange(2, C.OK1, 1, 2).setValues([['التوقيع', 'الختم']]);\n  s.getRange(1, C.OK1 + 2, 1, 6).setValues([['توقيع الأصول', 'أرسال الأيميل لأعتماد الأصول', 'إضافة البنود وكشف الإنجاز في Odoo', 'تم الأنتهاء', 'ملاحظات', 'ts']]);\n  for (let c = 1; c <= 9; c++) s.getRange(1, c, 2, 1).merge();\n  s.getRange(1, C.EQ1, 1, 8).merge(); s.getRange(1, C.CAB, 1, 2).merge(); s.getRange(1, C.OK1, 1, 2).merge();\n  for (let c = C.OK1 + 2; c <= NCOL; c++) s.getRange(1, c, 2, 1).merge();\n  const hd = s.getRange(1, 1, 2, NCOL);\n  hd.setFontWeight('bold').setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true)\n    .setBackground('#d9e2ec').setBorder(true, true, true, true, true, true);\n  s.setRowHeight(1, 34); s.setRowHeight(2, 34);\n  const body = s.getRange(FIRST, 1, MAXROWS, NCOL);\n  body.setHorizontalAlignment('center').setBorder(true, true, true, true, true, true);\n  [1, 2, 3, 7, 8, C.NOTE].forEach(c => s.getRange(FIRST, c, MAXROWS, 1).setNumberFormat('@'));\n  s.getRange(FIRST, 5, MAXROWS, 1).setNumberFormat('yyyy-mm-dd');\n  s.getRange(FIRST, C.CAB, MAXROWS, 2).setNumberFormat('0');\n  const list = (col, vals) => s.getRange(FIRST, col, MAXROWS, 1).setDataValidation(\n    SpreadsheetApp.newDataValidation().requireValueInList(vals, true).setAllowInvalid(false).build());\n  list(4, ['OH', 'UG', 'OH/UG']);\n  list(6, ['المكيال السعودي', 'سعود كونسلت', 'الصخرة']);\n  list(9, ['محمد راجح', 'طلال', 'مسفر', 'عبد الرحمن العتيق']);\n  for (let c = C.EQ1; c < C.EQ1 + 8; c++) list(c, ['مطلوب', '✔']);\n  for (let c = C.OK1; c < C.OK1 + C.OKN; c++) list(c, ['OK', 'NOT OK']);\n  s.getRange(FIRST, 5, MAXROWS, 1).setDataValidation(\n    SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build());\n  s.getRange(FIRST, C.CAB, MAXROWS, 2).setDataValidation(\n    SpreadsheetApp.newDataValidation().requireNumberGreaterThanOrEqualTo(0).setAllowInvalid(false).build());\n  const eqR = s.getRange(FIRST, C.EQ1, MAXROWS, 8), okR = s.getRange(FIRST, C.OK1, MAXROWS, C.OKN);\n  s.setConditionalFormatRules([\n    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=J3<>\"\"').setBackground('#FFFF00').setRanges([eqR]).build(),\n    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=J3=\"✔\"').setBold(true).setRanges([eqR]).build(),\n    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=T3=\"OK\"').setBackground('#b7e1cd').setRanges([okR]).build(),\n    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=T3=\"NOT OK\"').setBackground('#f4c7c3').setRanges([okR]).build()\n  ]);\n  const w = [110, 105, 90, 80, 100, 120, 100, 90, 120, 60, 60, 80, 85, 50, 75, 50, 85, 75, 90, 90, 75, 75, 90, 130, 130, 95, 200, 60];\n  w.slice(0, NCOL).forEach((x, i) => s.setColumnWidth(i + 1, x));\n  s.hideColumns(C.TS);\n  s.setFrozenRows(2); s.setFrozenColumns(2);\n}\n\nfunction dstr_(v) {\n  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');\n  return String(v || '');\n}\nfunction json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }\nfunction doGet(e) {\n  try {\n    const p = (e && e.parameter) || {};\n    if (!authOk_(p.k)) return json_({ ok: false, error: 'unauthorized' });\n    if (p.saved === 'list') return json_({ ok: true, list: savedList_() });\n    if (p.saved === 'get') return json_({ ok: true, item: savedGet_(p.key) });\n    if (p.xl === 'meta') return json_(xlMeta_());\n    if (p.xl === 'get') return json_(xlGet_());\n    if (p.backup === 'now') return json_({ ok: true, name: backupNow() });\n    if (p.backup === 'status') { const tr = ScriptApp.getProjectTriggers(); return json_({ ok: true, last: PropertiesService.getDocumentProperties().getProperty('last_backup') || '', weekly: tr.some(t => t.getHandlerFunction() === 'backupWeekly'), daily: tr.some(t => t.getHandlerFunction() === 'backupNow') }); }\n    return doGet_(Number(p.since) || 0, p.sv === '1');\n  } catch (err) { return json_({ ok: false, error: String(err) }); }\n}\n\n// ===== النماذج المحفوظة (شيت مخفي منفصل — ملوش علاقة بالسجلات) =====\nconst SAVED_NAME = 'النماذج المحفوظة';\nconst SV_KEYS = ['key', 'kind', 'est', 'branch', 'station', 'label', 'savedAt', 'ts'];\nconst SV_DATA = SV_KEYS.length + 1, SV_CHUNKS = 20, SV_CHUNK = 45000;   // البيانات بتتقسم على أكتر من خانة لو كبيرة\nfunction savedSheet_() {\n  const ss = SpreadsheetApp.getActiveSpreadsheet();\n  let s = ss.getSheetByName(SAVED_NAME);\n  if (!s) {\n    s = ss.insertSheet(SAVED_NAME);\n    const n = SV_KEYS.length + SV_CHUNKS;\n    if (s.getMaxColumns() < n) s.insertColumnsAfter(s.getMaxColumns(), n - s.getMaxColumns());\n    s.getRange(1, 1, 1, SV_KEYS.length + 1).setValues([['المفتاح', 'النوع', 'رقم المقايسة', 'الكود الداخلي', 'رقم المحطة', 'الوصف', 'آخر حفظ', 'ts', 'البيانات']]);\n    s.getRange(1, 1, 1, n).setFontWeight('bold').setBackground('#d9e2ec');\n    s.getRange(2, 1, s.getMaxRows() - 1, n).setNumberFormat('@');\n    s.setFrozenRows(1);\n    s.hideSheet();\n  }\n  return s;\n}\nfunction savedRows_() {\n  const s = savedSheet_(), last = s.getLastRow();\n  return { s: s, keys: last >= 2 ? s.getRange(2, 1, last - 1, 1).getValues().map(r => String(r[0])) : [] };\n}\nfunction savedList_() {\n  const s = savedSheet_(), last = s.getLastRow();\n  if (last < 2) return [];\n  return s.getRange(2, 1, last - 1, SV_KEYS.length).getValues().filter(r => String(r[0]) !== '').map(r => {\n    const o = {}; SV_KEYS.forEach((k, i) => o[k] = k === 'ts' ? (Number(r[i]) || 0) : String(r[i])); return o;\n  });\n}\nfunction savedGet_(key) {\n  const x = savedRows_(), i = x.keys.indexOf(String(key));\n  if (i < 0) return null;\n  const r = x.s.getRange(i + 2, 1, 1, SV_KEYS.length + SV_CHUNKS).getValues()[0];\n  const o = {}; SV_KEYS.forEach((k, j) => o[k] = k === 'ts' ? (Number(r[j]) || 0) : String(r[j]));\n  o.data = r.slice(SV_KEYS.length).map(String).join('');\n  return o;\n}\nfunction savedOp_(o) {\n  const x = savedRows_(), e = o.entry || {};\n  const key = String(o.type === 'saveform' ? e.key : o.key);\n  let i = x.keys.indexOf(key);\n  if (o.type === 'delform') { if (i >= 0) x.s.deleteRow(i + 2); return; }\n  const data = String(e.data || '');\n  if (data.length > SV_CHUNK * SV_CHUNKS) throw Error('النموذج كبير جداً على الحفظ');\n  const row = SV_KEYS.map(k => k === 'ts' ? (e.ts || Date.now()) : String(e[k] == null ? '' : e[k]));\n  for (let c = 0; c < SV_CHUNKS; c++) row.push(data.slice(c * SV_CHUNK, (c + 1) * SV_CHUNK));\n  const r = i >= 0 ? i + 2 : Math.max(x.s.getLastRow(), 1) + 1;\n  if (r > x.s.getMaxRows()) x.s.insertRowsAfter(x.s.getMaxRows(), 50);\n  x.s.getRange(r, 1, 1, row.length).setNumberFormat('@').setValues([row]);\n}\n// ===== سجل LV (شيت منفصل) =====\nconst LV_NAME = 'سجل LV';\nconst LV_EQ = ['LV Cable', 'MP', 'LV Panel', 'Panel 800'];\nconst LV_KEYS = ['branch', 'est', 'wtype', 'ssloc', 'station', 'feeder', 'region', 'consultant', 'serial', 'instdate', 'coords']\n  .concat(LV_EQ, ['photos', 'consSig', 'assetSig', 'email', 'done', 'note', 'ts']);\nconst LV_N = LV_KEYS.length;   // 22\nconst LV_H = ['الكود الداخلي للفرع', 'العنوان (رقم المقايسة)', 'نوع أمر العمل', 'Substation Functional Loc.', 'رقم المحطة', 'الفيدر', 'المنطقة', 'الاستشاري', 'السيريال', 'تاريخ التركيب', 'الأحداثيات'];\nfunction lvSheet_() {\n  const ss = SpreadsheetApp.getActiveSpreadsheet();\n  let s = ss.getSheetByName(LV_NAME);\n  const props = PropertiesService.getDocumentProperties();\n  if (!s) { s = ss.insertSheet(LV_NAME); props.deleteProperty('lv_setup'); }\n  if (props.getProperty('lv_setup') !== '1') { lvSetup_(s); props.setProperty('lv_setup', '1'); }\n  return s;\n}\nfunction lvSetup_(s) {\n  const need = FIRST + MAXROWS - 1;\n  if (s.getMaxRows() < need) s.insertRowsAfter(s.getMaxRows(), need - s.getMaxRows());\n  if (s.getMaxColumns() < LV_N) s.insertColumnsAfter(s.getMaxColumns(), LV_N - s.getMaxColumns());\n  s.setRightToLeft(false);\n  s.getRange(1, 1, 2, LV_N).breakApart();\n  s.getRange(FIRST, 1, MAXROWS, LV_N).clearDataValidations();\n  s.getRange(1, 1, 1, 11).setValues([LV_H]);\n  s.getRange(1, 12).setValue('نوع المعدة');\n  s.getRange(2, 12, 1, 4).setValues([LV_EQ]);\n  s.getRange(1, 16, 1, 5).setValues([['صور المعدة', 'توقيع و ختم الأستشاري', 'توقيع الأصول', 'أرسال ايميل للأعتماد', 'تم الانتهاء']]);\n  s.getRange(1, 21, 1, 2).setValues([['ملاحظات', 'ts']]);\n  for (let c = 1; c <= 11; c++) s.getRange(1, c, 2, 1).merge();\n  s.getRange(1, 12, 1, 4).merge();\n  for (let c = 16; c <= LV_N; c++) s.getRange(1, c, 2, 1).merge();\n  s.getRange(1, 1, 2, LV_N).setFontWeight('bold').setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true)\n    .setBackground('#d9e2ec').setBorder(true, true, true, true, true, true);\n  s.setRowHeight(1, 34); s.setRowHeight(2, 34);\n  s.getRange(FIRST, 1, MAXROWS, LV_N).setHorizontalAlignment('center').setBorder(true, true, true, true, true, true);\n  s.getRange(FIRST, 1, MAXROWS, 11).setNumberFormat('@');\n  s.getRange(FIRST, 21, MAXROWS, 1).setNumberFormat('@');\n  const list = (col, n, vals) => s.getRange(FIRST, col, MAXROWS, n).setDataValidation(\n    SpreadsheetApp.newDataValidation().requireValueInList(vals, true).setAllowInvalid(false).build());\n  list(12, 4, ['مطلوب', '✔']);\n  list(16, 5, ['OK', 'NOT OK']);\n  const eqR = s.getRange(FIRST, 12, MAXROWS, 4), okR = s.getRange(FIRST, 16, MAXROWS, 5);\n  s.setConditionalFormatRules([\n    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=L3<>\"\"').setBackground('#FFFF00').setRanges([eqR]).build(),\n    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=L3=\"✔\"').setBold(true).setRanges([eqR]).build(),\n    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=P3=\"OK\"').setBackground('#b7e1cd').setRanges([okR]).build(),\n    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=P3=\"NOT OK\"').setBackground('#f4c7c3').setRanges([okR]).build()\n  ]);\n  [110, 105, 190, 130, 80, 80, 90, 160, 110, 95, 160, 70, 60, 70, 75, 85, 110, 85, 100, 85, 200, 60].forEach((x, i) => s.setColumnWidth(i + 1, x));\n  s.hideColumns(LV_N);\n  s.setFrozenRows(2); s.setFrozenColumns(2);\n}\nfunction lvEntryOf_(r) {\n  const e = { eq: {} };\n  LV_KEYS.forEach((k, i) => { if (LV_EQ.indexOf(k) < 0) e[k] = (k === 'ts') ? (Number(r[i]) || 0) : String(r[i] == null ? '' : r[i]); });\n  LV_EQ.forEach(q => { const v = String(r[LV_KEYS.indexOf(q)]); if (v === 'مطلوب') e.eq[q] = 'req'; else if (v === '✔') e.eq[q] = 'done'; });\n  return e;\n}\nfunction lvEntries_() {\n  const s = lvSheet_(), last = s.getLastRow(), out = [];\n  if (last >= FIRST) s.getRange(FIRST, 1, last - FIRST + 1, LV_N).getValues().forEach(r => { if (String(r[1]) !== '') out.push(lvEntryOf_(r)); });\n  return out;\n}\nfunction lvRow_(e) {\n  return LV_KEYS.map(k => {\n    if (LV_EQ.indexOf(k) >= 0) { const v = (e.eq || {})[k]; return v === 'done' ? '✔' : (v === 'req' ? 'مطلوب' : ''); }\n    if (k === 'ts') return e.ts || Date.now();\n    return e[k] == null ? '' : String(e[k]);\n  });\n}\nfunction lvOp_(o, conflicts) {\n  const s = lvSheet_();\n  const last = Math.max(s.getLastRow(), FIRST - 1);\n  const ests = last >= FIRST ? s.getRange(FIRST, 2, last - FIRST + 1, 1).getValues().map(r => String(r[0])) : [];\n  if (o.type === 'lvupsert') {\n    let i = ests.indexOf(String(o.entry.est));\n    if (i >= 0 && o.base != null && !o.force) {\n      const cur = s.getRange(FIRST + i, 1, 1, LV_N).getValues()[0];\n      if ((Number(cur[LV_KEYS.indexOf('ts')]) || 0) > Number(o.base)) { conflicts.push({ kind: 'lv', est: String(o.entry.est), mine: o.entry, theirs: lvEntryOf_(cur) }); return; }\n    }\n    if (i < 0) i = ests.indexOf('');\n    const row = i >= 0 ? FIRST + i : last + 1;\n    s.getRange(row, 1, 1, LV_N).setValues([lvRow_(o.entry)]);\n  } else if (o.type === 'lvdelete') {\n    const i = ests.indexOf(String(o.est));\n    if (i >= 0) s.getRange(FIRST + i, 1, 1, LV_N).clearContent();\n  }\n}\n\nfunction entryOf_(r) {\n  const e = { eq: {} };\n  KEYS.forEach((k, i) => { if (EQ.indexOf(k) < 0) e[k] = (k === 'date') ? dstr_(r[i]) : (k === 'ts' ? (Number(r[i]) || 0) : String(r[i] == null ? '' : r[i])); });\n  EQ.forEach(q => { const v = String(r[KEYS.indexOf(q)]); if (v === 'مطلوب') e.eq[q] = 'req'; else if (v === '✔') e.eq[q] = 'done'; });\n  return e;\n}\n// since = 0: كل السجل. since > 0: اللي اتغير بس بعد الوقت ده + قايمة كل المقايسات (عشان المحذوف)\n// sv = true: يرجّع كمان قايمة النماذج المحفوظة والكليشات (من غير بياناتها) — خفيفة\nfunction doGet_(since, sv) {\n  const s = sheet_(), last = s.getLastRow();\n  const out = [];\n  if (last >= FIRST) s.getRange(FIRST, 1, last - FIRST + 1, NCOL).getValues().forEach(r => { if (String(r[1]) !== '') out.push(entryOf_(r)); });\n  const lv = lvEntries_(), now = Date.now();\n  const saved = sv ? savedList_() : undefined;\n  if (!since) return json_({ ok: true, entries: out, lv: lv, now: now, saved: saved });\n  return json_({ ok: true, delta: true, now: now, saved: saved,\n    entries: out.filter(e => e.ts > since), keys: out.map(e => e.est),\n    lv: lv.filter(e => e.ts > since), lvkeys: lv.map(e => e.est) });\n}\nfunction rowOf_(e) {\n  return KEYS.map(k => {\n    if (EQ.indexOf(k) >= 0) { const v = (e.eq || {})[k]; return v === 'done' ? '✔' : (v === 'req' ? 'مطلوب' : ''); }\n    if (k === 'date') { const m = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(e.date || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : ''; }\n    if (k === 'ts') return e.ts || Date.now();\n    if (k === 'cabTotal' || k === 'cabDone') { const n = Number(e[k]); return (e[k] === '' || e[k] == null || isNaN(n)) ? '' : n; }\n    return e[k] == null ? '' : String(e[k]);\n  });\n}\nfunction doPost(ev) {\n  const lock = LockService.getScriptLock();\n  lock.waitLock(20000);\n  try {\n    return doPost_(ev);\n  } catch (err) {\n    return json_({ ok: false, error: String(err) });\n  } finally {\n    lock.releaseLock();\n  }\n}\nfunction doPost_(ev) {\n  const body = JSON.parse(ev.postData.contents) || {};\n  if (!authOk_(body.k)) return json_({ ok: false, error: 'unauthorized' });\n  const s = sheet_();\n  const ops = body.ops || [], conflicts = [];\n  ops.forEach(o => {\n    if (String(o.type).indexOf('lv') === 0) { lvOp_(o, conflicts); return; }\n    if (o.type === 'saveform' || o.type === 'delform') { savedOp_(o); return; }\n    const last = Math.max(s.getLastRow(), FIRST - 1);\n    const ests = last >= FIRST ? s.getRange(FIRST, 2, last - FIRST + 1, 1).getValues().map(r => String(r[0])) : [];\n    if (o.type === 'upsert') {\n      let i = ests.indexOf(String(o.entry.est));\n      // تعارض: الصف اتعدل في الشيت (من جهاز تاني أو يدوي) بعد آخر نسخة شافها الجهاز ده\n      if (i >= 0 && o.base != null && !o.force) {\n        const cur = s.getRange(FIRST + i, 1, 1, NCOL).getValues()[0];\n        if ((Number(cur[C.TS - 1]) || 0) > Number(o.base)) { conflicts.push({ kind: 'mv', est: String(o.entry.est), mine: o.entry, theirs: entryOf_(cur) }); return; }\n      }\n      if (i < 0) i = ests.indexOf('');\n      const row = i >= 0 ? FIRST + i : last + 1;\n      s.getRange(row, 1, 1, NCOL).setValues([rowOf_(o.entry)]);\n    } else if (o.type === 'delete') {\n      const i = ests.indexOf(String(o.est));\n      if (i >= 0) s.getRange(FIRST + i, 1, 1, NCOL).clearContent();\n    }\n  });\n  return json_({ ok: true, conflicts: conflicts });\n}\n\n// أي تعديل يدوي في الشيت بيحدّث وقت التعديل (ts) — عشان الأجهزة تعرف إن الصف اتغير\nfunction onEdit(e) {\n  try {\n    const s = e.range.getSheet(), n = s.getName();\n    const tsCol = n === SHEET_NAME ? C.TS : (n === LV_NAME ? LV_KEYS.indexOf('ts') + 1 : 0);\n    if (!tsCol) return;\n    const r0 = e.range.getRow(), r1 = r0 + e.range.getNumRows() - 1;\n    if (r1 < FIRST || (e.range.getColumn() === tsCol && e.range.getNumColumns() === 1)) return;\n    const a = Math.max(r0, FIRST), now = Date.now();\n    s.getRange(a, tsCol, r1 - a + 1, 1).setValues(Array.from({ length: r1 - a + 1 }, () => [now]));\n  } catch (err) { }\n}\n\n// ===== النسخ الاحتياطي =====\n// نسخة كاملة من الملف كل خميس الساعة 11 بالليل في فولدر «نسخ احتياطية - سجل الأصول» على Google Drive،\n// وأي نسخة عدّى عليها شهرين بتتمسح لوحدها (بتروح سلة المهملات في الدرايف).\n// التفعيل: شغّل installWeeklyBackup مرة واحدة يدوي (اختارها وادوس Run). لو كان النسخ اليومي القديم شغّال، أول ما يشتغل بيحوّل نفسه لأسبوعي لوحده.\nconst BACKUP_FOLDER = 'نسخ احتياطية - سجل الأصول', BACKUP_MAX_DAYS = 60, BACKUP_HOUR = 23;\nfunction backupFolder_() {\n  const it = DriveApp.getFoldersByName(BACKUP_FOLDER);\n  return it.hasNext() ? it.next() : DriveApp.createFolder(BACKUP_FOLDER);\n}\nfunction backupCleanup_(folder) {\n  const cut = Date.now() - BACKUP_MAX_DAYS * 864e5, fi = folder.getFiles();\n  let n = 0;\n  while (fi.hasNext()) { const f = fi.next(); if (f.getName().indexOf(' - نسخة ') >= 0 && f.getDateCreated().getTime() < cut) { f.setTrashed(true); n++; } }\n  return n;\n}\nfunction backupNow(e) {\n  if (e && typeof e === 'object' && e.triggerUid) return backupWeekly(e); // التريجر اليومي القديم → يتحوّل لأسبوعي\n  const ss = SpreadsheetApp.getActiveSpreadsheet(), folder = backupFolder_();\n  const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');\n  const name = ss.getName() + ' - نسخة ' + stamp;\n  DriveApp.getFileById(ss.getId()).makeCopy(name, folder);\n  backupCleanup_(folder);\n  PropertiesService.getDocumentProperties().setProperty('last_backup', stamp);\n  return name;\n}\nfunction backupWeekly(e) {\n  const tr = ScriptApp.getProjectTriggers();\n  if (tr.some(t => t.getHandlerFunction() === 'backupNow') || !tr.some(t => t.getHandlerFunction() === 'backupWeekly')) installWeeklyBackup_();\n  const tz = Session.getScriptTimeZone(), dow = Utilities.formatDate(new Date(), tz, 'u'); // 4 = الخميس\n  if (dow === '4') return backupNow();\n  backupCleanup_(backupFolder_());\n  return '';\n}\nfunction installWeeklyBackup_() {\n  ScriptApp.getProjectTriggers().filter(t => ['backupNow', 'backupWeekly'].indexOf(t.getHandlerFunction()) >= 0).forEach(t => ScriptApp.deleteTrigger(t));\n  ScriptApp.newTrigger('backupWeekly').timeBased().onWeekDay(ScriptApp.WeekDay.THURSDAY).atHour(BACKUP_HOUR).create();\n}\nfunction installWeeklyBackup() {\n  installWeeklyBackup_();\n  return 'النسخ الأسبوعي اتفعّل (كل خميس) — اتمسح ' + backupCleanup_(backupFolder_()) + ' نسخة أقدم من شهرين';\n}\nfunction installDailyBackup() { return installWeeklyBackup(); } // الاسم القديم — بقى أسبوعي\n\n// ===== ملف المقايسات من Google Drive =====\n// حط ملف المقايسات (Excel) في فولدر «ملف المقايسات - Precommissioning» على الدرايف، والأداة بتسحب أحدث ملف لوحدها على كل الأجهزة.\nconst XL_FOLDER = 'ملف المقايسات - Precommissioning';\nfunction xlFolder_() { const it = DriveApp.getFoldersByName(XL_FOLDER); return it.hasNext() ? it.next() : DriveApp.createFolder(XL_FOLDER); }\nfunction xlLatest_() {\n  const fo = xlFolder_(), fi = fo.getFiles(); let best = null;\n  while (fi.hasNext()) {\n    const f = fi.next(), n = f.getName(), mt = f.getMimeType();\n    const ok = /\\.(xlsx|xlsm|xls|csv)$/i.test(n) || mt === MimeType.GOOGLE_SHEETS;\n    if (!ok || f.isTrashed()) continue;\n    if (!best || f.getLastUpdated().getTime() > best.getLastUpdated().getTime()) best = f;\n  }\n  return { folder: fo, file: best };\n}\nfunction xlMeta_() {\n  const r = xlLatest_(), f = r.file;\n  return { ok: true, folder: r.folder.getUrl(), file: f ? { id: f.getId(), name: f.getName(), t: f.getLastUpdated().getTime(), size: f.getSize() } : null };\n}\nfunction xlGet_() {\n  const r = xlLatest_(), f = r.file;\n  if (!f) return { ok: false, error: 'الفولدر فاضي' };\n  const out = { ok: true, name: f.getName(), t: f.getLastUpdated().getTime() };\n  if (f.getMimeType() === MimeType.GOOGLE_SHEETS) out.grid = SpreadsheetApp.openById(f.getId()).getSheets()[0].getDataRange().getDisplayValues();\n  else out.b64 = Utilities.base64Encode(f.getBlob().getBytes());\n  return out;\n}\n";
const SYNC_KEY='secpc:syncurl',SQ_KEY='secpc:syncq';
let SYNC_URL='',SYNC_K='',SQ=[],qT=null,syncBusy=false,syncErr=false;
const AUTH_MSG='المفتاح السري غلط أو مش مكتوب — اكتب نفس المفتاح اللي في كود الإضافة';
function syncQ(q){return SYNC_URL+(SYNC_URL.includes('?')?'&':'?')+q+(SYNC_K?'&k='+encodeURIComponent(SYNC_K):'')}
/* آخر وقت (ts) الجهاز ده يعرف إنه على الشيت لكل مقايسة — بيتبعت مع التعديل عشان نكتشف التعارض */
var SRV_TS={mv:{},lv:{}};
function srvInit(){SRV_TS={mv:{},lv:{}};Object.values(LOG).forEach(l=>SRV_TS.mv[l.est]=l.ts||0);Object.values(LVREG).forEach(r=>SRV_TS.lv[r.est]=r.ts||0);
 SQ.forEach(o=>{if(o.entry&&(o.type==='upsert'||o.type==='lvupsert'))SRV_TS[o.type==='upsert'?'mv':'lv'][o.entry.est]=o.entry.ts||0})}
function sqSave(){lsSet(SQ_KEY,JSON.stringify(SQ));syncDot()}
async function getTpl(k){const inl=k==='lv'?LV_TPL:TEMPLATE;if(inl)return b64bytes(inl);
 try{const r=await fetch('templates/'+(k==='lv'?'lv':'main')+'.xlsx');if(!r.ok)throw Error(r.status);return new Uint8Array(await r.arrayBuffer())}
 catch(e){throw Error('ملف النموذج templates/'+(k==='lv'?'lv':'main')+'.xlsx مش موجود — اتأكد إنك رفعت فولدر templates على GitHub')}}
function syncStatus(txt,cls){const s=$('syncSt');if(s){s.textContent=txt;s.className='syncst '+(cls||'')}syncErr=cls==='err'||/⚠|تعذر/.test(txt||'');syncDot()}
function qOp(op){if(!SYNC_URL)return;
 if((op.type==='upsert'||op.type==='lvupsert')&&op.entry&&op.base==null){const m=SRV_TS[op.type==='upsert'?'mv':'lv'],k=op.entry.est;op.base=m[k]||0;m[k]=op.entry.ts||0}
 SQ.push(op);sqSave();clearTimeout(qT);qT=setTimeout(syncPull,500)}
async function syncPush(){if(!SQ.length)return true;const n=SQ.length,body={ops:SQ.slice(0,n)};if(SYNC_K)body.k=SYNC_K;
 const r=await fetchT(SYNC_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)});const j=await r.json();
 if(!j.ok)throw Error(j.error==='unauthorized'?AUTH_MSG:'push');SQ=SQ.slice(n);sqSave();if(Array.isArray(j.conflicts)&&j.conflicts.length)cfAdd(j.conflicts);return true}
function regLoading(on){['lgload','lvrload'].forEach(i=>{const e=$(i);if(e)e.textContent=on?'⏳ بيحمّل السجل من Google Sheets…':''});
 if(on){if(!Object.keys(LOG).length){skel($('lgcards'),4);const tb=$('lgbody');if(tb){tb.replaceChildren();for(let i=0;i<4;i++){const tr=document.createElement('tr');tr.className='skelrow';const td=document.createElement('td');td.colSpan=29;td.innerHTML='<i></i>';tr.append(td);tb.append(tr)}}}
  if(!Object.keys(LVREG).length){skel($('lvrcards'),4)}}
 else{try{if(tab==='log')renderTable();lvrRender()}catch(e){}}
 const d=$('syncDot');if(d)d.classList.toggle('busy',!!on)}
function fetchT(u,o,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||30000);return fetch(u,Object.assign({},o||{},{signal:c.signal})).finally(()=>clearTimeout(t))}
let pullFails=0,pullRetryT=null,SYNC_LAST=0,PULL_N=0;
function pendDel(k,est){return typeof PEND_DEL!=='undefined'&&PEND_DEL[k].has(est)}
function normMV(e){e.eq=e.eq||{};e.cabTotal=e.cabTotal||'';e.cabDone=e.cabDone||'';e.odoo=e.odoo||'';return e}
function normLV(e){e.eq=e.eq||{};return e}
/* التعديلات اللي لسه في الطابور تفضل ظاهرة لحد ما تتبعت */
function sqOverlay(m,up,del){SQ.forEach(o=>{if(o.type===up&&o.entry)m[o.entry.est]=o.entry;else if(o.type===del)delete m[o.est]})}
/* full=true: السجل كله. غير كده: اللي اتغير بس (مع مزامنة كاملة كل 5 مرات وأول ما الأداة تفتح) */
async function syncPull(full){
 if(!SYNC_URL||syncBusy)return;syncBusy=true;regLoading(true);clearTimeout(pullRetryT);let again=false;
 try{await syncPush();
  const delta=full!==true&&SYNC_LAST>0&&(++PULL_N%5)!==0;
  let j;try{j=await (await fetchT(syncQ('t='+Date.now()+'&sv=1'+(delta?'&since='+(SYNC_LAST-15*60000):'')))).json()}catch(e){throw Error('pull')}
  if(!j.ok)throw Error(j.error==='unauthorized'?AUTH_MSG:(j.error||'pull'));if(!Array.isArray(j.entries))throw Error('pull');
  if(j.delta&&!(Array.isArray(j.keys)&&Array.isArray(j.lvkeys)&&Array.isArray(j.lv)))throw Error('pull');pullFails=0;
  let m,lm=null;
  if(j.delta){
   const ch={},lch={};j.entries.forEach(e=>ch[e.est]=normMV(e));j.lv.forEach(e=>lch[e.est]=normLV(e));
   /* لو فيه مقايسة على الشيت مش عندنا ومجاتش في التغييرات → مزامنة كاملة */
   if(j.keys.some(k=>!ch[k]&&!LOG[k]&&!pendDel('mv',k))||j.lvkeys.some(k=>!lch[k]&&!LVREG[k]&&!pendDel('lv',k))){again=true;return}
   m={};j.keys.forEach(k=>{const e=ch[k]||LOG[k];if(e&&!pendDel('mv',k))m[k]=e});
   lm={};j.lvkeys.forEach(k=>{const e=lch[k]||LVREG[k];if(e&&!pendDel('lv',k))lm[k]=e});
  }else{
   if(!j.entries.length&&Object.keys(LOG).length&&localStorage.getItem('secpc:syncseen')!=='1'){SQ=Object.values(LOG).map(entry=>({type:'upsert',entry}));sqSave();await syncPush();lsSet('secpc:syncseen','1');again=true;return}
   if(j.entries.length)lsSet('secpc:syncseen','1');
   m={};j.entries.forEach(e=>{normMV(e);if(!pendDel('mv',e.est))m[e.est]=e});
   if(Array.isArray(j.lv)){
    if(!j.lv.length&&Object.keys(LVREG).length&&localStorage.getItem('secpc:lvseen')!=='1'){SQ=SQ.concat(Object.values(LVREG).map(entry=>({type:'lvupsert',entry})));sqSave();lsSet('secpc:lvseen','1');await syncPush()}
    else{if(j.lv.length)lsSet('secpc:lvseen','1');lm={};j.lv.forEach(e=>{normLV(e);if(!pendDel('lv',e.est))lm[e.est]=e})}}
  }
  sqOverlay(m,'upsert','delete');LOG=m;logSave();
  if(lm){sqOverlay(lm,'lvupsert','lvdelete');LVREG=lm;lvrSave();lvrRender()}
  srvInit();SYNC_LAST=Number(j.now)||0;if(Array.isArray(j.saved))svApplyRemote(j.saved);
  if(tab==='log')renderLog();else if(approved&&(tab==='msg'||tab==='forms'))paintRegAlert();
  syncStatus('✔ متزامن · '+new Date().toLocaleTimeString('ar-EG'),'ok')}
 catch(e){pullFails++;if(pullFails<=4)pullRetryT=setTimeout(syncPull,Math.min(60000,8000*pullFails));syncStatus('⚠ تعذرت المزامنة'+(e&&e.message&&!/^(pull|push|Failed|Load|NetworkError)/i.test(e.message)?' ('+e.message+')':'')+' — التعديلات محفوظة على الجهاز وهتتبعت لما الاتصال يرجع','warn')}
 finally{syncBusy=false;regLoading(false);if(again)setTimeout(()=>syncPull(true),0)}
}
/* ---------- تعارض: نفس المقايسة اتعدلت من جهازين ---------- */
var CONFLICTS=[];try{CONFLICTS=JSON.parse(localStorage.getItem('secpc:conflicts')||'[]')||[]}catch(e){CONFLICTS=[]}
function cfSave(){lsSet('secpc:conflicts',JSON.stringify(CONFLICTS))}
function cfAdd(list){list.forEach(c=>{CONFLICTS=CONFLICTS.filter(x=>!(x.kind===c.kind&&x.est===c.est));CONFLICTS.push(c)});cfSave();
 if(window.logErr)logErr('تعارض مزامنة: '+[...new Set(list.map(c=>(c.kind==='lv'?'LV ':'MV ')+c.est))].join('، '));setTimeout(cfShow,200)}
const CF_LBL={branch:'الكود الداخلي',est:'رقم المقايسة',wtype:'نوع أمر العمل',net:'الشبكة',date:'تاريخ الفحص',consultant:'الاستشاري',region:'المنطقة',station:'رقم المحطة',supervisor:'المشرف',cabTotal:'كابلات الاختبار (الإجمالي)',cabDone:'كابلات الاختبار (تم)',odoo:'Odoo',note:'ملاحظات',ssloc:'Substation Loc.',feeder:'الفيدر',serial:'السيريال',instdate:'تاريخ التركيب',coords:'الإحداثيات'};
function cfDiff(a,b){const lbl=Object.assign({},CF_LBL);(typeof OKF!=='undefined'?OKF:[]).concat(typeof LVR_OK!=='undefined'?LVR_OK:[]).forEach(([k,l])=>lbl[k]=l);
 const v=x=>x==='done'?'✔':x==='req'?'مطلوب':(x==null||x===''?'—':String(x)),out=[];
 new Set(Object.keys(a||{}).concat(Object.keys(b||{}))).forEach(k=>{if(k==='ts'||k==='eq')return;if(String(a[k]==null?'':a[k])!==String(b[k]==null?'':b[k]))out.push([lbl[k]||k,v(a[k]),v(b[k])])});
 const ea=(a&&a.eq)||{},eb=(b&&b.eq)||{};new Set(Object.keys(ea).concat(Object.keys(eb))).forEach(k=>{if((ea[k]||'')!==(eb[k]||''))out.push([k,v(ea[k]),v(eb[k])])});return out}
function cfShow(){let md=$('cfModal');if(!CONFLICTS.length){if(md)md.remove();return}
 if(!md){md=document.createElement('div');md.className='svmodal';md.id='cfModal';md.innerHTML='<div class="svbox"><div class="svhead"><h2>⚠ تعارض في التعديل</h2><button class="ghost sm" type="button">✕</button></div><p class="mnote">المقايسات دي اتعدلت من جهاز تاني (أو في الشيت نفسه) بعد آخر مرة الجهاز ده اتزامن. اختار لكل واحدة تحتفظ بأنهي نسخة — ولحد ما تختار، تعديلك محفوظ هنا ومش هيضيع.</p><div id="cfList"></div></div>';
  md.querySelector('.svhead button').onclick=()=>md.classList.add('hidden');document.body.append(md)}
 md.classList.remove('hidden');const box=md.querySelector('#cfList');box.replaceChildren();
 CONFLICTS.forEach(c=>{const d=document.createElement('div');d.className='cfrow';const h=document.createElement('div');h.className='cfh';{const n=document.createElement('span');n.append('المقايسة '+c.est,cdLine(c.est,c.mine||c.theirs));h.append(n)}
  const bd=document.createElement('span');bd.className='bdg bl';bd.textContent=c.kind==='lv'?'سجل LV':'سجل الأصول MV';h.append(bd);d.append(h);
  const df=document.createElement('div');df.className='cfd';const rows=cfDiff(c.mine,c.theirs);
  rows.slice(0,10).forEach(([k,a,b])=>{const r=document.createElement('div');const t=document.createElement('b');t.textContent=k+': ';const s1=document.createElement('small');s1.textContent='عندك ';const s2=document.createElement('small');s2.textContent=' · في الشيت ';r.append(t,s1,a,s2,b);df.append(r)});
  if(!rows.length){const r=document.createElement('div');r.textContent='نفس البيانات تقريباً';df.append(r)}else if(rows.length>10){const r=document.createElement('div');r.textContent='+ '+(rows.length-10)+' فرق تاني';df.append(r)}
  d.append(df);const bt=document.createElement('div');bt.className='row';
  const mk=(t,cls,fn)=>{const b=document.createElement('button');b.type='button';b.className='sm '+cls;b.textContent=t;b.onclick=()=>{fn();CONFLICTS=CONFLICTS.filter(x=>x!==c);cfSave();cfShow();try{if(tab==='log')renderLog();lvrRender()}catch(e){}};bt.append(b)};
  mk('احتفظ بتعديلي','',()=>{const rec=Object.assign({},c.mine,{ts:Date.now()});if(c.kind==='lv'){LVREG[rec.est]=normLV(rec);lvrSave();qOp({type:'lvupsert',entry:rec,force:true})}else{LOG[rec.est]=normMV(rec);logSave();qOp({type:'upsert',entry:rec,force:true})}toast('✔ اتحفظ تعديلك على المقايسة '+rec.est)});
  mk('خد نسخة الشيت','ghost',()=>{const t=c.theirs;if(!t||!t.est)return;if(c.kind==='lv'){LVREG[t.est]=normLV(t);lvrSave()}else{LOG[t.est]=normMV(t);logSave()}srvInit()});
  d.append(bt);box.append(d)})}
async function probeUrl(u,k){
 let r,txt;
 try{r=await fetch(u+(k?(u.includes('?')?'&':'?')+'k='+encodeURIComponent(k):''));txt=await r.text()}
 catch(e){return {ok:false,msg:'الأداة مقدرتش توصل للرابط. غالباً الوصول مش «Anyone» (لازم Anyone مش Anyone with Google account)، أو الرابط غلط. اضغط «اختبار الرابط» وشوف إيه اللي بيظهر.'}}
 let j;try{j=JSON.parse(txt)}catch(e){return {ok:false,msg:'الرابط رجّع صفحة مش بيانات (مش JSON). غالباً النشر مش بصلاحية Anyone أو فيه خطأ في الكود. اضغط «اختبار الرابط» وشوف الرسالة.'}}
 if(!j.ok)return {ok:false,msg:j.error==='unauthorized'?AUTH_MSG:'الإضافة رجّعت خطأ: '+(j.error||'غير معروف')+' — انسخ الكود الجديد من الأداة، وانشر نسخة جديدة.'};
 return {ok:true}}
function syncInit(){
 try{SYNC_URL=localStorage.getItem(SYNC_KEY)||'';SYNC_K=localStorage.getItem('secpc:synckey')||'';SQ=JSON.parse(localStorage.getItem(SQ_KEY)||'[]')}catch(e){}
 srvInit();$('syncUrl').value=SYNC_URL;$('syncKey').value=SYNC_K;
 const keyNorm=v=>String(v||'').trim().replace(/[^A-Za-z0-9_-]/g,'');
 $('syncKey').onchange=()=>{const v=keyNorm($('syncKey').value);$('syncKey').value=v;if(SYNC_URL){SYNC_K=v;lsSet('secpc:synckey',v);syncPull(true)}};
 $('syncKeyGen').onclick=()=>{const a=new Uint8Array(12);crypto.getRandomValues(a);$('syncKey').value=[...a].map(x=>'abcdefghjkmnpqrstuvwxyz23456789'[x%31]).join('');$('syncKey').dispatchEvent(new Event('change'))};
 if(SYNC_URL){syncStatus('جارٍ المزامنة…','');syncPull(true);$('lgsync').open=false}
 if(CONFLICTS.length)setTimeout(cfShow,600);
 $('syncCode').onclick=async()=>{const k=keyNorm($('syncKey').value);const ok=await copyText(k?GS_CODE.replace("const SECRET_KEY = '';","const SECRET_KEY = '"+k+"';"):GS_CODE);const b=$('syncCode');b.textContent=ok?'✔ تم نسخ الكود':'تعذر النسخ';setTimeout(()=>b.textContent='📋 نسخ كود الإضافة',2000)};
 $('syncOn').onclick=async()=>{
  const u=$('syncUrl').value.trim();if(!/^https:\/\/script\.google(usercontent)?\.com\/.+/.test(u)){syncStatus('الرابط لازم يبدأ بـ https://script.google.com وينتهي بـ /exec','bad');return}
  syncStatus('جارٍ الاختبار…','');
  const k=keyNorm($('syncKey').value),d=await probeUrl(u,k);
  if(!d.ok){syncStatus(d.msg,'bad');return}
  SYNC_URL=u;SYNC_K=k;lsSet(SYNC_KEY,u);lsSet('secpc:synckey',k);
  SQ=Object.values(LOG).map(entry=>({type:'upsert',entry})).concat(Object.values(LVREG).map(entry=>({type:'lvupsert',entry})));sqSave();try{localStorage.setItem('secpc:syncseen','1')}catch(e){} /* ارفع اللي على الجهاز ده الأول */
  await syncPull()};
 $('syncTest').onclick=()=>{const u=$('syncUrl').value.trim();if(u)window.open(u,'_blank','noopener');else syncStatus('الصق الرابط الأول','warn')};
 $('syncOff').onclick=()=>{SYNC_URL='';try{localStorage.removeItem(SYNC_KEY);localStorage.removeItem(SQ_KEY);localStorage.removeItem('secpc:syncseen')}catch(e){}SQ=[];$('syncUrl').value='';syncStatus('اتوقفت المزامنة. السجل لسه محفوظ على الجهاز ده.','warn')};
 $('syncNow').onclick=()=>{if(!SYNC_URL){syncStatus('فعّل المزامنة الأول','warn');return}syncPull(true)};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&SYNC_URL)syncPull()});
 setInterval(()=>{if(SYNC_URL&&(tab==='log'||tab==='lv')&&!document.hidden)syncPull()},60000);
}

/* ---------- تنبيه: المقايسة دي موجودة في سجل الأصول؟ ---------- */
function regFind(est){const k=eqKey(est);if(!k)return null;return Object.values(LOG).find(l=>eqKey(l.est)===k)||null}
function regAlertFill(el){
 el.replaceChildren();if(!approved){el.classList.add('hidden');return}
 const c=cols(),est=String(approved[c.estimate]||'').trim(),br=String(approved[c.branch]||'').trim(),rec=regFind(est);
 el.classList.remove('hidden','ok','bad','info');
 const ttl=document.createElement('div');ttl.className='ttl';el.append(ttl);
 const btn=txt=>{const b=document.createElement('button');b.textContent=txt;return b};
 if(rec){
  const s=recStatus(rec);
  if(s.complete){el.classList.add('ok');ttl.textContent=cdText('✔ المقايسة '+est+' موجودة في سجل الأصول — تم الانتهاء');
   const p=document.createElement('span');p.textContent='كل البيانات مكتملة وتم الأختبار لكل المعدات'+(rec.date?' (تاريخ الفحص '+(fmtDate(rec.date)||rec.date)+')':'')+'.';el.append(p)}
  else{el.classList.add('bad');ttl.textContent=cdText('⚠ المقايسة '+est+' موجودة في سجل الأصول — وناقصة');
   s.untested.forEach(e=>{const m=document.createElement('span');m.className='mchip u';m.textContent='معدة لم تُختبر: '+e;el.append(m)});
   s.miss.forEach(x=>{const m=document.createElement('span');m.className='mchip m';m.textContent='ناقص: '+x;el.append(m)})}
  const b=btn('فتحها في السجل');b.onclick=()=>openEditor(rec,'edit');el.append(b)}
 else{
  el.classList.add('info');ttl.textContent=cdText('ℹ المقايسة '+est+' لسه مش مسجلة في سجل الأصول');
  const other=br?Object.values(LOG).find(l=>norm(l.branch)===norm(br)&&eqKey(l.est)!==eqKey(est)):null;
  if(other){const p=document.createElement('span');p.textContent='⚠ لكن نفس الكود الداخلي ('+br+') موجود في السجل تحت المقايسة '+other.est+'.';p.style.color='#a4281b';p.style.fontWeight='700';el.append(p)}
  const b=btn('إضافتها للسجل');b.onclick=()=>{const x=xlInfo(approved);ED={mode:'add',rec:recNew(x),orig:null};renderEditor();edModal('edcard',true);const e=$('ed_est');if(e)e.parentElement.classList.add('autof')};el.append(b)}
}
function paintRegAlert(){regAlertFill($('regAlertMsg'));regAlertFill($('regAlertForms'))}

/* ================= تبويب LV (مستقل عن باقي الأداة) ================= */
const LVD={"name":"LV equipements check list","pa":"$B$3:$L$32","land":true,"fields":["D5","I5","D6","I6","D7","I7","D27"],"footer":{"branch":"H29","consultant":"H30","station":"H31"},"labels":{"D5":"Main work order No:","I5":"Testing work order No:","D6":"Substaion Functional Loc:","I6":"Feeder:","D7":"site coordinates: (X,Y)","I7":"Serial no.:","D27":"Date:"},"layout":{"cols":[8.7109375,21.42578125,29.28515625,10.7109375,33.7109375,13.42578125,13.42578125,8.7109375,6.0,8.7109375,9.5703125],"rows":[{"h":50.25,"c":[{"a":"B3","r":3,"c":2,"cs":11,"v":"LV Equipement Pre-commissioning Check List","b":1,"sz":20.0,"fc":"000000","fn":"Calibri","h":"center","va":"center","bl":"medium|000000","br":"thin|000000","bt":"medium|000000","bb":"thin|000000"}]},{"h":30.0,"c":[{"a":"B4","r":4,"c":2,"cs":2,"v":"Main Contractor:","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D4","r":4,"c":4,"cs":3,"v":"Al Asas Al Areedh Co.","b":1,"sz":18.0,"fc":"0070C0","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"G4","r":4,"c":7,"cs":2,"v":"Testing Contractor:","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I4","r":4,"c":9,"cs":4,"v":"Al Asas Al Areedh Co.","b":1,"sz":18.0,"fc":"0070C0","fn":"Calibri","h":"left","va":"center","br":"medium|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":30.0,"c":[{"a":"B5","r":5,"c":2,"cs":2,"v":"Main work order No:","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D5","r":5,"c":4,"cs":3,"v":"0","b":1,"sz":18.0,"fc":"0070C0","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"G5","r":5,"c":7,"cs":2,"v":"Testing work order No:","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I5","r":5,"c":9,"cs":4,"v":"0","b":1,"sz":18.0,"fc":"0070C0","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"medium|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":30.0,"c":[{"a":"B6","r":6,"c":2,"cs":2,"v":"Substaion Functional Loc:","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","wr":1,"bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D6","r":6,"c":4,"cs":3,"v":"0","b":1,"sz":18.0,"fc":"0070C0","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"G6","r":6,"c":7,"cs":2,"v":"Feeder:","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I6","r":6,"c":9,"cs":4,"v":"0","b":1,"sz":18.0,"fc":"0070C0","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"medium|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":30.0,"c":[{"a":"B7","r":7,"c":2,"cs":2,"v":"site coordinates: (X,Y) ","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D7","r":7,"c":4,"cs":3,"v":"0","b":1,"sz":18.0,"fc":"0070C0","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"G7","r":7,"c":7,"cs":2,"v":"Serial no.:","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I7","r":7,"c":9,"cs":4,"v":"0","b":1,"sz":18.0,"fc":"0070C0","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"medium|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":22.15,"c":[{"a":"B8","r":8,"c":2,"cs":2,"v":"Equipement","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"center","va":"center","wr":1,"bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D8","r":8,"c":4,"cs":5,"v":"Description","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"center","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I8","r":8,"c":9,"cs":4,"v":"Remarks","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"center","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"B9","r":9,"c":2,"rs":4,"cs":2,"v":"LV Panel","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"center","va":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D9","r":9,"c":4,"cs":5,"v":"Is panel installed level and securely?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I9","r":9,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K9","r":9,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"D10","r":10,"c":4,"cs":5,"v":"Are the LV cable correctly termineted?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I10","r":10,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K10","r":10,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"D11","r":11,"c":4,"cs":5,"v":"Is LV neutral grounding as per?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I11","r":11,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K11","r":11,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"D12","r":12,"c":4,"cs":5,"v":"Is foundation good?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I12","r":12,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K12","r":12,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"B13","r":13,"c":2,"rs":2,"cs":2,"v":"LV Cables","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"center","va":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D13","r":13,"c":4,"cs":5,"v":"All connections tight and proper?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I13","r":13,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K13","r":13,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"D14","r":14,"c":4,"cs":5,"v":"Ground connection made properly?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I14","r":14,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K14","r":14,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"B15","r":15,"c":2,"rs":4,"cs":2,"v":"Mini-Pillar","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"center","va":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D15","r":15,"c":4,"cs":5,"v":"Is panel installed level and securely?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I15","r":15,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K15","r":15,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"D16","r":16,"c":4,"cs":5,"v":"Are the LV cable correctly termineted?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I16","r":16,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K16","r":16,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"D17","r":17,"c":4,"cs":5,"v":"Is LV neutral grounding as per?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I17","r":17,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K17","r":17,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"D18","r":18,"c":4,"cs":5,"v":"Is foundation good?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I18","r":18,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K18","r":18,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"B19","r":19,"c":2,"rs":4,"cs":2,"v":"Meter Boxes","b":1,"sz":14.0,"fc":"000000","fn":"Calibri","h":"center","va":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D19","r":19,"c":4,"cs":5,"v":"Meter/CT meter boxes are leveled at correct height and installed securely?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I19","r":19,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K19","r":19,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"D20","r":20,"c":4,"cs":5,"v":"Ground rod installed & connected to meter box/ CT box as per standard?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I20","r":20,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K20","r":20,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"D21","r":21,"c":4,"cs":5,"v":"Customer ground wires are bonded with neutral ?","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I21","r":21,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K21","r":21,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"D22","r":22,"c":4,"cs":5,"v":"All cables and internal wiring of meter boxes/CT boxes are connected tightly.","sz":14.0,"fc":"000000","fn":"Calibri","h":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"I22","r":22,"c":9,"cs":2,"v":" OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"K22","r":22,"c":11,"cs":2,"v":"NOT OK","sz":12.0,"fc":"000000","fn":"Calibri","h":"right","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":15.75,"c":[{"a":"B23","r":23,"c":2,"cs":11,"sz":11.0,"fc":"000000","fn":"Calibri","bg":"D9D9D9","h":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":25.15,"c":[{"a":"B24","r":24,"c":2,"cs":2,"v":"Contractor rep: ","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D24","r":24,"c":4,"v":"Al Asas Al Areedh Co.","b":1,"sz":14.0,"fc":"0070C0","fn":"Calibri","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"E24","r":24,"c":5,"cs":2,"v":"PDC   representative","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"G24","r":24,"c":7,"cs":6,"v":"DBL representative  (If present)","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":25.15,"c":[{"a":"B25","r":25,"c":2,"cs":2,"v":"Name & ID: ","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D25","r":25,"c":4,"v":"Eng. Moataz Medhat","b":1,"sz":14.0,"fc":"0070C0","fn":"Calibri","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"E25","r":25,"c":5,"cs":2,"v":"Name & ID: ","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"G25","r":25,"c":7,"cs":6,"v":"Name & ID: ","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":25.15,"c":[{"a":"B26","r":26,"c":2,"cs":2,"v":"Signature:","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"D26","r":26,"c":4,"b":1,"sz":12.0,"fc":"000000","fn":"Calibri","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"E26","r":26,"c":5,"cs":2,"v":"Signature:","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"},{"a":"G26","r":26,"c":7,"cs":6,"v":"Signature:","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":25.15,"c":[{"a":"B27","r":27,"c":2,"cs":2,"v":"Date:","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"medium|000000","br":"thin|000000","bt":"thin|000000","bb":"medium|000000"},{"a":"D27","r":27,"c":4,"v":"0","b":1,"sz":16.0,"fc":"0070C0","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"medium|000000"},{"a":"E27","r":27,"c":5,"cs":2,"v":"Date:","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"medium|000000"},{"a":"G27","r":27,"c":7,"cs":6,"v":"Date:","b":1,"sz":12.0,"fc":"000000","fn":"Calibri","h":"left","va":"center","bl":"thin|000000","br":"thin|000000","bt":"thin|000000","bb":"medium|000000"}]},{"h":15.75,"c":[{"a":"B28","r":28,"c":2,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"C28","r":28,"c":3,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"D28","r":28,"c":4,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"E28","r":28,"c":5,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"F28","r":28,"c":6,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"G28","r":28,"c":7,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"H28","r":28,"c":8,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"I28","r":28,"c":9,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"J28","r":28,"c":10,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"K28","r":28,"c":11,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"L28","r":28,"c":12,"sz":11.0,"fc":"000000","fn":"Calibri"}]},{"h":30.0,"c":[{"a":"B29","r":29,"c":2,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"C29","r":29,"c":3,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"D29","r":29,"c":4,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"E29","r":29,"c":5,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"F29","r":29,"c":6,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"G29","r":29,"c":7,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"H29","r":29,"c":8,"cs":5,"v":"رقم الكود الداخلي للفرع","b":1,"sz":18.0,"fc":"000000","fn":"Calibri","h":"center","va":"center","bl":"thick|000000","br":"thick|000000","bt":"thick|000000","bb":"thin|000000"}]},{"h":30.0,"c":[{"a":"B30","r":30,"c":2,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"C30","r":30,"c":3,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"D30","r":30,"c":4,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"E30","r":30,"c":5,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"F30","r":30,"c":6,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"G30","r":30,"c":7,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"H30","r":30,"c":8,"cs":5,"v":"الأستشاري","b":1,"sz":18.0,"fc":"000000","fn":"Calibri","h":"center","va":"center","bl":"thick|000000","br":"thick|000000","bt":"thin|000000","bb":"thin|000000"}]},{"h":30.0,"c":[{"a":"B31","r":31,"c":2,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"C31","r":31,"c":3,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"D31","r":31,"c":4,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"E31","r":31,"c":5,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"F31","r":31,"c":6,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"G31","r":31,"c":7,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"H31","r":31,"c":8,"cs":5,"v":"رقم المحطة","b":1,"sz":18.0,"fc":"000000","fn":"Calibri","h":"center","va":"center","bl":"thick|000000","br":"thick|000000","bt":"thin|000000","bb":"thick|000000"}]},{"h":15.75,"c":[{"a":"B32","r":32,"c":2,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"C32","r":32,"c":3,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"D32","r":32,"c":4,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"E32","r":32,"c":5,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"F32","r":32,"c":6,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"G32","r":32,"c":7,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"H32","r":32,"c":8,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"I32","r":32,"c":9,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"J32","r":32,"c":10,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"K32","r":32,"c":11,"sz":11.0,"fc":"000000","fn":"Calibri"},{"a":"L32","r":32,"c":12,"sz":11.0,"fc":"000000","fn":"Calibri"}]}],"imgs":[{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":6,"o0":3,"r1":7,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":7,"o0":3,"r1":8,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":7,"o0":3,"r1":8,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":8,"o0":3,"r1":9,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":8,"o0":3,"r1":9,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":9,"o0":3,"r1":10,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":9,"o0":3,"r1":10,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":9,"o0":3,"r1":10,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":10,"o0":3,"r1":11,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":10,"o0":3,"r1":11,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":10,"o0":3,"r1":11,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":11,"o0":3,"r1":12,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":11,"o0":3,"r1":12,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":11,"o0":3,"r1":12,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":12,"o0":3,"r1":13,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":12,"o0":3,"r1":13,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":12,"o0":3,"r1":13,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":13,"o0":3,"r1":14,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":13,"o0":3,"r1":14,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":13,"o0":3,"r1":14,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":14,"o0":3,"r1":15,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":14,"o0":3,"r1":15,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":14,"o0":3,"r1":15,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":15,"o0":3,"r1":16,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":15,"o0":3,"r1":16,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":15,"o0":3,"r1":16,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":16,"o0":3,"r1":17,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":16,"o0":3,"r1":17,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":16,"o0":3,"r1":17,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":17,"o0":3,"r1":18,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":17,"o0":3,"r1":18,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":17,"o0":3,"r1":18,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":18,"o0":3,"r1":19,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":18,"o0":3,"r1":19,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":18,"o0":3,"r1":19,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":19,"o0":3,"r1":20,"o1":1},{"cb":1,"chk":0,"l":950.0,"w":113.0,"r0":19,"o0":3,"r1":20,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":6,"o0":3,"r1":7,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":7,"o0":3,"r1":8,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":8,"o0":3,"r1":9,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":9,"o0":3,"r1":10,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":10,"o0":3,"r1":11,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":11,"o0":3,"r1":12,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":12,"o0":3,"r1":13,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":13,"o0":3,"r1":14,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":14,"o0":3,"r1":15,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":15,"o0":3,"r1":16,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":16,"o0":3,"r1":17,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":17,"o0":3,"r1":18,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":18,"o0":3,"r1":19,"o1":1},{"cb":1,"chk":0,"l":1063.0,"w":66.0,"r0":19,"o0":3,"r1":20,"o1":1},{"i":0,"l":1119.7,"t":2.5,"w":71.7,"h":60.8,"r0":0,"o0":2.5,"r1":0,"o1":63.3},{"i":1,"l":295.3,"t":639.1,"w":149.0,"h":65.7,"r0":22,"o0":33.1,"r1":24,"o1":30.9},{"i":2,"l":39.7,"t":682.6,"w":184.2,"h":171.5,"r0":24,"o0":8.6,"r1":29,"o1":5.1}]},"imgs":["data:image/png;base64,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","data:image/png;base64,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","data:image/png;base64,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"]};
const LV_TPL='';
const LVF={index:1,name:LVD.name,fields:LVD.fields,footer:LVD.footer,pa:LVD.pa};
const LV_KEYS={branch:['الكود الداخلي للفرع'],est:['العنوان','رقم المقايسة'],wtype:['نوع أمر العمل'],ssloc:['Substation Functional Loc'],station:['رقم المحطة'],feeder:['الفيدر','Feeder'],region:['المنطقة'],consultant:['الاستشاري','الأستشاري'],serial:['السيريال'],instdate:['تاريخ التركيب'],coords:['الأحداثيات','الإحداثيات','coordinates']};
let lvHeaders=[],lvRows=[],lvFileName='',lvForms=[],lvSel=null,lvZoom=1,lvFit=true;
var LVD_SAVED=null;   // ملف إكسيل LV (كبير) بيتحفظ في IndexedDB بس لما يتغير
function lvStoreSave(){lsSet('secpc:lvforms',JSON.stringify({s:lvSel,f:lvForms}));if(LVD_SAVED===lvRows)return;LVD_SAVED=lvRows;const d={f:lvFileName,h:lvHeaders,r:lvRows};
 idbSet('lvdata',d).then(()=>{try{localStorage.removeItem('secpc:lvdata')}catch(e){}}).catch(()=>lsSet('secpc:lvdata',JSON.stringify(d)))}
function lvStoreLoad(){let old=null;try{old=JSON.parse(localStorage.getItem('secpc:lvdata')||'null');const f=JSON.parse(localStorage.getItem('secpc:lvforms')||'null');if(f){lvForms=f.f||[];lvSel=f.s||null}}catch(e){}
 const use=d=>{if(!d||lvRows.length||lvFileName)return false;lvFileName=d.f||'';lvHeaders=d.h||[];lvRows=d.r||[];return true};
 if(old){use(old);idbSet('lvdata',old).then(()=>{LVD_SAVED=lvRows;try{localStorage.removeItem('secpc:lvdata')}catch(e){}}).catch(()=>{});return}   /* ترحيل من النسخ القديمة */
 idbGet('lvdata').then(d=>{if(use(d)){geoLv();LVD_SAVED=lvRows;lvRender()}}).catch(()=>{})}
const LVCOL_C=new WeakMap();
function lvCol(k){let m=LVCOL_C.get(lvHeaders);if(!m)LVCOL_C.set(lvHeaders,m={});return k in m?m[k]:(m[k]=lvColFind(k))}
function lvColFind(k){return lvHeaders.find(h=>LV_KEYS[k].some(x=>norm(h)===norm(x)))||lvHeaders.find(h=>LV_KEYS[k].some(x=>norm(h).includes(norm(x))))}
function lvInfo(r){const g=k=>{const c=lvCol(k);return c?String(r[c]??'').trim():''};return {branch:g('branch'),est:g('est'),wtype:g('wtype'),ssloc:g('ssloc'),station:g('station'),feeder:g('feeder'),region:g('region'),consultant:g('consultant'),serial:g('serial'),instdate:g('instdate'),coords:coClean(g('coords'))}}
function lvDate(v){v=String(v||'').trim();if(!v)return '';const p=n=>String(n).padStart(2,'0');let m;
 if(m=/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/.exec(v))return p(m[3])+'-'+p(m[2])+'-'+m[1];
 if(m=/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})/.exec(v)){let y=m[3];if(y.length==2)y='20'+y;return p(m[1])+'-'+p(m[2])+'-'+y}
 if(/^\d{5}(\.\d+)?$/.test(v)){const d=new Date(Date.UTC(1899,11,30)+Math.floor(+v)*864e5);return p(d.getUTCDate())+'-'+p(d.getUTCMonth()+1)+'-'+d.getUTCFullYear()}
 return v}
function lvDefaults(x){return {D5:x.est,I5:x.est,D6:x.ssloc||flOf(x.station),I6:x.feeder,D7:x.coords,I7:x.serial,D27:lvDate(x.instdate),H29:x.branch,H30:x.consultant,H31:x.station}}
function lvNote(t,cls){const m=$('lvNote');m.textContent=cdText(t);m.className='note '+(cls||'')}
function lvLoadGrid(grid,name){
 const idx=grid.findIndex(r=>r.some(v=>['العنوان','رقمالمقايسة'].includes(norm(v))));
 if(idx<0)throw Error('مش لاقي عمود «العنوان» (رقم المقايسة) في أول شيت');
 lvHeaders=grid[idx].map((v,i)=>String(v).trim()||'عمود '+i);
 lvRows=grid.slice(idx+1).filter(r=>r.some(v=>String(v).trim())).map(r=>Object.fromEntries(lvHeaders.map((h,i)=>[h,String(r[i]??'').trim()])));
 geoLv();try{if(lvrBackfill())lvrRender()}catch(e){}
 lvFileName=name||'';lvStoreSave();lvRender();
 const miss=['est','branch','station'].filter(k=>!lvCol(k));
 lvNote('تم تحميل '+lvRows.length+' صف.'+(miss.length?' ⚠ أعمدة مش لاقيها: '+miss.map(k=>LV_KEYS[k][0]).join('، '):''),miss.length?'bad':'good')}
async function lvReadFile(file){
 try{await libs;if(typeof XLSX==='undefined')throw Error('مكتبة قراءة Excel غير متاحة، اتصل بالإنترنت');
  const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});
  lvLoadGrid(XLSX.utils.sheet_to_json(xlLinks(wb.Sheets[wb.SheetNames[0]]),{header:1,defval:'',raw:false,dateNF:'dd-mm-yyyy'}),file.name);try{localStorage.setItem('secpc:lvsrc','file')}catch(e){}lvdSt('📂 LV شغال على الملف اللي اخترته — دوس «☁ من الدرايف» لو عايز ترجع لملف الدرايف.')
 }catch(e){lvNote('خطأ: '+e.message,'bad')}}
let lvType='';try{lvType=localStorage.getItem('secpc:lvtype')||''}catch(e){}
const LV_EQMAP={'MP':'MP','MP800':'Panel 800','PANEL':'LV Panel','LV Cable':'LV Cable'};
function lvCur(f){const v=f.vals||{},x=f.src||{},t=a=>String(v[a]==null?'':v[a]).trim();
 return {est:t('D5')||(f.manual?'':f.key),branch:t('H29'),station:t('H31'),consultant:t('H30'),ssloc:t('D6'),feeder:t('I6'),coords:t('D7'),serial:t('I7'),instdate:t('D27'),wtype:x.wtype||'',region:x.region||''}}
function lvFname(f){const c=lvCur(f);return safe((c.branch||'بدون-كود')+'-'+(c.est||'بدون-رقم')+'-'+(f.eqType||''))}
function lvTitle(){const f=lvForms[0];document.title=(tab==='lv'&&f)?lvFname(f):'Precommissioning'}
function lvLive(){lvTitle();const f=lvForms.find(z=>z.key===lvSel);if(!f)return;const c=lvCur(f);$('lvMsg').textContent='جاهز: '+lvFname(lvForms[0]);
 $('lvTitle').textContent=cdText('LV Check List — '+(c.est||'نموذج يدوي'));$('lvSub').textContent=[c.branch,c.station,c.region].filter(Boolean).join(' · ');
 const b=document.querySelector('#lvList .lvit.on');if(b){b.children[0].textContent=c.est||'نموذج يدوي';const sm=b.querySelector('small');if(sm&&sm.children[0])sm.children[0].textContent=c.branch||'—'}
 if(typeof lvToRegPaint==='function')lvToRegPaint()}
function lvDupWarn(est){est=String(est||'').trim();const r=est&&typeof lvrFind==='function'?lvrFind(est):null;
 if(!r){if($('lvNote').classList.contains('dup'))lvNote('');return}const st=lvrStatus(r);
 lvNote('⚠ المقايسة '+r.est+' مسجلة بالفعل في سجل LV — '+(st.complete||r.done==='OK'?'✔ تم الانتهاء':'ناقصة')+(r.branch?' · الكود: '+r.branch:'')+'. اتأكد إنك مش بتكررها.','warn dup')}
function lvManual(){
 if(!lvType){lvNote('اختار نوع المعدة الأول (MP / MP800 / PANEL / LV Cable)','warn');return}
 const x={};Object.keys(LV_KEYS).forEach(k=>x[k]='');const f={key:'يدوي-'+Date.now(),manual:true,src:x,vals:lvDefaults(x),eqType:lvType};
 if(photos.length&&!window.PH_KEEP){photos=[];phUpdate()}window.PH_KEEP=false;
 lvForms=[f];lvSel=f.key;lvStoreSave();lvRenderList();lvRenderSheet();lvTypePaint();lvNote('نموذج فاضي: اكتب البيانات في الخانات مباشرة، وبعد ما تخلص اضغط «📒 أضف لسجل LV».','good');
 const i=document.querySelector('#lvPaper input');if(i)i.focus()}
function lvTypePaint(){const f=lvForms.find(z=>z.key===lvSel);const t=f?(f.eqType||''):lvType;document.querySelectorAll('#lvType button').forEach(b=>b.classList.toggle('on',b.dataset.t===t))}
document.querySelectorAll('#lvType button').forEach(b=>b.onclick=()=>{lvType=b.dataset.t;try{localStorage.setItem('secpc:lvtype',lvType)}catch(e){}const f=lvForms.find(z=>z.key===lvSel);if(f){f.eqType=lvType;lvStoreSave();lvRenderList()}lvTypePaint();if($('lvNote').classList.contains('warn'))lvNote('')});
function lvAdd(row){
 const x=lvInfo(row);if(!x.est){lvNote('الصف ده مفيهوش رقم مقايسة','bad');return}
 if(!lvType){lvNote('اختار نوع المعدة الأول (MP / MP800 / PANEL / LV Cable) وبعدين اضغط على المقايسة','warn');return}
 let f=lvForms.find(z=>z.key===x.est);
 if(!f)f={key:x.est,src:x,vals:lvDefaults(x)};
 if(lvForms[0]&&lvForms[0].key!==f.key&&photos.length&&!window.PH_KEEP){photos=[];phUpdate()}window.PH_KEEP=false;
 f.eqType=lvType;lvForms=[f];lvNote('');
 lvSel=f.key;lvStoreSave();lvRenderList();lvRenderSheet();lvTypePaint();$('lvq').value='';$('lvres').replaceChildren();lvDupWarn(x.est)}
function lvSearch(){
 const q=$('lvq').value,box=$('lvres');box.replaceChildren();if(!norm(q))return;
 const hits=lvRows.filter(r=>{const x=lvInfo(r);return matchVals([x.est,x.branch,x.station],q)});
 last801(hits,r=>lvInfo(r).wtype).slice(0,25).forEach(r=>{const x=lvInfo(r),d=document.createElement('div');d.className='res wt';d.innerHTML='<span><small>المقايسة</small></span><span><small>الكود الداخلي</small></span><span><small>المحطة / المنطقة</small></span><span><small>نوع أمر العمل</small></span>';sp3(d,wtName(wtTidy(x.wtype))||wtOf(x.est,x));mark801(d,x.wtype,d.children[3]);
  d.children[0].append(x.est||'—');d.children[1].append(x.branch||'—');d.children[2].append((x.station||'—')+(x.region?' · '+x.region:''));
  if(lvForms.some(z=>z.key===x.est)){const b=document.createElement('span');b.className='bdg bl ok';b.textContent='✔ مضاف';d.children[0].append(b)}
  d.onclick=()=>lvAdd(r);box.append(d)});
 if(!hits.length){const d=document.createElement('div');d.className='res none';d.textContent='لا توجد نتائج';box.append(d)}
 else if(hits.length>25){const d=document.createElement('div');d.className='res none';d.textContent='يوجد '+hits.length+' نتيجة، أول 25 معروضة — دقّق البحث';box.append(d)}}
function lvRenderList(){
 const box=$('lvList');box.replaceChildren();
 lvForms.forEach(f=>{const b=document.createElement('button');b.className='unit lvit'+(f.key===lvSel?' on':'');
  b.innerHTML='<span></span><small><span></span><span></span></small>';b.children[0].textContent=lvCur(f).est||'نموذج يدوي';
  b.querySelector('small').children[0].textContent=(f.src.branch||'—')+' · '+(f.src.station||'—');b.querySelector('small').children[1].textContent=(f.eqType?f.eqType+' · ':'')+(f.src.region||'');
  const x=document.createElement('button');x.className='x';x.type='button';x.textContent='✕';x.title='إزالة';x.onclick=e=>{e.stopPropagation();lvForms=lvForms.filter(z=>z!==f);if(lvSel===f.key)lvSel=lvForms.length?lvForms[0].key:null;lvStoreSave();lvRenderList();lvRenderSheet()};b.append(x);
  b.onclick=()=>{lvSel=f.key;lvStoreSave();lvRenderList();lvRenderSheet()};box.append(b)});
 $('lvXlsx').disabled=$('lvPrint').disabled=!lvForms.length;
 $('lvMsg').textContent=lvForms.length?'جاهز: '+lvFname(lvForms[0]):'—'}
function lvTick(d,on){d.innerHTML=on?'<svg viewBox="0 0 24 24" width="25" height="25" style="overflow:visible;flex:none;pointer-events:none"><path d="M3 12.5l6 6.5L22 3.5" fill="none" stroke="#0a3a8a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}
function lvCbKey(m){return m.r0+'|'+m.o0+'|'+m.l}
function lvBuildSheet(f,static){
 const L=LVD.layout,store=f.vals,inps={},fields=new Set(LVD.fields),fmap={};Object.entries(LVD.footer).forEach(([k,a])=>fmap[a]=k);
 const wrap=document.createElement('div');wrap.style.position='relative';wrap.style.overflow='hidden';
 const tbl=document.createElement('table'),cg=document.createElement('colgroup');let tw=0,th=0;
 L.cols.forEach(w=>{const c=document.createElement('col'),px=colPx(w);c.style.width=px+'px';tw+=px;cg.append(c)});tbl.append(cg);tbl.style.width=tw+'px';
 const order=[],FL={branch:'الكود الداخلي للفرع',consultant:'الاستشاري',station:'رقم المحطة'};
 L.rows.forEach(r=>{const tr=document.createElement('tr'),hp=rowPx(r.h);tr.style.height=hp+'px';th+=hp;
  r.c.forEach(c=>{const td=document.createElement('td');if(c.rs)td.rowSpan=c.rs;if(c.cs)td.colSpan=c.cs;let st='';
   if(c.bg)st+='background:#'+c.bg+';';if(c.fc)st+='color:#'+c.fc+';';if(c.b)st+='font-weight:700;';if(c.i)st+='font-style:italic;';
   if(c.sz)st+='font-size:'+Math.round(c.sz*96/72*10)/10+'px;';if(c.fn)st+='font-family:"'+c.fn+'",Arial,sans-serif;';
   st+='text-align:'+(HMAP[c.h]||'left')+';vertical-align:'+(VMAP[c.va]||'bottom')+';white-space:'+(c.wr?'pre-wrap':'pre')+';';
   const bl=bcss(c.bl),br=bcss(c.br),bt=bcss(c.bt),bb=bcss(c.bb);if(bl)st+='border-left:'+bl+';';if(br)st+='border-right:'+br+';';if(bt)st+='border-top:'+bt+';';if(bb)st+='border-bottom:'+bb+';';
   td.style.cssText=st;
   const isF=fields.has(c.a),isFt=!!fmap[c.a];
   if(isF||isFt){
    if(static){td.style.color='#0a3a8a';td.style.fontWeight='700';td.style.textAlign=HMAP[c.h]||'center';td.style.verticalAlign='middle';td.textContent=store[c.a]??''}
    else{td.className=isF?'f':'fa';td.title=isF?(LVD.labels[c.a]||c.a):FL[fmap[c.a]]+' (قابل للتعديل لهذا النموذج فقط)';
     const inp=document.createElement('input');inp.type='text';inp.value=store[c.a]??'';inp.dataset.a=c.a;inp.style.textAlign=HMAP[c.h]||'center';inp.autocomplete='off';acHook(inp,'l|'+c.a,(LVD.labels||{})[c.a]);inp.setAttribute('aria-label',td.title);
     inps[c.a]=inp;inp.addEventListener('input',()=>{const prev=store[c.a]||'';store[c.a]=inp.value;if(c.a==='D5'&&$('lvNote').classList.contains('good'))lvNote('');if(c.a==='D5'&&prev.trim()&&photos.length){photos=[];phUpdate()}if(c.a==='D5'&&!static)lvDupWarn(inp.value);if(c.a==='D5'&&f.manual&&inps.I5&&(!store.I5||store.I5===prev)){store.I5=inp.value;inps.I5.value=inp.value}lvStoreSave();if(!static)lvLive()});order.push(inp);td.append(inp)}
   }else td.textContent=c.v||'';
   tr.append(td)});tbl.append(tr)});
 order.forEach((inp,k)=>inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const n=order[e.shiftKey?k-1:k+1];if(n){n.focus();n.select();n.scrollIntoView({block:'center',inline:'center',behavior:'smooth'})}}}));
 wrap.append(tbl);wrap.style.width=tw+'px';wrap.style.height=th+'px';wrap._tbl=tbl;wrap._ims=[];
 const cbs={};
 (L.imgs||[]).forEach(m=>{
  if(m.cb){const key=lvCbKey(m),d=document.createElement('div');f.chk=f.chk||{};
   d.style.cssText='position:absolute;pointer-events:'+(static?'none':'auto')+';cursor:'+(static?'default':'pointer')+';box-sizing:border-box;width:13px;height:13px;border:1px solid #444;background:#fff;left:'+(m.l+1)+'px;font:700 27px/1 Arial;display:flex;align-items:center;justify-content:center;color:#0a3a8a;overflow:visible;white-space:nowrap;';
   lvTick(d,f.chk[key]);(cbs[key]=cbs[key]||[]).push(d);
   if(!static){d.title='اضغط لوضع/إزالة علامة ✔';d.onclick=()=>{f.chk[key]=!f.chk[key];cbs[key].forEach(x=>lvTick(x,f.chk[key]));lvStoreSave()}}
   wrap.append(d);wrap._ims.push({el:d,m});return}
  const im=document.createElement('img');im.src=LVD.imgs[m.i];im.style.cssText='position:absolute;pointer-events:none;left:'+m.l+'px;top:'+m.t+'px;width:'+m.w+'px;height:'+m.h+'px;';wrap.append(im);wrap._ims.push({el:im,m})});
 return {wrap,w:tw,h:th}}
function lvRenderSheet(){lvPaintSheet();lvToRegPaint();lvTypePaint();lvTitle();lvListBuild();cbPaint();needPaint()}
function lvPaintSheet(){
 const f=lvForms.find(z=>z.key===lvSel),paper=$('lvPaper');paper.replaceChildren();if(f&&!f.vals.D27&&f.src&&f.src.instdate){f.vals.D27=lvDate(f.src.instdate);lvStoreSave()}
 $('lvTitle').textContent=f?cdText('LV Check List — '+(lvCur(f).est||'نموذج يدوي')):'—';$('lvSub').textContent=f?[lvCur(f).branch,lvCur(f).station,lvCur(f).region].filter(Boolean).join(' · '):'';
 $('lvToday').disabled=$('lvReset').disabled=!f;
 if(!f){paper.style.display='none';$('lvEmpty').classList.remove('hidden');return}
 $('lvEmpty').classList.add('hidden');paper.style.display='';paper.style.zoom=1;paper.style.width='1123px';paper.style.height='794px';
 const s=lvBuildSheet(f,false),box=document.createElement('div');box.append(s.wrap);paper.append(box);fitWrap(s);
 const z=Math.min(1063/s.w,734/s.h);box.style.zoom=z;box.style.width=s.w+'px';box.style.marginLeft=Math.max(0,(1063/z-s.w)/2)+'px';lvApplyZoom()}
function lvApplyZoom(){const p=$('lvPaper');if(!p.firstChild)return;const avail=$('lvWrap').clientWidth-(window.innerWidth<900?20:44);if(lvFit)lvZoom=Math.max(.35,Math.min(1.5,avail/1123));p.style.zoom=lvZoom;$('lvZVal').textContent=Math.round(lvZoom*100)+'%'}
$('lvZIn').onclick=()=>{lvFit=false;lvZoom=Math.min(2,lvZoom+.1);lvApplyZoom()};$('lvZOut').onclick=()=>{lvFit=false;lvZoom=Math.max(.3,lvZoom-.1);lvApplyZoom()};$('lvZFit').onclick=()=>{lvFit=true;lvApplyZoom()};
window.addEventListener('resize',()=>{if(lvFit&&tab==='lv')lvApplyZoom()});
function lvRender(){
 $('lvq').disabled=!lvRows.length;$('lvDropTitle').textContent=lvFileName?'✔ '+lvFileName+' ('+lvRows.length+' صف) — اضغط لتغيير الملف':'اضغط لاختيار ملف إكسيل LV أو اسحبه هنا';
 lvRenderList();lvRenderSheet()}
$('lvToday').onclick=()=>{const f=lvForms.find(z=>z.key===lvSel);if(!f)return;const d=new Date(),p=n=>String(n).padStart(2,'0');f.vals.D27=p(d.getDate())+'-'+p(d.getMonth()+1)+'-'+d.getFullYear();lvStoreSave();lvRenderSheet()};
$('lvReset').onclick=()=>{const f=lvForms.find(z=>z.key===lvSel);if(!f)return;if(!confirm('إرجاع بيانات النموذج من ملف الإكسيل (هيمسح تعديلاتك على النموذج ده)؟'))return;
 const row=lvRows.filter(r=>lvInfo(r).est===f.key).sort((a,b)=>(lvInfo(b).branch===f.src.branch)-(lvInfo(a).branch===f.src.branch))[0];const x=row?lvInfo(row):f.src;f.src=x;f.vals=lvDefaults(x);lvStoreSave();lvRenderList();lvRenderSheet()};
$('lvFile').onchange=e=>{if(e.target.files[0])lvReadFile(e.target.files[0]);e.target.value=''};
(function(){const d=$('lvDrop');['dragenter','dragover'].forEach(ev=>d.addEventListener(ev,e=>{e.preventDefault();d.classList.add('over')}));['dragleave','drop'].forEach(ev=>d.addEventListener(ev,e=>{e.preventDefault();d.classList.remove('over')}));d.addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f)lvReadFile(f)})})();
$('lvq').addEventListener('input',()=>{if($('lvNote').classList.contains('good'))lvNote('');lvSearch()});$('lvManual').onclick=lvManual;
document.querySelectorAll('.lvsubtabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.lvsubtabs button').forEach(x=>x.classList.toggle('on',x===b));$('lvFormPane').classList.toggle('hidden',b.dataset.lvt!=='form');$('lvRegPane').classList.toggle('hidden',b.dataset.lvt!=='reg');if(b.dataset.lvt==='form')lvRenderSheet();else{lvrRender();if(SYNC_URL)syncPull()}});
/* طباعة A4 عرضي — صفحة لكل نموذج */
async function lvPrintAll(){
 if(!lvForms.length)return;const old=$('printRoot');if(old)old.remove();
 const root=document.createElement('div');root.id='printRoot';
 const pages=lvForms.map(f=>{const pg=document.createElement('div');pg.className='ppage land';const s=lvBuildSheet(f,true);pg.append(s.wrap);root.append(pg);return {pg,s}});
 phPages(root,true);document.body.append(root);
 // كل الصفحات عرضي (النموذج + الصور) عشان الطباعة تطلع واحدة على كل الأجهزة والطابعات
 let ps=$('lvPrintCss');if(!ps){ps=document.createElement('style');ps.id='lvPrintCss';document.head.append(ps)}
 ps.textContent='@media print{@page{size:A4 landscape;margin:8mm}}';
 // مقاس آمن يناسب A4 و Letter (لو الطابعة/الـ PDF driver مختار Letter) ومتوسّط في الصفحة
 pages.forEach(({pg,s})=>{fitWrap(s);pg.style.width=s.w+'px';pg.style.zoom=Math.min(990/s.w,700/s.h);pg.style.margin='0 auto'});
 await Promise.all([...root.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):0));
 document.title=lvFname(lvForms[0]);
 window.addEventListener('afterprint',()=>{const r=$('printRoot');if(r)r.remove();const x=$('lvPrintCss');if(x)x.textContent=''},{once:true});
 await new Promise(r=>setTimeout(r,150));window.print()}
$('lvPrint').onclick=async()=>{if(lvForms[0]&&!(await reviewOk(lvIssues(lvForms[0]))))return;await svAuto('lv');$('lvMsg').textContent='افتح نافذة الطباعة: A4 عرضي ووجه واحد — أو Save as PDF (الاسم: '+lvFname(lvForms[0])+')';lvPrintAll()};
/* كل نسخة من نموذج فيه Check Boxes لازم أرقام أشكالها تبقى مختلفة عن باقي الشيتات،
   وإلا Excel بيلخبطها لما تحفظ الملف وتفتحه تاني (بيظهر «Check Box 3» فوق كل مربع) */
async function fixVmlIds(zip){
 const num=k=>+(/sheet(\d+)\.xml$/.exec(k)||[0,0])[1];
 const sheetsF=Object.keys(zip.files).filter(k=>/^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort((a,b)=>num(a)-num(b));
 const items=[];
 for(const ws of sheetsF){const rp=ws.replace('worksheets/','worksheets/_rels/')+'.rels';if(!zip.file(rp))continue;const rt=await zip.file(rp).async('string');
  const tg=re=>{const m=re.exec(rt);return m?'xl/'+m[1].replace(/^\.\.\//,''):null};
  const vml=tg(/Target="([^"]*vmlDrawing\d+\.vml)"/),drw=tg(/Target="([^"]*drawings\/drawing\d+\.xml)"/);
  if(!vml||!zip.file(vml))continue;const vt=await zip.file(vml).async('string');const m=/idmap v:ext="edit" data="([^"]*)"/.exec(vt);if(!m)continue;
  items.push({ws,vml,drw,vt,blocks:m[1].split(',').map(x=>+x.trim()).filter(x=>!isNaN(x))})}
 let mx=0;items.forEach(it=>it.blocks.forEach(b=>mx=Math.max(mx,b)));
 const used=new Set();
 for(const it of items){if(!it.blocks.length)continue;if(it.blocks.every(b=>!used.has(b))){it.blocks.forEach(b=>used.add(b));continue}
  const map={};it.blocks.forEach(b=>{mx++;map[b]=mx;used.add(mx)});
  const nid=n=>{n=+n;const b=Math.floor(n/1024);return map[b]!==undefined?map[b]*1024+n%1024:n};
  zip.file(it.vml,it.vt.replace(/(idmap v:ext="edit" data=")[^"]*(")/,'$1'+it.blocks.map(b=>map[b]).join(',')+'$2').replace(/_x0000_s(\d+)/g,(a,n)=>'_x0000_s'+nid(n)));
  if(it.drw&&zip.file(it.drw))zip.file(it.drw,(await zip.file(it.drw).async('string')).replace(/_x0000_s(\d+)/g,(a,n)=>'_x0000_s'+nid(n)));
  zip.file(it.ws,(await zip.file(it.ws).async('string')).replace(/(<control\b[^>]*\bshapeId=")(\d+)(")/g,(a,x,n,y)=>x+nid(n)+y))}}
async function lvMakeXlsx(arr){
 await libs;if(typeof JSZip==='undefined')throw Error('مكتبة تصدير Excel غير متاحة؛ يلزم إنترنت');
 const zip=await JSZip.loadAsync(await getTpl('lv')),parser=xmlParse;
 const workbook=parser(await zip.file('xl/workbook.xml').async('string'));
 const rels=parser(await zip.file('xl/_rels/workbook.xml.rels').async('string'));
 const types=parser(await zip.file('[Content_Types].xml').async('string'));
 const rns='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
 const pns='http://schemas.openxmlformats.org/package/2006/relationships';
 const tns='http://schemas.openxmlformats.org/package/2006/content-types';
 const sheets=[...workbook.getElementsByTagNameNS(NS,'sheet')],sheetsNode=sheets[0].parentNode;
 let nextSheet=Math.max(...Object.keys(zip.files).map(x=>/^xl\/worksheets\/sheet(\d+)\.xml$/.exec(x)?.[1]||0).map(Number))+1;
 let nextId=Math.max(...sheets.map(x=>Number(x.getAttribute('sheetId'))||0))+1;
 let nextRid=Math.max(...[...rels.getElementsByTagNameNS(pns,'Relationship')].map(x=>Number((x.getAttribute('Id')||'').replace('rId',''))||0))+1;
 {const original=sheets.find(x=>x.getAttribute('name')===LVD.name)||sheets[0];if(original)original.setAttribute('state','hidden')}
 const cbList=LVD.layout.imgs.filter(m=>m.cb);
 const vmlTxt=zip.file('xl/drawings/vmlDrawing1.vml')?await zip.file('xl/drawings/vmlDrawing1.vml').async('string'):'';
 const shapeIds=[...vmlTxt.matchAll(/<v:shape id="_x0000_s(\d+)"(?:(?!<\/v:shape>)[\s\S])*?ObjectType="Checkbox"/g)].map(x=>x[1]);
 for(const u of arr){
  const chkIds=new Set();shapeIds.forEach((id,i)=>{if(cbList[i]&&(u.chk||{})[lvCbKey(cbList[i])])chkIds.add(id)});
  const rid2shape={};
  const f=LVF,basePath='xl/worksheets/sheet'+f.index+'.xml';
  const doc=parser(await zip.file(basePath).async('string'));
  for(const a of f.fields)setCell(doc,a,u.vals[a]);
  for(const [k,a] of Object.entries(f.footer))setCell(doc,a,u.vals[a]);
  const ps=doc.getElementsByTagNameNS(NS,'pageSetup')[0];
  if(ps){ps.removeAttributeNS(rns,'id');ps.setAttribute('fitToWidth','1');ps.setAttribute('fitToHeight','1');ps.setAttribute('paperSize','9');ps.setAttribute('copies','1')}
  for(const c of Array.from(doc.getElementsByTagNameNS('*','control')))rid2shape[c.getAttributeNS(rns,'id')]=c.getAttribute('shapeId');
  const newPath='xl/worksheets/sheet'+nextSheet+'.xml';zip.file(newPath,xmlString(doc));
  const baseRel='xl/worksheets/_rels/sheet'+f.index+'.xml.rels';
  if(zip.file(baseRel)){
   const relDoc=parser(await zip.file(baseRel).async('string'));
   for(const r of Array.from(relDoc.getElementsByTagNameNS(pns,'Relationship'))){
    if(r.getAttribute('TargetMode')==='External')continue;
    if(/printerSettings/.test(r.getAttribute('Target'))){r.parentNode.removeChild(r);continue}
    const abs='xl/'+r.getAttribute('Target').replace(/^\.\.\//,''),m=/^(.*\/)([A-Za-z]+)(\d+)\.(\w+)$/.exec(abs);
    if(!m||!['drawing','vmlDrawing','ctrlProp','printerSettings'].includes(m[2])||!zip.file(abs))continue;
    let mx=0;for(const k of Object.keys(zip.files)){const mm=new RegExp('/'+m[2]+'(\\d+)\\.\\w+$').exec(k);if(mm)mx=Math.max(mx,+mm[1])}
    const newAbs=m[1]+m[2]+(mx+1)+'.'+m[4];
    if(m[2]==='ctrlProp'&&chkIds.has(rid2shape[r.getAttribute('Id')])){const t=await zip.file(abs).async('string');zip.file(newAbs,t.replace('<formControlPr ','<formControlPr checked="Checked" '))}
    else if(m[2]==='vmlDrawing'&&chkIds.size){let t=await zip.file(abs).async('string');chkIds.forEach(id=>{const i=t.indexOf('id="_x0000_s'+id+'"');if(i<0)return;const o='<x:ClientData ObjectType="Checkbox">',j=t.indexOf(o,i);if(j<0)return;const k=j+o.length;t=t.slice(0,k)+'<x:Checked>1</x:Checked>'+t.slice(k)});zip.file(newAbs,t)}
    else zip.file(newAbs,await zip.file(abs).async('uint8array'));
    const pr=m[1]+'_rels/'+m[2]+m[3]+'.'+m[4]+'.rels';
    if(zip.file(pr))zip.file(m[1]+'_rels/'+m[2]+(mx+1)+'.'+m[4]+'.rels',await zip.file(pr).async('uint8array'));
    const ov=Array.from(types.getElementsByTagNameNS(tns,'Override')).find(o=>o.getAttribute('PartName')==='/'+abs);
    if(ov){const o2=types.createElementNS(tns,'Override');o2.setAttribute('PartName','/'+newAbs);o2.setAttribute('ContentType',ov.getAttribute('ContentType'));types.documentElement.append(o2)}
    r.setAttribute('Target','../'+newAbs.replace(/^xl\//,''));
   }
   zip.file('xl/worksheets/_rels/sheet'+nextSheet+'.xml.rels',xmlString(relDoc));
  }
  const newName=('LV '+(arr.indexOf(u)+1)).slice(0,31);
  const sIdx=sheetsNode.children.length;
  let dn=workbook.getElementsByTagNameNS(NS,'definedNames')[0];if(!dn){dn=workbook.createElementNS(NS,'definedNames');sheetsNode.after(dn)}
  const dnode=workbook.createElementNS(NS,'definedName');dnode.setAttribute('name','_xlnm.Print_Area');dnode.setAttribute('localSheetId',String(sIdx));dnode.textContent="'"+newName+"'!"+f.pa;dn.append(dnode);
  const sh=workbook.createElementNS(NS,'sheet');sh.setAttribute('name',newName);sh.setAttribute('sheetId',String(nextId++));sh.setAttributeNS(rns,'r:id','rId'+nextRid);sheetsNode.append(sh);
  const rel=rels.createElementNS(pns,'Relationship');rel.setAttribute('Id','rId'+nextRid++);rel.setAttribute('Type',rns+'/worksheet');rel.setAttribute('Target','worksheets/sheet'+nextSheet+'.xml');rels.documentElement.append(rel);
  const over=types.createElementNS(tns,'Override');over.setAttribute('PartName','/'+newPath);over.setAttribute('ContentType','application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml');types.documentElement.append(over);
  nextSheet++;
 }
 const views=workbook.getElementsByTagNameNS(NS,'workbookView');if(views.length)views[0].setAttribute('activeTab',String(sheets.length));
 zip.file('xl/workbook.xml',xmlString(workbook));zip.file('xl/_rels/workbook.xml.rels',xmlString(rels));zip.file('[Content_Types].xml',xmlString(types));
 await fixVmlIds(zip);return zip.generateAsync({type:'blob',compression:'DEFLATE'});
}
$('lvXlsx').onclick=async()=>{if(lvForms[0]&&!(await reviewOk(lvIssues(lvForms[0]))))return;const sv=await svAuto('lv');const b=$('lvXlsx');b.disabled=true;$('lvMsg').textContent='جارٍ إنشاء ملف Excel…';progStart('تصدير Excel');progSet(30,'بيجهّز ملف Excel…');
 try{const blob=await lvMakeXlsx(lvForms);const f1=lvForms[0];progSet(85,'بيحفظ الملف…');const fx=await fdOut(blob,lvFname(f1)+'.xlsx',lvCur(f1),fdLvT(f1)),ms=fx?'✔ اتحفظ '+fx.file+' في فولدر '+fx.folder:'✔ اتحمّل '+lvFname(f1)+'.xlsx';$('lvMsg').textContent=ms+' ('+lvForms.length+' نموذج).'+sv;progEnd(true,ms);pipeFormsLV()}
 catch(e){console.error(e);$('lvMsg').textContent='تعذر التصدير: '+e.message;progEnd(false,'⚠ '+e.message)}finally{b.disabled=!lvForms.length}};
/* ---------- سجل اختبارات LV (متزامن مع شيت «سجل LV») ---------- */
const LVR_KEY='secpc:lvreg';let LVREG={},LVE={mode:'add',rec:null,orig:null},lvrFlt='all';
const LVR_TXT=[['branch','الكود الداخلي للفرع'],['est','رقم المقايسة (العنوان)'],['wtype','نوع أمر العمل'],['ssloc','Substation Functional Loc.'],['station','رقم المحطة'],['feeder','الفيدر'],['region','المنطقة'],['consultant','الاستشاري'],['serial','السيريال'],['instdate','تاريخ التركيب'],['coords','الأحداثيات']];
const LVR_EQ=['LV Cable','MP','LV Panel','Panel 800'];
const LVR_OK=[['photos','صور المعدة'],['consSig','توقيع و ختم الأستشاري'],['assetSig','توقيع الأصول'],['email','أرسال ايميل للأعتماد'],['done','تم الانتهاء']];
function lvrLoad(){try{LVREG=JSON.parse(localStorage.getItem(LVR_KEY)||'{}')||{}}catch(e){LVREG={}}}
function lvrSave(){tickClear();lsSet(LVR_KEY,JSON.stringify(LVREG))}
function lvrQ(rec){qOp({type:'lvupsert',entry:rec})}
function lvrBlank(x){x=x||{};const r={eq:{},photos:'',consSig:'',assetSig:'',email:'',done:'',note:''};LVR_TXT.forEach(([k])=>r[k]=x[k]||'');return r}
function lvrStatus(r){const eq=r.eq||{},req=LVR_EQ.filter(e=>eq[e]),un=req.filter(e=>eq[e]!=='done');
 const miss=[];if(!req.length)miss.push('المعدات (لم تتحدد)');LVR_OK.forEach(([k,l])=>{const v=r[k]||'';if(v!=='OK')miss.push(l+(v==='NOT OK'?' (NOT OK)':''))});
 return {req,un,miss,complete:!miss.length&&!un.length}}
function lvrFind(est){const k=eqKey(est);return k?Object.values(LVREG).find(l=>eqKey(l.est)===k)||null:null}
function lvrOpen(rec,mode){LVE={mode,rec:JSON.parse(JSON.stringify(rec)),orig:rec.est};lvrRenderEd();$('lvrEd').scrollIntoView({behavior:'smooth',block:'start'});edModal('lvrEd',true)}
function lvrNew(x){LVE={mode:'add',rec:lvrBlank(x&&estSeed('lv',x)),orig:null};lvrRenderEd()}
function lvrBanner(){const r=LVE.rec,s=lvrStatus(r),b=$('lvrBanner');b.replaceChildren();
 if(LVE.mode==='add'&&!r.est&&!r.branch&&!r.station){b.className='edbanner new';b.textContent='اكتب رقم المقايسة أو الكود الداخلي أو رقم المحطة وباقي البيانات بتتملا من ملف LV (لو متحمّل). اختار المعدات (اضغط: أصفر = مطلوبة ← أخضر = تم الأختبار).';return}
 if(s.complete){b.className='edbanner ok';b.innerHTML='<b>✔ تم الانتهاء</b> كل المعدات اتختبرت وكل الاعتمادات OK.';return}
 b.className='edbanner bad';const h=document.createElement('b');h.textContent='⚠ ناقصة:';b.append(h);
 s.un.forEach(e=>{const c=document.createElement('span');c.className='mchip u';c.textContent='معدة لم تُختبر: '+e;b.append(c)});
 s.miss.forEach(m=>{const c=document.createElement('span');c.className='mchip m';c.textContent=m;b.append(c)});missFold(b,s.un.length+s.miss.length)}
function lvrPaint(){lvrBanner();
 document.querySelectorAll('#lvrForm .edf[data-k]').forEach(w=>{const k=w.dataset.k,v=LVE.rec[k]||'',ok=LVR_OK.some(o=>o[0]===k);w.classList.toggle('okv',ok&&v==='OK');w.classList.toggle('nok',ok&&v==='NOT OK')});
 const d=LVE.mode==='add'?lvrFind(LVE.rec.est):null,box=$('lvrDup');box.replaceChildren();box.style.display=d?'':'none';
 if(d){const sp=document.createElement('span');sp.textContent=cdText('⚠ المقايسة '+d.est+' موجودة في السجل بالفعل. مينفعش تتضاف تاني.');const bt=document.createElement('button');bt.textContent='فتحها للتعديل';bt.type='button';bt.onclick=()=>lvrOpen(d,'edit');box.append(sp,bt)}}
function lvrLookup(src){if(LVE.mode==='add')estFill('lv',src,LVE.rec,'lvr_',LVR_TXT.map(x=>x[0]),$('lvrHint'),lvrPaint)}
function lvrRenderEd(){lvrRenderEd0();edHeroPaint('lvrEd');locPaint('lvrEd',LVE.rec.est,LVE.rec.coords);lockPaint('lvrEd',LVE.mode==='edit'&&!LVE.unlocked&&isDoneLV(LVREG[LVE.orig]||LVE.rec),'المقايسة '+(LVE.rec.est||'')+' تم الانتهاء منها',()=>{LVE.unlocked=true;lvrRenderEd()},()=>lvrNew())}
function lvrRenderEd0(){
 const r=LVE.rec,box=$('lvrForm');box.replaceChildren();
 $('lvrEdT').textContent=LVE.mode==='add'?'إضافة مقايسة جديدة لسجل LV':cdText('تعديل المقايسة '+r.est);$('lvrEd').classList.toggle('edit',LVE.mode==='edit');
 LVR_TXT.forEach(([k,l])=>{const w=document.createElement('label');w.className='edf';w.dataset.k=k;w.append(l);let el;
  if(k==='consultant'){el=document.createElement('select');const opts=[''].concat(SEL.consultant);if(r[k]&&!opts.includes(r[k]))opts.push(r[k]);opts.forEach(o=>{const op=document.createElement('option');op.value=o;op.textContent=o||'— اختار —';el.append(op)});el.value=r[k]||''}
  else{el=document.createElement('input');el.type='text';el.value=r[k]||'';el.autocomplete='off';if(k==='est'&&LVE.mode==='edit')el.readOnly=true}
  el.id='lvr_'+k;el.addEventListener('input',()=>{r[k]=el.value;w.classList.remove('autof');if(['est','branch','station'].includes(k))lvrLookup(k);else lvrPaint()});
  el.addEventListener('change',()=>{r[k]=el.value;lvrPaint()});w.append(el);box.append(w)});
 const hint=document.createElement('div');hint.id='lvrHint';hint.className='lgfillnote';hint.style.gridColumn='1/-1';box.append(hint);
 const dup=document.createElement('div');dup.id='lvrDup';dup.className='dupwarn';dup.style.display='none';box.append(dup);
 const s1=document.createElement('div');s1.className='edsec';s1.textContent='نوع المعدة (اضغط: أصفر = مطلوبة ← أصفر ✔ = تم الأختبار ← إلغاء)';box.append(s1);
 const row=document.createElement('div');row.className='eqrow';
 LVR_EQ.forEach(e=>{const b=document.createElement('button');b.type='button';
  const paint=()=>{const s=(r.eq||{})[e]||'';b.className='eqchip '+s;b.innerHTML='';b.append(e);const sm=document.createElement('small');sm.textContent=s==='done'?'تم الأختبار':(s==='req'?'مطلوبة':'—');b.append(sm)};
  b.onclick=()=>{r.eq=r.eq||{};const s=r.eq[e]||'';if(!s)r.eq[e]='req';else if(s==='req')r.eq[e]='done';else delete r.eq[e];paint();lvrPaint()};paint();row.append(b)});box.append(row);
 const s2=document.createElement('div');s2.className='edsec';s2.textContent='الاعتمادات';box.append(s2);
 LVR_OK.forEach(([k,l])=>{const w=document.createElement('label');w.className='edf';w.dataset.k=k;w.append(l);const el=document.createElement('select');['','OK','NOT OK'].forEach(o=>{const op=document.createElement('option');op.value=o;op.textContent=o||'— اختار —';el.append(op)});el.value=r[k]||'';
  el.onchange=()=>{r[k]=el.value;lvrPaint()};w.append(el);box.append(w)});
 const wn=document.createElement('label');wn.className='edf';wn.style.gridColumn='1/-1';wn.append('ملاحظات');const nt=document.createElement('input');nt.type='text';nt.value=r.note||'';nt.oninput=()=>{r.note=nt.value};wn.append(nt);box.append(wn);
 const bt=document.createElement('div');bt.className='edbtns';
 const sv=document.createElement('button');sv.id='lvrSave';sv.type='button';sv.textContent=LVE.mode==='add'?'➕ إضافة للسجل':'💾 حفظ التعديل';sv.onclick=lvrSaveEd;bt.append(sv);
 if(LVE.mode==='edit'){const nw=document.createElement('button');nw.className='ghost';nw.type='button';nw.textContent='＋ مقايسة جديدة';nw.onclick=()=>lvrNew();bt.append(nw);
  const dl=document.createElement('button');dl.className='ghost';dl.type='button';dl.style.color='#a4281b';dl.textContent='🗑 حذف';dl.onclick=()=>{{const rec=LVREG[r.est]||r,k=rec.est;delete LVREG[k];lvrSave();edModal('lvrEd',false);undoable('🗑 اتحذفت '+k+' من سجل LV',()=>{LVREG[k]=rec;lvrSave();lvrRender()},()=>qOp({type:'lvdelete',est:k}),'lv',k);lvrNew();lvrRender()}};bt.append(dl)}
 else{const cl=document.createElement('button');cl.className='ghost';cl.type='button';cl.textContent='مسح الخانات';cl.onclick=()=>lvrNew();bt.append(cl)}
 const ms=document.createElement('div');ms.className='lgfillnote';ms.id='lvrMsg';bt.append(ms);box.append(bt);lvrPaint()}
function lvrSaveEd(){
 const r=LVE.rec;r.est=String(r.est||'').trim();const msg=$('lvrMsg');
 if(!r.est){msg.textContent='اكتب رقم المقايسة (أو الكود الداخلي أو رقم المحطة وهيتجاب من الملف)';return}
 const d=lvrFind(r.est);if(d&&!(LVE.mode==='edit'&&eqKey(d.est)===eqKey(LVE.orig))){lvrPaint();msg.textContent='⚠ المقايسة موجودة بالفعل';return}
 const rec=Object.assign({},r,{est:r.est,ts:Date.now()});
 if(LVE.mode==='edit'&&LVE.orig&&LVE.orig!==rec.est){delete LVREG[LVE.orig];qOp({type:'lvdelete',est:LVE.orig})}
 LVREG[rec.est]=rec;lvrSave();lvrQ(rec);lvrRender();lvToRegPaint();
 const was=LVE.mode;LVE={mode:'edit',rec:JSON.parse(JSON.stringify(rec)),orig:rec.est};lvrRenderEd();toast(was==='add'?'✔ اتضافت '+rec.est+' لسجل LV':'✔ اتحفظ تعديل '+rec.est);edModal('lvrEd',false);const lm2=$('lvrMsg');if(lm2)lm2.textContent=was==='add'?'✔ اتضافت لسجل LV':'✔ اتحفظ التعديل';else{const lb=document.querySelector('#lvrEd .lockbar');if(lb)lb.firstChild.textContent='✔ '+(was==='add'?'اتضافت':'اتحفظت')+' — 🔒 المقايسة '+rec.est+' تم الانتهاء منها — مقفولة عشان ما تتعدلش بالغلط'}}
function lvrAddQuiet(x){const est=String(x.est||'').trim();if(!est||lvrFind(est))return false;const r=lvrBlank(estSeed('lv',x));r.est=est;if(x.eqk)r.eq[x.eqk]='req';r.instdate=lvDate(r.instdate);const c=cleanConsultant(r.consultant);if(SEL.consultant.includes(c))r.consultant=c;r.ts=Date.now();LVREG[est]=r;lvrSave();lvrQ(r);lvrRender();return true}
function lvrRender(){
 const q=$('lvrtq').value,tb=$('lvrBody');tb.replaceChildren();
 const all=Object.values(LVREG).sort((a,b)=>(b.ts||0)-(a.ts||0));
 let rows=rtSort('lv',scopeRows('lv',all.filter(r=>{const s=lvrStatus(r);return matchVals([r.est,r.branch,r.station],q)&&((LV_DF||{})[lvrFlt]?LV_DF[lvrFlt].fn(r):(lvrFlt==='all'||(lvrFlt==='done'?s.complete:!s.complete)))}),q,lvrFlt));scopePaint('lv');
 const shown=rowCap('lv',rows,q+'|'+lvrFlt);
 if(CARDS.matches){$('lvrHead').replaceChildren();lvCards(shown,all.length)}else{$('lvrcards').replaceChildren();rtBuild('lv',shown,{head:$('lvrHead'),body:tb,open:r=>lvrOpen(r,'edit')})}
 capMore('lv',rows.length,lvrRender);
 $('lvrCnt').textContent=rows.length+' من '+all.length+' مقايسة · مكتمل: '+all.filter(r=>lvrStatus(r).complete).length;if((LV_DF||{})[lvrFlt])fltChip($('lvrCnt'),LV_DF[lvrFlt].label,()=>{lvrFlt='all';document.querySelectorAll('#lvrFilt button').forEach(x=>x.classList.toggle('on',x.dataset.f==='all'));lvrRender()});document.querySelectorAll('#lvrFilt button').forEach(x=>x.classList.toggle('on',x.dataset.f===lvrFlt));lvDash();
 $('lvrEmpty').classList.toggle('hidden',!!rows.length)}
function lvrSearch(){
 const q=$('lvrq').value,box=$('lvrres');box.replaceChildren();if(!norm(q))return;
 const mk=(x,badge,cls,fn)=>{const d=document.createElement('div');d.className='res wt';d.innerHTML='<span><small>المقايسة</small></span><span><small>الكود الداخلي</small></span><span><small>المحطة / المنطقة</small></span><span><small>نوع أمر العمل</small></span>';sp3(d,wtName(wtTidy(x.wtype))||wtOf(x.est,x));mark801(d,x.wtype,d.children[3]);
  d.children[0].append(x.est||'—');d.children[1].append(x.branch||'—');d.children[2].append((x.station||'—')+(x.region?' · '+x.region:''));
  const b=document.createElement('span');b.className='bdg '+cls;b.textContent=badge;d.children[0].append(b);d.onclick=fn;box.append(d)};
 Object.values(LVREG).filter(r=>matchVals([r.est,r.branch,r.station],q)).slice(0,8).forEach(r=>{const s=lvrStatus(r);mk(r,s.complete?'✔ مكتمل':'⚠ ناقص','bl '+(s.complete?'ok':'bad'),()=>lvrOpen(r,'edit'))});
 const inReg=new Set(Object.values(LVREG).map(r=>eqKey(r.est))),more=[];for(const r of lvRows){const x=lvInfo(r);if(x.est&&matchVals([x.est,x.branch,x.station],q)&&!inReg.has(eqKey(x.est))&&more.push(r)>=40)break}more.splice(0,99,...last801(more,r=>lvInfo(r).wtype).slice(0,8))
 more.forEach(r=>{const x=lvInfo(r);mk(x,'＋ إضافة للسجل','bl',()=>{x.instdate=lvDate(x.instdate);lvrNew(x);edModal('lvrEd',true);$('lvrEd').scrollIntoView({behavior:'smooth',block:'start'});$('lvrHint').textContent='✔ اتجابت البيانات من الملف — راجعها واضغط «إضافة للسجل».'})});
 if(!box.children.length){const d=document.createElement('div');d.className='res none';d.textContent='لا توجد نتائج — اكتب البيانات بإيدك في النموذج تحت.';box.append(d)}}
$('lvrq').oninput=lvrSearch;$('lvrtq').oninput=lvrRender;
document.querySelectorAll('#lvrFilt button').forEach(b=>b.onclick=()=>{lvrFlt=b.dataset.f;document.querySelectorAll('#lvrFilt button').forEach(x=>x.classList.toggle('on',x===b));lvrRender()});
$('lvrCsv').onclick=()=>{const h=LVR_TXT.map(x=>x[1]).concat(LVR_EQ,LVR_OK.map(x=>x[1]),['ملاحظات']),q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
 const lines=[h.map(q).join(',')].concat(Object.values(LVREG).map(r=>LVR_TXT.map(([k])=>r[k]).concat(LVR_EQ.map(e=>{const v=(r.eq||{})[e];return v==='done'?'✔':v==='req'?'مطلوب':''}),LVR_OK.map(([k])=>r[k]),[r.note]).map(q).join(',')));
 saveBlob(new Blob(['﻿'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),'سجل-LV.csv')};
/* زر «أضف للسجل» في تبويب النموذج */
function lvToRegPaint(){const f=lvForms.find(z=>z.key===lvSel),b=$('lvToReg');b.disabled=!f;if(!f)return;const ex=lvrFind(lvCur(f).est);b.textContent=ex?'📒 في سجل LV ✔ (افتحها)':'📒 أضف لسجل LV'}
$('lvToReg').onclick=()=>{const f=lvForms.find(z=>z.key===lvSel);if(!f)return;const c=lvCur(f);if(!c.est){lvNote('اكتب رقم المقايسة في خانة Main work order No في النموذج الأول','warn');return}const ex=lvrFind(c.est);
 const eqk=LV_EQMAP[f.eqType||''];if(!ex)lvrAddQuiet(Object.assign({},f.src,c,{eqk}));else if(eqk&&!(ex.eq||{})[eqk]){ex.eq=ex.eq||{};ex.eq[eqk]='req';ex.ts=Date.now();lvrSave();lvrQ(ex)}
 lvToRegPaint();document.querySelector('[data-lvt=reg]').click();const r=lvrFind(c.est);if(r)lvrOpen(r,'edit')};
lvrLoad();lvrRender();lvrNew();


/* ---------- النماذج المحفوظة (منفصلة عن السجلات — متزامنة مع شيت «النماذج المحفوظة») ---------- */
const SV_KEY='secpc:saved';let SVL={};   // نسخة محلية: key -> {meta..., data}
var SV_IDB=null,SV_DONE=new WeakSet(),SV_CHAIN=Promise.resolve();
function svLoad(){try{SVL=JSON.parse(localStorage.getItem(SV_KEY)||'{}')||{}}catch(e){SVL={}}
 if(Object.values(SVL).some(x=>x.data!=null))svStore();   /* ترحيل: البيانات القديمة تتنقل لـ IndexedDB */
 idbKeys().then(ks=>ks.filter(k=>/^sv:/.test(k)&&!SVL[k.slice(3)]).forEach(k=>idbDel(k).catch(()=>{}))).catch(()=>{})}   /* تنضيف المحذوف */
function svStore(){tickClear();SV_CHAIN=SV_CHAIN.then(svFlush,svFlush)}
async function svFlush(){
 if(SV_IDB===null)SV_IDB=await idbOpen().then(()=>true,()=>false);
 if(SV_IDB)for(const x of Object.values(SVL)){if(x.data==null||SV_DONE.has(x))continue;try{await idbSet('sv:'+x.key,x.data);x.idb=1;SV_DONE.add(x)}catch(e){SV_IDB=false;break}}
 const out={};Object.keys(SVL).forEach(k=>{const x=SVL[k];if(x.data!=null&&!SV_DONE.has(x))out[k]=x;else{const m=Object.assign({},x);delete m.data;out[k]=m}});lsSet(SV_KEY,JSON.stringify(out))}
async function svData(it){if(it.data==null&&it.idb){try{const d=await idbGet('sv:'+it.key);if(d!=null){it.data=d;SV_DONE.add(it)}}catch(e){}}return it.data}
function svNow(){const d=new Date(),p=n=>String(n).padStart(2,'0');return p(d.getDate())+'-'+p(d.getMonth()+1)+'-'+d.getFullYear()+' '+p(d.getHours())+':'+p(d.getMinutes())}
function svUrl(q){return syncQ(q)}
function svPut(meta,data){const e=Object.assign({},meta,{savedAt:svNow(),ts:Date.now(),data:JSON.stringify(data)});SVL[e.key]=e;svStore();qOp({type:'saveform',entry:e});return e}
function svSaveMain(){
 if(!approved){setExportMsg('اختار مقايسة الأول');return}
 const c=cols(),est=String(approved[c.estimate]||'').trim(),br=String(approved[c.branch]||'').trim(),n=units().length;
 if(!n){setExportMsg('مفيش نماذج مختارة للحفظ');return}
 svSeen(svPut({key:svKeyMain(est,br),kind:'main',est,branch:br,station:String(approved[c.station]||''),label:n+' نموذج ما قبل التشغيل'},{h:headers,row:approved,q:quantities,v:values}));
 toast('💾 اتحفظت نماذج المقايسة '+est);setExportMsg('💾 اتحفظت نماذج المقايسة '+est+(SYNC_URL?' — وبتتبعت للشيت':' — على الجهاز ده بس (فعّل المزامنة عشان تفتحها من أي جهاز)'))}
function svSaveLv(){
 const f=lvForms.find(z=>z.key===lvSel);if(!f){lvNote('مفيش نموذج مفتوح','warn');return}
 const c=lvCur(f);if(!c.est){lvNote('اكتب رقم المقايسة في Main work order No الأول','warn');return}
 svSeen(svPut({key:'lv|'+c.est+'|'+(f.eqType||''),kind:'lv',est:c.est,branch:c.branch,station:c.station,label:'LV Check List'+(f.eqType?' · '+f.eqType:'')},{f}));
 toast('💾 اتحفظ نموذج LV للمقايسة '+c.est);lvNote('💾 اتحفظ نموذج LV للمقايسة '+c.est+(SYNC_URL?' — وبيتبعت للشيت':' — على الجهاز ده بس (فعّل المزامنة عشان تفتحه من أي جهاز)'),'good')}
function colsFor(hs){const keep=headers;headers=hs||[];const c=cols();headers=keep;return c}
function svRestoreMain(d){
 const sc=colsFor(d.h),row=Object.assign({},d.row);
 headers=Array.from(new Set(headers.concat(d.h||[])));const cc=cols();
 Object.keys(cc).forEach(k=>{if(cc[k]&&sc[k]&&row[cc[k]]==null)row[cc[k]]=row[sc[k]]});
 setTab('forms');   /* قبل الرسم: النموذج بيتقاس وهو ظاهر، وإلا بيطلع مضغوط */
 chosen=row;$('approve').disabled=false;$('approve').click();
 quantities=d.q||{};values=d.v||{};renderChoices();saveDraft();setTab('forms');
 setExportMsg('📂 اتفتحت النماذج المحفوظة — تقدر تعدّل وتصدّر');$('s2').scrollIntoView({behavior:'smooth',block:'start'})}
function svRestoreLv(d){
 const f=d.f;if(!f)return;if(photos.length&&(!lvForms[0]||lvForms[0].key!==f.key)){photos=[];phUpdate()}lvForms=[f];lvSel=f.key;if(f.eqType){lvType=f.eqType;try{localStorage.setItem('secpc:lvtype',lvType)}catch(e){}}
 lvStoreSave();setTab('lv');document.querySelector('[data-lvt=form]').click();lvRender();lvTypePaint();lvNote('📂 اتفتح نموذج LV المحفوظ — تقدر تعدّل وتصدّر','good')}
let svKind='main',svRemote=null,svRemoteAt=0;
/* قايمة الشيت (النماذج + الكليشات) بتيجي مع المزامنة وبتتحفظ على الجهاز → الجدول الأسبوعي بيفتح فوراً */
function svApplyRemote(list){if(!Array.isArray(list))return;tickClear();const l=list.filter(x=>!PEND_DEL.sv.has(x.key));svRemote=l;WK.remote=l;svRemoteAt=Date.now();
 lsSet('secpc:svcache',JSON.stringify({t:svRemoteAt,l:list}));
 const wm=$('wkModal');if(wm&&!wm.classList.contains('hidden')){if(!WK.userSet)WK.start=wkBest();wkRender();$('wkSt').textContent='✔ محدّث من كل الأجهزة · '+new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}
 const sm=$('svModal');if(sm&&!sm.classList.contains('hidden')&&typeof svRender==='function')svRender();
 try{dtplMigrate();dtplPaintAll()}catch(e){}try{ppRender();cbPaint()}catch(e){}}
async function svListGet(){const j=await (await fetchT(svUrl('saved=list'))).json();if(!j.ok)throw Error(j.error==='unauthorized'?AUTH_MSG:(j.error||''));svApplyRemote(j.list||[])}
function svOpen(kind){svKind=kind;$('svT').textContent=kind==='lv'?'نماذج LV المحفوظة':'نماذج ما قبل التشغيل المحفوظة';$('svQ').value='';$('svModal').classList.remove('hidden');svRender();svFetchList();setTimeout(()=>$('svQ').focus(),50)}
async function svFetchList(){
 if(!SYNC_URL){$('svSt').textContent='المزامنة مش مفعّلة: ظاهر المحفوظ على الجهاز ده بس.';return}
 $('svSt').textContent='⏳ بيحمّل من الشيت...';
 try{await syncPush();await svListGet();$('svSt').textContent='✔ محدّث من الشيت';svRender()}
 catch(e){$('svSt').textContent='⚠ تعذر الاتصال بالشيت — ظاهر المحفوظ على الجهاز ده بس'+(String(e.message).includes('saved')?'':'. لو لسه ما حدّثتش كود Google Script حدّثه.')}}
function svItems(){const m={};(svRemote||[]).forEach(x=>m[x.key]=Object.assign({},x,{remote:true}));Object.values(SVL).forEach(x=>{if(!m[x.key]||(x.ts||0)>=(m[x.key].ts||0))m[x.key]=Object.assign({},x,{remote:!!(m[x.key])})});
 return Object.values(m).filter(x=>x.kind===svKind).sort((a,b)=>(b.ts||0)-(a.ts||0))}
function svRender(){
 const q=$('svQ').value,box=$('svList');box.replaceChildren();const items=svItems().filter(x=>matchVals([x.est,x.branch,x.station],q));
 items.forEach(x=>{const d=document.createElement('div');d.className='res svrow';
  d.innerHTML='<span><small>المقايسة</small></span><span><small>الكود الداخلي</small></span><span><small>آخر حفظ</small></span>';
  d.children[0].append(x.est||'—');const lb=document.createElement('span');lb.className='bdg bl';lb.textContent=x.label||'';d.children[0].append(lb);
  d.children[1].append((cdOf(x.est,x)||'—')+(x.station?' · محطة '+x.station:''));if(norm(q)&&wtOf(x.est)){const w=document.createElement('small');w.textContent=wtOf(x.est);d.children[1].append(w)}d.children[2].append(x.savedAt||'');
  const del=document.createElement('button');del.className='ghost sm';del.type='button';del.textContent='🗑';del.title='حذف الحفظ';
  del.onclick=ev=>{ev.stopPropagation();const loc=SVL[x.key],rem=svRemote&&svRemote.find(z=>z.key===x.key);delete SVL[x.key];svStore();if(svRemote)svRemote=svRemote.filter(z=>z.key!==x.key);svRender();undoable('🗑 اتحذف حفظ '+x.est,()=>{if(loc){SVL[x.key]=loc;svStore()}if(rem&&svRemote)svRemote.push(rem);svRender()},()=>qOp({type:'delform',key:x.key}),'sv',x.key)};
  d.children[2].append(del);d.onclick=()=>svOpenItem(x);box.append(d)});
 if(!items.length){const d=document.createElement('div');d.className='res none';d.textContent=q?'لا توجد نتائج':'لسه مفيش نماذج محفوظة';box.append(d)}}
async function svOpenItem(x){
 let it=SVL[x.key];if(it)await svData(it);
 if(!it||it.data==null||(x.ts||0)>(it.ts||0)){if(!SYNC_URL){alert('مش متاح على الجهاز ده');return}$('svSt').textContent='⏳ بيفتح...';
  try{const j=await (await fetch(svUrl('saved=get&key='+encodeURIComponent(x.key)))).json();if(!j.ok||!j.item)throw Error(j.error||'مش موجود');it=j.item;SVL[it.key]=it;svStore()}
  catch(e){$('svSt').textContent='⚠ تعذر الفتح: '+e.message;return}}
 let d;try{d=JSON.parse(it.data)}catch(e){$('svSt').textContent='⚠ البيانات المحفوظة تالفة';return}
 svSeen(it);$('svModal').classList.add('hidden');if(it.kind==='lv')svRestoreLv(d);else svRestoreMain(d)}
$('svQ').oninput=svRender;$('svClose').onclick=()=>$('svModal').classList.add('hidden');
$('svModal').onclick=e=>{if(e.target.id==='svModal')$('svModal').classList.add('hidden')};
$('svSaveMain').onclick=svSaveMain;$('svOpenMain').onclick=()=>svOpen('main');
$('svSaveLv').onclick=svSaveLv;$('svOpenLv').onclick=()=>svOpen('lv');
svLoad();

/* ---------- مقايسة MV يدوي (من غير ملف) ---------- */
var MAN_F=[['estimate','رقم المقايسة *','العنوان'],['branch','الكود الداخلي للفرع','الكود الداخلي للفرع'],['wtype','نوع أمر العمل','نوع أمر العمل'],['station','رقم المحطة','رقم المحطة'],['region','المنطقة / الحي','المنطقة'],['consultant','الاستشاري','الاستشاري'],['loc','الموقع (رابط)','الموقع'],['coord','الأحداثيات','الأحداثيات'],['notice','رقم الأشعار / الفصل','رقم الفصل']];
function manOpen(){const box=$('manForm');box.replaceChildren();$('manHint').textContent='';
 MAN_F.forEach(([k,l])=>{const w=document.createElement('label');w.className='edf';w.append(l);let el;
  if(k==='consultant'){el=document.createElement('input');el.setAttribute('list','manCons');const dl=document.createElement('datalist');dl.id='manCons';SEL.consultant.forEach(c=>{const o=document.createElement('option');o.value=c;dl.append(o)});w.append(dl)}
  else el=document.createElement('input');
  el.type='text';el.id='man_'+k;el.autocomplete='off';if(k==='coord'){el.placeholder='24.71234, 46.67512';coHook(el)}w.append(el);box.append(w)});
 $('manWarn').classList.add('hidden');$('man_estimate').addEventListener('input',()=>manDupCheck());$('man_estimate').addEventListener('change',()=>{const est=$('man_estimate').value.trim(),l=Object.values(LOG).find(x=>eqKey(x.est)===eqKey(est));
  if(l){[['branch','branch'],['wtype','wtype'],['station','station'],['region','region'],['consultant','consultant']].forEach(([a,b])=>{const e=$('man_'+a);if(e&&!e.value&&l[b])e.value=l[b]});$('manHint').textContent='✔ المقايسة دي موجودة في سجل الأصول، واتجابت بياناتها منه.'}
  const cc=cols();if(cc.estimate&&dataRows.some(r=>eqKey(r[cc.estimate])===eqKey(est)))$('manHint').textContent='ℹ المقايسة دي موجودة في ملف الإكسيل المرفوع — تقدر تختارها من البحث بدل الإدخال اليدوي.'});
 $('manModal').classList.remove('hidden');setTimeout(()=>$('man_estimate').focus(),50)}
function dupInfo(r,st){return (st.complete||r.done==='OK')?'✔ حالتها: تم الانتهاء':'⚠ حالتها: ناقصة'}
function manDupCheck(){const est=$('man_estimate').value.trim(),w=$('manWarn'),l=est?Object.values(LOG).find(x=>eqKey(x.est)===eqKey(est)):null;
 if(!l){w.classList.add('hidden');return null}const st=recStatus(l);w.replaceChildren();
 const b=document.createElement('b');b.textContent='⚠ المقايسة '+l.est+' مسجلة بالفعل في سجل الأصول';const p=document.createElement('div');
 p.textContent=dupInfo(l,st)+' · الكود: '+(l.branch||'—')+' · المحطة: '+(l.station||'—')+(l.date?' · تاريخ الفحص: '+(fmtDate(l.date)||l.date):'');
 const o=document.createElement('button');o.type='button';o.className='ghost sm';o.textContent='فتحها في السجل';o.onclick=()=>{$('manModal').classList.add('hidden');setTab('log');openEditor(l,'edit')};
 w.append(b,p,o);w.classList.remove('hidden');return l}
function manGo(){const v={};MAN_F.forEach(([k])=>v[k]=$('man_'+k).value.trim());
 if(!v.estimate){$('manHint').textContent='⚠ اكتب رقم المقايسة الأول';$('man_estimate').focus();return}
 const dl=manDupCheck();if(dl&&!confirm('⚠ المقايسة '+dl.est+' مسجلة بالفعل في سجل الأصول ('+(recStatus(dl).complete||dl.done==='OK'?'تم الانتهاء':'ناقصة')+').\n\nمتأكد إنك عايز تعمل لها نماذج تاني؟'))return;
 const row={};MAN_F.forEach(([k,,canon])=>{let name=cols()[k];if(!name){name=canon;if(!headers.includes(name))headers.push(name)}row[name]=v[k]});
 row.__manual=true;chosen=row;$('approve').disabled=false;$('approve').click();$('manModal').classList.add('hidden');
 setTab('forms');toast('✔ اتعتمدت المقايسة '+v.estimate+' يدوي — اختار النماذج');}
$('manMain').onclick=manOpen;$('manGo').onclick=manGo;$('manCancel').onclick=$('manClose').onclick=()=>$('manModal').classList.add('hidden');
$('manModal').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();manGo()}});
/* ================= واجهة v44: أيقونات + رسائل منبثقة + نوافذ التعديل + كروت + شريط سفلي ================= */
var ICONS={
 mv:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
 lv:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
 msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 forms:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
 search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
 gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
 dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
 save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/>',
 print:'<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
 cam:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
 img:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
 folder:'<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
 pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
 xls:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h8"/><path d="M12 11v8"/>',
 pdf:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 15h6"/><path d="M9 18h4"/>',
 plus:'<path d="M12 5v14"/><path d="M5 12h14"/>',
 chart:'<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
 swap:'<path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M8 16H3v5"/>',
 x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/>',
 more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
 flask:'<path d="M9 3h6"/><path d="M10 3v6.500L4.600 18a2 2 0 0 0 1.700 3h11.400a2 2 0 0 0 1.700-3L14 9.500V3"/><path d="M7.500 14h9"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
 flag:'<path d="M5 22V3"/><path d="M5 4h14l-3 4.500 3 4.500H5"/>',
 warn:'<path d="M12 3 2 20h20Z"/><path d="M12 10v4"/><path d="M12 17h.01"/>',
 trash:'<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 cloud:'<path d="M17.500 19H8a6 6 0 1 1 5.700-8h1.800a4 4 0 0 1 2 8Z"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 up:'<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
 look:'<path d="M12 2.700s7 7.300 7 12.300a7 7 0 0 1-14 0c0-5 7-12.300 7-12.300Z"/>',
 grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
 path:'<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h8a3.500 3.500 0 0 0 0-7H7a3.500 3.500 0 0 1 0-7h8"/>',
 screen:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
 max:'<path d="M8 3H3v5"/><path d="M16 3h5v5"/><path d="M8 21H3v-5"/><path d="M16 21h5v-5"/>',
 star:'<path d="m12 2 3 7 7 .6-5.300 4.700 1.600 7.200L12 17.600l-6.300 3.900 1.600-7.200L2 9.600 9 9Z"/>',
 box:'<rect x="2" y="4" width="20" height="5" rx="1"/><path d="M4 9v11h16V9"/><path d="M10 13h4"/>',
 menu:'<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 check:'<path d="m5 12 5 5L20 7"/>',
 back:'<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
 note:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'};
function ic(n,sz){return '<svg class="ic" viewBox="0 0 24 24" width="'+(sz||18)+'" height="'+(sz||18)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[n]||'')+'</svg>'}
function setIc(sel,n,label){document.querySelectorAll(sel).forEach(el=>{if(!el)return;const t=label!=null?label:el.textContent.replace(/^[^؀-ۿA-Za-z0-9＋]+/,'').trim();el.innerHTML=ic(n)+'<span>'+t+'</span>'})}
/* ---- رسائل منبثقة ---- */
function toast(t,kind,act){t=cdText(t);if(kind==='bad'&&window.logErr)logErr('رسالة: '+t);const box=$('toasts');if(!box)return;const d=document.createElement('div');d.className='toast '+(kind||'ok');d.append(t);let tm;const close=()=>{clearTimeout(tm);d.classList.remove('in');setTimeout(()=>d.remove(),300)};
 if(act){const b=document.createElement('button');b.type='button';b.textContent=act.label;b.onclick=()=>{act.fn();close()};d.append(b)}box.append(d);requestAnimationFrame(()=>d.classList.add('in'));tm=setTimeout(close,act?5200:2600);
 if((kind||'ok')==='ok'&&/^\s*(✔|💾)/.test(t)){okAnim();hap(18)}}
/* ---- نوافذ إضافة/تعديل المقايسة ---- */
function mkModal(cardId){const c=$(cardId);if(!c||c.parentElement.classList.contains('edmodal'))return;const m=document.createElement('div');m.className='edmodal';m.id=cardId+'M';document.body.append(m);m.append(c);
 const x=document.createElement('button');x.type='button';x.className='edclose';x.innerHTML=ic('x',20);x.title='قفل';x.onclick=()=>edModal(cardId,false);c.prepend(x);
 m.addEventListener('click',e=>{if(e.target===m)edModal(cardId,false)})}
function splitOn(){try{return matchMedia('(min-width:1100px)').matches&&document.documentElement.getAttribute('data-split')!=='0'}catch(e){return false}}
function edModal(cardId,on){const m=$(cardId+'M');if(!m)return;if(on)(splitOn()?['gsModal','bcModal','svModal']:['wkModal','tdModal','ppModal','gsModal','bcModal','svModal']).forEach(i=>{const x=$(i);if(x&&!x.classList.contains('hidden')){if(i==='bcModal')x.remove();else x.classList.add('hidden')}});if(on)try{edHeroPaint(cardId)}catch(e){}m.classList.toggle('open',on);const any=!!document.querySelector('.edmodal.open');document.body.classList.toggle('modalopen',any);document.body.classList.toggle('splitopen',any);if(on)m.scrollTop=0;try{$('edcard').classList.toggle('adding',ED.mode==='add');$('lvrEd').classList.toggle('adding',LVE.mode==='add')}catch(e){}rtMark()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.edmodal.open').forEach(m=>edModal(m.id.slice(0,-1),false))});
mkModal('edcard');mkModal('lvrEd');
/* ---- كروت السجل على الموبايل ---- */
function regCard(o){const d=document.createElement('div');d.className='rcard';d.onclick=o.open;
 const h=document.createElement('div');h.className='rc-h';const b=document.createElement('b');b.append(o.est||'—',cdLine(o.est,{branch:o.cd}));const s=document.createElement('span');s.className='sbdg '+(o.ok?'ok':'bad');s.textContent=o.ok?'✔ تم الانتهاء':'⚠ ناقصة';h.append(b,s);
 const m=document.createElement('div');m.className='rc-m';m.textContent=o.meta.filter(Boolean).join(' · ')||'—';d.append(h,m);
 if(o.miss&&o.miss.length){const w=document.createElement('div');w.className='rc-x';o.miss.slice(0,4).forEach(t=>{const c=document.createElement('span');c.textContent=t;w.append(c)});if(o.miss.length>4){const c=document.createElement('span');c.textContent='+'+(o.miss.length-4);w.append(c)}d.append(w)}return d}
function mvCards(rows,total){const box=$('lgcards');if(!box)return;box.replaceChildren();
 if(!rows.length){const e=document.createElement('div');e.className='empty';e.textContent=total?'مفيش نتائج':'لسه مفيش مقايسات مسجلة';box.append(e);return}
 rows.forEach((l,i)=>{const s=recStatus(l),c=regCard({est:l.est,ok:s.complete,cd:l.branch,meta:[l.station&&'محطة '+l.station,l.date],miss:s.untested.map(e=>e+' لم يُختبر').concat(OKF.filter(([k])=>l[k]!=='OK').map(x=>x[1])),open:()=>openEditor(l,'edit')});box.append(c);cardBar(c,progOf(l.eq,OKF.map(x=>x[0]),l),i)})}
function lvCards(rows,total){const box=$('lvrcards');if(!box)return;box.replaceChildren();
 if(!rows.length){const e=document.createElement('div');e.className='empty';e.textContent=total?'مفيش نتائج':'لسه مفيش مقايسات في السجل';box.append(e);return}
 rows.forEach((r,i)=>{const s=lvrStatus(r),c=regCard({est:r.est,ok:s.complete,cd:r.branch,meta:[r.station&&'محطة '+r.station,r.region],miss:s.un.map(e=>e+' لم يُختبر').concat(s.miss),open:()=>lvrOpen(r,'edit')});box.append(c);cardBar(c,progOf(r.eq,LVR_OK.map(x=>x[0]),r),i)})}
/* ---- تحميل السجل (شكل رمادي بدل الفاضي) ---- */
function skel(box,n){if(!box)return;box.replaceChildren();for(let i=0;i<n;i++){const d=document.createElement('div');d.className='rcard skel';d.innerHTML='<i></i><i></i><i></i>';box.append(d)}}
/* ---- الشريط السفلي ---- */
function bnPaint(){document.querySelectorAll('#botnav button').forEach(b=>b.classList.toggle('on',(b.dataset.bn==='lv'&&tab==='lv')||(b.dataset.bn==='mv'&&tab!=='lv')))}
document.querySelectorAll('#botnav button').forEach(b=>b.onclick=()=>{const k=b.dataset.bn;if(k==='mv')setTab(lastMv);else if(k==='lv')setTab('lv');else if(k==='search')$('gsBtn').click();else if(k==='today'){tdOpen();return}else if(k==='week'){wkOpen();return}else if(k==='set')$('setBtn').click();bnPaint();scrollTo({top:0,behavior:'smooth'})});
/* ---- الهيدر بيصغر مع النزول (موبايل) ---- */
addEventListener('scroll',()=>{const y=scrollY,b=document.body;if(innerWidth<=700)return;if(y>90&&!b.classList.contains('scrolled'))b.classList.add('scrolled');else if(y<20&&b.classList.contains('scrolled'))b.classList.remove('scrolled')},{passive:true});
/* ---- زرار التصدير المجمّع (موبايل) ---- */
$('expToggle').onclick=e=>{e.stopPropagation();$('expOpts').classList.toggle('open')};
document.addEventListener('click',e=>{const o=$('expOpts');if(o&&o.classList.contains('open')&&!e.target.closest('#expOpts'))o.classList.remove('open')});
$('expOpts').addEventListener('click',e=>{if(e.target.closest('button'))setTimeout(()=>$('expOpts').classList.remove('open'),50)});
/* ---- أزرار «مقايسة جديدة» ---- */
$('lgNew').onclick=()=>{newEditor();edModal('edcard',true)};
$('lvrNewBtn').onclick=()=>{lvrNew();edModal('lvrEd',true)};
/* ---- الأيقونات ---- */
setIc('#toptabs [data-top=mv]','mv','الأصول MV');setIc('#toptabs [data-top=lv]','lv','الأصول LV');
setIc('#tabs [data-tab=msg]','msg','كليشة الأصول');setIc('#tabs [data-tab=forms]','forms','نماذج ما قبل التشغيل');setIc('#tabs [data-tab=log]','book','سجل الاختبارات');
setIc('.lvsubtabs [data-lvt=form]','forms','نموذج LV Check List');setIc('.lvsubtabs [data-lvt=reg]','book','سجل اختبارات LV');
$('gsBtn').innerHTML=ic('search',21);$('setBtn').innerHTML=ic('gear',21);
setIc('#botnav [data-bn=today]','cal','شغلي');setIc('#botnav [data-bn=mv]','mv','MV');setIc('#botnav [data-bn=lv]','lv','LV');setIc('#botnav [data-bn=search]','search','بحث');setIc('#botnav [data-bn=set]','gear','الإعدادات');
setIc('#svSaveMain','save','حفظ من غير تصدير');setIc('#exportXlsx','xls','تصدير Excel');setIc('#exportPdfDl','pdf','PDF');setIc('#exportPdf','print','PDF بالطباعة (قابل للتعديل)');setIc('#exportBoth','dl','Excel + PDF');setIc('#expToggle','more','خيارات تانية');
setIc('#lvXlsx','xls','تصدير Excel');setIc('#lvPrint','print','طباعة');setIc('#lvPdf','pdf','PDF');setIc('#svSaveLv','save','حفظ النموذج');
setIc('label[for=lvCam]','cam','كاميرا');setIc('label[for=lvPhIn]','img','من الاستوديو');
setIc('#svOpenMain','folder','النماذج المحفوظة');setIc('#svOpenLv','folder','النماذج المحفوظة');setIc('#lvManual','pen','إدخال يدوي');
setIc('#lgNew','plus','مقايسة جديدة');setIc('#manMain','pen','مقايسة يدوي (من غير ملف)');setIc('#lvrNewBtn','plus','مقايسة جديدة');setIc('#change','swap','تغيير المقايسة');
document.querySelectorAll('.dashcard h2').forEach(h=>h.innerHTML=ic('chart',20)+'<span>'+h.textContent.replace(/^\S+\s/,'')+'</span>');
bnPaint();
/* ---------- وضع القايمة (إدخال سهل على الموبايل) ---------- */
var LIST_MODE=(function(){try{const v=localStorage.getItem('secpc:listmode');return v?v==='1':innerWidth<=700}catch(e){return innerWidth<=700}})();
function lvRowsInfo(){const L=LVD.layout,g={},order=[];L.imgs.filter(m=>m.cb).forEach(m=>{const k=m.r0+'|'+m.o0;if(!g[k]){g[k]=[];order.push(k)}if(!g[k].some(x=>lvCbKey(x)===lvCbKey(m)))g[k].push(m)});
 let sec='';return order.map(k=>{const ms=g[k].sort((a,b)=>a.l-b.l),r0=ms[0].r0,row=(L.rows[r0]||{c:[]}).c;const b=row.find(c=>c.c===2&&String(c.v||'').trim());if(b)sec=String(b.v).trim();
  const txt=row.filter(c=>c.v&&!/^\s*(NOT\s*)?OK\s*$/i.test(c.v)&&c.c!==2).map(c=>String(c.v).trim()).sort((a,b)=>b.length-a.length)[0]||'';
  return {sec,txt,ok:lvCbKey(ms[0]),nok:ms[1]?lvCbKey(ms[1]):null}})}
function buildList(paper,box,lvForm){box.replaceChildren();const src=[...paper.querySelectorAll('input[data-a]')];
 const head=document.createElement('div');head.className='fl-head';const prog=document.createElement('span');const nx=document.createElement('button');nx.type='button';nx.className='ghost sm';nx.textContent='التالي الفاضي ⤵';head.append(prog,nx);box.append(head);
 const mir=[];const paint=()=>{const n=mir.filter(m=>m.value.trim()).length;const lf=mir.length-n;const ck=[...box.querySelectorAll('.fl-chk')],cl=ck.filter(c=>!c.querySelector('.on')).length,all=mir.length+ck.length;prog.textContent=lf||cl?'فاضل '+[lf&&lf+(ck.length?'':' من '+mir.length)+' خانة',cl&&cl+' بند فحص'].filter(Boolean).join(' و'):'✔ كله اتملى';head.style.setProperty('--p',(all?(all-lf-cl)/all*100:0)+'%')};
 src.forEach((s,i)=>{const lab=(s.getAttribute('aria-label')||s.dataset.a).replace(/\s*[:=]\s*$/,'');const w=document.createElement('label');w.className='fl-row';const t=document.createElement('span');t.textContent=lab;
  const m=document.createElement('input');m.type='text';m.value=s.value;m.autocomplete='off';m.enterKeyHint='next';
  m.addEventListener('input',()=>{s.value=m.value;s.dispatchEvent(new Event('input',{bubbles:true}));w.classList.toggle('done',!!m.value.trim());paint()});
  m.addEventListener('change',()=>s.dispatchEvent(new Event('change',{bubbles:true})));
  m.addEventListener('focus',()=>{s.dispatchEvent(new Event('focus'));if(s.getAttribute('list'))m.setAttribute('list',s.getAttribute('list'))});
  m.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const n=mir[i+1];if(n)n.focus();else m.blur()}});
  if(CO_RE.test(lab))coHook(m);w.classList.toggle('done',!!m.value.trim());w.append(t,m);box.append(w);mir.push(m)});
 nx.onclick=()=>{const cur=mir.indexOf(document.activeElement);const n=mir.slice(cur+1).concat(mir.slice(0,cur+1)).find(m=>!m.value.trim());if(n){n.focus();n.scrollIntoView({block:'center',behavior:'smooth'})}else{const k=[...box.querySelectorAll('.fl-chk')].find(c=>!c.querySelector('.on'));if(k)k.scrollIntoView({block:'center',behavior:'smooth'});else toast('✔ كل الخانات متملية')}};
 if(lvForm){const f=lvForm;f.chk=f.chk||{};const h=document.createElement('div');h.className='fl-sec';h.textContent='بنود الفحص';box.append(h);let last='';
  lvRowsInfo().forEach(r=>{if(r.sec!==last){last=r.sec;const s=document.createElement('div');s.className='fl-eq';s.textContent=r.sec;box.append(s)}
   const w=document.createElement('div');w.className='fl-chk';const t=document.createElement('span');t.textContent=r.txt;const bs=document.createElement('div');bs.className='fl-okb';
   [[r.ok,'OK','ok'],[r.nok,'NOT OK','nok']].forEach(([k,l,c])=>{if(!k)return;const b=document.createElement('button');b.type='button';b.textContent=l;b.className=c+(f.chk[k]?' on':'');
    b.onclick=()=>{const on=!f.chk[k];f.chk[r.ok]=false;if(r.nok)f.chk[r.nok]=false;f.chk[k]=on;lvStoreSave();lvRenderSheet()};bs.append(b)});w.append(t,bs);box.append(w)})}
 paint()}
function applyListMode(){
 const on=LIST_MODE;[['paperwrap','mainList','viewTgl'],['lvWrap','lvFlist','lvViewTgl']].forEach(([w,l,b])=>{const W=$(w),L=$(l),B=$(b);if(!W||!L)return;W.classList.toggle('listhide',on);L.classList.toggle('hidden',!on);
  if(B)B.innerHTML=ic(on?'forms':'note')+'<span>'+(on?'شكل الورقة':'وضع القايمة')+'</span>';W.parentElement.querySelectorAll('.legend,.zoom').forEach(x=>x.classList.toggle('hidden',on))});
 if(on){mainListBuild();lvListBuild()}}
function mainListBuild(){if(LIST_MODE&&$('paper').querySelector('input'))buildList($('paper'),$('mainList'),null)}
function lvListBuild(){if(!LIST_MODE)return;const f=lvForms.find(z=>z.key===lvSel);if(f&&$('lvPaper').querySelector('input'))buildList($('lvPaper'),$('lvFlist'),f);else $('lvFlist').replaceChildren()}
function toggleList(){LIST_MODE=!LIST_MODE;try{localStorage.setItem('secpc:listmode',LIST_MODE?'1':'0')}catch(e){}applyListMode();if(!LIST_MODE){if(tab==='lv')lvRenderSheet();else{const z=$('zFit');if(z)z.click()}}}
$('viewTgl').onclick=toggleList;$('lvViewTgl').onclick=toggleList;applyListMode();
/* ---------- علامة المزامنة ---------- */
function syncDot(){const d=$('syncDot');if(!d)return;let c='off',t='المزامنة مش مفعّلة — البيانات على الجهاز ده بس';
 if(SYNC_URL){if(syncErr){c='err';t='⚠ تعذر الاتصال بالشيت — هيتبعت لوحده أول ما النت يرجع'}else if(SQ.length){c='pend';t='⏳ فيه '+SQ.length+' تعديل مستني يتبعت للشيت'}else{c='ok';t='✔ كل حاجة متزامنة مع الشيت'}}
 d.className='syncdot '+c;d.title=t;d.setAttribute('aria-label',t)}
$('syncDot').onclick=()=>{syncDot();toast($('syncDot').title,syncErr?'bad':'ok');if(SYNC_URL)syncPull()};
addEventListener('online',()=>{if(SYNC_URL)syncPull()});syncDot();setInterval(syncDot,5000);
/* ---------- تراجع بعد الحذف ---------- */
var PEND_DEL={mv:new Set(),lv:new Set(),sv:new Set()},PEND_FN=[];
function undoable(label,restore,commit,kind,key){hap(25);PEND_DEL[kind].add(key);let done=false;const fin=()=>{if(done)return;done=true;PEND_DEL[kind].delete(key);commit()};
 const t=setTimeout(fin,5000);PEND_FN.push(fin);
 toast(label,'ok',{label:'↶ تراجع',fn:()=>{if(done)return;done=true;clearTimeout(t);PEND_DEL[kind].delete(key);restore();toast('↶ اترجعت')}})}
addEventListener('pagehide',()=>PEND_FN.forEach(f=>f()));document.addEventListener('visibilitychange',()=>{if(document.hidden)PEND_FN.forEach(f=>f())});
/* ================= جدول الأسبوع من الكليشات ================= */
var WK_DAYS=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var WK_COL=['FDE2E4','DCF2E3','E1ECFB','FFEFD2','ECE2F7','DDF3F5','F4F0D6'];
function clxData(){const c=cols(),a=approved||{};return {est:String(M.reqNo||'').trim(),branch:String(a[c.branch]||'').trim(),station:String(a[c.station]||'').trim(),region:String(M.district||'').trim(),consultant:cleanConsultant(M.consultant||''),desc:String(M.desc||'').trim(),date:M.date||'',time:M.time||'',coords:String(M.coords||'').trim(),link:String(M.link||'').trim(),notice:String(M.notice||'').trim(),phone:String(M.phone||'').trim()}}
/* المقايسة ممكن تتفحص على كذا يوم: كل يوم ليه سطر في الجدول (مفتاح لوحده)، والكليشة المفتوحة مربوطة بيوم واحد منهم */
var CLX={key:null};
function clxEntries(est){const k=eqKey(est);if(!k)return [];return (tickGet('clxBy',()=>{const m=new Map();wkItems().forEach(d=>{const q=eqKey(d.est);if(m.has(q))m.get(q).push(d);else m.set(q,[d])});return m}).get(k)||[]).slice().sort((a,b)=>((a.date||'9')+(a.time||'99')).localeCompare((b.date||'9')+(b.time||'99')))}
function clxCurKey(){const est=String(M.reqNo||'').trim();if(!est)return null;const E=clxEntries(est);if(CLX.key&&E.some(x=>x.key===CLX.key))return CLX.key;return E.length===1?E[0].key:null}
function clxNewKey(est){return 'clx|'+est+'|'+Date.now().toString(36)}
function clxSave(silent,mode){if(!approved)return;const d=clxData();if(!d.est)return;const E=clxEntries(d.est);
 let key=mode==='new'?null:clxCurKey();
 if(!key&&mode!=='new'){const same=E.find(x=>x.date&&x.date===d.date);if(same)key=same.key;else if(!E.length)key='clx|'+d.est}
 const isNew=!key;if(isNew)key=clxNewKey(d.est);
 svPut({key,kind:'clx',est:d.est,branch:d.branch,station:d.station,label:JSON.stringify(d)},d);CLX.key=key;clxSyncEst(d,key);try{clxStrip()}catch(e){}
 if(!silent)toast('📅 '+(isNew&&E.length?'اتضاف يوم فحص تاني للمقايسة':'اتضافت لجدول الأسبوع')+(d.date?' — '+WK_DAYS[new Date(d.date+'T00:00').getDay()]+' '+fmtDate(d.date):' (من غير تاريخ)'))}
/* المنطقة والاستشاري والمحطة والإحداثيات… بيانات للمقايسة كلها: لو اتعدّلت في يوم تتعدّل في كل أيام فحصها */
var CLX_EST=['region','consultant','branch','station','coords','link','notice','phone'];
function clxSyncEst(d,exceptKey){let n=0;clxEntries(d.est).forEach(x=>{if(x.key===exceptKey)return;const ch=CLX_EST.filter(f=>d[f]!==undefined&&String(d[f]||'')&&String(x[f]||'')!==String(d[f]||''));if(!ch.length)return;
 const y=Object.assign({},x);ch.forEach(f=>y[f]=d[f]);const key=y.key;delete y.key;delete y.ts;svPut({key,kind:'clx',est:y.est,branch:y.branch||'',station:y.station||'',label:JSON.stringify(y)},y);n++});return n}
/* ملف المقايسات اتغيّر (من الجهاز أو الدرايف): اللي جاي من الإكسيل في الجدول يتحدّث، واللي إنت عدّلته بإيدك يفضل زي ما هو */
function clxXlFields(a){const c=cols();return {region:String(a[c.region]||'').trim(),consultant:cleanConsultant(a[c.consultant]||''),branch:String(a[c.branch]||'').trim(),station:String(a[c.station]||'').trim(),coords:coClean(a[c.coord]),notice:String(a[c.notice]||'').trim()}}
function clxXlMap(rows){const m={},c=cols();(rows||[]).forEach(r=>{const k=eqKey(r[c.estimate]);if(!k)return;const x=clxXlFields(r),mt=isMeter(r[c.wtype]);m[k+'|'+norm(x.branch)]=x;if(!m[k]||m[k]._m&&!mt)m[k]=Object.defineProperty(Object.assign({},x),'_m',{value:mt})});return m}
function clxFromExcel(oldMap,force){let n=0;if(!dataRows||!dataRows.length)return 0;const nw=clxXlMap(dataRows),from=ymd(wkStartOf(new Date()));
 wkItems().forEach(x=>{const k=eqKey(x.est),kb=k+'|'+norm(x.branch),nv=nw[kb]||nw[k];if(!nv)return;if(!force&&x.date&&x.date<from)return;const ov=(oldMap||{})[kb]||(oldMap||{})[k];
  const eq=(f,p,q)=>String(p||'')===String(q||'')||(f==='coords'&&!!geoOf(p)&&geoOf(p)===geoOf(q)),ch=Object.keys(nv).filter(f=>nv[f]&&!eq(f,x[f],nv[f])&&(force||!x[f]||(ov&&eq(f,x[f],ov[f]))));if(!ch.length)return;
  const y=Object.assign({},x);ch.forEach(f=>y[f]=nv[f]);if(ch.includes('coords')&&(force||!x.link||(ov&&x.link===buildLink('',ov.coords))||(x.coords&&geoLink(x.link)===geoOf(x.coords))))y.link=buildLink('',nv.coords);
  const key=y.key;delete y.key;delete y.ts;svPut({key,kind:'clx',est:y.est,branch:y.branch||'',station:y.station||'',label:JSON.stringify(y)},y);n++});
 if(n){try{if(!$('wkModal').classList.contains('hidden'))wkRender()}catch(e){}}return n}
function clxNextDay(base){const d=base?new Date(base+'T00:00'):new Date();d.setDate(d.getDate()+1);while(d.getDay()===5)d.setDate(d.getDate()+1);return ymd(d)}
/* أيام المقايسة في الجدول (تحت أزرار الكليشة) */
function clxStrip(){const box=$('clxDays'),add=$('clxAddDay');if(!box)return;const est=approved?String(M.reqNo||'').trim():'';const E=est?clxEntries(est):[];
 box.replaceChildren();box.classList.toggle('hidden',!E.length);if(add)add.classList.toggle('hidden',!E.length);
 if(!E.length)return;const cur=clxCurKey();const t=document.createElement('span');t.textContent=E.length>1?'📅 المقايسة دي في الجدول '+E.length+' أيام — اختار اليوم اللي بتعدّل كليشته:':'📅 المقايسة دي في الجدول:';box.append(t);
 E.forEach(x=>{const b=document.createElement('button');b.type='button';b.className='ghost sm'+(x.key===cur?' on':'');
  b.textContent=x.date?WK_DAYS[new Date(x.date+'T00:00').getDay()]+' '+fmtDate(x.date)+(x.time?' · '+fmtTime(x.time):''):'من غير تاريخ';
  b.onclick=()=>{CLX.key=x.key;['date','time','desc'].forEach(k=>{M[k]=x[k]||'';EDITED[k]=!!x[k];const i=document.querySelector('#mfields .mf[data-k='+k+'] input');if(i)i.value=M[k]});paintMsg();toast('✎ بتعدّل كليشة يوم '+(x.date?fmtDate(x.date):'من غير تاريخ'))};box.append(b)})}
function clxParse(x){try{const d=JSON.parse(x.label||'{}');d.key=x.key;d.ts=x.ts||0;coPair(d);return d.est?d:null}catch(e){return null}}
var WK={start:null,remote:null};
try{const c=JSON.parse(localStorage.getItem('secpc:svcache')||'null');if(c&&Array.isArray(c.l)){WK.remote=c.l;svRemote=c.l;svRemoteAt=c.t||0}}catch(e){}
function wkStartOf(d){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+1)%7));return x} // الأسبوع من السبت
function ymd(d){const p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())}
function wkItems(){return tickGet('wk',wkItems0).slice()}
function wkItems0(){const m={};(WK.remote||[]).filter(x=>x.kind==='clx').forEach(x=>m[x.key]=x);Object.values(SVL).filter(x=>x.kind==='clx').forEach(x=>{if(!m[x.key]||(x.ts||0)>=(m[x.key].ts||0))m[x.key]=x});
 return Object.values(m).filter(x=>!PEND_DEL.sv.has(x.key)).map(clxParse).filter(Boolean)}
function wkRange(){const s=WK.start,e=new Date(s);e.setDate(e.getDate()+5);return [ymd(s),ymd(e)]} // السبت ← الخميس
function wkEndAll(){const e=new Date(WK.start);e.setDate(e.getDate()+6);return ymd(e)}
function wkRows(){const [a]=wkRange(),b=wkEndAll();return wkItems().filter(d=>d.date>=a&&d.date<=b).sort((x,y)=>(x.date+(x.time||'99')).localeCompare(y.date+(y.time||'99')))}
/* كل قطعة لوحدها عشان الموعد (AM/PM) ورقم المقايسة ما يتلخبطوش في الكلام العربي */
function wkBdi(c,t){const e=document.createElement('bdi');e.className=c;e.textContent=t;return e}
function wkRender(){const [a,b]=wkRange();$('wkTitle').textContent='من السبت '+fmtDate(a)+' إلى الخميس '+fmtDate(b);
 const box=$('wkList');box.replaceChildren();const rows=wkRows();let last='';
 rows.forEach(d=>{if(d.date!==last){last=d.date;const h=document.createElement('div');h.className='wk-day';h.dataset.d=d.date;const di=new Date(d.date+'T00:00').getDay();h.style.background='#'+WK_COL[di];h.textContent=WK_DAYS[di]+' — '+fmtDate(d.date);box.append(h)}
  const r=document.createElement('div');r.className='wk-row';r.title='افتح الكليشة';r.innerHTML='<b></b><span></span><span class="go">‹</span><button type="button" class="ghost sm wk-more" title="خيارات" aria-label="خيارات">⋯</button><button type="button" class="wk-dup hidden"></button><button type="button" class="wk-del hidden"></button>';r.onclick=()=>clxOpen(d);
  r.querySelector('.wk-more').onclick=ev=>{ev.stopPropagation();const u=locFor(d.est);popMenu(ev.currentTarget,[['افتح واتساب بالكليشة',()=>clxWa(d)],['⧉ كرّرها ليوم فحص تاني',()=>r.querySelector('.wk-dup').click()],xlRowOf(d.est,d.branch)&&['↻ هات المنطقة والبيانات من ملف المقايسات',()=>{const nv=clxXlFields(xlRowOf(d.est,d.branch));const y=Object.assign({},d,nv);if(nv.coords)y.link=buildLink('',nv.coords);svPut({key:d.key,kind:'clx',est:d.est,branch:y.branch||'',station:y.station||'',label:JSON.stringify((()=>{const z=Object.assign({},y);delete z.key;delete z.ts;return z})())},(()=>{const z=Object.assign({},y);delete z.key;delete z.ts;return z})());clxSyncEst(y,d.key);wkRender();toast('↻ اتحدّثت '+d.est+' من ملف المقايسات'+(nv.region?' — المنطقة: '+nv.region:''))}],u&&['📍 افتح موقع المحطة',()=>window.open(u,'_blank','noopener')],['✕ شيلها من الجدول',()=>r.querySelector('.wk-del').click(),'bad']].filter(Boolean))};
  {const c=document.createElement('button');c.type='button';c.className='ghost sm wk-copy';c.textContent='انسخ';c.title='انسخ الكليشة دي لوحدها';c.onclick=ev=>{ev.stopPropagation();clxCopy(d)};r.querySelector('.wk-more').before(c)}
  {const E=clxEntries(d.est);r.children[0].replaceChildren(wkBdi('wk-t',fmtTime(d.time)||'—'),(()=>{const w=document.createElement('span');w.className='wk-ec';w.append(wkBdi('wk-e',d.est),cdLine(d.est,d));return w})(),...(E.length>1?[wkBdi('wk-n','يوم '+(E.findIndex(x=>x.key===d.key)+1)+' من '+E.length)]:[]))}
  r.querySelector('.wk-dup').onclick=ev=>{ev.stopPropagation();const E=clxEntries(d.est);let nd=clxNextDay(d.date||ymd(new Date()));while(E.some(x=>x.date===nd))nd=clxNextDay(nd);
   const n=Object.assign({},d,{date:nd});delete n.key;delete n.ts;const key=clxNewKey(d.est);svPut({key,kind:'clx',est:n.est,branch:n.branch||'',station:n.station||'',label:JSON.stringify(n)},n);wkRender();
   toast('⧉ اتكررت '+d.est+' ليوم '+WK_DAYS[new Date(nd+'T00:00').getDay()]+' '+fmtDate(nd)+' — افتحها وغيّر اليوم أو الموعد لو عايز')};r.children[1].textContent=[d.station&&'محطة '+d.station,d.region,d.consultant].filter(Boolean).join(' · ')+(d.desc?' — '+d.desc:'');
  r.querySelector('.wk-del').onclick=ev=>{ev.stopPropagation();const loc=SVL[d.key];delete SVL[d.key];svStore();if(WK.remote)WK.remote=WK.remote.filter(z=>z.key!==d.key);wkRender();undoable('اتشالت '+d.est+' من الجدول',()=>{if(loc){SVL[d.key]=loc;svStore()}wkRender()},()=>qOp({type:'delform',key:d.key}),'sv',d.key)};box.append(r)});
 if(!rows.length){const other={};wkItems().filter(d=>d.date).forEach(d=>{const w=ymd(wkStartOf(new Date(d.date+'T00:00')));other[w]=(other[w]||0)+1});Object.keys(other).sort().forEach(w=>{const b=document.createElement('button');b.type='button';b.className='ghost sm';b.style.margin='4px';b.textContent='فيه '+other[w]+' كليشة في أسبوع '+fmtDate(w)+' ← اعرضه';b.onclick=()=>{WK.userSet=true;WK.start=new Date(w+'T00:00');wkRender()};box.append(b)})}
 if(!rows.length){const e=document.createElement('div');e.className='empty';e.textContent='مفيش كليشات في الأسبوع ده. الكليشة بتتضاف لوحدها لما تدوس «نسخ للواتساب» أو «فتح واتساب»، أو «＋ أضفها للجدول».';box.append(e)}
 const nodate=wkItems().filter(d=>!d.date);$('wkWarn').textContent=nodate.length?'⚠ فيه '+nodate.length+' كليشة من غير تاريخ فحص ('+nodate.map(d=>cdText(String(d.est))).slice(0,5).join('، ')+') — مش ظاهرين في أي أسبوع.':'';
 $('wkXlsx').disabled=$('wkPdf').disabled=!rows.length;$('wkCount').textContent=rows.length?rows.length+' مقايسة في '+new Set(rows.map(r=>r.date)).size+' يوم':''}
function xlRowOf(est,branch){if(!dataRows||!dataRows.length)return null;const c=cols(),I=xlIndex(c.estimate),k=eqKey(est);if(!k)return null;if(branch&&c.branch){const b=norm(branch),m=(I.all.get(k)||[]).find(r=>norm(r[c.branch])===b);if(m)return m}return I.key.get(k)||null}
function wkBest(){const cur=ymd(wkStartOf(new Date())),ws=[...new Set(wkItems().filter(d=>d.date).map(d=>ymd(wkStartOf(new Date(d.date+'T00:00')))))].sort();const up=ws.find(w=>w>=cur);const pick=up||ws[ws.length-1]||cur;return new Date(pick+'T00:00')}
async function wkOpen(){if(!WK.userSet)WK.start=wkBest();$('wkModal').classList.remove('hidden');try{wtStrip('wkModal')}catch(e){}wkRender();
 if(!SYNC_URL){$('wkSt').textContent='المزامنة مش مفعّلة — ظاهر كليشات الجهاز ده بس';return}
 const age=Date.now()-svRemoteAt;$('wkSt').textContent=svRemoteAt?'✔ آخر تحديث من الشيت '+(age<60000?'من أقل من دقيقة':'من '+Math.round(age/60000)+' دقيقة')+' · بيتحدّث…':'⏳ بيجيب الكليشات من الشيت…';
 if(age<20000){$('wkSt').textContent='✔ محدّث من كل الأجهزة';return}
 try{await svListGet()}catch(e){$('wkSt').textContent=svRemoteAt?'⚠ تعذر التحديث دلوقتي — ظاهر آخر نسخة من الشيت':'⚠ تعذر الاتصال — ظاهر اللي على الجهاز ده بس'}}
function xesc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
async function wkXlsx(){const rows=wkRows();if(!rows.length)return;progStart('جدول الأسبوع Excel');progSet(30,'بيرتّب الكليشات…');
 try{await libs;const [a,b]=wkRange();
 const H=['اليوم','التاريخ','موعد الفحص','رقم الأساس','رقم المقايسة','رقم المحطة','المنطقة','الأستشاري','وصف الفحص'],W=[12,13,12,13,14,12,16,16,42],L='ABCDEFGHI';
 const fills=WK_COL.map(c=>'<fill><patternFill patternType="solid"><fgColor rgb="FF'+c+'"/><bgColor indexed="64"/></patternFill></fill>').join('');
 const styles='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="14"/><color rgb="FF1F3A68"/><name val="Calibri"/></font></fonts>'
  +'<fills count="'+(3+WK_COL.length)+'"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1F3A68"/><bgColor indexed="64"/></patternFill></fill>'+fills+'</fills>'
  +'<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFB8C2D1"/></left><right style="thin"><color rgb="FFB8C2D1"/></right><top style="thin"><color rgb="FFB8C2D1"/></top><bottom style="thin"><color rgb="FFB8C2D1"/></bottom><diagonal/></border></borders>'
  +'<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="'+(3+2*WK_COL.length)+'"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
  +'<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'
  +'<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'
  +WK_COL.map((c,i)=>'<xf numFmtId="0" fontId="0" fillId="'+(3+i)+'" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="'+(3+i)+'" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" wrapText="1" readingOrder="2"/></xf>').join('')
  +'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
 const cell=(r,ci,v,s)=>'<c r="'+L[ci]+r+'" s="'+s+'" t="inlineStr"><is><t xml:space="preserve">'+xesc(v)+'</t></is></c>';
 let sd='<row r="1" ht="30" customHeight="1">'+cell(1,0,'الجدول الأسبوعي لاختبارات ما قبل التشغيل — من السبت '+fmtDateMsg(a)+' إلى الخميس '+fmtDateMsg(b),1)+'</row>';
 sd+='<row r="2" ht="26" customHeight="1">'+H.map((h,i)=>cell(2,i,h,2)).join('')+'</row>';
 const merges=['A1:I1'];let r=3,gStart=3,gDate=null;
 rows.forEach((d,k)=>{const di=new Date(d.date+'T00:00').getDay(),sc=3+2*di,sr=sc+1;
  const v=[WK_DAYS[di],fmtDateRaw(d.date),fmtTime(d.time),d.branch,d.est,d.station,d.region,d.consultant,d.desc];
  sd+='<row r="'+r+'" ht="22" customHeight="1">'+v.map((x,i)=>cell(r,i,x,i===8?sr:sc)).join('')+'</row>';
  if(gDate!==d.date){if(gDate&&r-1>gStart){merges.push('A'+gStart+':A'+(r-1),'B'+gStart+':B'+(r-1))}gDate=d.date;gStart=r}r++});
 if(r-1>gStart)merges.push('A'+gStart+':A'+(r-1),'B'+gStart+':B'+(r-1));
 const sheet='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:I'+(r-1)+'"/>'
  +'<sheetViews><sheetView workbookViewId="0"><pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="20"/>'
  +'<cols>'+W.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')+'</cols><sheetData>'+sd+'</sheetData>'
  +'<mergeCells count="'+merges.length+'">'+merges.map(m=>'<mergeCell ref="'+m+'"/>').join('')+'</mergeCells>'
  +'<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>';
 const z=new JSZip();
 z.file('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
 z.file('_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
 z.file('xl/workbook.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets><sheet name="جدول الأسبوع" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm.Print_Titles" localSheetId="0">\'جدول الأسبوع\'!$2:$2</definedName></definedNames></workbook>');
 z.file('xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
 z.file('xl/styles.xml',styles);z.file('xl/worksheets/sheet1.xml',sheet);
 progSet(80,'بيحفظ الملف…');const blob=await z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
 const fn='جدول-الأسبوع-'+fmtDateRaw(a)+'.xlsx';saveBlob(blob,fn);progEnd(true,'✔ اتحمّل '+fn);toast('✔ اتحمّل جدول الأسبوع ('+rows.length+' مقايسة)')}
 catch(e){console.error(e);progEnd(false,'⚠ '+(e.message||e))}}
$('wkPrev').onclick=()=>{WK.userSet=true;WK.start.setDate(WK.start.getDate()-7);wkRender()};$('wkNext').onclick=()=>{WK.userSet=true;WK.start.setDate(WK.start.getDate()+7);wkRender()};$('wkModal').addEventListener('click',e=>{if(e.target.id==='wkClose'||e.target.id==='wkModal')WK.userSet=false});

/* ===================== قوالب وصف الفحص ===================== */
var DTPL_K='secpc:desctpl',DTPL_DEF=['فحص محول وRMU وكابلات جهد متوسط','فحص محول وكابلات جهد متوسط','فحص RMU وكابلات جهد متوسط','فحص كابلات جهد متوسط','فحص محول','فحص لوحة توزيع جهد منخفض'];
/* القوالب بتتحفظ في الشيت (cfg|desctpl) فتظهر على كل الأجهزة، ونسخة على الجهاز للشغل من غير نت */
var DTPL_SV='cfg|desctpl';
function dtplEntry(){let a=SVL[DTPL_SV],b=null;try{b=(svRemote||[]).find(x=>x.key===DTPL_SV)||null}catch(e){}if(a&&b)return (a.ts||0)>=(b.ts||0)?a:b;return a||b}
function dtplLocal(){try{const a=JSON.parse(localStorage.getItem(DTPL_K)||'null');if(Array.isArray(a))return a}catch(e){}return null}
function dtplGet(){const e=dtplEntry();if(e){try{const a=JSON.parse(e.label||'null');if(Array.isArray(a))return a}catch(x){}}return dtplLocal()||DTPL_DEF.slice()}
function dtplSet(a){try{localStorage.setItem(DTPL_K,JSON.stringify(a))}catch(e){}svPut({key:DTPL_SV,kind:'cfg',est:'',branch:'',station:'',label:JSON.stringify(a)},a);dtplPaintAll()}
/* أول مزامنة: لو فيه قوالب معمولة على الجهاز ده ومفيش في الشيت، ارفعها */
function dtplMigrate(){if(dtplEntry())return;const l=dtplLocal();if(l)svPut({key:DTPL_SV,kind:'cfg',est:'',branch:'',station:'',label:JSON.stringify(l)},l)}
function dtplPaintAll(){document.querySelectorAll('.dtpl').forEach(d=>d._paint&&d._paint());const dl=$('dtplList');if(dl){dl.replaceChildren();dtplGet().forEach(t=>{const o=document.createElement('option');o.value=t;dl.append(o)})}}
/* صف القوالب تحت خانة الوصف: دوسة تحط القالب، ✕ تمسحه، ⭐ تحفظ الوصف المكتوب كقالب */
function dtplRow(inp){const d=document.createElement('div');d.className='dtpl';
 const put=t=>{inp.value=t;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.focus()};
 d._paint=()=>{d.replaceChildren();const L=dtplGet();
  L.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='dt';b.title='حطّ الوصف ده';b.append(t);const x=document.createElement('i');x.textContent='✕';x.title='امسح القالب';
   x.onclick=e=>{e.stopPropagation();const a=dtplGet();const j=a.indexOf(t);if(j<0)return;a.splice(j,1);dtplSet(a);toast('اتمسح القالب','ok',{label:'↶ تراجع',fn:()=>{const z=dtplGet();z.splice(Math.min(j,z.length),0,t);dtplSet(z)}})};
   b.append(x);b.onclick=()=>put(t);d.append(b)});
  const ad=document.createElement('button');ad.type='button';ad.className='dt add';ad.textContent='⭐ احفظ الوصف المكتوب كقالب';
  ad.onclick=()=>{const v=String(inp.value||'').trim();if(!v){toast('اكتب الوصف الأول','bad');inp.focus();return}const a=dtplGet();if(a.includes(v)){toast('القالب ده موجود');return}a.unshift(v);dtplSet(a);toast('⭐ اتحفظ كقالب')};d.append(ad)};
 d._paint();return d}
(function(){const dl=document.createElement('datalist');dl.id='dtplList';document.body.append(dl);dtplPaintAll()})();

/* ===================== كليشات لكذا مقايسة مرة واحدة ===================== */
/* المصادر: شيت المقايسات المرفوع + سجل الأصول MV */
function bcCands(){const out=[],seen=new Set(),add=(o)=>{if(!o.est||seen.has(o.est))return;seen.add(o.est);out.push(o)};
 if(dataRows&&dataRows.length){const c=cols();dataRows.forEach(r=>xlRowOf(r[c.estimate])===r&&add({est:String(r[c.estimate]||'').trim(),branch:String(r[c.branch]||'').trim(),station:String(r[c.station]||'').trim(),region:String(r[c.region]||'').trim(),consultant:cleanConsultant(r[c.consultant]||''),coords:coClean(r[c.coord]),link:buildLink(r[c.loc],r[c.coord]),notice:String(r[c.notice]||'').trim(),src:'xmv'}))}
 if(typeof lvRows!=='undefined'&&lvRows.length)lvRows.forEach(r=>{const x=lvInfo(r);add({est:x.est,branch:x.branch,station:x.station,region:x.region,consultant:cleanConsultant(x.consultant||''),coords:x.coords,link:'',notice:'',wtype:x.wtype,src:'xlv'})});
 Object.values(LOG).forEach(l=>add({est:String(l.est||'').trim(),branch:String(l.branch||'').trim(),station:String(l.station||'').trim(),region:String(l.region||'').trim(),consultant:cleanConsultant(l.consultant||''),coords:String(l.coords||'').trim(),link:'',notice:'',src:'rmv'}));
 Object.values(LVREG).forEach(l=>add({est:String(l.est||'').trim(),branch:String(l.branch||'').trim(),station:String(l.station||'').trim(),region:String(l.region||'').trim(),consultant:cleanConsultant(l.consultant||''),coords:String(l.coords||'').trim(),link:'',notice:'',src:'rlv'}));
 return out}
var BC_SRC={xmv:'إكسيل MV',xlv:'إكسيل LV',rmv:'سجل MV',rlv:'سجل LV'};
function bcExisting(est){const E=clxEntries(est);return E.length?E[E.length-1]:null}
function bcNextWorkDay(){const d=new Date();d.setDate(d.getDate()+1);while(d.getDay()===5)d.setDate(d.getDate()+1);return ymd(d)}
function bcOpen(){const old=$('bcModal');if(old)old.remove();
 const m=document.createElement('div');m.className='svmodal';m.id='bcModal';
 m.innerHTML='<div class="svbox bcbox"><div class="svhead"><h2>🗓 تجهيز الأسبوع</h2><button class="ghost sm" type="button" data-x>✕</button></div>'
  +'<p class="mnote">اختار مقايسات الأسبوع، وحدّد لكل واحدة اليوم والموعد والمعدات. الكليشات والنماذج المبدئية بيتجهزوا مع بعض، والوصف بيتكتب لوحده من المعدات.</p>'
  +'<div class="bcdef"><label>التاريخ<input type="date" data-d="date"></label><label>الموعد<input type="time" data-d="time"></label><label class="full">وصف الفحص<input type="text" data-d="desc" list="dtplList" placeholder="اختار قالب أو اكتب"></label><button type="button" class="ghost sm" data-apply>طبّق على الكل</button></div>'
  +'<div class="bcsrc"><span>المصدر:</span><div class="bcchips"></div><button type="button" class="ghost sm" data-upb title="ارفع ملف إكسيل المقايسات MV">📂 ارفع ملف المقايسات</button><input type="file" accept=".xlsx,.xls,.csv" hidden data-up></div>'
  +'<div class="bcsrch"><input type="search" placeholder="مقايسة / كود الفرع / محطة / حي" data-q><span class="mnote" data-n></span></div>'
  +'<div class="bccand"></div><div class="bcsel"><h3></h3><div class="bclist"></div></div>'
  +'<div class="bcfoot"><span class="mnote" data-st></span><div class="btns"><button type="button" class="ghost" data-x>إلغاء</button><button type="button" data-save>جهّز الأسبوع</button></div></div></div>';
 document.body.append(m);
 const Q=s=>m.querySelector(s),SEL=new Map(),def={date:bcNextWorkDay(),time:'',desc:''};let cands=bcCands(),SRC='all';
 Q('[data-d=date]').value=def.date;
 const defDesc=Q('[data-d=desc]');Q('.bcdef').append(Object.assign(dtplRow(defDesc),{}));
 ['date','time','desc'].forEach(k=>Q('[data-d='+k+']').addEventListener('input',e=>{def[k]=e.target.value}));
 const close=()=>{m.remove();window.bcRefresh=null},ask=()=>{if(!SEL.size||confirm('المقايسات اللي اخترتها لسه ما اتحفظتش. تقفل من غير حفظ؟'))close()};m.querySelectorAll('[data-x]').forEach(b=>b.onclick=ask);m.addEventListener('click',e=>{if(e.target===m)ask()});
 function rowEl(c){const r=document.createElement('div');r.className='bcrow';const v=SEL.get(c.est);
  r.innerHTML='<div class="bcest"><b></b><small></small></div><label>التاريخ<input type="date" data-k="date"></label><label>الموعد<input type="time" data-k="time"></label><label class="bcdesc">وصف الفحص<input type="text" data-k="desc" list="dtplList"></label><button type="button" class="ghost sm" title="شيلها">✕</button>';
  r.querySelector('b').append(c.est,cdLine(c.est,c));r.querySelector('small').textContent=[c.station&&'محطة '+c.station,c.region].filter(Boolean).join(' · ')+(v.had?' · ✎ ليها كليشة قبل كده':'');
  ['date','time','desc'].forEach(k=>{const i=r.querySelector('[data-k='+k+']');i.value=v[k]||'';i.addEventListener('input',()=>{v[k]=i.value;if(k==='desc')v.auto=!i.value.trim()})});
  r.append(wpEqRow(v,()=>{if(v.auto){v.desc=wpDesc(v.q);r.querySelector('[data-k=desc]').value=v.desc}if(v.fdPaint)v.fdPaint();sum()}),wpInfoRow(v,m,()=>{if(v.fdPaint)v.fdPaint();sum()}),fdRow(v));
  r.querySelector('button').onclick=()=>{SEL.delete(c.est);paint()};return r}
 function paintSel(){const L=Q('.bclist');L.replaceChildren();Q('.bcsel h3').textContent=SEL.size?'المقايسات المختارة ('+SEL.size+')':'';
  if(!SEL.size){const e=document.createElement('div');e.className='bcempty';e.textContent='لسه مختارتش مقايسات — علّم عليها من القايمة اللي فوق.';L.append(e)}
  SEL.forEach(v=>L.append(rowEl(v.c)));sum()}
 function sum(){let n=0;SEL.forEach(v=>n+=wpTotal(v.q));const b=Q('[data-save]');b.disabled=!SEL.size||[...SEL.values()].some(v=>v.load);b.textContent=SEL.size?'جهّز الأسبوع: '+wpM(SEL.size)+(n?' و'+wpN(n):''):'جهّز الأسبوع'}
 function paintCand(){const q=norm(Q('[data-q]').value||''),box=Q('.bccand');box.replaceChildren();
  if(!cands.length){const e=document.createElement('div');e.className='bcempty';e.textContent='مفيش مقايسات — ارفع ملف إكسيل المقايسات من زرار «📂 ارفع ملف المقايسات».';box.append(e);Q('[data-n]').textContent='';return}
  const f=cands.filter(c=>(SRC==='all'||c.src===SRC)&&(!q||norm([c.est,c.branch,c.station,c.region,c.consultant].join(' ')).includes(q)));const w8=c=>{const r=/^x/.test(c.src)&&xlRowOf(c.est,c.branch);return r?r[cols().wtype]:c.wtype||''},show=last801(f,w8).slice(0,150);
  show.forEach(c=>{const l=document.createElement('label');const cb=document.createElement('input');cb.type='checkbox';cb.checked=SEL.has(c.est);
   const b=document.createElement('b');b.append(c.est,cdLine(c.est,c));const sp=document.createElement('span');sp.textContent=[q&&wtOf(c.est),c.station&&'محطة '+c.station,c.region,c.consultant].filter(Boolean).join(' · ');
   const ex=bcExisting(c.est),em=document.createElement('em');em.textContent=(ex&&ex.date?'📅 '+fmtDate(ex.date)+' · ':'')+BC_SRC[c.src];
   cb.onchange=()=>{if(cb.checked){const e=bcExisting(c.est);const up=!!e&&(!e.date||e.date>=ymd(new Date())),v={c,had:!!e,date:up?e.date||def.date:def.date||'',time:up&&e.time||def.time||(e&&e.time)||'',desc:up&&e.desc||def.desc||(e&&e.desc)||'',ekey:up?e.key:null,q:{},load:true,info:wpInfo(c,e)};v.auto=!v.desc;SEL.set(c.est,v);
     wpExisting(c).then(x=>{v.q=x.q;v.err=x.err}).catch(()=>{v.err=true}).then(()=>{v.load=false;if(v.auto)v.desc=wpDesc(v.q);if(SEL.get(c.est)===v&&document.body.contains(m))paintSel()})}else SEL.delete(c.est);paintSel()};
   l.append(cb,b,sp,em);mark801(l,w8(c),sp);box.append(l)});
  Q('[data-n]').textContent=f.length>show.length?'ظاهر '+show.length+' من '+f.length+' — دقّق البحث':f.length+' مقايسة'}
 function paintSrc(){const box=Q('.bcchips');box.replaceChildren();const n={all:cands.length};cands.forEach(c=>n[c.src]=(n[c.src]||0)+1);
  if(SRC!=='all'&&!n[SRC])SRC='all';
  [['all','الكل']].concat(Object.entries(BC_SRC)).forEach(([k,t])=>{if(k!=='all'&&!n[k])return;const b=document.createElement('button');b.type='button';b.className='ghost sm'+(SRC===k?' on':'');b.textContent=t+' ('+(n[k]||0)+')';b.onclick=()=>{SRC=k;paintSrc();paintCand()};box.append(b)})}
 function paint(){paintSrc();paintCand();paintSel()}
 window.bcRefresh=()=>{if(!document.body.contains(m))return;cands=bcCands();if(dataRows.length&&SRC==='all')SRC='xmv';paintSrc();paintCand()};
 Q('[data-upb]').onclick=()=>Q('[data-up]').click();
 Q('[data-up]').onchange=e=>{const f=e.target.files[0];if(f){Q('[data-n]').textContent='⏳ بيقرا الملف…';readFile(f)}e.target.value=''};
 if(dataRows.length)SRC='xmv';
 Q('[data-q]').addEventListener('input',paintCand);
 Q('[data-apply]').onclick=()=>{if(!SEL.size){toast('اختار مقايسات الأول','bad');return}SEL.forEach(v=>{['date','time','desc'].forEach(k=>{if(def[k]){v[k]=def[k];if(k==='desc')v.auto=false}})});paintSel();toast('✔ اتطبّق على '+SEL.size+' مقايسة')};
 Q('[data-save]').onclick=async()=>{const g=mgLoad(),miss=[],made=[];let n=0;const sb=Q('[data-save]');sb.disabled=true;sb.textContent='بيجهّز…';if(FD.h&&FD.auto)fdPerm(true);
  SEL.forEach(v=>{const c=v.c;if(!v.date)miss.push(c.est);
   const d={est:c.est,branch:v.info.branch,station:v.info.station,region:v.info.region,consultant:v.info.consultant,desc:String(v.desc||'').trim(),date:v.date||'',time:v.time||'',
    coords:v.info.coords,link:v.info.link,notice:v.info.notice,phone:v.info.phone||''};v.d=d;
   if(!d.link&&d.coords)d.link=buildLink('',d.coords);
   const E=clxEntries(d.est),same=E.find(x=>x.date&&x.date===d.date),key=same?same.key:v.ekey&&E.some(x=>x.key===v.ekey)?v.ekey:E.length?clxNewKey(d.est)+n:'clx|'+d.est;
   svPut({key,kind:'clx',est:d.est,branch:d.branch,station:d.station,label:JSON.stringify(d)},d);made.push(Object.assign({key},d));clxSyncEst(d,key);n++});
  const bad=[];for(const v of SEL.values()){let r;try{r=v.err?{err:true}:await wpSaveForms(v.c,v.q,v.d)}catch(e){r={err:true};if(window.logErr)logErr('week-prep: '+e.message)}if(r.err)bad.push(v.c.est)}
  if(bad.length)toast('⚠ الكليشات اتحفظت، بس نماذج '+bad.join('، ')+' ما اتحفظتش','bad');
  close();window.bcRefresh=null;toast('📅 اتحفظت '+n+' كليشة في جدول الأسبوع'+(miss.length?' — '+miss.length+' من غير تاريخ':''));
  await fdAfter([...SEL.values()]);
  const first=[...SEL.values()].map(v=>v.date).filter(Boolean).sort()[0];if(first){WK.userSet=true;WK.start=wkStartOf(new Date(first+'T00:00'))}
  if($('wkModal').classList.contains('hidden'))wkOpen();else wkRender();wpOpen(made)};
 paint();setTimeout(()=>Q('[data-q]').focus(),60)}
$('bcOpenWk').onclick=bcOpen;
/* ===================== رأس المقايسة الكبير ===================== */
function heroPaint(el,o){el.replaceChildren();
 const id=document.createElement('div');id.className='eh-id';const b=document.createElement('b');b.className='eh-est'+(o.est?'':' none');b.textContent=o.est||(o.empty||'بدون رقم مقايسة');
 const br=document.createElement('span');br.className='eh-br';br.textContent=String(o.branch||'').trim()||'—';id.append(b,br);
 const inf=document.createElement('div');inf.className='eh-info';const l1=document.createElement('div');l1.className='eh-l1';
 if(o.tag){const t=document.createElement('span');t.className='eh-tag'+(o.lv?' lv':'');t.textContent=(o.lv?'LV · ':'MV · ')+o.tag;l1.append(t)}
 if(o.est){const mp=pipeMini(o.est);if(mp)l1.append(mp)}
 const sub=document.createElement('div');sub.className='eh-sub';
 const parts=[o.station&&'محطة '+o.station,o.region,o.consultant&&cleanConsultant(o.consultant),o.extra].map(x=>String(x||'').trim()).filter(Boolean);
 parts.forEach((x,i)=>{if(i){const d=document.createElement('i');d.textContent='•';sub.append(d)}sub.append(x)});if(!parts.length)sub.textContent='—';
 inf.append(sub);if(l1.childNodes.length)inf.prepend(l1);el.append(id,inf)}
function edHeroPaint(cardId){const c=$(cardId);if(!c)return;let h=c.querySelector(':scope > .edhero');
 if(!h){h=document.createElement('div');h.className='edhero';h.innerHTML='<div class="esthero"></div>';const t=c.querySelector(':scope > h2');if(t)t.before(h);else c.prepend(h);

  c.addEventListener('input',()=>{if(h._raf)return;h._raf=requestAnimationFrame(()=>{h._raf=0;edHeroPaint(cardId)})});c.addEventListener('change',()=>edHeroPaint(cardId))}
 {const x=c.querySelector(':scope > .edclose');if(x)h.append(x)} /* زرار القفل يفضل ظاهر مع الرأس */
 const lv=cardId==='lvrEd',E=lv?LVE:ED;if(!E||!E.rec)return;const r=E.rec;
 heroPaint(h.querySelector('.esthero'),{est:String(r.est||'').trim(),lv,branch:r.branch,station:r.station,region:r.region,consultant:r.consultant,empty:'مقايسة جديدة',tag:(E.mode==='add'?'إضافة للسجل':'السجل')})}

/* ===================== مسار المقايسة ===================== */
/* المراحل: كليشة ← فحص ← نماذج ← سجل ← توقيع الاستشاري ← الانتهاء
   الحالة بتتحسب من البيانات الموجودة (الكليشات، النماذج المحفوظة، السجلات)، والفحص/النماذج/الكليشة تقدر تعلّمهم بإيدك */
var PIPE_ST=[['clx','💬','الكليشة'],['forms','📋','النماذج'],['reg','📒','السجل'],['test','🧪','الفحص'],['sig','✍','التوقيعات'],['email','📧','إيميل الاعتماد'],['done','🏁','الانتهاء']];
var PIPE_WAIT={clx:'مستني الكليشة',forms:'مستني النماذج',reg:'مستني التسجيل في السجل',test:'مستني الفحص',sig:'مستني التوقيعات',email:'مستني إيميل الاعتماد',done:'مستني الانتهاء'};
var PIPE_MAN={clx:1,forms:1,test:1};
function svAll(){const m={};(svRemote||[]).forEach(x=>m[x.key]=x);Object.values(SVL).forEach(x=>{if(!m[x.key]||(x.ts||0)>=(m[x.key].ts||0))m[x.key]=x});return Object.values(m).filter(x=>!PEND_DEL.sv.has(x.key))}
function pipeMap(){return tickGet('pipe',pipeMap0)}
function pipeMap0(){const all=svAll(),M={};
 const get=est=>{const k=eqKey(est);if(!k)return null;return M[k]||(M[k]={k,est:String(est).trim(),lv:false,branch:'',station:'',region:'',consultant:'',clx:null,forms:0,reg:null,regLv:false,mk:{}})};
 const fill=(o,x)=>['branch','station','region','consultant'].forEach(f=>{if(!o[f]&&x&&x[f])o[f]=String(x[f]).trim()});
 all.forEach(x=>{if(x.kind==='clx'){const d=clxParse(x);const o=d&&get(d.est);if(!o)return;if(!o.clx||(d.ts||0)>(o.clx.ts||0))o.clx=d;fill(o,d)}
  else if(x.kind==='main'||x.kind==='lv'){const o=get(x.est);if(!o)return;o.forms++;if(x.kind==='lv')o.lv=true;fill(o,x)}
  else if(x.kind==='pipe'){const o=get(x.est);if(!o)return;try{o.mk=JSON.parse(x.label||'{}')||{}}catch(e){}}});
 Object.values(LOG).forEach(l=>{const o=get(l.est);if(!o)return;o.reg=l;fill(o,l)});
 Object.values(LVREG).forEach(l=>{const o=get(l.est);if(!o)return;if(!o.reg){o.reg=l;o.regLv=true}o.lv=true;fill(o,l)});
 Object.values(M).forEach(o=>{if(!o.clx&&!o.reg&&!o.forms)delete M[o.k]});
 return M}
function pipeEval(o){const r=o.reg,today=ymd(new Date());let st=null;if(r)st=o.regLv?lvrStatus(r):recStatus(r);
 const raw={clx:!!o.clx||!!o.mk.clx,
  forms:!!o.mk.forms||o.forms>0,
  reg:!!r,
  test:!!o.mk.test||!!(st&&st.req.length&&!(o.regLv?st.un:st.untested).length),
  sig:!!(r&&(o.regLv?(r.consSig==='OK'&&r.assetSig==='OK'):(r.sigC==='OK'&&r.stampC==='OK'&&r.sigA==='OK'))),
  email:!!(r&&r.email==='OK'),
  done:!!(r&&(o.regLv?isDoneLV(r):isDoneMV(r)))};
 const keys=PIPE_ST.map(x=>x[0]),done={},man={};let later=false;
 for(let i=keys.length-1;i>=0;i--){const k=keys[i];done[k]=raw[k]||later;if(raw[k])later=true;man[k]=!!o.mk[k]&&!(k==='clx'?o.clx:k==='forms'?o.forms:false)}
 /* السجل بيقول إن فيه معدات لسه ما اتختبرتش ← الفحص مش خلصان حتى لو المراحل اللي بعده متعلّمة */
 if(st&&st.req.length&&(o.regLv?st.un:st.untested).length&&!o.mk.test)done.test=false;
 const cur=keys.find(k=>!done[k])||null;
 const tdate=(o.clx&&o.clx.date)||(r&&!o.regLv&&r.date)||'',age=tdate?tdAgeDays(tdate):null;
 return Object.assign(o,{done,raw,man,cur,idx:cur?keys.indexOf(cur):keys.length,tdate,age})}
function pipeFor(est){const k=eqKey(est);if(!k)return null;const o=pipeMap()[k];return o?pipeEval(o):null}
function pipeMark(est,k,on){const cur=svAll().find(x=>x.key==='pipe|'+est);let m={};try{m=cur?JSON.parse(cur.label||'{}')||{}:{}}catch(e){}
 if(on)m[k]=ymd(new Date());else delete m[k];svPut({key:'pipe|'+est,kind:'pipe',est,branch:'',station:'',label:JSON.stringify(m)},m);try{cbPaint()}catch(e){}}
/* النقط الصغيرة جنب رقم المقايسة */
function pipeMini(est){const o=pipeFor(est);const b=document.createElement('button');b.type='button';b.className='mpipe';b.title='مسار المقايسة';
 const keys=PIPE_ST.map(x=>x[0]);
 keys.forEach(k=>{const d=document.createElement('s');if(o&&o.done[k])d.className='d';else if(o?o.cur===k:k==='clx')d.className='c';b.append(d)});
 const lbl=o&&!o.cur?'✔ خلصت كل المراحل':PIPE_WAIT[o?o.cur:'clx'];if(o&&!o.cur)b.classList.add('fin');b.title='مسار المقايسة: '+lbl+' — اضغط للتفاصيل';b.setAttribute('aria-label',b.title);
 b.onclick=e=>{e.stopPropagation();vwGo('file',{est})};return b}

var PP={f:'open',q:'',n:60};
function ppOpen(o){o=o||{};PP.q=o.q||'';PP.f=o.f||(o.q?'all':'open');PP.n=60;PP.hl=o.q?eqKey(o.q):'';
 let m=$('ppModal');if(!m){m=document.createElement('div');m.className='svmodal hidden';m.id='ppModal';
  m.innerHTML='<div class="svbox ppbox"><div class="svhead"><h2>📅 شغلي</h2><button class="ghost sm" type="button" data-x>✕</button></div>'
   +'<details class="pphelp"><summary>المراحل بتتحسب إزاي؟</summary><p class="mnote">لوحدها من الكليشات والنماذج المحفوظة والمتصدّرة وخانات السجل. الفحص بيخلص لما كل المعدات المطلوبة تتعلّم «تم الاختبار». اضغط على أي مقايسة تفتح مراحلها، والكليشة والنماذج والفحص تقدر تعلّمهم بإيدك.</p></details>'
   +'<div class="ppfilt"></div><input type="search" class="ppq" placeholder="مقايسة / كود الفرع / محطة / استشاري"><div class="pplist"></div></div>';
  document.body.append(m);const close=()=>m.classList.add('hidden');m.querySelector('[data-x]').onclick=close;m.addEventListener('click',e=>{if(e.target===m)close()});
  m.querySelector('.ppq').addEventListener('input',e=>{PP.q=e.target.value;PP.n=60;ppRender()})}
 m.querySelector('.ppq').value=PP.q;m.classList.remove('hidden');wtStrip('ppModal');ppRender();m.querySelector('.svbox').scrollTop=0}
function ppClose(){const m=$('ppModal');if(m)m.classList.add('hidden')}
function ppList(){return Object.values(pipeMap()).map(pipeEval)}
function ppRender(){const m=$('ppModal');if(!m||m.classList.contains('hidden'))return;const all=ppList(),F=m.querySelector('.ppfilt'),L=m.querySelector('.pplist');
 const cnt={all:all.length,open:all.filter(o=>o.cur).length,fin:all.filter(o=>!o.cur).length};all.forEach(o=>{if(o.cur)cnt[o.cur]=(cnt[o.cur]||0)+1});
 F.replaceChildren();[['open','⏳ الشغالة'],...PIPE_ST.map(([k,ic])=>[k,ic+' '+PIPE_WAIT[k].replace('مستني ','')]),['fin','✔ خلصت'],['all','الكل']].forEach(([k,t])=>{
  if(!['open','all','fin'].includes(k)&&!cnt[k])return;const b=document.createElement('button');b.type='button';b.className='ghost sm'+(PP.f===k?' on':'');b.textContent=t+' ('+(cnt[k]||0)+')';
  b.onclick=()=>{PP.f=k;PP.n=60;ppRender()};F.append(b)});
 const q=norm(PP.q||'');let L2=all.filter(o=>(PP.f==='all'||(PP.f==='open'&&o.cur)||(PP.f==='fin'&&!o.cur)||o.cur===PP.f)&&(!q||norm([o.est,o.branch,o.station,o.region,o.consultant].join(' ')).includes(q)));
 L2.sort((a,b)=>(PP.hl&&(a.k===PP.hl)?-1:0)-(PP.hl&&(b.k===PP.hl)?-1:0)||(a.cur?0:1)-(b.cur?0:1)||(b.age==null?-1e9:b.age)-(a.age==null?-1e9:a.age)||a.idx-b.idx);
 L.replaceChildren();if(!L2.length){const e=document.createElement('div');e.className='ppmore';e.textContent=all.length?'مفيش مقايسات في الفلتر ده':'لسه مفيش مقايسات — اعمل كليشات أو احفظ نماذج أو سجّل مقايسات وهتظهر هنا.';L.append(e);return}
 L.append(ppHead());L2.slice(0,PP.n).forEach(o=>L.append(ppRow(o)));
 if(L2.length>PP.n){const b=document.createElement('button');b.type='button';b.className='ghost';b.textContent='اعرض كمان ('+(L2.length-PP.n)+')';b.onclick=()=>{PP.n+=60;ppRender()};L.append(b)}}
function ppRefresh(){ppRender();const td=$('tdModal');if(td&&!td.classList.contains('hidden'))tdRender();const g=$('gsModal');if(g&&!g.classList.contains('hidden'))gsRender()}
function ppRow(o){const r=document.createElement('div');r.className='pprow'+(PP.hl&&o.k===PP.hl?' hl':'');
 const h=document.createElement('div');h.className='pp-h';const b=document.createElement('b');b.textContent=o.est;h.append(b);const cdx=cdLine(o.est,o);
 if(o.lv){const t=document.createElement('span');t.className='eh-tag';t.textContent='LV';h.append(t)}
 h.append(cdx);const sm=document.createElement('small');const gq=$('gsModal'),sq=(gq&&!gq.classList.contains('hidden')&&norm($('gsQ').value))||norm(PP.q||'');sm.textContent=[sq&&wtOf(o.est,o.reg),o.station&&'محطة '+o.station,o.region,o.consultant&&cleanConsultant(o.consultant)].filter(Boolean).join(' · ')||'—';h.append(sm);
 {const ne=noteEl(o.reg&&o.reg.note);if(ne)h.append(ne)}
 const st=document.createElement('div');st.className='ppsteps';
 PIPE_ST.forEach(([k,ic,lb])=>{const d=document.createElement('button');d.type='button';d.className='ppst'+(o.done[k]?' d':o.cur===k?' c':'')+(o.man[k]?' m':'');
  const i=document.createElement('i');i.textContent=ic;const e=document.createElement('em');e.textContent=lb;d.append(i,e);
  const auto=o.raw[k]&&!o.man[k];
  if(PIPE_MAN[k]&&!auto&&!(o.done[k]&&!o.raw[k])){d.classList.add('tg');d.title=o.done[k]?'اضغط تشيل العلامة':'اضغط تعلّمها إنها خلصت';
   d.onclick=()=>{const on=!o.done[k];pipeMark(o.est,k,on);ppRefresh();toast(on?'✔ اتعلّمت: '+lb+' — '+o.est:'اتشالت العلامة','ok',{label:'↶ تراجع',fn:()=>{pipeMark(o.est,k,!on);ppRefresh()}})}}
  else d.title=lb+(o.done[k]?' ✔':'');
  st.append(d)});
 const f=document.createElement('div');f.className='pp-f';const w=document.createElement('span');
 if(!o.cur){w.className='ppwait ok';w.textContent='✔ خلصت كل المراحل'}
 else{w.className='ppwait'+(o.age!=null&&o.age>7&&o.idx>=1?' r':'');w.textContent=PIPE_WAIT[o.cur];
  const sm2=document.createElement('small');if(o.tdate){sm2.textContent=o.age==null?'':o.age<0?'الفحص يوم '+fmtDate(o.tdate):o.age===0?'الفحص النهارده':'الفحص من '+o.age+' يوم'}w.append(sm2)}
 const a=document.createElement('span');a.className='ppacts';const btn=(t,fn,cls)=>{const x=document.createElement('button');x.type='button';x.className='sm '+(cls||'ghost');x.textContent=t;x.onclick=()=>{const g=$('gsModal');if(g&&!g.classList.contains('hidden')&&!/^✔/.test(t))g.classList.add('hidden');fn()};a.append(x)};
 if(o.cur==='clx')btn('✔ اتبعتت',()=>{pipeMark(o.est,'clx',true);ppRefresh()});
 if(o.cur==='test')btn('✔ اتعمل الفحص',()=>{pipeMark(o.est,'test',true);ppRefresh();toast('✔ الفحص اتعمل — '+o.est,'ok',{label:'↶ تراجع',fn:()=>{pipeMark(o.est,'test',false);ppRefresh()}})},'');
 if(o.cur==='forms')btn('✔ النماذج خلصت',()=>{pipeMark(o.est,'forms',true);ppRefresh();toast('✔ النماذج خلصت — '+o.est,'ok',{label:'↶ تراجع',fn:()=>{pipeMark(o.est,'forms',false);ppRefresh()}})},'');
 if(o.clx)btn('💬 الكليشة',()=>{ppClose();edModal('edcard',false);edModal('lvrEd',false);clxOpen(o.clx)});
 if(o.reg)btn('📒 السجل',()=>{if(!splitOn())ppClose();if(o.regLv){setTab('lv');const t=document.querySelector('[data-lvt=reg]');if(t)t.click();lvrOpen(o.reg,'edit')}else{setTab('log');openEditor(o.reg,'edit')}});
 else btn('＋ للسجل',()=>{if(!splitOn())ppClose();const x={est:o.est,branch:o.branch,station:o.station,region:o.region,consultant:o.consultant};
  if(o.lv){setTab('lv');const t=document.querySelector('[data-lvt=reg]');if(t)t.click();lvrNew(x);edModal('lvrEd',true)}else{setTab('log');ED={mode:'add',rec:recNew(x),orig:null};renderEditor();edModal('edcard',true)}},o.cur==='reg'?'':'ghost');
 f.append(w,a);r.append(h,st,f);return r}
/* قايمة «المزيد» في الكليشة: تتقفل بعد أي اختيار أو دوسة برّه */
(function(){const d=$('mMore');if(!d)return;d.querySelectorAll('.mmenu button').forEach(b=>b.addEventListener('click',()=>{d.open=false}));
 document.addEventListener('click',e=>{if(d.open&&!d.contains(e.target))d.open=false})})();
/* قايمة صغيرة بتظهر جنب الزرار */
function popMenu(anchor,items){document.querySelectorAll('.popmenu').forEach(x=>x.remove());const m=document.createElement('div');m.className='popmenu';
 items.forEach(([t,fn,cls])=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(cls)b.className=cls;b.onclick=e=>{e.stopPropagation();m.remove();fn()};m.append(b)});
 document.body.append(m);const r=anchor.getBoundingClientRect(),w=m.offsetWidth,h=m.offsetHeight;let left=Math.min(Math.max(8,r.left),innerWidth-w-8),top=r.bottom+4;if(top+h>innerHeight-8)top=Math.max(8,r.top-h-4);m.style.left=left+'px';m.style.top=top+'px';
 const off=e=>{if(!m.contains(e.target)){m.remove();document.removeEventListener('pointerdown',off,true);removeEventListener('scroll',sc,true)}},sc=()=>{m.remove();document.removeEventListener('pointerdown',off,true);removeEventListener('scroll',sc,true)};
 setTimeout(()=>{document.addEventListener('pointerdown',off,true);addEventListener('scroll',sc,true)},0);return m}
/* أقسام الإعدادات: بتفتكر اللي كان مفتوح (أول مرة: «الشغل» بس مفتوح) */
(function(){let st={work:1};try{st=JSON.parse(localStorage.getItem('secpc:setgrp')||'null')||st}catch(e){}
 document.querySelectorAll('#setModal .setgrp').forEach(d=>{d.open=!!st[d.dataset.g];d.addEventListener('toggle',()=>{st[d.dataset.g]=d.open?1:0;try{localStorage.setItem('secpc:setgrp',JSON.stringify(st))}catch(e){}})})})();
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

/* ===================== صفحة النهارده ===================== */
const AR_DAYS=['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'];
function tdDayLbl(iso){const d=new Date(iso+'T00:00');return AR_DAYS[d.getDay()]+' '+fmtDate(iso)}
function tdNextWork(){const d=new Date();d.setDate(d.getDate()+1);if(d.getDay()===5)d.setDate(d.getDate()+1);return ymd(d)}   /* بكرة (ولو جمعة يبقى السبت) */
function tdRecOpen(est,kind){const m=LOG[est],l=LVREG[est];if(!splitOn())$('tdModal').classList.add('hidden');
 if(kind!=='lv'&&m){setTab('log');openEditor(m,'edit')}else if(l){setTab('lv');const t=document.querySelector('[data-lvt=reg]');if(t)t.click();lvrOpen(l,'edit')}else if(m){setTab('log');openEditor(m,'edit')}
 else{$('gsBtn').click();$('gsQ').value=est;$('gsQ').dispatchEvent(new Event('input'))}}
function tdRow(o){const r=document.createElement('div');r.className='tdrow';
 const tm=document.createElement('div');tm.className='tm';tm.textContent=o.tm||'';const tx=document.createElement('div');tx.className='tx';const b=document.createElement('b');b.append(o.title,o.est?cdLine(o.est):'');const sm=document.createElement('small');sm.textContent=o.sub||'';tx.append(b,sm);
 if(o.tm!=null)r.append(tm);r.append(tx);if(o.est){const pn=pinEl(o.est);if(pn)r.append(pn)}(o.tags||[]).forEach(([t,c])=>{const g=document.createElement('span');g.className='tg '+(c||'');g.textContent=t;r.append(g)});r.onclick=o.go;return r}
function tdSec(box,ic,title,n){const d=document.createElement('div');d.className='tdsec';const h=document.createElement('h3');h.textContent=ic+' '+title;if(n!=null){const c=document.createElement('span');c.className='n';c.textContent=n;h.append(c)}d.append(h);box.append(d);return d}
function tdEmpty(sec,t){const e=document.createElement('div');e.className='tdempty';e.textContent=t;sec.append(e)}
function tdAgeDays(d){if(!d)return null;const t=new Date(String(d).slice(0,10)+'T00:00');if(isNaN(t))return null;return Math.floor((Date.now()-t)/86400000)}
function tdRender(){const box=$('tdBody');box.replaceChildren();const today=ymd(new Date()),nxt=tdNextWork();
 $('tdDate').textContent=tdDayLbl(today);
 /* 1) الفحوصات */
 const items=wkItems().sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));
 [[today,'🗓','فحوصات النهارده'],[nxt,'⏭','فحوصات '+(new Date(nxt+'T00:00').getDay()===6&&new Date().getDay()===4?'السبت':'بكرة')+' ('+tdDayLbl(nxt)+')']].forEach(([d,ic,t])=>{
  const L=items.filter(x=>x.date===d),sec=tdSec(box,ic,t,L.length);
  if(!L.length){tdEmpty(sec,'مفيش فحوصات متسجلة'+(SYNC_URL?'':' على الجهاز ده'));return}
  L.forEach(x=>{const inReg=!!(LOG[x.est]||LVREG[x.est]);sec.append(tdRow({est:x.est,tm:x.time||'—',title:'المقايسة '+x.est,sub:[x.station&&'محطة '+x.station,x.consultant,x.desc].filter(Boolean).join(' · '),
   tags:inReg?[]:[['مش في السجل','w']],go:()=>tdRecOpen(x.est)}))})});
 tdLate(box);
 /* ملخص */
 const tl=items.filter(x=>x.date===today).length,tn=items.filter(x=>x.date===nxt).length;$('tdSum').textContent=(tl?tl+' فحص النهارده':'مفيش فحوصات النهارده')+' · '+(tn?tn+' بكرة':'مفيش بكرة')}
/* ===================== شغلي: تبويبات النهارده / الأسبوع / المسار ===================== */
var WT=[['td','📅 النهارده','tdModal'],['wk','🗓 الأسبوع','wkModal'],['pp','🧭 المسار','ppModal']];
function wtStrip(id){const m=$(id);if(!m)return;const box=m.querySelector('.svbox');if(!box)return;let st=box.querySelector(':scope > .worktabs');
 if(!st){st=document.createElement('div');st.className='worktabs';WT.forEach(([k,t,mid])=>{const b=document.createElement('button');b.type='button';b.dataset.wt=k;b.textContent=t;b.onclick=()=>wtGo(k);st.append(b)});
  const h=box.querySelector(':scope > .svhead');if(h)h.after(st);else box.prepend(st)}
 st.querySelectorAll('button').forEach(b=>b.classList.toggle('on',WT.find(x=>x[0]===b.dataset.wt)[2]===id))}
function wtGo(k){WT.forEach(([x,t,mid])=>{if(x!==k){const m=$(mid);if(m)m.classList.add('hidden')}});if(k==='td')tdOpen();else if(k==='wk')wkOpen();else ppOpen()}
function tdOpen(){$('tdModal').classList.remove('hidden');wtStrip('tdModal');tdRender();bnPaint();
 const bt=document.querySelector('#botnav [data-bn=today]');if(bt)bt.classList.add('on')}
(function(){const m=document.createElement('div');m.className='svmodal hidden';m.id='tdModal';
 m.innerHTML='<div class="svbox tdbox"><div class="svhead"><h2>📅 شغلي</h2><button class="ghost sm" id="tdClose" type="button">✕</button></div><div class="tdhead"><b id="tdDate"></b><span id="tdSum"></span></div><div id="tdBody"></div></div>';
 document.body.append(m);const close=()=>{m.classList.add('hidden');bnPaint()};$('tdClose').onclick=close;m.addEventListener('click',e=>{if(e.target===m)close()});
 $('tdBtn').onclick=tdOpen;
 let on=true;try{on=localStorage.getItem('secpc:todayOpen')!=='0'}catch(e){}$('optToday').checked=on;$('optToday').onchange=()=>lsSet('secpc:todayOpen',$('optToday').checked?'1':'0');})();
addEventListener('keydown',e=>{if(e.key==='Escape'){const m=$('tdModal');if(m&&!m.classList.contains('hidden')){m.classList.add('hidden');bnPaint()}}});

/* ===================== الأرشيف (المكتمل يتخفى من السجل) ===================== */
var SCOPE;   /* بيتقري أول مرة يتطلب (السجل بيترسم بدري) */
function scopeInit(){if(SCOPE)return;SCOPE={mv:'act',lv:'act'};try{const x=JSON.parse(localStorage.getItem('secpc:scope')||'null');if(x)SCOPE=Object.assign(SCOPE,x)}catch(e){}}
function scopeRows(kind,rows,q,flt){scopeInit();if(String(q||'').trim()||flt==='done'||SCOPE[kind]==='all')return rows;const done=kind==='mv'?(l=>recStatus(l).complete):(r=>lvrStatus(r).complete);return rows.filter(r=>SCOPE[kind]==='arch'?done(r):!done(r))}
function scopePaint(kind){scopeInit();const id=kind==='mv'?'lgScope':'lvrScope',all=Object.values(kind==='mv'?LOG:LVREG),done=kind==='mv'?(l=>recStatus(l).complete):(r=>lvrStatus(r).complete),nd=all.filter(done).length;
 document.querySelectorAll('#'+id+' button').forEach(b=>{b.classList.toggle('on',b.dataset.s===SCOPE[kind]);const n=b.dataset.s==='act'?all.length-nd:b.dataset.s==='arch'?nd:all.length;let c=b.querySelector('.c');if(!c){c=document.createElement('span');c.className='c';b.append(c)}c.textContent='('+n+')'})}
[['mv','lgScope'],['lv','lvrScope']].forEach(([k,id])=>document.querySelectorAll('#'+id+' button').forEach(b=>b.onclick=()=>{SCOPE[k]=b.dataset.s;lsSet('secpc:scope',JSON.stringify(SCOPE));if(k==='mv')renderTable();else lvrRender()}));

/* ===================== وضع التركيز ===================== */
function focusSet(btnId,on){const btn=$(btnId),st=btn.closest('.stage');document.querySelectorAll('.stage.focusing').forEach(x=>x.classList.remove('focusing'));document.querySelectorAll('.focusbtn').forEach(b=>{b.classList.remove('on');b.textContent='⛶ تركيز'});
 document.body.classList.toggle('focusmode',!!on);if(on){st.classList.add('focusing');btn.classList.add('on');btn.textContent='✕ خروج من التركيز';st.scrollTop=0;hap(12)}
 setTimeout(()=>{try{if(btnId==='focusMv')$('zFit').click();else $('lvZFit').click()}catch(e){}},80)}
['focusMv','focusLv'].forEach(id=>$(id).onclick=()=>focusSet(id,!$(id).classList.contains('on')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('focusmode')&&!document.querySelector('.edmodal.open,.svmodal:not(.hidden)'))focusSet('focusMv',false)});

/* ===================== دليل الاستخدام ===================== */
const GUIDE=[
['🚀','البداية: رفع المقايسات واختيار واحدة',['من تبويب <b>⚡ الأصول MV</b> ← <b>💬 كليشة الأصول</b> اضغط على مربع رفع الملف واختار إكسيل المقايسات (xlsx أو xls أو csv). الملف بيتقري جوه الجهاز ومش بيترفع لأي حتة.','اكتب في خانة البحث رقم المقايسة أو الكود الداخلي أو رقم المحطة، واضغط على النتيجة.','راجع البيانات اللي ظهرت واعتمدها. بعد كده الكليشة والنماذج بيتعملوا من البيانات دي.','عشان تختار مقايسة تانية اضغط <b>تغيير المقايسة</b>، وهتفضل في نفس التبويب.'],'لو المقايسة مش في الإكسيل، تقدر تدخلها يدوي من نفس التبويب.'],
['🗓','تجهيز الأسبوع',['من أول <b>تبويب الكليشة</b> (أو من شغلي ← الأسبوع) اضغط <b>تجهيز الأسبوع</b>، وعلّم على مقايسات الأسبوع.','حدّد لكل مقايسة اليوم والموعد، واضغط على كل معدة بعدد النماذج اللي محتاجها. الوصف بيتكتب لوحده وتقدر تغيّره.','لو ملف المقايسات ناقص بيانات، الخانات الناقصة بتظهر صفرا تكتبها على طول، والباقي من <b>عدّل بيانات الكليشة</b>. اللي تكتبه بينزل في الكليشة والنماذج والسجل.','اضغط <b>جهّز الأسبوع</b>: الكليشات بتدخل الجدول والنماذج المبدئية بتتحفظ، وبعدها الأداة بتسألك تضيفهم في السجل ولا لأ.','عايز تكتب بيانات في النماذج قبل الطباعة (المصنع، السيريال، الطول...)؟ اضغط <b>تعبئة النماذج</b> جنب المقايسة، وبعدها <b>المقايسة اللي بعدها</b> أو <b>رجوع للطباعة</b>.','من نفس الشاشة اطبع نماذج الأسبوع كلها مرة واحدة، وابعت الكليشات. و<b>Excel + طباعة</b> بينزّل ملف الإكسيل ويفتح الطباعة على طول، لمقايسة واحدة أو للأسبوع كله.'],'تقدر ترجع لشاشة الطباعة والإرسال في أي وقت من «🖨 اطبع وابعت الأسبوع».'],
['💬','كليشة الأصول وجدول الأسبوع',['بعد اختيار المقايسة، اكتب يوم وموعد الفحص ووصفه في خانات الكليشة.','<b>📋 نسخ للواتساب</b> بينسخ النص، و<b>فتح واتساب بالرسالة</b> بيفتح واتساب والرسالة جاهزة.','الكليشة بتتحفظ لوحدها في جدول الأسبوع، أو تقدر تضغط <b>＋ أضفها لجدول الأسبوع</b>.','<b>📅 جدول الأسبوع</b> بيعرض الأسبوع من السبت للخميس بكل الكليشات من كل الأجهزة، ومنه بتحمّل Excel ملون لكل يوم.'],'لو الكليشات في الأسبوع الجاي، الجدول بيفتح عليه لوحده. وتقدر تتنقل بين الأسابيع بالأزرار اللي فوق.'],
['📋','نماذج ما قبل التشغيل (MV)',['من تبويب <b>📋 نماذج ما قبل التشغيل</b> اضغط على المعدة اللي محتاجها، وكل ضغطة تزوّد نموذج.','اختار النموذج من القايمة اللي على الجنب، واكتب في الخانات الملونة مباشرة. <kbd>Enter</kbd> بيوديك للخانة اللي بعدها.','<b>نسخ من السابق</b> بينقل القيم من آخر نموذج من نفس النوع.','<b>⛶ تركيز</b> بيخلي النموذج ياخد الشاشة كلها، واضغطه تاني عشان تخرج.','<b>حفظ من غير تصدير</b> بيحفظ الشغل، وتقدر تفتحه بعدين من أي جهاز من <b>📂 النماذج المحفوظة</b>.'],'لو نسيت تحفظ، التطبيق بيحفظ مسودة على الجهاز وانت شغال.'],
['⬇','التصدير',['<b>تصدير Excel</b>: ملف إكسيل بالقالب الرسمي.','<b>PDF</b>: بينزل PDF جاهز على طول، وكل نموذج بصفحته بالطول أو بالعرض.','<b>خيارات تانية</b>: Excel + PDF مع بعض، أو PDF بالطباعة، أو حفظ من غير تصدير.','أي تصدير بيحفظ النموذج لوحده، في MV و LV. ولو فيه نسخة محفوظة أحدث وفيها بيانات مش قدامك، بيسألك الأول.'],'قبل التصدير بتطلعلك مراجعة بالخانات الناقصة. واسم الملف بيتعمل لوحده من الكود الداخلي ورقم المقايسة.'],
['📒','سجل الاختبارات MV',['<b>＋ مقايسة جديدة</b> بيفتح شاشة الإضافة. ولو الرقم متسجل قبل كده بينبهك.','اضغط على أي مقايسة عشان تعدلها. المعدات: ضغطة = مطلوبة، وضغطتين = ✔ اتختبرت.','الفلاتر اللي فوق (ناقصة، فيها معدات لم تُختبر، مكتملة) والأرقام اللي في اللوحة بتفلتر السجل.','<b>🗂 الشغال</b> بيعرض اللي لسه ما خلصش بس، و<b>📦 الأرشيف</b> فيه المكتمل، و<b>الكل</b> بيعرض كله. البحث بيدور في الكل دايماً.','المقايسة اللي «تم الانتهاء» منها بتتقفل، ومحتاج تضغط تأكيد التعديل عشان تعدلها.'],'على الموبايل السجل بيظهر كروت، وكل كارت عليه شريط بنسبة الإنجاز.'],
['🔌','نموذج LV Check List',['من <b>🔌 الأصول LV</b> ارفع إكسيل LV واختار نوع المعدة (MP أو MP800 أو PANEL أو LV Cable)، وابحث عن المقايسة.','أو اضغط <b>✍ إدخال يدوي</b> لنموذج فاضي من غير ملف.','اضغط على خانة OK أو NOT OK عشان تحط علامة ✔.','الصور: <b>📷 كاميرا</b> أو <b>🖼 من الاستوديو</b>، أو اعمل مشاركة للصور من الجاليري واختار التطبيق. كل 4 صور بيتحطوا في صفحة.','<b>PDF</b> بينزل النموذج بالعرض وصفحات الصور بالطول، و<b>📒 أضف لسجل LV</b> بيسجله.'],'لما تغير المقايسة، الصور القديمة بتتمسح لوحدها.'],
['🔍','البحث الشامل',['اضغط 🔍 فوق، أو <b>بحث</b> في الشريط اللي تحت على الموبايل.','اكتب رقم مقايسة أو كود داخلي أو محطة، والتطبيق بيدور في سجل MV وسجل LV والنماذج المحفوظة مع بعض.','لو المقايسة مش موجودة بيطلعلك <b>＋ أضف لسجل الأصول MV</b> أو <b>＋ أضف لسجل LV</b>، والرقم مكتوب جاهز.'],''],
['📅','صفحة النهارده',['بتفتح لوحدها أول ما التطبيق يفتح، أو من زرار 📅 فوق أو <b>النهارده</b> تحت.','فيها فحوصات النهارده وبكرة من الكليشات. ولو بكرة جمعة بتعرض السبت.','<b>محتاجة منك</b>: المقايسات الناقصة، الأقدم الأول، ومعاها عدد الأيام (أصفر بعد أسبوع، وأحمر بعد أسبوعين).','<b>شغل ما كملتوش</b>: النماذج المفتوحة والمحفوظة لمقايسات لسه ما خلصتش.'],'لو مش عايزها تفتح لوحدها، اقفلها من ⚙ الإعدادات.'],
['🔄','المزامنة مع Google Sheets',['من آخر سجل الاختبارات افتح <b>مزامنة السجل بين كل أجهزتك</b> واتبع الخطوات المكتوبة هناك مرة واحدة.','<b>المفتاح السري</b> (اختياري): لو كتبته، زرار نسخ الكود بيحطه جوه الكود لوحده. وبعدها اكتب نفس المفتاح على كل جهاز.','النقطة الملونة اللي فوق: خضرا = متزامن، صفرا = فيه تعديلات مستنية تتبعت، حمرا = مشكلة.','لو نفس المقايسة اتعدلت من جهازين بتطلعلك نافذة تختار منها أنهي نسخة تحتفظ بيها، وتعديلك مش بيضيع.'],'من غير نت تقدر تشتغل عادي، والتعديلات بتتبعت لوحدها أول ما النت يرجع.'],
['⚙','الإعدادات والشكل',['<b>🎨 الألوان</b> و<b>🧩 شكل الواجهة</b> و<b>🔤 الخط</b>: تقدر تركّب أي لون على أي شكل على أي خط.','الحركة والاهتزاز تقدر تقفلهم لو مش محتاجهم.','<b>💽 مساحة التخزين</b> بتوريك المستخدم من مساحة الجهاز.','<b>🐞 سجل الأخطاء</b>: لو حصلت مشكلة اضغط «نسخ» وابعته.','<b>🛟 النسخ الاحتياطي</b> بيعمل نسخة من السجل على Google Drive.'],''],
['📱','التطبيق على الموبايل',['افتح رابط الأداة من Chrome واختار «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».','لما ينزل تحديث جديد بيطلعلك شريط تحت. اضغط عليه والتطبيق يتحدث.','التطبيق بيشتغل من غير نت بعد أول فتحة.'],'']];
function gdBuild(q){const box=$('gdBody');box.replaceChildren();const nq=norm(q||'');let n=0;
 GUIDE.forEach(([ic,t,steps,tip])=>{if(nq&&!norm(t+' '+steps.join(' ')+' '+tip).replace(/<[^>]+>/g,'').includes(nq))return;n++;
  const d=document.createElement('details');if(nq)d.open=true;const s=document.createElement('summary');const g=document.createElement('span');g.className='gi';g.textContent=ic;s.append(g,t);d.append(s);
  const ol=document.createElement('ol');steps.forEach(x=>{const li=document.createElement('li');li.innerHTML=x;ol.append(li)});d.append(ol);
  if(tip){const p=document.createElement('div');p.className='tip';p.textContent='💡 '+tip;d.append(p)}box.append(d)});
 if(!n){const e=document.createElement('div');e.className='tdempty';e.textContent='مفيش نتائج';box.append(e)}}
(function(){const m=document.createElement('div');m.className='svmodal hidden';m.id='gdModal';
 m.innerHTML='<div class="svbox gdbox gd"><div class="svhead"><h2>📖 دليل الاستخدام</h2><button class="ghost sm" id="gdClose" type="button">✕</button></div><input id="gdQ" placeholder="ابحث في الدليل… (مثلاً: صور، تصدير، مزامنة)" autocomplete="off"><div id="gdBody"></div></div>';
 document.body.append(m);$('gdClose').onclick=()=>m.classList.add('hidden');m.addEventListener('click',e=>{if(e.target===m)m.classList.add('hidden')});
 $('gdQ').oninput=()=>gdBuild($('gdQ').value);$('gdOpen').onclick=()=>{$('setModal').classList.add('hidden');m.classList.remove('hidden');$('gdQ').value='';gdBuild('')}})();

/* ===================== جدول السجل الذكي (أعمدة ثابتة + ترتيب + إخفاء أعمدة) ===================== */
var RT;   /* بيتقري أول ما السجل يترسم */
function rtInit(){if(RT)return;RT={mv:{sort:null},lv:{sort:null}};try{const x=JSON.parse(localStorage.getItem('secpc:rtsort')||'null');if(x){RT.mv.sort=x.mv||null;RT.lv.sort=x.lv||null}}catch(e){}}
function rtOkCls(v,a,b){return v==='OK'?a:v==='NOT OK'?b:''}
function rtCols(kind){
 if(kind==='mv'){const okc=k=>({v:l=>l[k]||'',cls:l=>rtOkCls(l[k],'okc','nokc')});
  return [{id:'branch',l:'الكود الداخلي للفرع',fixed:1},{id:'est',l:'رقم المقايسه',fixed:1,bold:1},{id:'wtype',l:'نوع أمر العمل'},{id:'net',l:'نوع الشبكة'},{id:'date',l:'تاريخ الفحص'},{id:'consultant',l:'الأستشاري'},{id:'region',l:'المنطقة'},{id:'station',l:'رقم المحطة'},{id:'supervisor',l:'مشرف الأصول'}]
  .concat(EQS.map(e=>({id:'eq:'+e,l:e,g:'المعدات المطلوب أختبارها',v:l=>(l.eq||{})[e]==='done'?'✔':'',sv:l=>({done:2,req:1})[(l.eq||{})[e]]||0,cls:l=>(l.eq||{})[e]?'q':''})))
  .concat([{id:'cabTotal',l:'عدد الكابلات',g:'كابلات الاختبار (MV Cable)',num:1},{id:'cabDone',l:'تم أختبار',g:'كابلات الاختبار (MV Cable)',num:1},
   Object.assign({id:'sigC',l:'التوقيع',g:'توقيع و ختم الأستشاري'},okc('sigC')),Object.assign({id:'stampC',l:'الختم',g:'توقيع و ختم الأستشاري'},okc('stampC')),
   Object.assign({id:'sigA',l:'توقيع الأصول'},okc('sigA')),Object.assign({id:'email',l:'أرسال الأيميل لأعتماد الأصول'},okc('email')),Object.assign({id:'odoo',l:'إضافة البنود وكشف الإنجاز في Odoo'},okc('odoo')),Object.assign({id:'done',l:'تم الأنتهاء'},okc('done')),
   {id:'note',l:'ملاحظات'},{id:'status',l:'الحالة (في الأداة)',sv:l=>recStatus(l).complete?1:0,badge:l=>badge(recStatus(l))}])}
 return LVR_TXT.map(([k,l],i)=>({id:k,l,fixed:i<2?1:0,bold:k==='est'}))
  .concat(LVR_EQ.map(e=>({id:'eq:'+e,l:e,v:r=>{const v=(r.eq||{})[e]||'';return v==='done'?'✔':v==='req'?'مطلوب':''},sv:r=>({done:2,req:1})[(r.eq||{})[e]]||0,cls:r=>'eq'+((r.eq||{})[e]?' on':'')})))
  .concat(LVR_OK.map(([k,l])=>({id:k,l,v:r=>r[k]||'',cls:r=>'ok '+rtOkCls(r[k],'g','r')})))
  .concat([{id:'note',l:'ملاحظات'},{id:'status',l:'الحالة',sv:r=>lvrStatus(r).complete?1:0,badge:r=>{const s=lvrStatus(r),b=document.createElement('span');b.className='sbdg '+(s.complete?'ok':'bad');b.textContent=s.complete?'✔ مكتمل':'ناقص'+(s.un.length?' · '+s.un.join('، '):'');return b}}])}
/* نوع العمود للشكل بس */
function rtKind(c){return c.id.startsWith('eq:')?'eq':c.id==='note'?'note':c.id==='status'?'st':c.num?'num':/^(sigC|stampC|sigA|email|odoo|done|photos|consSig|assetSig)$/.test(c.id)?'ok':'tx'}
function rtHidden(kind){try{return new Set(JSON.parse(localStorage.getItem('secpc:cols:'+kind)||'[]'))}catch(e){return new Set()}}
function rtVal(c,r){const v=c.v?c.v(r):(r[c.id]==null?'':r[c.id]);return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)?fmtDate(v):v}
function rtCmp(a,b){const ea=a===''||a==null,eb=b===''||b==null;if(ea||eb)return ea&&eb?0:ea?1:-1;if(typeof a==='number'&&typeof b==='number')return a-b;return String(a).localeCompare(String(b),'ar',{numeric:true})}
function rtSort(kind,rows){rtInit();const S=RT[kind].sort,c=S&&rtCols(kind).find(x=>x.id===S.id);
 if(!c)return rows.slice().sort((a,b)=>(b.ts||0)-(a.ts||0));const f=c.sv||(r=>c.v?c.v(r):(r[c.id]==null?'':r[c.id]));
 return rows.slice().sort((a,b)=>{const x=f(a),y=f(b),ex=x===''||x==null,ey=y===''||y==null;if(ex||ey)return ex&&ey?0:ex?1:-1;return S.dir*rtCmp(x,y)||((b.ts||0)-(a.ts||0))})}
function rtSetSort(kind,id,dir){rtInit();RT[kind].sort=id?{id,dir:dir||1}:null;lsSet('secpc:rtsort',JSON.stringify({mv:RT.mv.sort,lv:RT.lv.sort}));if(kind==='mv')renderTable();else lvrRender()}
function rtBuild(kind,rows,o){rtInit();const H=rtHidden(kind),cols=rtCols(kind).filter(c=>c.fixed||!H.has(c.id)),S=RT[kind].sort,th=o.head,tb=o.body;
 cols.forEach((c,i)=>{const p=cols[i-1],k=x=>rtKind(x)==='tx'?'tx':x.g||rtKind(x);c.g0=!!p&&k(p)!==k(c)});th.replaceChildren();tb.replaceChildren();const hasG=cols.some(c=>c.g),r1=document.createElement('tr'),r2=document.createElement('tr');r2.className='h2';let lastG=null,gTh=null;
 const leaf=(tr,c,rs)=>{const x=document.createElement('th');x.textContent=c.l;if(rs)x.rowSpan=rs;x.className='so'+(c.fixed?' fx'+(cols.indexOf(c)+1):'');x.title=c.l+' (اضغط للترتيب)';x.dataset.t=rtKind(c);x.dataset.c=c.id;if(c.g0)x.dataset.g='';
  if(S&&S.id===c.id){const a=document.createElement('span');a.className='ar';a.textContent=S.dir>0?'▲':'▼';x.append(a)}
  x.onclick=()=>{const cur=RT[kind].sort;if(!cur||cur.id!==c.id)rtSetSort(kind,c.id,1);else if(cur.dir>0)rtSetSort(kind,c.id,-1);else rtSetSort(kind,null)};tr.append(x)};
 cols.forEach(c=>{if(c.g){if(c.g!==lastG){gTh=document.createElement('th');gTh.textContent=c.g;gTh.colSpan=1;gTh.dataset.g='';r1.append(gTh);lastG=c.g}else gTh.colSpan++;leaf(r2,c)}else{lastG=null;leaf(r1,c,hasG?2:0)}});
 th.append(r1);if(hasG&&r2.children.length)th.append(r2);
 if(!rows.length&&o.empty){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=cols.length;td.className='ph';td.textContent=o.empty;tr.append(td);tb.append(tr)}
 rows.forEach(r=>{const tr=document.createElement('tr');tr.dataset.k=r.est;tr.onclick=()=>o.open(r);
  cols.forEach((c,i)=>{const td=document.createElement('td');td.className='c'+(c.cls?' '+c.cls(r):'')+(c.fixed?' fx'+(i+1):'');td.dataset.t=rtKind(c);td.dataset.c=c.id;if(c.g0)td.dataset.g='';
   if(c.badge){td.className='st'+(c.fixed?' fx'+(i+1):'');td.append(c.badge(r))}else{td.textContent=rtVal(c,r);if(c.sv&&c.id.startsWith('eq:')&&c.sv(r)===2)td.classList.add('dn');if((c.id==='note'||c.id==='wtype'||c.id==='region')&&td.textContent.length>24)td.title=td.textContent;if(c.bold)td.style.fontWeight='700'}tr.append(td)});tb.append(tr)});
 const bar=document.querySelector('.rtbar[data-k='+kind+'] .rtsort');if(bar){bar.replaceChildren();const c=S&&rtCols(kind).find(x=>x.id===S.id);
  if(c){bar.append('مترتب حسب: '+c.l+(S.dir>0?' ▲':' ▼'));const x=document.createElement('button');x.type='button';x.className='ghost sm';x.textContent='✕';x.title='رجّع الترتيب العادي (الأحدث الأول)';x.onclick=()=>rtSetSort(kind,null);bar.append(x)}
  if(H.size){const h=document.createElement('span');h.textContent='· '+H.size+' عمود مخفي';bar.append(h)}}
 rtMark()}
function rtMark(){try{rtMark0()}catch(e){}}
function rtMark0(){const m=$('edcardM'),l=$('lvrEdM'),om=m&&m.classList.contains('open'),ol=l&&l.classList.contains('open');
 document.querySelectorAll('#lgbody tr').forEach(tr=>tr.classList.toggle('sel',!!om&&typeof ED!=='undefined'&&ED.mode==='edit'&&tr.dataset.k===ED.orig));
 document.querySelectorAll('#lvrBody tr').forEach(tr=>tr.classList.toggle('sel',!!ol&&typeof LVE!=='undefined'&&LVE.mode==='edit'&&LVE.rec&&tr.dataset.k===LVE.orig))}
function rtMenu(bar){rtInit();const kind=bar.dataset.k;let m=bar.querySelector('.rtmenu');if(m){m.remove();return}
 m=document.createElement('div');m.className='rtmenu';const all=rtCols(kind),H=rtHidden(kind),S=RT[kind].sort;
 const h1=document.createElement('h4');h1.textContent='↕ الترتيب';m.append(h1);const rw=document.createElement('div');rw.className='row';
 const sel=document.createElement('select');const o0=document.createElement('option');o0.value='';o0.textContent='الأحدث تعديلاً الأول (العادي)';sel.append(o0);
 all.forEach(c=>{const op=document.createElement('option');op.value=c.id;op.textContent=(c.g&&!c.id.startsWith('eq:')?c.g+' — ':'')+c.l;sel.append(op)});sel.value=S?S.id:'';
 const dir=document.createElement('select');[['1','تصاعدي ▲'],['-1','تنازلي ▼']].forEach(([v,t])=>{const op=document.createElement('option');op.value=v;op.textContent=t;dir.append(op)});dir.value=String(S?S.dir:1);
 const ap=()=>rtSetSort(kind,sel.value||null,+dir.value);sel.onchange=ap;dir.onchange=ap;rw.append(sel,dir);m.append(rw);
 const cs=document.createElement('div');cs.className='colsec';const h2=document.createElement('h4');h2.textContent='👁 الأعمدة الظاهرة في الجدول';cs.append(h2);
 const ck=document.createElement('div');ck.className='cks';let lg=null;
 all.filter(c=>!c.fixed).forEach(c=>{if(c.g&&c.g!==lg){lg=c.g;const g=document.createElement('div');g.className='g';g.textContent=c.g;ck.append(g)}else if(!c.g&&lg){lg=null;const g=document.createElement('div');g.className='g';g.textContent='—';ck.append(g)}
  const lb=document.createElement('label');const i=document.createElement('input');i.type='checkbox';i.checked=!H.has(c.id);i.onchange=()=>{const hs=rtHidden(kind);if(i.checked)hs.delete(c.id);else hs.add(c.id);lsSet('secpc:cols:'+kind,JSON.stringify([...hs]));if(kind==='mv')renderTable();else lvrRender()};lb.append(i,c.l);ck.append(lb)});
 cs.append(ck);const rs=document.createElement('button');rs.type='button';rs.className='ghost sm';rs.style.marginTop='10px';rs.textContent='إظهار كل الأعمدة';rs.onclick=()=>{try{localStorage.removeItem('secpc:cols:'+kind)}catch(e){}m.remove();if(kind==='mv')renderTable();else lvrRender()};cs.append(rs);
 const note=document.createElement('p');note.className='mnote';note.style.margin='8px 0 0';note.textContent='الكود الداخلي ورقم المقايسة ثابتين دايماً. تقدر كمان تضغط على اسم أي عمود في الجدول عشان ترتب بيه.';cs.append(note);m.append(cs);bar.append(m)}
document.querySelectorAll('.rtbar [data-rt=menu]').forEach(b=>b.onclick=e=>{e.stopPropagation();rtMenu(b.closest('.rtbar'))});
document.addEventListener('click',e=>{document.querySelectorAll('.rtmenu').forEach(m=>{if(!m.contains(e.target))m.remove()})});
(function(){const c=$('optSplit');if(!c)return;let on=true;try{on=localStorage.getItem('secpc:split')!=='0'}catch(e){}c.checked=on;c.onchange=()=>{lsSet('secpc:split',c.checked?'1':'0');if(c.checked)document.documentElement.removeAttribute('data-split');else document.documentElement.setAttribute('data-split','0')}})();

/* ===================== شريط المقايسة الحالية ===================== */
function cbPaint(){const bar=$('curBar');if(!bar)return;const t=$('cbT');
 const lvMode=tab==='lv',f=lvMode&&typeof lvForms!=='undefined'?lvForms.find(z=>z.key===lvSel):null;
 let est='',inReg=false,kind='mv',info={};
 if(lvMode){if(!f){bar.classList.add('hidden');return}const c=lvCur(f),x=f.src||{};est=c.est;info={branch:c.branch||x.branch,station:c.station||x.station,region:x.region,consultant:c.consultant||x.consultant,extra:f.eqType};inReg=!!(est&&lvrFind(est));kind='lv'}
 else{if(!approved){bar.classList.add('hidden');return}const c=cols();est=String(approved[c.estimate]||'').trim();info={branch:approved[c.branch],station:approved[c.station],region:approved[c.region],consultant:approved[c.consultant]};inReg=!!(est&&regFind(est))}
 bar.classList.remove('hidden');heroPaint(t,Object.assign(info,{est,lv:lvMode,tag:tab==='msg'?'الكليشة':tab==='lv'?'نموذج LV':tab==='forms'?'النماذج':''}));
 $('cbMsg').classList.toggle('hidden',lvMode);$('cbForms').classList.toggle('hidden',lvMode);
 $('cbMsg').classList.toggle('on',tab==='msg');$('cbForms').classList.toggle('on',tab==='forms');
 $('cbReg').textContent=inReg?'📒 افتحها في السجل':'＋ أضفها للسجل';$('cbReg').dataset.kind=kind;$('cbReg').dataset.est=est||''}
$('cbMsg').onclick=()=>setTab('msg');$('cbForms').onclick=()=>setTab('forms');
$('cbChange').onclick=()=>{if(tab==='lv'){const q=$('lvq');const t=document.querySelector('[data-lvt=form]');if(t)t.click();if(q){q.value='';q.focus();q.scrollIntoView({behavior:'smooth',block:'center'})}}else $('change').click()};
$('cbReg').onclick=()=>{const k=$('cbReg').dataset.kind,est=$('cbReg').dataset.est;
 if(k==='lv'){if(est&&lvrFind(est)){setTab('lv');const t=document.querySelector('[data-lvt=reg]');if(t)t.click();lvrOpen(lvrFind(est),'edit')}else $('lvToReg').click();return}
 const rec=est&&regFind(est);if(rec){openEditor(rec,'edit');return}if(approved){const x=xlInfo(approved);ED={mode:'add',rec:recNew(x),orig:null};renderEditor();edModal('edcard',true)}};
/* ارتفاع الهيدر (لما يكون ثابت فوق على الموبايل) عشان الشريط يقف تحته */
(function(){const h=document.querySelector('header.top'),set=()=>{const st=getComputedStyle(h).position==='sticky';document.documentElement.style.setProperty('--hdrH',(st?h.offsetHeight:0)+'px')};if(!h)return;set();try{new ResizeObserver(set).observe(h)}catch(e){}addEventListener('resize',set)})();

/* ===================== تنبيه الخانات الناقصة في النموذج نفسه ===================== */
var NEED_ON=false;
function needPaint(){if(!NEED_ON)return;
 const u=typeof units==='function'?units().find(x=>x.key===selectedKey):null;
 if(u){const lab=FIELD_LABELS[u.f.name]||{};document.querySelectorAll('#paper input[data-a]').forEach(inp=>{const a=inp.dataset.a,l=(lab[a]||'').replace(/[:=]\s*$/,'');let v=inp.value.trim();if((u.f.pre||[]).includes(a)&&v===SS_PREFIX)v='';
  const td=inp.closest('td');if(td)td.classList.toggle('need',!!l&&IMP_RE.test(l)&&!v)})}
 document.querySelectorAll('#lvPaper input[data-a]').forEach(inp=>{const a=inp.dataset.a;if(!LV_IMP[a])return;let v=inp.value.trim();if(a==='D6'&&v===SS_PREFIX)v='';const td=inp.closest('td');if(td)td.classList.toggle('need',!v)})}
document.addEventListener('input',e=>{if(NEED_ON&&e.target.matches&&e.target.matches('#paper input[data-a],#lvPaper input[data-a]')){const td=e.target.closest('td');if(td&&td.classList.contains('need')&&e.target.value.trim())td.classList.remove('need')}});
/* مراجعة قبل التصدير: نافذة فيها الناقص، وكل سطر بيوديك للنموذج */
function reviewOk(list){if(!list.length)return Promise.resolve(true);
 return new Promise(res=>{const m=document.createElement('div');m.className='svmodal';m.innerHTML='<div class="svbox" style="width:min(620px,100%)"><div class="svhead"><h2>⚠ راجع قبل التصدير</h2><button class="ghost sm" type="button">✕</button></div><p class="mnote">فيه خانات مهمة فاضية. اضغط على أي سطر يوديك للنموذج، والخانات الناقصة هتبقى متعلّم عليها بالأحمر.</p><div class="rvlist"></div><div class="rvbtns"></div></div>';
  const L=m.querySelector('.rvlist'),done=v=>{m.remove();res(v)},back=()=>{NEED_ON=true;needPaint();done(false)};
  list.forEach((t,i)=>{const go=(list.go||[])[i];if(go){const b=document.createElement('button');b.type='button';b.append(t);const s=document.createElement('span');s.textContent='روح للنموذج ‹';b.append(s);b.onclick=()=>{NEED_ON=true;done(false);go();setTimeout(needPaint,80)};L.append(b)}else{const d=document.createElement('div');d.textContent=t;L.append(d)}});
  const bb=m.querySelector('.rvbtns'),b1=document.createElement('button');b1.type='button';b1.textContent='↩ ارجع أكمّل';b1.onclick=()=>{back();if(list.go&&list.go[0])list.go[0]()};const b2=document.createElement('button');b2.type='button';b2.className='ghost';b2.textContent='صدّر برضه';b2.onclick=()=>done(true);bb.append(b1,b2);
  m.querySelector('.svhead button').onclick=()=>back();m.addEventListener('click',e=>{if(e.target===m)back()});document.body.append(m);setTimeout(()=>b1.focus(),50)})}

/* ===================== موقع المحطة على الخريطة ===================== */
/* رابط خرائط جوجل: من الرابط لو سليم، وإلا من الإحداثيات */
function mapUrl(link,coords){const l=String(link||'').trim(),U='https://www.google.com/maps/search/?api=1&query=';if(/^https?:\/\//i.test(l)&&!linkBad(l)){const g=geoOf(linkQ(l)||'');return g?U+g:l}
 const g=geoOf(coords)||geoOf(l);if(g)return U+g;const c=coClean(coords);return /[A-Za-z\u0621-\u064A]{3}/.test(c)?U+encodeURIComponent(c):''}
/* المقايسة من غير إحداثيات: مكان نفس المقايسة أو نفس المحطة من صف تاني في الملف (اقتراح بس، مش بيتسجل) */
function locNear(est,station){if(!dataRows||!dataRows.length)return null;const c=cols();if(!c.coord)return null;const k=eqKey(est),z=v=>String(v||'').trim().replace(/^0+/,''),r0=xlRowOf(est),st=z(station||(r0&&r0[c.station]));let hit=null;
 for(const r of dataRows){const same=eqKey(r[c.estimate])===k;if(!same&&(!st||hit||z(r[c.station])!==st))continue;const g=geoOf(r[c.coord]);if(!g)continue;if(same)return {g,from:'صف تاني لنفس المقايسة'};hit={g,from:'المقايسة '+String(r[c.estimate]).trim()+' لنفس المحطة'}}return hit}
/* موقع المقايسة. الترتيب: الكليشة (اللي إنت كاتبه) ← المسودة اللي لسه ما اتحفظتش ← ملف المقايسات ← سجل LV */
function locSrc(est){est=String(est||'').trim();const k=eqKey(est),L=[];if(!k)return L;
 try{if(approved&&eqKey(approved[cols().estimate])===k)L.push([M.link,M.coords])}catch(e){}
 clxEntries(est).slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).forEach(d=>L.push([d.link,d.coords]));
 let r=null;const o=LOG[est]||LVREG[est]||{};try{r=xlRowOf(est,o.branch)}catch(e){}
 [r&&r[cols().branch],o.branch].forEach(b=>{if(b==null)return;try{const s=JSON.parse(localStorage.getItem('secmsg:secpc:'+norm(est)+'|'+norm(b))||'null');if(s)L.push([s.link,s.coords])}catch(e){}});
 if(r){const c=cols();L.push([buildLink(r[c.loc],r[c.coord]),r[c.coord]])}
 const lv=lvrFind(est);if(lv)L.push(['',lv.coords]);return L}
/* الإحداثيات المكتوبة بتغلب اللينك، عشان الاتنين يبقوا على نفس المكان */
function locFor(est){for(const [l,c] of locSrc(est)){const u=mapUrl('',geoOf(c))||mapUrl(l,c);if(u)return u}return ''}
function locCo(est){for(const [l,c] of locSrc(est)){const g=geoOf(c)||geoOf(linkQ(l)||'');if(g)return g;if(mapUrl(l,c))return ''}return ''}
function pinEl(est,cls){const u=locFor(est);if(!u)return null;const a=document.createElement('a');a.className=cls||'pin';a.href=u;a.target='_blank';a.rel='noopener';a.title='افتح موقع المحطة على الخريطة';a.textContent='📍';a.onclick=e=>e.stopPropagation();return a}
/* زرار الموقع في شاشة تعديل المقايسة */
function locPaint(cardId,est,coords){const card=$(cardId);if(!card)return;let a=card.querySelector('.locbtn.edloc');const u=locFor(est)||(coords?mapUrl('',coords):'');
 if(!u){if(a)a.remove();return}if(!a){a=document.createElement('a');a.className='locbtn edloc';a.target='_blank';a.rel='noopener';a.textContent='📍 موقع المحطة على الخريطة';const h=card.querySelector('h2,h3');if(h)h.after(a);else card.prepend(a)}a.href=u}
/* ---------- شكل الواجهة + الخط ---------- */
const UI_STYLES=[['def','الافتراضي','المتوازن الحالي'],['soft','ناعم','زوايا دايرية وظلال خفيفة'],['sharp','مهني حاد','زوايا مربعة وتبويبات بخط'],['glass','زجاجي','كروت شفافة بضبابية'],['flat','مسطح بسيط','من غير ظلال ولا حدود'],['compact','مضغوط للمكتب','بيانات أكتر في الشاشة'],['big','كبير للموقع','زراير وخط أكبر لإيد واحدة']];
function applyStyle(k){if(!UI_STYLES.some(x=>x[0]===k))k='def';const d=document.documentElement;if(k==='def')d.removeAttribute('data-style');else d.setAttribute('data-style',k);
 lsSet('secpc:style',k);document.querySelectorAll('#stylePick button').forEach(b=>b.classList.toggle('on',b.dataset.s===k))}
function applyFont(k){if(!window.UI_FONTS||!UI_FONTS[k])k='cairo';uiFont(k);lsSet('secpc:font',k);document.querySelectorAll('#fontPick button').forEach(b=>b.classList.toggle('on',b.dataset.f===k))}
var FONT_PV=false;   /* معاينة الخطوط: تتحمّل أول ما الإعدادات تتفتح بس */
function fontPreview(){if(FONT_PV)return;FONT_PV=true;const fam=Object.keys(UI_FONTS).filter(k=>UI_FONTS[k][2]&&k!=='cairo').map(k=>'family='+UI_FONTS[k][2].split(':')[0]+':wght@700').join('&');
 const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+fam+'&display=swap';document.head.append(l)}
(function(){const sp=$('stylePick');UI_STYLES.forEach(([k,l,d])=>{const b=document.createElement('button');b.type='button';b.dataset.s=k;const pv=document.createElement('span');pv.className='pv s-'+k;pv.innerHTML='<i></i><i></i><b></b>';
  const t=document.createElement('span');t.textContent=l;const sm=document.createElement('small');sm.textContent=d;b.append(pv,t,sm);b.onclick=()=>{applyStyle(k);hap(12)};sp.append(b)});
 const fp=$('fontPick');Object.keys(UI_FONTS).forEach(k=>{const [l,ff]=UI_FONTS[k];const b=document.createElement('button');b.type='button';b.dataset.f=k;const sa=document.createElement('span');sa.className='fs';sa.style.fontFamily=ff+',Tahoma,sans-serif';sa.textContent='المقايسة ١٢٣';
  const sm=document.createElement('small');sm.textContent=l+(k==='cairo'?' (الافتراضي)':'');b.append(sa,sm);b.onclick=()=>{applyFont(k);hap(12)};fp.append(b)});
 let s='def',f='cairo';try{s=localStorage.getItem('secpc:style')||'def';f=localStorage.getItem('secpc:font')||'cairo'}catch(e){}
 document.querySelectorAll('#stylePick button').forEach(b=>b.classList.toggle('on',b.dataset.s===s));document.querySelectorAll('#fontPick button').forEach(b=>b.classList.toggle('on',b.dataset.f===f))})();
(function(){const box=$('themes');THEMES.forEach(([k,l,c])=>{const b=document.createElement('button');b.type='button';b.dataset.t=k;const sw=document.createElement('span');sw.className='sw';c.forEach(x=>{const i=document.createElement('i');i.style.background=x;sw.append(i)});b.append(sw,l);b.onclick=()=>{applyTheme(k);let f='cairo';try{f=localStorage.getItem('secpc:font')||'cairo'}catch(e){}const v=/^violet/.test(k);if(v&&f==='cairo')applyFont('alexandria');else if(!v&&f==='alexandria')applyFont('cairo')};box.append(b)});
 let t='blue';try{t=localStorage.getItem('secpc:theme')||'blue'}catch(e){}applyTheme(t)})();
async function bkStatus(){const st=$('bkSt');if(!SYNC_URL){st.textContent='فعّل المزامنة الأول (من تبويب سجل الاختبارات) عشان النسخ الاحتياطي يشتغل.';$('bkNow').disabled=true;return}
 $('bkNow').disabled=false;st.textContent='⏳ بيشوف آخر نسخة...';
 try{const j=await (await fetch(svUrl('backup=status'))).json();if(!j.ok)throw Error(j.error||'');st.textContent=(j.last?'آخر نسخة: '+j.last:'لسه مفيش نسخ')+' · النسخ الأسبوعي: '+(j.weekly?'✔ شغّال (كل خميس)':j.daily?'⏳ لسه يومي — هيتحوّل لأسبوعي أول ما يشتغل':'✖ مش متفعّل')}
 catch(e){st.textContent='⚠ تعذر الاتصال — لو لسه ما حدّثتش كود Google Script حدّثه وانشر نسخة جديدة.'}}
$('bkNow').onclick=async()=>{const b=$('bkNow');b.disabled=true;$('bkSt').textContent='⏳ بيعمل نسخة...';
 try{const j=await (await fetch(svUrl('backup=now'))).json();if(!j.ok)throw Error(j.error||'');$('bkSt').textContent='✔ اتعملت: '+j.name}
 catch(e){$('bkSt').textContent='⚠ ما اتعملتش: '+(String(e.message).includes('DriveApp')||String(e.message).includes('permission')?'لازم تشغّل installWeeklyBackup مرة من Apps Script عشان توافق على صلاحية الدرايف.':e.message)}b.disabled=false};
$('setBtn').onclick=()=>{$('setVer').textContent='الإصدار '+(document.querySelector('.vbadge')||{}).textContent;$('setModal').classList.remove('hidden');bkStatus();errPaint();stoPaint();fontPreview()};
function errGet(){try{return JSON.parse(localStorage.getItem('secpc:errlog')||'[]')||[]}catch(e){return []}}
function errFmt(x){const d=new Date(x.t),p=n=>String(n).padStart(2,'0');return p(d.getDate())+'-'+p(d.getMonth()+1)+' '+p(d.getHours())+':'+p(d.getMinutes())+' ['+(x.v||'')+(x.tab?' · '+x.tab:'')+'] '+x.m}
function errPaint(){const a=errGet(),L=$('errList');$('errSt').textContent=a.length?'فيه '+a.length+' رسالة — آخرها '+errFmt(a[a.length-1]).slice(0,11):'✔ مفيش أخطاء متسجلة';
 if(!L.classList.contains('hidden')){L.replaceChildren();a.slice().reverse().forEach(x=>{const d=document.createElement('div');const b=document.createElement('b');b.textContent=errFmt(x).split('] ')[0]+'] ';d.append(b,x.m);L.append(d)})}}
$('errShow').onclick=()=>{const L=$('errList');L.classList.toggle('hidden');$('errShow').textContent=L.classList.contains('hidden')?'عرض':'إخفاء';errPaint()};
$('errCopy').onclick=async()=>{const a=errGet();const t='Precommissioning '+(window.APPV||'')+' · '+navigator.userAgent+'\n'+(a.length?a.map(errFmt).join('\n'):'مفيش أخطاء');const ok=await copyText(t);toast(ok?'✔ اتنسخ سجل الأخطاء':'⚠ تعذر النسخ',ok?'ok':'bad')};
$('errClr').onclick=()=>{try{localStorage.removeItem('secpc:errlog')}catch(e){}errPaint();toast('✔ اتمسح سجل الأخطاء')};
async function stoPaint(){const st=$('stoSt'),bar=$('stoBar');let ls=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);ls+=(k.length+(localStorage.getItem(k)||'').length)*2}}catch(e){}
 const mb=x=>'\u2066'+(x/1048576).toFixed(x<1048576?2:1)+' MB\u2069',LSMAX=5*1048576,lp=ls/LSMAX;let txt='التخزين السريع: '+mb(ls)+' من حوالي '+mb(LSMAX),pct=lp;
 try{if(navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate();if(e&&e.quota){txt+=' · الكلي: '+mb(e.usage||0)+' من '+mb(e.quota);pct=Math.max(lp,(e.usage||0)/e.quota)}}
  const per=navigator.storage&&navigator.storage.persisted?await navigator.storage.persisted():false;txt+=per?' · ✔ محمي من المسح التلقائي':''}catch(e){}
 if(pct>.8)txt='⚠ المساحة قربت تخلص — امسح نماذج محفوظة قديمة أو صدّر نسخة احتياطية. '+txt;
 st.textContent=txt;bar.className='stobar'+(pct>.9?' bad':pct>.7?' warn':'');bar.firstChild.style.width=Math.max(2,Math.min(100,pct*100)).toFixed(0)+'%'}
setTimeout(()=>{try{let ls=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);ls+=(localStorage.getItem(k)||'').length*2}if(ls>4.2*1048576)toast('⚠ مساحة التخزين على الجهاز قربت تخلص — افتح ⚙ الإعدادات','bad')}catch(e){}},4000);
$('setClose').onclick=()=>$('setModal').classList.add('hidden');$('setModal').onclick=e=>{if(e.target.id==='setModal')$('setModal').classList.add('hidden')};
['edcard','lvrEd'].forEach(id=>{const c=$(id);if(!c)return;const clr=e=>{if(e.target.closest('.edbtns'))return;['edMsg','lvrMsg'].forEach(m=>{const x=$(m);if(x&&c.contains(x))x.textContent=''})};c.addEventListener('input',clr);c.addEventListener('click',clr)});
['lgq','lvrq'].forEach(id=>{const i=$(id);if(i)i.addEventListener('input',()=>{['edMsg','lvrMsg'].forEach(m=>{const x=$(m);if(x)x.textContent=''})})});

lvStoreLoad();lvRender();lvTypePaint();
/* ملف إكسيل المقايسات MV بيفضل محفوظ على الجهاز بعد ما تقفل التطبيق */
idbGet('mvdata').then(d=>{if(!d||!Array.isArray(d.r)||dataRows.length)return;headers=d.h||[];dataRows=d.r;const geo=geoMv();if(!d.geo&&geo.fix.length+geo.rev.length){d.geo=geo;idbSet('mvdata',d).catch(()=>{});geoDone(geo)}else geoDone(d.geo||geo,true);$('search').disabled=false;$('dropTitle').textContent='✔ '+(d.f||'ملف المقايسات');
 note('ملف المقايسات «'+(d.f||'')+'» محمّل ('+dataRows.length+' صف) — ابحث برقم المقايسة أو الكود الداخلي أو رقم المحطة، أو ارفع ملف أحدث.','good');try{if(window.bcRefresh)bcRefresh()}catch(e){}}).catch(()=>{});
setTab('log');
syncInit();
/* ===================== v85: ترتيب الواجهة (هيدر الموبايل + كارت ملف الإكسيل) ===================== */
(function(){
 const MQ=matchMedia('(max-width:700px)'),p=document.querySelector('.brand p'),h1=document.querySelector('.brand h1');
 // رقم الإصدار بيظهر في سطر الشركة على الموبايل عشان العنوان يفضل سطر واحد
 if(p&&!p.querySelector('.vmini')){const v=document.createElement('span');v.className='vmini';v.textContent=(window.APPV||'')+' · ';p.prepend(v)}
 // كارت ملف الإكسيل: بعد ما الملف يتحمّل بيصغر لشريط فيه اسم الملف وزرار «تغيير الملف»
 function mini(dropId,titleId,fileId,count){
  const drop=$(dropId),title=$(titleId),file=$(fileId);if(!drop||!title||!file)return;
  const card=drop.closest('.card'),bar=document.createElement('div'),t=document.createElement('span'),b=document.createElement('button');
  bar.className='xlmini hidden';t.className='xlm-t';b.type='button';b.className='ghost sm';b.textContent='تغيير الملف';b.onclick=()=>file.click();
  bar.append(t,b);drop.after(bar);
  const upd=()=>{const s=title.textContent.trim(),ok=s.charAt(0)==='✔';if(card)card.classList.toggle('xlloaded',ok);bar.classList.toggle('hidden',!ok);
   if(ok){const n=count?count():0,nm=document.createElement('bdi');nm.textContent=s.replace(/^✔\s*/,'').replace(/\s*—\s*اضغط لتغيير الملف\s*$/,'');t.replaceChildren('📄 ',nm);if(n)t.append(' · '+n+' مقايسة')}};
  new MutationObserver(upd).observe(title,{childList:true,characterData:true,subtree:true});upd();
 }
 // تبويبات MV على الموبايل بأسماء قصيرة عشان تبقى سطر واحد
 const TL={msg:['كليشة الأصول','الكليشة'],forms:['نماذج ما قبل التشغيل','النماذج'],log:['سجل الاختبارات','السجل']};
 function tabLabels(){document.querySelectorAll('#tabs button').forEach(b=>{const l=TL[b.dataset.tab],s=b.querySelector('span');if(l&&s)s.textContent=l[MQ.matches?1:0]})}
 tabLabels();if(MQ.addEventListener)MQ.addEventListener('change',tabLabels);else if(MQ.addListener)MQ.addListener(tabLabels);
 mini('drop','dropTitle','source',()=>dataRows.length);
 mini('lvDrop','lvDropTitle','lvFile',null);
})();
/* ===================== واجهة الموقع (موبايل): خط المسار · السجل · الإدخال ===================== */
/* تنبيه السجل بقى خط مسار واحد: المقايسة واقفة فين وإيه اللي ناقص دلوقتي */
var fuAlert0=regAlertFill;
regAlertFill=function(el){
 fuAlert0(el);if(!el||!approved)return;const est=String(approved[cols().estimate]||'').trim(),rec=regFind(est);if(!rec)return;
 const s=recStatus(rec),o=pipeFor(est);if(s.complete||!o)return;
 fuTrack(el,o,s.untested,s.miss,()=>openEditor(rec,'edit'))};
function fuTrack(el,o,un,miss,open){
 el.className='regalert futrack';el.replaceChildren();
 const line=document.createElement('ol');line.className='fu-line';
 PIPE_ST.forEach(([k,,lb])=>{const li=document.createElement('li');li.className=o.done[k]?'d':o.cur===k?'c':'';if(o.cur===k)li.setAttribute('aria-current','step');li.append(document.createElement('i'),k==='email'?'الإيميل':lb);line.append(li)});
 const now=document.createElement('div');now.className='fu-now';const h=document.createElement('b');h.textContent=o.cur?PIPE_WAIT[o.cur]:'فيه بيانات ناقصة';now.append(h);
 const add=(t,a)=>{if(!a.length)return;const p=document.createElement('p');const q=document.createElement('span');q.textContent=t;p.append(q,a.join('، '));now.append(p)};
 add('معدات لسه ما اتختبرتش: ',un);add('ناقص في السجل: ',miss);
 const b=document.createElement('button');b.type='button';b.textContent='افتحها في السجل';b.onclick=open;el.append(line,now,b)}
/* أيقونات الشريط من نفس عيلة أيقونات التطبيق */
var fuCb0=cbPaint;
cbPaint=function(){fuCb0();const r=$('cbReg');if(!r)return;
 [['cbMsg','msg'],['cbForms','forms'],['cbReg',/افتحها/.test(r.textContent)?'book':'plus'],['cbChange','swap']].forEach(([id,n])=>{const b=$(id),t=b.textContent.replace(/^[^\u0600-\u06FF]+/,'').trim();b.innerHTML=ic(n,19)+'<span>'+t+'</span>';b.title=t;b.setAttribute('aria-label',t)});
 document.body.classList.toggle('has-est',!!approved&&tab!=='lv');fuLv()};
/* LV: نفس خط المسار، وكارت الاختيار بيتطوي لما نموذج يتفتح */
var fuSel=null;
function fuLv(){const f=tab==='lv'?lvForms.find(z=>z.key===lvSel):null,B=document.body.classList;B.toggle('has-lv',!!f);
 if(!f||f.key!==fuSel){fuSel=f?f.key:null;B.remove('lv-pick')}
 let el=$('lvTrack');if(!el){el=document.createElement('div');el.id='lvTrack';$('lvFormPane').prepend(el)}
 const est=f?lvCur(f).est:'',r=est&&lvrFind(est),o=r&&pipeFor(est),s=r&&lvrStatus(r);
 const show=!!(o&&o.regLv&&s&&!s.complete&&(s.un.length||s.miss.length));el.className='hidden';B.toggle('lv-tracked',show);
 if(show)fuTrack(el,o,s.un,s.miss,()=>lvrOpen(r,'edit'))}
var fuCh0=$('cbChange').onclick;$('cbChange').onclick=e=>{if(tab==='lv')document.body.classList.add('lv-pick');fuCh0(e)};
try{cbPaint();paintRegAlert()}catch(e){if(window.logErr)logErr('field-ui: '+e.message)}
/* ===================== الكليشة وجدول الأسبوع: ترتيب أسرع للموقع ===================== */
/* الكليشة: اللي بتكتبه بإيدك فوق، واللي جاي من ملف المقايسات مطوي تحته */
var CW_MINE=['date','time','desc','phone'],cwXlOpen=null;
function cwNextDays(n){const a=[],d=new Date();while(a.length<n){d.setDate(d.getDate()+1);if(d.getDay()!==5)a.push(ymd(d))}return a}
function cwLayout(){const box=$('mfields');if(!box||!box.children.length||box.querySelector('.cw-xl'))return;
 const f=k=>box.querySelector('.mf[data-k='+k+']'),tpl=box.querySelector('.dtpl');
 const det=document.createElement('details');det.className='cw-xl';const sm=document.createElement('summary'),inn=document.createElement('div');inn.className='mgrid';sm.innerHTML='<b>من ملف المقايسات</b><span></span>';
 MFIELDS.forEach(([k])=>{if(!CW_MINE.includes(k)&&f(k))inn.append(f(k))});det.append(sm,inn);sm.onclick=()=>{cwXlOpen=!det.open};
 const days=document.createElement('div');days.className='cw-days';
 cwNextDays(4).forEach(d=>{const b=document.createElement('button');b.type='button';b.className='ghost sm';b.dataset.d=d;b.innerHTML='<b></b><bdi></bdi>';b.children[0].textContent=WK_DAYS[new Date(d+'T00:00').getDay()];b.children[1].textContent=d.slice(8)+'-'+d.slice(5,7);
  b.onclick=()=>{const k=clxCurKey(),old=k&&(clxEntries(M.reqNo).find(x=>x.key===k)||{}).date;if(old&&old!==d)toast('📅 موعدها في الجدول اتنقل من '+fmtDate(old)+' إلى '+fmtDate(d));M.date=d;EDITED.date=true;const i=f('date').querySelector('input');if(i)i.value=d;mgSave();paintMsg();box.dispatchEvent(new Event('input'))};days.append(b)});
 box.prepend(f('date'),f('time'),days,f('desc'),...(tpl?[tpl]:[]),f('phone'));box.append(det)}
var cwR0=renderMsg;renderMsg=function(r){cwR0(r);cwLayout();cwPaint()};
var cwP0=paintMsg;paintMsg=function(){cwP0();const l=document.querySelector('#mfields .mf[data-k=link] input');if(l&&l!==document.activeElement&&l.value!==(M.link||''))l.value=M.link||'';cwPaint()};
/* المقايسة اليدوي: نفس الفكرة */
$('manForm').addEventListener('input',e=>{if(e.target.id==='man_coord'){const l=$('man_loc');if(l)l.value=coLink(e.target.value)}});
function cwPaint(){const box=$('mfields'),det=box&&box.querySelector('.cw-xl');if(!det)return;
 box.querySelectorAll('.mf').forEach(w=>w.classList.toggle('cw-empty',!String(M[w.dataset.k]||'').trim()));
 box.querySelectorAll('.cw-days button').forEach(b=>b.classList.toggle('on',b.dataset.d===M.date));
 const miss=[['consultant','الاستشاري'],['reqNo','رقم الطلب'],['district','الحي'],['coords','الأحداثيات']].filter(([k])=>!String(M[k]||'').trim()).map(x=>x[1]);
 const s=det.querySelector('summary span');s.textContent=miss.length?'ناقص: '+miss.join('، '):[M.consultant,M.district].filter(Boolean).join('، ');s.classList.toggle('bad',!!miss.length);
 if(cwXlOpen==null&&miss.length)det.open=true;else if(cwXlOpen!=null)det.open=cwXlOpen}
/* الناقص وزراير الإرسال مع بعض (على الموبايل ثابتين تحت) */
(function(){const w=$('mwarn'),b=document.querySelector('#panelMsg .mbtns');if(!w||!b)return;const d=document.createElement('div');d.className='cw-send';w.before(d);d.append(w,b);
 if(innerWidth<=700){const l=$('mloc');if(l)document.querySelector('#mMore .mmenu').prepend(l)}})();
/* الأسبوع: شريط الأيام فوق القايمة — عدد المقايسات في كل يوم، والضغط بينزل لليوم */
var cwW0=wkRender;wkRender=function(){cwW0();try{cwWeek()}catch(e){if(window.logErr)logErr('week: '+e.message)}};
function cwWeek(){const list=$('wkList'),rows=wkRows(),today=ymd(new Date());let s=$('wkDays');if(!s){s=document.createElement('div');s.id='wkDays';list.before(s)}s.replaceChildren();
 const [a,b]=wkRange();$('wkTitle').textContent='';const sp=document.createElement('bdi');sp.textContent=fmtDate(a);const sp2=document.createElement('bdi');sp2.textContent=fmtDate(b);$('wkTitle').append(sp,' إلى ',sp2);
 for(let i=0;i<7;i++){const x=new Date(WK.start);x.setDate(x.getDate()+i);const d=ymd(x),n=rows.filter(r=>r.date===d).length;if(i===6&&!n)continue;
  const e=document.createElement('button');e.type='button';e.className=(n?'':'zero')+(d===today?' today':'');e.style.setProperty('--dc','#'+WK_COL[x.getDay()]);e.innerHTML='<span></span><b></b><small></small>';
  e.children[0].textContent=WK_DAYS[x.getDay()];e.children[1].textContent=n||'فاضي';e.children[2].textContent=d===today?'النهارده':d.slice(8)+'-'+d.slice(5,7);e.disabled=!n;
  e.onclick=()=>{const h=list.querySelector('.wk-day[data-d="'+d+'"]');if(h)h.scrollIntoView({behavior:MOTION?'smooth':'auto',block:'start'})};s.append(e)}
 s.style.gridTemplateColumns='repeat('+s.children.length+',1fr)';s.classList.toggle('hidden',!rows.length);
 /* اللي اتفحصت بتبان من الجدول نفسه */
 const R=[...list.querySelectorAll('.wk-row')];rows.forEach((d,i)=>{const r=R[i];if(!r)return;const o=pipeFor(d.est);if(o&&o.done.test){r.classList.add('tested');r.children[0].append(wkBdi('wk-ok','✔ اتفحصت'))}
  else if(d.date<today){r.classList.add('late');r.children[0].append(wkBdi('wk-ok','لسه ما اتفحصتش'))}})}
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
/* ===================== نسخة الكمبيوتر: استغلال عرض الشاشة ===================== */
var DK=matchMedia('(min-width:1000px)');
/* التبويبات كلها في صف واحد (الأصول MV/LV + تبويباتها) */
(function(){const a=$('toptabs'),b=$('tabs'),c=document.querySelector('#panelLV .lvsubtabs');if(!a||!b)return;const n=document.createElement('div');n.className='navrow';a.before(n);n.append(a,b);if(c)n.append(c)})();
/* جدول الأسبوع على الكمبيوتر: عمود لكل يوم */
var dkW0=wkRender;wkRender=function(){dkW0();try{if(DK.matches)dkWeek();else $('wkList').classList.remove('board')}catch(e){if(window.logErr)logErr('week-board: '+e.message)}};
function dkWeek(){const L=$('wkList'),rows=wkRows();L.classList.toggle('board',!!rows.length);if(!rows.length)return;const R=[...L.querySelectorAll('.wk-row')],today=ymd(new Date()),C={};let n=0;const frag=document.createDocumentFragment();
 for(let i=0;i<7;i++){const x=new Date(WK.start);x.setDate(x.getDate()+i);const d=ymd(x),k=rows.filter(r=>r.date===d).length;if(i===6&&!k)continue;n++;
  const c=document.createElement('section');c.className='wk-col'+(d===today?' today':'');const h=document.createElement('h3');h.style.background='#'+WK_COL[x.getDay()];const b=document.createElement('b');b.textContent=WK_DAYS[x.getDay()];const s=document.createElement('span');s.append(wkBdi('',d.slice(8)+'-'+d.slice(5,7)),d===today?' النهارده':'');const m=document.createElement('em');m.textContent=k||'';h.append(b,s,m);c.append(h);
  if(!k){const e=document.createElement('p');e.textContent='فاضي';c.append(e)}C[d]=c;frag.append(c)}
 rows.forEach((r,i)=>{if(C[r.date]&&R[i])C[r.date].append(R[i])});L.replaceChildren(frag);L.style.setProperty('--n',n)}
DK.addEventListener('change',()=>{if(!$('wkModal').classList.contains('hidden'))wkRender();document.querySelectorAll('.dashmore').forEach(d=>d.open=false)});
/* تجهيز الأسبوع من أول تبويب الكليشة (ظاهر حتى لو مفيش مقايسة مختارة) */
(function(){const s=$('s1');if(!s)return;const d=document.createElement('div');d.id='wpEntry';d.innerHTML='<div><b>شغل الأسبوع</b><small>كليشات ونماذج كل المقايسات مرة واحدة</small></div><button type="button" id="wpGo">تجهيز الأسبوع</button><button type="button" class="ghost" id="wpGoPrint">اطبع وابعت الأسبوع</button>';s.before(d);
 $('wpGo').onclick=bcOpen;$('wpGoPrint').onclick=()=>{if(!WK.start)WK.start=wkBest();const r=wkRows();if(!r.length){toast('مفيش مقايسات في الأسبوع ده. ابدأ بـ «تجهيز الأسبوع»','bad');return}wpOpen(r)}})();
/* تنضيف مسودات الجهاز مرة في اليوم: الفاضي، واللي مقايسته خلصت من أكتر من 6 شهور ونماذجها محفوظة */
function tidyDrafts(){let n=0;const keep=approved?draftKey():'',done=new Set(),saved=new Set(svAll().filter(x=>x.kind==='main').map(x=>eqKey(x.est)));Object.values(LOG).forEach(l=>{if(l.done==='OK'&&Date.now()-(l.ts||Date.now())>180*864e5&&saved.has(eqKey(l.est)))done.add(eqKey(l.est))});
 Object.keys(localStorage).forEach(k=>{const m=/^(secpc|secmsg):(?:secpc:)?([^|]+)\|/.exec(k);if(!m||k===keep||k==='secmsg:'+keep)return;try{if(done.has(eqKey(m[2]))){localStorage.removeItem(k);n++;return}const d=JSON.parse(localStorage.getItem(k)||'null');
  if(m[1]==='secmsg'?d&&!Object.keys(d).length:d&&d.q&&d.v&&!wpTotal(d.q)&&!Object.values(d.v).some(v=>Object.values(v||{}).some(x=>String(x||'').trim()))){localStorage.removeItem(k);n++}}catch(e){}});return n}
setTimeout(()=>{try{const d=ymd(new Date());if(localStorage.getItem('secpc:tidy')!==d){tidyDrafts();lsSet('secpc:tidy',d)}}catch(e){}},9000);
/* ===================== v92: حفظ مع التصدير، المعدات بضغطة، السجل، المسار، الأيقونات ===================== */
/* ---- أي تصدير (Excel أو PDF أو طباعة) بيحفظ النموذج لوحده ---- */
var SV_SEEN={};   /* آخر نسخة محفوظة الشاشة شايلاها: key -> ts */
function svSeen(e){if(e&&e.key)SV_SEEN[e.key]=e.ts||0;return e}
/* نفس المقايسة تتحفظ في نفس المكان حتى لو كود الفرع اتكتب بعدين */
function svKeyMain(est,br){const k='main|'+est+'|'+br,L=svAll().filter(x=>x.kind==='main'&&eqKey(x.est)===eqKey(est));
 if(L.some(x=>x.key===k))return k;const o=L.sort((a,b)=>(b.ts||0)-(a.ts||0)).find(x=>!br||!String(x.branch||'').trim()||WPF);return o?o.key:k}
/* هل المحفوظ فيه بيانات مش موجودة قدامك؟ */
function svLoses(old,q,v){const has=x=>x===true||(typeof x!=='boolean'&&String(x==null?'':x).trim()!=='');
 return Object.keys(old.q||{}).some(i=>(+old.q[i]||0)>(+(q||{})[i]||0))||Object.keys(old.v||{}).some(u=>+u.split(':')[1]<(+(old.q||{})[u.split(':')[0]]||0)&&Object.keys(old.v[u]||{}).some(a=>has(old.v[u][a])&&!has(((v||{})[u]||{})[a])))}
async function svAuto(kind){try{
 let key,now;
 if(kind==='lv'){const f=lvForms.find(z=>z.key===lvSel)||lvForms[0];if(!f)return '';if(lvSel!==f.key)lvSel=f.key;const c=lvCur(f);
  if(!c.est){toast('⚠ النموذج مش هيتحفظ: اكتب رقم المقايسة الأول','bad');return ' مااتحفظش: رقم المقايسة فاضي.'}
  key='lv|'+c.est+'|'+(f.eqType||'');now={q:{0:1},v:{'0:0':f.vals,'0:1':f.chk}}}
 else{const c=cols(),est=String(approved[c.estimate]||'').trim();
  if(!est){toast('⚠ النماذج مش هتتحفظ: رقم المقايسة فاضي','bad');return ' مااتحفظتش: رقم المقايسة فاضي.'}
  key=svKeyMain(est,String(approved[c.branch]||'').trim());now={q:quantities,v:values}}
 const it=svAll().find(x=>x.key===key);
 if(it&&(it.ts||0)>(SV_SEEN[key]||0)){   /* فيه حفظ أحدث من اللي قدامك (جهاز تاني مثلاً) */
  let old=null,loc=SVL[key];if(loc&&(loc.ts||0)>=(it.ts||0)){await svData(loc);try{old=JSON.parse(loc.data)}catch(e){}}
  if(!old&&SYNC_URL)try{const j=await (await fetchT(svUrl('saved=get&key='+encodeURIComponent(key)))).json();if(j.ok&&j.item)old=JSON.parse(j.item.data)}catch(e){}
  const o=old&&(kind==='lv'?old.f&&{q:{0:2},v:{'0:0':old.f.vals,'0:1':old.f.chk}}:old);if(o&&kind==='lv')now.q={0:2};
  if((!o||svLoses(o,now.q,now.v))&&!confirm('المقايسة دي ليها نماذج محفوظة قبل كده ('+(it.savedAt||'')+')'+(o?' وفيها بيانات مش موجودة في اللي قدامك.':' وتعذر فتحها للمقارنة.')+'\n\nموافق = احفظ اللي قدامي مكانها\nإلغاء = سيب المحفوظ زي ما هو وكمّل التصدير'))return ' المحفوظ القديم فضل زي ما هو.'}
 if(kind==='lv')svSaveLv();else svSaveMain();return ' واتحفظ لوحده.'
 }catch(e){if(window.logErr)logErr('svAuto: '+e.message);toast('⚠ تعذر الحفظ: '+e.message,'bad');return ' بس تعذر الحفظ.'}}

/* ---- اختيار المعدات بضغطة ---- */
renderChoices=function(){const box=$('choices');box.className='wpeq choices';box.replaceChildren();
 FORMS.forEach((f,i)=>{const n=+quantities[i]||0,m=WP_EQ.find(e=>e.i===i),l=m?m.l:(AR_NAME[f.name]||f.name),w=document.createElement('span');w.className='wpe'+(n?' on':'');
  const set=x=>{quantities[i]=Math.max(0,Math.min(30,x));renderChoices()},a=document.createElement('button');a.type='button';a.className='add';a.textContent=l+(n?' × '+n:'');a.setAttribute('aria-label','زوّد '+l+(n?'، العدد '+n:''));a.onclick=()=>set(n+1);w.append(a);
  if(n){const s=document.createElement('button');s.type='button';s.className='sub';s.textContent='−';s.setAttribute('aria-label','نقّص '+l);s.onclick=()=>set(n-1);w.append(s)}box.append(w)});
 afterQty(true)};

/* ---- تعديل السجل: المعدات والتوقيعات الأول ---- */
function edArrange(boxId,E,okKeys,sum){const box=$(boxId);if(!box)return;const edit=E.mode==='edit',q=s=>box.querySelector(s),mk=(t,c,x)=>{const e=document.createElement(t);e.className=c;if(x)e.textContent=x;return e};
 const base=[...box.children].filter(e=>e.classList.contains('edf')&&e.dataset.k&&!okKeys.includes(e.dataset.k)),oks=okKeys.map(k=>q('.edf[data-k="'+k+'"]')).filter(Boolean);
 const secs=[...box.querySelectorAll(':scope>.edsec')],row=q('.eqrow'),cab=q('#edCab'),bt=q('.edbtns'),note=[...box.children].find(e=>e.classList.contains('edf')&&!e.dataset.k);
 const two=mk('div','ed2'),A=mk('section','edc'),B=mk('section','edc');A.append(mk('h3','','المعدات'),row);if(cab)A.append(cab);A.append(mk('p','edhint','اضغط على المعدة: مطلوبة، وبعدها تم الاختبار، وبعدها تتشال'));
 B.append(mk('h3','','التوقيعات والاعتماد'));oks.forEach(e=>{e.classList.add('okrow');const o=e.querySelector('option[value=""]');if(o)o.textContent='لسه';B.append(e)});if(note)B.append(note);secs.forEach(e=>e.remove());two.append(A,B);
 const d=mk('details','edbase'),s=mk('summary',''),g=mk('div','edgrid');g.append(...base);s.append(mk('b','','بيانات المقايسة'),mk('span','',edit?sum.filter(Boolean).join('، '):''));d.append(s,g);d.open=!edit||base.some(e=>e.classList.contains('miss'));
 const hint=box.querySelector('.lgfillnote:not(#edMsg):not(#lvrMsg):not(#edCabSt)'),dup=q('.dupwarn');if(hint)g.append(hint);if(dup)g.append(dup);
 edit?box.insertBefore(two,bt):0;box.insertBefore(d,bt);if(!edit)box.insertBefore(two,bt);
 /* الحفظ سطر واحد، والباقي في «المزيد» */
 const [sv,...rest]=[...bt.querySelectorAll('button')];sv.className='edsave';if(rest.length&&edit){const m=mk('button','ghost edmore','المزيد');m.type='button';m.onclick=e=>{e.stopPropagation();popMenu(m,rest.map(b=>[b.textContent.replace(/^[^\u0600-\u06FF]+/,''),()=>b.click(),b.style.color?'bad':'']))};rest.forEach(b=>b.hidden=true);sv.after(m)}}
var edR0=renderEditor0;renderEditor0=function(){edR0();const r=ED.rec;edArrange('edForm',ED,OKF.map(x=>x[0]),[r.wtype,r.net,r.date&&fmtDate(r.date),r.region,r.supervisor])};
var lvrR0=lvrRenderEd0;lvrRenderEd0=function(){lvrR0();const r=LVE.rec;edArrange('lvrForm',LVE,LVR_OK.map(x=>x[0]),[r.wtype,r.feeder,r.instdate,r.region])};

/* ---- المسار: صف لكل مقايسة، والتفاصيل بضغطة ---- */
var PP_IC={clx:'msg',forms:'forms',reg:'book',test:'flask',sig:'pen',email:'mail',done:'flag'},ppRow0=ppRow;
function ppHead(){const h=document.createElement('div');h.className='pphead';['المقايسة','واقفة عند','التأخير','الخطوة الجاية'].forEach(t=>{const s=document.createElement('span');s.textContent=t;h.append(s)});return h}
ppRow=function(o){const f=ppRow0(o),r=document.createElement('div'),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};r.className=f.className;
 f.querySelectorAll('.ppst').forEach((b,i)=>{b.querySelector('i').innerHTML=ic(PP_IC[PIPE_ST[i][0]]||'flag',14)});
 const s=el('button','pp-sum'),w=el('span','pp-w'),bar=el('span','pp-bar'),h=f.querySelector('.pp-h');s.type='button';
 w.append(el('b','',o.cur?PIPE_WAIT[o.cur]:'خلصت كل المراحل'));PIPE_ST.forEach(([k])=>bar.append(el('i',o.done[k]?'d':o.cur===k?'c':'')));w.append(bar);
 const late=o.cur&&o.age>0,ag=el('span','pp-a'+(late?' late':''),!o.cur?'—':o.age==null?'من غير ميعاد':o.age<0?'الفحص '+fmtDate(o.tdate):o.age===0?'النهارده':'من '+o.age+' يوم');s.append(h,w,ag);
 const B=[...f.querySelectorAll('.ppacts button')],p=o.cur&&(B.find(b=>/^✔/.test(b.textContent))||B.find(b=>/السجل/.test(b.textContent))),go=el('span','pp-go');
 if(p){const b=el('button','pp-next',/السجل$/.test(p.textContent)&&o.reg?'افتح السجل':p.textContent.replace(/^[^\u0600-\u06FF]+/,''));b.type='button';b.onclick=()=>p.click();go.append(b)}
 const m=el('div','pp-more');m.append(f.querySelector('.ppsteps'),f.querySelector('.ppacts'));const k=o.k||o.est,set=v=>{m.hidden=!v;s.setAttribute('aria-expanded',v);r.classList.toggle('open',v)};
 set(!!(PP.open===k||(PP.hl&&o.k===PP.hl)));s.onclick=()=>{const v=m.hidden;PP.open=v?k:null;set(v)};r.append(s,go,m);return r};
/* شغلي ← النهارده: اللي مستني منك، الأكتر تأخير الأول */
function tdLate(box){const L=ppList().filter(o=>o.cur&&o.age>0).sort((a,b)=>b.age-a.age);if(!L.length)return;const sec=tdSec(box,'⚠','متأخرة ومحتاجة منك',L.length),l=document.createElement('div');l.className='pplist';l.append(ppHead(),...L.slice(0,6).map(ppRow));sec.append(l);
 if(L.length>6){const b=document.createElement('button');b.type='button';b.className='ghost';b.textContent='اعرض الكل في المسار';b.onclick=()=>wtGo('pp');sec.append(b)}}

/* ---- أيقونات خطية بدل الإيموجي في الزراير والعناوين ---- */
var EMO={'📅':'cal','🗓':'cal','🧭':'path','🔍':'search','🔎':'search','⚙':'gear','💬':'msg','📋':'forms','📒':'book','🔄':'swap','↻':'swap','↺':'swap','⚡':'mv','🔌':'lv','📂':'folder','☁':'cloud','✍':'pen','✎':'pen','⛶':'max','📍':'pin','💾':'save','📷':'cam','🖼':'img','✕':'x','⬇':'dl','🖨':'print','📊':'chart','🗂':'folder','📦':'box','☰':'menu','⬆':'up','🎲':'swap','🎨':'look','🧩':'grid','🔤':'note','✨':'star','⭐':'star','🛠':'gear','🖥':'screen','📖':'book','🧰':'box','🛟':'save','💽':'save','🐞':'warn','🗑':'trash','📄':'note','➕':'plus','＋':'plus','🔒':'lock','🔓':'lock','⏭':'cal','🧪':'flask','📧':'mail','🏁':'flag','⚠':'warn','⏳':'clock','📝':'note','🗺':'pin','👁':'eye','🚀':'star','📱':'screen','💡':'star','📲':'dl','ℹ':'note'};
var EMO_RE=new RegExp('^\\s*('+Object.keys(EMO).join('|')+')\\uFE0F?\\s*','u'),EMO_SEL='.toast,button,h2,h3,summary,.lockbar,.xlm-t,.drop .ic,.gsgrp,.cabbox>b,.eh-tag';
function emoFix(el){const n=[...el.childNodes].find(x=>x.nodeType!==3||x.data.trim());if(!n||n.nodeType!==3)return;const m=EMO_RE.exec(n.data);if(!m)return;
 const t=document.createElement('template');t.innerHTML=ic(EMO[m[1]],17);const rest=n.data.slice(m[0].length);n.data=(rest?' ':'')+rest;n.before(t.content);el.classList.add('hasic')}
function emoAll(root){if(root.nodeType!==1)return;if(root.matches(EMO_SEL))emoFix(root);root.querySelectorAll(EMO_SEL).forEach(emoFix)}
emoAll(document.body);
new MutationObserver(L=>{const S=new Set();L.forEach(m=>{if(m.target.closest&&m.target.closest('.paper,#printRoot'))return;const p=m.target.nodeType===3?m.target.parentElement:m.target;if(p&&p.matches&&p.matches(EMO_SEL))S.add(p);m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.localName!=='svg')emoAll(n)})});S.forEach(emoFix)}).observe(document.body,{childList:true,subtree:true,characterData:true});
try{renderChoices();if(ED&&ED.rec)renderEditor();if(LVE&&LVE.rec)lvrRenderEd()}catch(e){if(window.logErr)logErr('ui-v92: '+e.message)}
/* ===== تثبيت الكود ورقم المقايسة في جدول السجل: لوح عرض بس، والجدول الأصلي زي ما هو ===== */
function fzWrap(tb){return tb&&tb.closest('.lgtbl-wrap')}
function fzBuild(w){if(!w)return;let p=w.querySelector(':scope>.fzp');if(!p){p=document.createElement('div');p.className='fzp';p.setAttribute('aria-hidden','true');w.append(p);fzHook(w,p)}
 const T=w.querySelector(':scope>table'),R=[...T.tBodies[0].rows].filter(r=>r.dataset.k!=null);p.classList.toggle('hidden',!R.length);p.replaceChildren();if(!R.length)return;
 const t=document.createElement('table'),h=document.createElement('thead'),hr=document.createElement('tr'),b=document.createElement('tbody');t.className=T.className;t.dir='ltr';
 T.querySelectorAll('thead th.fx1,thead th.fx2').forEach(x=>{const c=x.cloneNode(true);c.removeAttribute('rowspan');c.onclick=()=>x.click();hr.append(c)});h.append(hr);
 R.forEach(r=>{const c=r.cloneNode(false);c.append(...[...r.cells].slice(0,2).map(x=>x.cloneNode(true)));c.onclick=()=>r.click();b.append(c)});t.append(h,b);p.append(t);fzSize(w)}
/* المقاسات من الجدول نفسه، عشان الصف يفضل قصاد صفه */
function fzSize(w){const p=w.querySelector(':scope>.fzp'),T=w.querySelector(':scope>table');if(!p||!p.firstChild||!w.offsetParent)return;const t=p.firstChild,H=T.tHead.getBoundingClientRect().height,r=T.tBodies[0].rows[0];if(!r||!H)return;const rh=r.getBoundingClientRect().height;
 const W=['fx1','fx2'].map(c=>T.tHead.querySelector('th.'+c).getBoundingClientRect().width);t.style.width=W[0]+W[1]+'px';p.style.width=W[0]+W[1]+'px';
 [...t.tHead.rows[0].cells].forEach((c,i)=>{c.style.cssText='box-sizing:border-box;height:'+H+'px;width:'+W[i]+'px;min-width:'+W[i]+'px;max-width:'+W[i]+'px'});
 [...t.tBodies[0].rows].forEach(x=>{[...x.cells].forEach((c,i)=>{c.style.boxSizing='border-box';c.style.height=rh+'px';c.style.width=c.style.minWidth=c.style.maxWidth=W[i]+'px'})})}
function fzHook(w,p){let on=null;const set=k=>{if(k===on)return;on=k;w.querySelectorAll('tbody tr').forEach(r=>r.classList.toggle('hv',k!=null&&r.dataset.k===k))};
 w.addEventListener('mouseover',e=>{const r=e.target.closest('tbody tr');set(r?r.dataset.k:null)});w.addEventListener('mouseleave',()=>set(null));
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>fzSize(w)).observe(w.querySelector(':scope>table'))}
var fzB0=rtBuild;rtBuild=function(k,rows,o){fzB0(k,rows,o);try{fzBuild(fzWrap(o.body));rtMark()}catch(e){if(window.logErr)logErr('freeze: '+e.message)}};
var fzM0=rtMark;rtMark=function(){fzM0();document.querySelectorAll('.lgtbl-wrap>.fzp').forEach(p=>{const T=p.parentElement.querySelector(':scope>table').tBodies[0].rows;[...p.querySelectorAll('tbody tr')].forEach((r,i)=>r.classList.toggle('sel',!!T[i]&&T[i].classList.contains('sel')))})};
try{renderTable();lvrRender()}catch(e){if(window.logErr)logErr('freeze: '+e.message)}
/* ===== حركة سلسة: التبويبات تعدّي بنعومة بدل ما تتبدّل فجأة ===== */
function vtRun(fn,dir){const D=document.documentElement;if(vtRun.busy||!vtRun.on||document.getElementById('splash')||D.classList.contains('nomotion')||!document.startViewTransition||document.hidden)return fn();
 D.classList.add('vt');D.style.setProperty('--vd',dir||1);const t=document.startViewTransition(()=>{vtRun.busy=1;try{fn()}catch(e){setTimeout(()=>{throw e})}finally{vtRun.busy=0}});
 const end=()=>{if(vtRun.cur===t)D.classList.remove('vt')};vtRun.cur=t;t.ready.catch(()=>{});t.finished.then(end,end)}
/* الاتجاه حسب مكان الزرار (عربي: الجاي على الشمال) */
(function(){const wrap=box=>{const B=[...box.querySelectorAll('button')];B.forEach((b,i)=>{const o=b.onclick;if(!o||b._vt)return;b._vt=1;
  b.onclick=e=>{if(b.classList.contains('on')||b.dataset.bn&&!/^(mv|lv)$/.test(b.dataset.bn))return o.call(b,e);const was=B.findIndex(x=>x.classList.contains('on'));vtRun(()=>o.call(b,e),was>=0&&i<was?1:-1)}})};
 ['tabs','toptabs','botnav'].forEach(i=>{const e=$(i);if(e)wrap(e)});document.querySelectorAll('.lvsubtabs').forEach(wrap)})();
var wtG0=wtGo;wtGo=function(k){const D=document.documentElement,open=WT.findIndex(x=>{const m=$(x[2]);return m&&!m.classList.contains('hidden')}),to=WT.findIndex(x=>x[0]===k);
 if(open>=0&&open!==to){D.style.setProperty('--vd',to>open?-1:1);D.classList.add('wtswap');clearTimeout(wtGo.t);wtGo.t=setTimeout(()=>D.classList.remove('wtswap'),360)}return wtG0(k)};
/* مفيش حركة انتقال وقت فتح الأداة: كانت بتترسم فوق شاشة البدء وتبيّن الرئيسية قبلها */
setTimeout(()=>{vtRun.on=1},0);
/* ===================== الشكل الجديد: القايمة الجانبية + الرئيسية ===================== */
/* عنصر بسطر واحد: el('div.cls','نص',عنصر,...) */
function el(t,...k){const [n,...c]=t.split('.'),e=document.createElement(n||'div');if(c.length)e.className=c.join(' ');if(n==='button')e.type='button';k.flat().forEach(x=>{if(x!=null&&x!==false)e.append(x)});return e}
function elIc(n,s){const t=document.createElement('template');t.innerHTML=ic(n,s||19);return t.content.firstChild}
function btn(cls,icn,label,fn){const b=el('button'+(cls?'.'+cls.trim().replace(/\s+/g,'.'):''),icn&&elIc(icn,18),label&&el('span',label));b.onclick=e=>{e.stopPropagation();fn(e)};return b}
var VW={v:'',est:null,kind:'',back:'home',stage:null,q:''},VW_R={};
(function(){const s=el('section');s.id='vw';document.querySelector('main.wrap').prepend(s)})();
function vwGo(v,o){o=o||{};['tdModal','wkModal','ppModal','gsModal','setModal','svModal','cmdM','smM'].forEach(i=>{const m=$(i);if(m)m.classList.add('hidden')});['edcard','lvrEd'].forEach(i=>{const m=$(i+'M');if(m&&m.classList.contains('open'))edModal(i,false)});
 const run=()=>{if(v!=='file')VW.back=v;else if(VW.v!=='file')VW.back=VW.v||(tab==='lv'&&LVT==='reg'?'lvreg':tab==='log'?'log':'home');VW.v=v;if(v==='file'){VW.est=o.est;VW.kind=o.kind||''}if(o.stage)VW.stage=o.stage;document.body.dataset.view=v;vwRender();navPaint();scrollTo(0,o.y||0)};
 if(VW.v===v&&v!=='file')run();else vtRun(run,o.dir||-1)}
function vwOff(){if(!VW.v)return;VW.v='';delete document.body.dataset.view;$('vw').replaceChildren()}
function vwRender(){const f=VW_R[VW.v];if(!f)return;try{f($('vw'))}catch(e){setTimeout(()=>{throw e})}}
/* أي حفظ (من الجهاز أو المزامنة) يحدّث الشاشة المفتوحة */
var vwT=0;function vwDirty(){if(!VW.v||vwT)return;vwT=requestAnimationFrame(()=>{vwT=0;if(VW.v&&!document.querySelector('.bd-ghost'))vwRender();navPaint()})}
(function(){const a=logSave,b=lvrSave,c=svStore,d=svApplyRemote;logSave=function(){a();vwDirty()};lvrSave=function(){b();vwDirty()};svStore=function(){const r=c.apply(this,arguments);vwDirty();return r};svApplyRemote=function(){const r=d.apply(this,arguments);vwDirty();return r}})();
var vwTab0=setTab;setTab=function(x){vwOff();vwTab0(x);navPaint()};

/* ---------- أسماء وحسابات مشتركة ---------- */
var EQ_AR={TF:'محول','MV Cable':'كابل MV',OHL:'خط هوائي','LV Checklist':'لوحة LV','SMART RMU':'Smart RMU','SMART MRMU':'Smart MRMU','LV Cable':'كابل LV','LV Panel':'لوحة LV'};
function eqAr(e){const m=/^MV Cable \((\d+) من (\d+)/.exec(e);return m?'كابل MV ('+m[1]+' من '+m[2]+')':EQ_AR[e]||e}
function nAr(n,one,two,few,many){return n===1?one:n===2?two:n<=10?n+' '+few:n+' '+many}
function dAr(n){return nAr(n,'يوم','يومين','أيام','يوم')}
function recOf(est,kind){return kind==='lv'?lvrFind(est):regFind(est)}
function kindOf(est){return regFind(est)?'mv':lvrFind(est)?'lv':'mv'}
function stOf(r,kind){return kind==='lv'?(s=>({un:s.un,miss:s.miss,req:s.req,complete:s.complete}))(lvrStatus(r)):(s=>({un:s.untested,miss:s.miss,req:s.req,complete:s.complete}))(recStatus(r))}
var SIGS={mv:[['sigC','توقيع الاستشاري'],['stampC','ختم الاستشاري'],['sigA','توقيع الأصول']],lv:[['consSig','توقيع وختم الاستشاري'],['assetSig','توقيع الأصول']]};
var AFTER={mv:[['email','إيميل الاعتماد'],['odoo','البنود وكشف الإنجاز في Odoo'],['done','تم الانتهاء']],lv:[['photos','صور المعدة'],['email','إيميل الاعتماد'],['done','تم الانتهاء']]};
/* واقفة عند إيه بالظبط */
function whyOf(o){const r=o.reg,k=o.regLv?'lv':'mv';if(!o.cur)return 'خلصت كل المراحل';if(o.cur==='test'&&r){const u=stOf(r,k).un;return u.length?'باقي اختبار '+u.map(eqAr).join(' و'):'المعدات لسه ما اتحددتش'}
 if(o.cur==='sig'&&r){const m=SIGS[k].filter(([f])=>r[f]!=='OK').map(x=>x[1]);return 'مستنية '+m.join(' و')}return {clx:'محتاجة كليشة',forms:'محتاجة نماذج',reg:'مش متسجلة في السجل',test:'مستنية الفحص',sig:'مستنية التوقيعات',email:'مستنية إيميل الاعتماد',done:'مستنية تأكيد الانتهاء'}[o.cur]}
/* حفظ تعديل سريع على مقايسة في السجل، بنفس طريق الحفظ والمزامنة العادي ومع تراجع */
function recPut(kind,rec){rec.ts=Math.max(Date.now(),(rec.ts||0)+1);if(kind==='lv'){LVREG[rec.est]=rec;lvrSave();lvrQ(rec);lvrRender()}else{LOG[rec.est]=rec;logSave();qOp({type:'upsert',entry:rec});if(tab==='log'&&!VW.v)renderLog()}
 try{cbPaint();if(approved)paintRegAlert()}catch(e){}}
function recEdit(kind,est,fn,msg,quiet){const old=recOf(est,kind);if(!old)return null;const prev=JSON.parse(JSON.stringify(old)),rec=JSON.parse(JSON.stringify(old));rec.eq=rec.eq||{};fn(rec);if(JSON.stringify(rec)===JSON.stringify(old))return null;recPut(kind,rec);
 const mine=rec.ts,undo=()=>{const c=recOf(est,kind);if(!c||c.ts!==mine){toast('المقايسة اتعدّلت بعدها، فمينفعش التراجع. عدّلها من ملفها','bad');return}prev.ts=c.ts;recPut(kind,prev);if(typeof smRender==='function')smRender()};document.querySelectorAll('.toast').forEach(x=>{if(x._qe)x.remove()});if(!quiet){toast(msg||'اتحفظ',undefined,{label:'تراجع',fn:undo});const z=$('toasts').lastElementChild;if(z)z._qe=1}return undo}
/* المعدة خلصت أو رجعت مطلوبة */
function eqSet(r,kind,e,on){if(kind==='mv'&&e==='MV Cable'){const t=parseInt(r.cabTotal,10)||0;if(on&&t)r.cabDone=String(t);if(!on)r.cabDone='0'}r.eq[e]=on?'done':'req';if(on&&kind==='mv'&&!r.date)r.date=ymd(new Date())}
function cabSet(r,n){const t=parseInt(r.cabTotal,10)||0;n=Math.max(0,Math.min(t||99,n));r.cabDone=String(n);r.eq['MV Cable']=t&&n>=t?'done':'req';if(n&&!r.date)r.date=ymd(new Date())}
/* فتح المقايسة في الكليشة أو النماذج */
function estOpen(est,where){const o=pipeMap()[eqKey(est)]||{},d=clxEntries(est)[0]||{est,branch:o.branch||'',station:o.station||'',region:o.region||'',consultant:o.consultant||''};clxOpen(d);if(where==='forms'){setTab('forms');if(!units().length){const it=svAll().filter(x=>x.kind==='main'&&eqKey(x.est)===eqKey(est)).sort((a,b)=>(b.ts||0)-(a.ts||0))[0];if(it)return Promise.resolve(svOpenItem(it))}}return Promise.resolve()}
async function estExport(est){await estOpen(est,'forms');if(!units().length){toast('مفيش نماذج للمقايسة دي. اختار المعدات الأول','bad');return}runExport(true,false)}
function regAddOf(est){const o=pipeMap()[eqKey(est)]||{},r=xlRowOf(est,o.branch),x=r?xlInfo(r):{est,branch:o.branch||'',station:o.station||'',region:o.region||'',consultant:SEL.consultant.includes(cleanConsultant(o.consultant||''))?cleanConsultant(o.consultant):''};
 if(o.lv&&!svAll().some(z=>z.kind==='main'&&eqKey(z.est)===eqKey(est))){lvrNew(x);edModal('lvrEd',true)}else{ED={mode:'add',rec:recNew(x),orig:null};renderEditor();edModal('edcard',true)}}
/* الخطوة الجاية */
function nextAct(o){const est=o.est,k=o.regLv?'lv':'mv',ok=(f,q,m)=>{if(confirm(cdText(q)))recEdit(k,est,r=>{r[f]='OK'},m)};
 return {clx:['msg','اكتب الكليشة',()=>estOpen(est,'msg')],forms:['forms','جهّز النماذج',()=>estOpen(est,'forms')],reg:['plus','ضيفها للسجل',()=>regAddOf(est)],test:['flask','كمّل الفحص',()=>smOpen(est,'eq')],sig:['pen','سجّل التوقيع',()=>smOpen(est,'sig')],
  email:['mail','الإيميل اتبعت',()=>ok('email','تسجّل إن إيميل الاعتماد اتبعت للمقايسة '+est+'؟','اتسجل إيميل الاعتماد')],
  done:['flag','علّمها انتهت',()=>{const m=o.reg?AFTER[k].filter(([f])=>f!=='done'&&o.reg[f]!=='OK').map(x=>x[1]):[];ok('done','تسجّل إن المقايسة '+est+' انتهت؟'+(m.length?'\n\nخد بالك، لسه ناقص: '+m.join('، '):''),'اتسجلت منتهية')}]}[o.cur]||null}
function openList(){return ppList().filter(o=>o.cur)}
/* MV ولا LV؟ المقايسة اللي في السجلين بتتحسب في الاتنين، كل واحدة بحالتها */
function kdList(kd){const P=ppList0();if(!kd)return P;const main=tickGet('mainEst',()=>new Set(svAll().filter(x=>x.kind==='main').map(x=>eqKey(x.est)))),onlyLv=o=>o.regLv||(!o.reg&&o.lv&&!main.has(o.k));
 if(kd==='mv')return P.filter(o=>!onlyLv(o));const M={};Object.values(LVREG).forEach(r=>M[eqKey(r.est)]=r);
 return P.filter(o=>M[o.k]||onlyLv(o)).map(o=>o.regLv||!M[o.k]?o:pipeEval(Object.assign({},o,{reg:M[o.k],regLv:true})))}
/* LV خلصت من عندنا (كل المعدات اتعلّمت) ومستنية الاستشاري يطلبها */
function lvReady(o){return !!o.cur&&['sig','email','done'].includes(o.cur)}
var ppList0=ppList;ppList=function(){return PP.busy&&PP.kd?kdList(PP.kd):ppList0()};
function kdSeg(cur,fn){const s=el('div.kd-seg');[['','الكل'],['mv','MV'],['lv','LV']].forEach(([k,t])=>{const b=el('button'+(k===(cur||'')?'.on':''),t);b.setAttribute('aria-pressed',k===(cur||''));b.onclick=()=>fn(k);s.append(b)});return s}
var ppRn0=ppRender;ppRender=function(){PP.busy=1;try{ppRn0()}finally{PP.busy=0}const F=document.querySelector('#ppModal .ppfilt');if(F)F.prepend(kdSeg(PP.kd,k=>{PP.kd=k;PP.n=60;ppRender()}))};
var ppOp0=ppOpen;ppOpen=function(o){PP.kd=(o&&o.kd)||'';ppOp0(o)};
function lateSort(a,b){return (b.age==null?-1e9:b.age)-(a.age==null?-1e9:a.age)}
function ageTag(o){return o.cur&&o.age>0?el('span.v-tag.bad',dAr(o.age)):o.cur&&o.age===0?el('span.v-tag','النهارده'):null}
function ltr(t){const b=document.createElement('bdi');b.textContent=t;return b}

/* ---------- القايمة الجانبية (كمبيوتر) ---------- */
function newMenu(a){popMenu(a,[['مقايسة MV',()=>{setTab('log');newEditor();edModal('edcard',true)}],['مقايسة LV',()=>{setTab('lv');document.querySelector('[data-lvt=reg]').click();lvrNew();edModal('lvrEd',true)}]])}
/* يختار الجزء الأول وبعدين يعرضه، عشان النموذج ما يومضش قبل السجل */
var lvSub=k=>{const b=vtRun.busy;vtRun.busy=1;try{const t=document.querySelector('[data-lvt='+k+']');if(t&&(typeof LVT==='undefined'||LVT!==k))t.click();if(tab!=='lv'||VW.v)setTab('lv')}finally{vtRun.busy=b}navPaint()};
var NAV=[['','المتابعة'],['home','grid','الرئيسية',()=>vwGo('home')],['week','cal','الأسبوع',()=>wkOpen()],['board','path','لوحة المراحل',()=>{VW.kd='';vwGo('board')}],['log','book','سجل MV',()=>vtRun(()=>setTab('log'))],['lvreg','folder','سجل LV',()=>vtRun(()=>lvSub('reg'))],['site','pin','وضع الموقع',()=>smOpen()],
 ['','التجهيز'],['msg','msg','الكليشة',()=>vtRun(()=>setTab('msg'))],['forms','forms','نماذج MV',()=>vtRun(()=>setTab('forms'))],['lvform','lv','نموذج LV',()=>vtRun(()=>lvSub('form'))]];
(function(){const s=el('aside');s.id='side';const img=document.createElement('img');img.src='asas-logo.svg';img.alt='شركة الأساس العريض';const nb=btn('sd-new','plus','مقايسة جديدة',e=>newMenu(e.currentTarget));s.append(img,nb);
 const nav=el('nav');nav.setAttribute('aria-label','أقسام الأداة');NAV.forEach(([k,i,t,fn])=>{if(!k){nav.append(el('div.sd-g',i));return}const b=btn('sd-a',i,t,fn);b.dataset.nav=k;b.title=t;b.append(el('em'));nav.append(b)});s.append(nav);
 const ft=el('div.sd-f'),st=btn('sd-a','gear','الإعدادات',()=>$('setBtn').click());st.title='الإعدادات';ft.append(st,el('div.sd-by','Eng. Moataz Medhat',el('small',(document.querySelector('.vbadge')||{}).textContent||'')));s.append(ft);document.body.prepend(s);
 const c=btn('ghost cmdbtn','search','ابحث أو اكتب أمر',()=>cmdOpen());c.id='cmdBtn';c.setAttribute('aria-label','ابحث أو اكتب أمر');c.append(el('kbd','Ctrl K'));const ti=document.querySelector('.top-in');ti.insertBefore(c,ti.querySelector('.topleft'));
 const d=el('span.topdate',WK_DAYS[new Date().getDay()]+' '+fmtDate(ymd(new Date())));c.after(d)})();
function navPaint(){const lvReg=tab==='lv'&&!$('lvRegPane').classList.contains('hidden'),on=VW.v?(VW.v==='file'?VW.back:VW.v):tab==='lv'?(lvReg?'lvreg':'lvform'):tab;
 document.querySelectorAll('#side [data-nav]').forEach(b=>{const a=b.dataset.nav===on;b.classList.toggle('on',a);a?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');if(b.dataset.nav==='board'){let n=0;try{n=kdList('mv').filter(o=>o.cur&&o.age>7).length}catch(e){}b.lastChild.textContent=n||'';b.title='لوحة المراحل'+(n?'، '+n+' MV متأخرة أكتر من 7 أيام':'')}});
 document.querySelectorAll('#botnav button').forEach(b=>{const k=b.dataset.bn;b.classList.toggle('on',k===(VW.v?(VW.v==='file'?'log':VW.v):tab==='log'||lvReg?'log':'more'))})}
bnPaint=navPaint;
document.querySelectorAll('.lvsubtabs button').forEach(b=>b.addEventListener('click',()=>setTimeout(navPaint)));
/* الشريط السفلي (موبايل) */
(function(){const n=$('botnav');n.replaceChildren();[['home','grid','الرئيسية',()=>vwGo('home')],['board','path','المراحل',()=>vwGo('board')],['site','pin','الموقع',()=>smOpen()],['log','book','المقايسات',()=>vtRun(()=>setTab('log'))],['more','menu','المزيد',e=>moreMenu(e.currentTarget)]].forEach(([k,i,t,fn])=>{const b=btn('',i,t,fn);b.dataset.bn=k;n.append(b)})})();
function moreMenu(a){popMenu(a,[['بحث وأوامر',()=>cmdOpen()],['الكليشة',()=>vtRun(()=>setTab('msg'))],['نماذج MV',()=>vtRun(()=>setTab('forms'))],['نموذج LV',()=>vtRun(()=>lvSub('form'))],['سجل LV',()=>vtRun(()=>lvSub('reg'))],['جدول الأسبوع',()=>wkOpen()],['مقايسة جديدة',()=>newMenu(a)],['الإعدادات',()=>$('setBtn').click()]])}
tdOpen=function(){vwGo('home')};

/* ---------- الرئيسية ---------- */
function weekDays(){const s=wkStartOf(new Date()),A=[];for(let i=0;i<7;i++){const x=new Date(s);x.setDate(x.getDate()+i);A.push(ymd(x))}return A}
VW_R.home=function(box){const D=weekDays(),all=wkItems(),W=all.filter(d=>D.includes(d.date)).sort((a,b)=>(a.date+(a.time||'99')).localeCompare(b.date+(b.time||'99'))),today=ymd(new Date()),left=W.filter(d=>d.date>=today),bad=left.filter(d=>wpMiss(d).length),P=kdList('mv'),LV=kdList('lv'),lvF=LV.filter(o=>!o.cur).length,lvR=LV.filter(lvReady).length,lvW=LV.length-lvF-lvR,op=P.filter(o=>o.cur),late=op.filter(o=>o.age>0).sort(lateSort),l7=op.filter(o=>o.age>7).length,fin=P.length-op.length;
 const nx=left[0],hero=el('div.v-hero',el('div',el('h2',W.length?nAr(W.length,'فحص واحد','فحصين','فحوصات','فحص')+' الأسبوع ده':'مفيش فحوصات الأسبوع ده'),el('p',W.length?(!left.length?'خلصت مواعيد الأسبوع':bad.length?nAr(bad.length,'كليشة واحدة ناقصها','كليشتين ناقصهم','كليشات ناقصها','كليشة ناقصها')+' بيانات':'أقرب ميعاد '+(nx.date===today?'النهارده':WK_DAYS[new Date(nx.date+'T00:00').getDay()])+(nx.time?' '+fmtTime(nx.time):'')+(nx.region?'، '+nx.region:'')):'جهّز كليشات ونماذج الأسبوع مرة واحدة')),
  el('div.v-hb',btn('v-white','cal','تجهيز الأسبوع',()=>bcOpen()),W.length>0&&btn('v-line','print','اطبع وابعت',()=>{WK.start=wkStartOf(new Date());wpOpen(wkRows())})));
 const pct=P.length?Math.round(fin*100/P.length):0,C=2*Math.PI*50,ring=el('div.v-ring');ring.innerHTML='<svg viewBox="0 0 120 120" role="img" aria-label="خلص '+pct+' في المية"><circle cx="60" cy="60" r="50"/><circle class="f" cx="60" cy="60" r="50" stroke-dasharray="'+C*pct/100+' '+C+'" transform="rotate(-90 60 60)"/><text x="60" y="69" text-anchor="middle">'+pct+'%</text></svg>';
 const row=(t,n,cls,fn)=>{const b=el('button.v-kv'+(cls?'.'+cls:''),el('span',t),el('b',String(n)));b.onclick=fn;return b};
 const goB=kd=>()=>{VW.kd=kd;vwGo('board')},lvb=el('i.lv-bar',el('i'),el('i.r'));lvb.children[0].style.width=(LV.length?lvF*100/LV.length:0)+'%';lvb.children[1].style.width=(LV.length?lvR*100/LV.length:0)+'%';
 const prog=el('section.v-card.v-prog',el('h3','إنجاز مقايسات MV',el('small',String(P.length))),ring,el('div',row('خلصت',fin,'',()=>ppOpen({f:'fin',kd:'mv'})),row('شغالة',op.length,'',goB('mv')),row('متأخرة أكتر من 7 أيام',l7,l7?'bad':'',()=>ppOpen({f:'open',kd:'mv'}))),
  LV.length>0&&el('div.v-lvp',el('h4','مقايسات LV',el('small',String(LV.length))),lvb,row('خلصت',lvF,'k1',()=>ppOpen({f:'fin',kd:'lv'})),row('جاهزة ومستنية الاستشاري',lvR,'k2',goB('lv')),row('لسه بتتجهز',lvW,'k3',goB('lv'))));
 const wk=el('section.v-card.v-week',el('h3',elIc('cal'),'الأسبوع',btn('ghost v-more','','الجدول كامل',()=>{WK.userSet=true;WK.start=wkStartOf(new Date());wkOpen()}))),g=el('div.v-days');
 D.forEach(d=>{const L=W.filter(x=>x.date===d),dow=new Date(d+'T00:00').getDay();if(dow===5&&!L.length)return;const c=el('div.v-day'+(d===today?'.now':'')+(L.length?'':'.none')+(d<today?'.past':''),el('div.v-dh',el('b',WK_DAYS[dow]),el('span',d===today?'النهارده':d.slice(8))));
  L.forEach(x=>{const cd=String(x.branch||(pipeMap()[eqKey(x.est)]||{}).branch||'').trim(),b=el('button.v-ev',el('span.v-en',ltr(x.est),cd&&el('small.cd',ltr(cd))),el('small',x.time?ltr(fmtTime(x.time)):'من غير ميعاد'),x.region&&el('small.rg',x.region),wpMiss(x).length>0&&el('small.ms',elIc('warn',13),'ناقص'));b.style.setProperty('--dc','#'+WK_COL[dow]);if(wpMiss(x).length){b.classList.add('miss');b.title='ناقص في الكليشة: '+wpMiss(x).join('، ')}b.onclick=()=>vwGo('file',{est:x.est});c.append(b)});if(!L.length)c.append(el('p','فاضي'));g.append(c)});wk.append(g);
 const need=el('section.v-card.v-need',el('h3',elIc('warn'),'محتاجة منك دلوقتي',late.length>0&&el('small',late.length>6?'أول 6 من '+late.length:'الأكتر تأخير الأول')));
 late.slice(0,6).forEach(o=>{const a=nextAct(o),r=el('div.v-row',el('button.v-id',ltr(o.est),cdLine(o.est,o),el('span',whyOf(o))),ageTag(o),a&&btn('ghost','',a[1],a[2]));r.firstChild.onclick=()=>vwGo('file',{est:o.est});need.append(r)});
 if(!late.length)need.append(el('p.v-empty',P.length?'مفيش مقايسات MV متأخرة.':'لسه مفيش مقايسات. ابدأ بـ «تجهيز الأسبوع» أو ارفع ملف المقايسات من الكليشة.'));
 if(late.length>6)need.append(btn('ghost v-all','','اعرض الكل في لوحة المراحل',goB('mv')));
 const t=box.dataset.v==='home';box.dataset.v='home';box.className='v-home'+(t?'':' v-in');box.replaceChildren(btn('ghost v-srch','search','ابحث أو اكتب أمر',()=>cmdOpen()),hero,wk,prog,need)};
/* بداية التطبيق على الرئيسية */
(function(){let on=true;try{on=localStorage.getItem('secpc:todayOpen')!=='0'}catch(e){}if(on&&!/[?&]shared=/.test(location.search)&&!navigator.webdriver)vwGo('home',{dir:-1})})();
/* الرجوع للشكل القديم من الإعدادات */
(function(){const D=document.documentElement,o=$('optNav');let on=true;try{on=localStorage.getItem('secpc:nav')!=='0'}catch(e){}const set=()=>D.toggleAttribute('data-oldnav',!on);set();if(o){o.checked=on;o.onchange=()=>{on=o.checked;lsSet('secpc:nav',on?'1':'0');set()}}})();
/* ===================== ملف المقايسة: كل حاجة في صفحة واحدة ===================== */
var EF={open:{},forms:{}};
function trackEl(o){const l=el('ol.v-track');PIPE_ST.forEach(([k,,t])=>{const li=el('li'+(o.done[k]?'.d':o.cur===k?'.c':''),el('i',o.done[k]?elIc('check',14):null),k==='email'?'الإيميل':t);if(o.cur===k)li.setAttribute('aria-current','step');l.append(li)});return l}
function vCard(key,icn,title,val,open,...body){const d=document.createElement('details');d.className='v-card v-sec v-'+key;d.open=DK.matches||(EF.open[key]!=null?EF.open[key]:open);const s=el('summary',elIc(icn),el('b',title),val!=null&&el('small',val));s.onclick=e=>{if(DK.matches)e.preventDefault()};d.append(s,el('div.v-b',...body));d.addEventListener('toggle',()=>{if(!DK.matches)EF.open[key]=d.open});return d}
function eqRows(est,kind,r,big){const s=stOf(r,kind),L=[];s.req.forEach(e=>{const cab=kind==='mv'&&e==='MV Cable',t=parseInt(r.cabTotal,10)||0,n=parseInt(r.cabDone,10)||0,dn=cab?t>0&&n>=t:r.eq[e]==='done';
  const b=el('button.v-eq'+(dn?'.ok':''),el('span',el('b',eqAr(e)),el('small',cab?(t?'اتفحص '+n+' من '+t:'عدد الكابلات لسه ما اتكتبش'):dn?'تم الاختبار':'مطلوبة')),el('i',dn?elIc('check',big?24:17):null));b.setAttribute('aria-pressed',dn);
  b.onclick=()=>{hap(12);if(cab&&!t){const v=parseInt(prompt(cdText('كام كابل MV في المقايسة '+est)+'؟','')||'',10);if(v>0)recEdit(kind,est,x=>{x.cabTotal=String(v);cabSet(x,n)},'اتسجل عدد الكابلات',big);if(big)smRender();return}recEdit(kind,est,x=>eqSet(x,kind,e,!dn),eqAr(e)+(dn?' رجع مطلوب':' اتسجل تم الاختبار'),big);if(big)smRender()};
  if(cab&&t){const st=el('div.v-step',btn('ghost','','−',()=>{recEdit(kind,est,x=>cabSet(x,n-1),'الكابلات بقت '+Math.max(0,n-1)+' من '+t,big);if(big)smRender()}),el('b',n+' / '+t),btn('ghost','','+',()=>{recEdit(kind,est,x=>cabSet(x,n+1),'الكابلات بقت '+Math.min(t,n+1)+' من '+t,big);if(big)smRender()}));st.children[0].setAttribute('aria-label','نقّص كابل');st.children[2].setAttribute('aria-label','زوّد كابل');st.children[0].disabled=!n;st.children[2].disabled=n>=t;L.push(el('div.v-cab',b,st))}else L.push(b)});
 if(!L.length)L.push(el('p.v-empty','المعدات لسه ما اتحددتش.'));return L}
function okRow(est,kind,r,[f,t],big){const v=r[f]||'',b=el('button.v-ok'+(v==='OK'?'.ok':v?'.no':''),el('b',t),el('span',v==='OK'?(big?elIc('check',24):'تم'):v||'لسه'));b.setAttribute('aria-pressed',v==='OK');b.onclick=()=>{hap(12);recEdit(kind,est,x=>{x[f]=v==='OK'?'':'OK'},t+(v==='OK'?' رجع «لسه»':' اتسجل'),big);if(big)smRender()};return b}
VW_R.file=function(box){const est=VW.est,mv=regFind(est),lv=lvrFind(est),kind=VW.kind&&recOf(est,VW.kind)?VW.kind:kindOf(est),r=recOf(est,kind);let o=pipeFor(est);
 if(o&&kind==='lv'&&mv)o=pipeEval(Object.assign({},o,{reg:lv,regLv:true}));
 const E=clxEntries(est),src=r||o||{},top=document.createDocumentFragment(),back=btn('ghost v-back','','رجوع',()=>hxBack(()=>VW.back==='log'?vtRun(()=>setTab('log'),1):VW.back==='lvreg'?vtRun(()=>lvSub('reg'),1):vwGo(VW.back||'home',{dir:1})));back.prepend(elIc('back',18));
 if(!o){box.className='v-file';box.dataset.v='file';box.replaceChildren(back,el('section.v-card',el('h3',cdText('المقايسة '+est)+' مش موجودة في السجل ولا الكليشات'),btn('','plus','ضيفها للسجل',()=>regAddOf(est))));return}
 const lock=!!r&&(kind==='lv'?isDoneLV(r):isDoneMV(r)),a=nextAct(o),st=r?stOf(r,kind):null;
 const more=btn('ghost','more','',e=>popMenu(e.currentTarget,[r&&['تعديل كل البيانات',()=>kind==='lv'?lvrOpen(r,'edit'):openEditor(r,'edit')],['افتح الكليشة',()=>estOpen(est,'msg')],['افتح النماذج',()=>kind==='lv'?lvSub('form'):estOpen(est,'forms')],['وضع الموقع',()=>smOpen(est)]].filter(Boolean)));more.setAttribute('aria-label','خيارات');more.title='خيارات';
 const head=el('section.v-card.v-head',el('div.v-ht',el('div',el('h2',ltr(est),cdLine(est,src)),el('p',[src.station&&'محطة '+src.station,src.region,src.consultant&&cleanConsultant(src.consultant),src.supervisor&&'المشرف '+src.supervisor].filter(Boolean).join('، ')||'—')),ageTag(o),el('div.v-act',a&&btn('',a[0],a[1],a[2]),more)),trackEl(o),el('p.v-why',o.cur?whyOf(o):'خلصت كل المراحل'));
 if(mv&&lv){const sw=el('div.v-sw');[['mv','MV'],['lv','LV']].forEach(([k,t])=>{const b=el('button'+(k===kind?'.on':''),t);b.onclick=()=>{VW.kind=k;vwRender()};sw.append(b)});head.prepend(sw)}
 const cards=[];
 if(r){const dn=st.req.length-st.un.length;
  cards.push(vCard('eqs',kind==='lv'?'lv':'mv','المعدات',st.req.length?dn+' من '+st.req.length:'',true,...eqRows(est,kind,r),btn('ghost v-sm','pen',st.req.length?'غيّر المعدات':'حدّد المعدات',()=>kind==='lv'?lvrOpen(r,'edit'):openEditor(r,'edit'))));
  const S=SIGS[kind].concat(AFTER[kind]);cards.push(vCard('oks','pen','التوقيعات والاعتماد',S.filter(([f])=>r[f]==='OK').length+' من '+S.length,true,...S.map(x=>okRow(est,kind,r,x))))}
 else cards.push(vCard('reg','book','السجل','مش متسجلة',true,el('p.v-empty','ضيفها للسجل عشان تعلّم المعدات والتوقيعات من هنا.'),btn('','plus','ضيفها للسجل',()=>regAddOf(est))));
 const fb=el('div.v-forms',el('p.v-empty','بيقرا النماذج…')),lvIt=svAll().filter(x=>x.kind==='lv'&&eqKey(x.est)===eqKey(est)),fc=vCard('frm','forms','النماذج',null,false,fb);cards.push(fc);efForms(est,kind,fb,lvIt,fc);
 const cl=el('div');E.forEach(d=>{const m=wpMiss(d),b=el('button.v-line2',el('b',d.date?WK_DAYS[new Date(d.date+'T00:00').getDay()]+' '+fmtDate(d.date)+(d.time?'، '+fmtTime(d.time):''):'من غير تاريخ'),el('small',m.length?'ناقص: '+m.join('، '):d.desc||'جاهزة'));if(m.length)b.classList.add('miss');b.onclick=()=>clxOpen(d);const cp=btn('ghost sm v-cp','','انسخ',()=>clxCopy(d));cp.title='انسخ الكليشة دي لوحدها';cl.append(el('div.v-cl',b,cp))});if(!E.length)cl.append(el('p.v-empty','لسه مفيش كليشة.'),btn('ghost v-sm','msg','اكتب الكليشة',()=>estOpen(est,'msg')));
 cards.push(vCard('clx','msg','الكليشة',E.length?nAr(E.length,'يوم واحد','يومين','أيام','يوم'):'لسه',false,cl));
 const u=locFor(est)||(src.coords?mapUrl('',src.coords):''),near=u?null:locNear(est,src.station),co=u?locCo(est)||geoOf(src.coords):near?near.g:'',mp=el('div'),mu=u||(near?mapUrl('',near.g):'');
 if(near)mp.append(el('p.v-near','المقايسة دي من غير إحداثيات. ده مكان '+near.from+'، راجعه قبل ما تعتمد عليه.'));
 if(mu){if(co&&navigator.onLine&&!navigator.webdriver){const f=document.createElement('iframe');f.loading='lazy';f.title='موقع المحطة على الخريطة';f.referrerPolicy='no-referrer';f.src='https://maps.google.com/maps?q='+co+'&z=15&output=embed';mp.append(f)}
   if(co)mp.append(el('p.v-co',ltr(co)));const l=el('a.v-map',elIc('pin',18),near?'افتح مكان المحطة':'افتح على الخرايط');l.href=mu;l.target='_blank';l.rel='noopener';mp.append(l)}else mp.append(el('p.v-empty','الإحداثيات مش مكتوبة في ملف المقايسات، أو مكتوبة 0.'));
 if(!u)mp.append(btn('ghost v-sm','pen','اكتب الإحداثيات في الكليشة',()=>estOpen(est,'msg')));
 cards.push(vCard('loc','pin','الموقع',u?'متسجل':near?'تقريبي':'ناقص',false,mp));
 const pb=el('div.v-ph');cards.push(vCard('pho','cam','صور الموقع',null,false,pb));phoPaint(est,pb);
 if(r){const nt=el('textarea');nt.rows=2;nt.value=r.note||'';nt.placeholder='اكتب ملاحظة';nt.setAttribute('aria-label','ملاحظات');nt.onchange=()=>recEdit(kind,est,x=>{x.note=nt.value.trim()},'اتحفظت الملاحظة');cards.push(vCard('nte','note','ملاحظات',r.note?'فيه ملاحظة':'',!!r.note,nt))}
 const g=el('div.v-grid'+(lock?'.lock':''),...cards);
 if(lock){g.querySelectorAll('.v-eq,.v-ok,.v-step button,textarea').forEach(b=>b.disabled=true);top.append(el('div.v-lock',elIc('lock'),el('span','المقايسة خلصت ومقفولة عشان ما تتعدلش بالغلط'),btn('ghost','','افتحها للتعديل',()=>kind==='lv'?lvrOpen(r,'edit'):openEditor(r,'edit'))))}
 const same=box.dataset.v==='file'&&box.dataset.est===est,ae=document.activeElement;if(same&&ae&&ae.tagName==='TEXTAREA'&&box.contains(ae))return;box.dataset.v='file';box.dataset.est=est;box.className='v-file'+(same?'':' v-in');box.replaceChildren(back,head,top,g)};
async function efForms(est,kind,fb,lvIt,card){const k=eqKey(est),c=(pipeMap()[k]||{est}),L=[];
 try{const x=await wpExisting({est,branch:c.branch,station:c.station,region:c.region,consultant:c.consultant});
  if(x.err)L.push(el('p.v-empty','النماذج محفوظة على الشيت وتعذر فتحها دلوقتي. جرّب والنت شغال.'));
  else wpCtx(x,()=>units().map(u=>[(EQ_AR[(WP_EQ.find(e=>e.i===+u.key.split(':')[0])||{}).r]||(WP_EQ.find(e=>e.i===+u.key.split(':')[0])||{}).l||AR_NAME[u.f.name]||u.f.name)+' '+(u.j+1),unitProg(u)])).forEach(([t,[n,m]])=>{const p=m?Math.round(n*100/m):0,b=el('button.v-fr',el('span',el('b',t),el('i')),el('small',n+' من '+m));b.querySelector('i').style.setProperty('--p',p+'%');b.onclick=()=>estOpen(est,'forms');L.push(b)})}catch(e){setTimeout(()=>{throw e})}
 const mvN=L.filter(b=>b.classList.contains('v-fr')).length;lvIt.forEach(it=>{const b=el('button.v-fr',el('span',el('b','LV Check List')),el('small',it.savedAt||''));b.onclick=()=>svOpenItem(it);L.push(b)});if(!fb.isConnected)return;
 fb.replaceChildren(...(L.length?L:[el('p.v-empty','لسه مفيش نماذج.')]),el('div.v-fb',mvN>0&&btn('','xls','تصدير Excel',()=>estExport(est)),kind!=='lv'&&btn('ghost','forms',mvN?'افتح النماذج':'اختار النماذج',()=>estOpen(est,'forms')),kind==='lv'&&btn('ghost','forms','نموذج LV',()=>lvSub('form'))));
 const n=mvN+lvIt.length,s=card.querySelector('summary');if(n)s.append(el('small',wpN(n)))}
/* صور الموقع: محفوظة على الجهاز نفسه (مش بتتبعت للشيت) */
function phoDb(){return phoDb.p||(phoDb.p=new Promise((ok,no)=>{const r=indexedDB.open('secpc-site',1);r.onupgradeneeded=()=>r.result.createObjectStore('ph',{keyPath:'id',autoIncrement:true}).createIndex('est','est');r.onsuccess=()=>ok(r.result);r.onerror=()=>{phoDb.p=null;no(r.error)}}))}
async function phoDo(mode,fn){const db=await phoDb();return new Promise((ok,no)=>{const t=db.transaction('ph',mode),q=fn(t.objectStore('ph'));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=()=>no(t.error)})}
async function phoAdd(est,files){let n=0;for(const f of files){const d=await phShrink(f);if(!d)continue;await phoDo('readwrite',s=>s.add({est:eqKey(est),t:Date.now(),d}));n++}toast(n?nAr(n,'اتحفظت صورة','اتحفظت صورتين','صور اتحفظت','صورة اتحفظت')+' على الجهاز':'الصورة ما اتفتحتش',n?undefined:'bad')}
function phoBtn(est,cls,done){const l=el('label.v-cam'+(cls?'.'+cls:''),elIc('cam',19),'صوّر'),i=document.createElement('input');i.type='file';i.accept='image/*';i.setAttribute('capture','environment');i.className='v-hid';i.onchange=async()=>{const f=[...i.files];i.value='';try{await phoAdd(est,f)}catch(e){toast('تعذر حفظ الصورة على الجهاز','bad')}done()};l.append(i);return l}
async function phoPaint(est,box){const re=()=>phoPaint(est,box);let L=[];try{L=await phoDo('readonly',s=>s.index('est').getAll(eqKey(est)))}catch(e){}if(!box.isConnected&&box.parentElement==null)return;
 const g=el('div.v-thumbs');L.forEach((p,i)=>{const im=document.createElement('img');im.src=p.d;im.alt='صورة '+(i+1);const b=el('button',im);b.title='خيارات الصورة';b.onclick=e=>popMenu(e.currentTarget,[['تحميل الصورة',()=>{const a=document.createElement('a');a.href=p.d;a.download=est+'-'+(i+1)+'.jpg';a.click()}],['حذف الصورة',async()=>{if(confirm('تحذف الصورة دي نهائياً من الجهاز؟')){await phoDo('readwrite',s=>s.delete(p.id));re()}},'bad']]);g.append(b)});
 box.replaceChildren(...(L.length?[g]:[]),phoBtn(est,'',re),el('small.v-hint','الصور بتتحفظ على الجهاز ده بس.'))}
/* ===================== لوحة المراحل ===================== */
var BD={n:{},cap:30};
var STG=PIPE_ST.map(([k,,t])=>[k,k==='email'?'الإيميل':t]);
/* إيه اللي هيتسجل لو المقايسة عدّت من مرحلتها لمرحلة تانية */
function mvPlan(o,to){const keys=STG.map(x=>x[0]).concat('fin'),a=keys.indexOf(o.cur),b=keys.indexOf(to),k=o.regLv?'lv':'mv',r=o.reg,P={say:[],marks:[],rec:[],stop:''};if(b<=a){P.stop='back';return P}
 for(const s of keys.slice(a,b)){if(o.done[s])continue;
  if(s==='clx'){P.say.push('الكليشة اتبعتت');P.marks.push('clx')}else if(s==='forms'){P.say.push('النماذج جاهزة');P.marks.push('forms')}
  else if(s==='reg'){P.stop='reg';return P}
  else if(s==='test'){const st=stOf(r,k);if(!st.req.length){P.stop='eq';return P}if(k==='mv'&&r.eq['MV Cable']&&!(parseInt(r.cabTotal,10)>0)){P.stop='cab';return P}P.say.push('تم اختبار: '+st.un.map(eqAr).join('، ')+(k==='mv'&&!r.date?' (بتاريخ النهارده)':''));P.rec.push(x=>st.req.forEach(e=>{if(x.eq[e]!=='done'||e==='MV Cable')eqSet(x,k,e,true)}))}
  else if(s==='sig'){const m=SIGS[k].filter(([f])=>r[f]!=='OK');P.say.push(m.map(x=>x[1]).join('، '));P.rec.push(x=>m.forEach(([f])=>x[f]='OK'))}
  else if(s==='email'){P.say.push('إيميل الاعتماد اتبعت');P.rec.push(x=>x.email='OK')}
  else if(s==='done'){const m=AFTER[k].filter(([f])=>f!=='done'&&f!=='email'&&r[f]!=='OK').map(x=>x[1]);P.say.push('تم الانتهاء'+(m.length?' (لسه ناقص: '+m.join('، ')+')':''));P.rec.push(x=>x.done='OK')}}
 return P}
function mvAsk(o,to){const P=mvPlan(o,to),est=o.est,name=to==='fin'?'خلصت':STG.find(x=>x[0]===to)[1];
 if(P.stop==='back'){toast('الرجوع لمرحلة قديمة بيتعمل من ملف المقايسة','bad');return}
 if(P.stop==='reg'){toast('المقايسة '+est+' لازم تتسجل في السجل الأول','bad',{label:'ضيفها',fn:()=>regAddOf(est)});return}
 if(P.stop==='eq'||P.stop==='cab'){toast(P.stop==='eq'?'حدّد المعدات المطلوبة الأول':'اكتب عدد الكابلات الأول','bad',{label:'افتحها',fn:()=>vwGo('file',{est})});return}
 const m=el('div.svmodal.v-ask'),close=()=>m.remove(),yes=btn('','check','أيوه، سجّل',()=>{close();const k=o.regLv?'lv':'mv',u=P.rec.length?recEdit(k,est,x=>P.rec.forEach(f=>f(x)),'',true):null;P.marks.forEach(s=>pipeMark(est,s,true));vwDirty();toast('المقايسة '+est+' اتنقلت لـ «'+name+'»',undefined,{label:'تراجع',fn:()=>{if(u)u();P.marks.forEach(s=>pipeMark(est,s,false));vwDirty()}})});
 m.append(el('div.svbox',el('h2','نقل ',ltr(est),' لـ «'+name+'»؟',cdLine(est,o)),el('p','هيتسجل:'),el('ul',...P.say.map(t=>el('li',t))),el('div.v-fb',yes,btn('ghost','','إلغاء',close))));m.onclick=e=>{if(e.target===m)close()};m.onkeydown=e=>{if(e.key==='Escape')close()};document.body.append(m);yes.focus()}
function bdCard(o){const r=o.reg,k=o.regLv?'lv':'mv',eq=r?Object.keys(r.eq||{}).filter(e=>r.eq[e]):[],cd=String(o.branch||(r&&r.branch)||'').trim(),c=el('div.bd-card',el('button.bd-t',ltr(o.est),cdLine(o.est,{branch:cd}),el('span',[o.regLv?'LV':'',o.station&&'محطة '+o.station,o.region].filter(Boolean).join('، ')),norm(VW.q)?el('span',wtOf(o.est,r)):null),ageTag(o),eq.length>0&&el('div.bd-eq',...eq.map(e=>el('span'+(r.eq[e]==='done'?'.ok':''),eqAr(e)))));
 c.querySelector('.bd-t').onclick=()=>{if(!c._drag)vwGo('file',{est:o.est,kind:k})};const i=STG.findIndex(x=>x[0]===o.cur),mv=btn('ghost bd-mv','','انقل',e=>popMenu(e.currentTarget,STG.slice(i+1).concat([['fin','خلصت']]).map(([s,t])=>['لـ «'+t+'»',()=>mvAsk(o,s)])));mv.setAttribute('aria-label','انقل المقايسة '+o.est);c.append(mv);bdDrag(c,o);return c}
function bdDrag(c,o){c.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button||e.target.closest('.bd-mv'))return;const x0=e.clientX,y0=e.clientY;let g=null,over=null;const b=c.getBoundingClientRect();
  const mv=ev=>{if(!g){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)<7)return;g=c.cloneNode(true);g.classList.add('bd-ghost');g.style.width=b.width+'px';document.body.append(g);c.classList.add('bd-src');c._drag=true;document.body.classList.add('bd-on')}
   g.style.transform='translate('+(b.left+ev.clientX-x0)+'px,'+(b.top+ev.clientY-y0)+'px) rotate(-2.5deg)';const t=document.elementsFromPoint(ev.clientX,ev.clientY).map(x=>x.closest&&x.closest('[data-stg]')).find(Boolean)||null;if(t!==over){if(over)over.classList.remove('bd-over');over=t;if(over&&over.dataset.stg!==o.cur)over.classList.add('bd-over')}
   const w=c.closest('.bd-cols');if(w){const r=w.getBoundingClientRect();if(ev.clientX<r.left+50)w.scrollLeft-=14;else if(ev.clientX>r.right-50)w.scrollLeft+=14}};
  const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!g)return;g.remove();c.classList.remove('bd-src');document.body.classList.remove('bd-on');setTimeout(()=>c._drag=false,50);if(over){over.classList.remove('bd-over');if(ev.type==='pointerup'&&over.dataset.stg!==o.cur)mvAsk(o,over.dataset.stg)}};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});c.addEventListener('dragstart',e=>e.preventDefault())}
VW_R.board=function(box){const q=norm(VW.q),L=kdList(VW.kd).filter(o=>o.cur&&(!q||norm([o.est,o.branch,o.station,o.region,o.consultant].join(' ')).includes(q))).sort(lateSort),by={};L.forEach(o=>(by[o.cur]=by[o.cur]||[]).push(o));
 if(!VW.stage||!STG.some(x=>x[0]===VW.stage)){const f=STG.find(([k])=>(by[k]||[]).length);VW.stage=f?f[0]:'test'}
 const old=box.querySelector('.bd-cols'),sl=old?old.scrollLeft:null,oq=box.querySelector('.bd-q'),foc=oq&&document.activeElement===oq;
 const s=oq||el('input.bd-q');if(!oq){s.type='search';s.placeholder='مقايسة أو كود أو محطة أو منطقة';s.setAttribute('aria-label','فلترة اللوحة');s.oninput=()=>{VW.q=s.value;vwRender()}}s.value=VW.q;
 const tabs=el('div.bd-tabs');STG.forEach(([k,t])=>{const b=el('button'+(k===VW.stage?'.on':''),t,el('em',String((by[k]||[]).length)));b.onclick=()=>{VW.stage=k;vwRender()};tabs.append(b)});
 const cols=el('div.bd-cols');STG.forEach(([k,t])=>{const A=by[k]||[],n=BD.n[k]||BD.cap,c=el('section.bd-col'+(k===VW.stage?'.cur':''),el('h3',elIc(PP_IC[k],17),t,el('em',String(A.length))),...A.slice(0,n).map(bdCard));c.dataset.stg=k;if(!A.length)c.append(el('p.v-empty','فاضية'));if(A.length>n)c.append(btn('ghost v-all','','اعرض '+Math.min(BD.cap,A.length-n)+' كمان',()=>{BD.n[k]=n+BD.cap;vwRender()}));cols.append(c)});
 const fin=el('section.bd-fin',elIc('check',20),el('b','خلصت'),el('small','اسحب هنا المقايسة اللي انتهت'));fin.dataset.stg='fin';
 const t=box.dataset.v==='board';box.dataset.v='board';box.className='v-board'+(t?'':' v-in');
 const hd=el('div.bd-hd',el('h2','لوحة المراحل'),kdSeg(VW.kd,k=>{VW.kd=k;VW.stage=null;vwRender()}),s,btn('ghost','menu','عرض كقايمة',()=>ppOpen({kd:VW.kd})));box.replaceChildren(hd,tabs,cols,fin);if(sl!=null)cols.scrollLeft=sl;if(foc)s.focus()};
/* ===================== وضع الموقع: زراير كبيرة بإيد واحدة ===================== */
var SM={est:null,kind:'mv',step:'pick',q:'',done:{}};
(function(){const m=el('div.svmodal.hidden',el('div.svbox.smbox'));m.id='smM';document.body.append(m);addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.classList.contains('hidden')&&!document.querySelector('.popmenu'))smClose()})})();
function smClose(){$('smM').classList.add('hidden');vwDirty();navPaint()}
function smOpen(est,step){['tdModal','wkModal','ppModal','gsModal','cmdM'].forEach(i=>{const x=$(i);if(x)x.classList.add('hidden')});SM.est=est||null;if(est)SM.kind=kindOf(est);SM.step=est?(step||(function(){const o=pipeFor(est);return o&&['sig','email','done'].includes(o.cur)?'sig':'eq'})()):'pick';SM.q='';$('smM').classList.remove('hidden');smRender()}
/* مقايسات النهارده الأول، وبعدها اللي مستني فحص أو توقيع */
function smList(){const today=ymd(new Date()),T=wkItems().filter(d=>d.date===today).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99')).map(d=>d.est),P=openList().filter(o=>o.reg&&['test','sig'].includes(o.cur)).sort(lateSort).map(o=>o.est),S=new Set(),L=[];T.concat(P).forEach(e=>{const k=eqKey(e);if(!S.has(k)){S.add(k);L.push(e)}});return {T:new Set(T.map(eqKey)),L}}
function smNext(){const {L}=smList(),n=L.find(e=>!SM.done[eqKey(e)]&&eqKey(e)!==eqKey(SM.est)&&recOf(e,kindOf(e)));if(n){SM.est=n;SM.kind=kindOf(n);const o=pipeFor(n);SM.step=o&&o.cur==='sig'?'sig':'eq'}else{SM.est=null;SM.step='pick';toast('خلصت كل اللي في القايمة')}smRender();$('smM').firstChild.scrollTop=0}
function smRender(){const m=$('smM');if(!m||m.classList.contains('hidden'))return;const b=m.firstChild,x=btn('sm-x','x','',smClose);x.setAttribute('aria-label','قفل وضع الموقع');
 if(SM.step==='pick'||!SM.est){const {T,L}=smList(),q=el('input');q.type='search';q.inputMode='numeric';q.placeholder='رقم المقايسة أو الكود أو المحطة';q.setAttribute('aria-label','بحث');q.value=SM.q;const box=el('div.sm-list'),fill=()=>{const n=norm(SM.q),A=n?Object.values(LOG).concat(Object.values(LVREG)).filter(r=>matchVals([r.est,r.branch,r.station],SM.q)).slice(0,12).map(r=>r.est):L.slice(0,30);
   box.replaceChildren(...[...new Set(A)].map(e=>{const o=pipeFor(e)||{},rr=recOf(e,kindOf(e)),cd=String(o.branch||(rr&&rr.branch)||'').trim(),wt=n?wtOf(e,rr):'',c=el('button.sm-pick'+(SM.done[eqKey(e)]?'.ok':''),el('span',ltr(e),cdLine(e,{branch:cd}),el('small',[o.station&&'محطة '+o.station,o.region].filter(Boolean).join('، ')),wt&&el('small.sm-wt',wt)),el('em'+(T.has(eqKey(e))?'.now':''),T.has(eqKey(e))?'النهارده':o.cur?PIPE_WAIT[o.cur]:'خلصت'));c.onclick=()=>smOpen(e);return c}));if(!A.length)box.append(el('p.v-empty',n?'مفيش مقايسة بالرقم ده في السجل.':'مفيش مقايسات مستنية فحص أو توقيع.'))};
  q.oninput=()=>{SM.q=q.value;fill()};fill();b.replaceChildren(el('div.sm-h',el('div',el('small','وضع الموقع'),el('h2','هتشتغل على أنهي مقايسة؟')),x),el('div.sm-b',q,box));return}
 const est=SM.est,k=SM.kind,r=recOf(est,k),o=pipeFor(est)||{},cd=String((r&&r.branch)||o.branch||'').trim(),head=(t)=>el('div.sm-h',el('div',el('small',t),el('h2',ltr(est),cdLine(est,{branch:cd}))),x);
 if(!r){b.replaceChildren(head('مش في السجل'),el('div.sm-b',el('p.v-empty','المقايسة دي لازم تتسجل في السجل الأول عشان تعلّم المعدات.'),btn('sm-go','plus','ضيفها للسجل',()=>{smClose();regAddOf(est)})),el('div.sm-f',btn('ghost','','اختار غيرها',()=>smOpen())));return}
 const lock=k==='lv'?isDoneLV(r):isDoneMV(r);if(lock&&!SM.done[eqKey(est)]){b.replaceChildren(head('خلصت ومقفولة'),el('div.sm-b',el('p.v-empty','المقايسة دي خلصت كل مراحلها.'),btn('ghost','','افتح ملفها',()=>{smClose();vwGo('file',{est})})),el('div.sm-f',btn('sm-go','','اختار غيرها',()=>smOpen())));return}
 const sub=[r.station&&'محطة '+r.station,r.region].filter(Boolean).join('، '),sw=el('div.sm-steps');[['eq','الفحص'],['sig','التوقيعات']].forEach(([s,t])=>{const z=el('button'+(SM.step===s?'.on':''),t);z.onclick=()=>{SM.step=s;smRender()};sw.append(z)});
 const u0=locFor(est)||(r.coords?mapUrl('',r.coords):''),nr=u0?null:locNear(est,r.station),u=u0||(nr?mapUrl('',nr.g):''),tools=el('div.sm-t',u?Object.assign(el('a',elIc('pin',19),nr?'مكان تقريبي':'الخريطة'),{href:u,target:'_blank',rel:'noopener'}):el('span.sm-no','مفيش إحداثيات'),phoBtn(est,'',()=>{}));
 if(SM.step==='eq'){const left=stOf(r,k).un.length;b.replaceChildren(head(sub||'الفحص'),sw,el('div.sm-b',tools,el('h3','اضغط على اللي خلص'),...eqRows(est,k,r,true)),el('div.sm-f',btn('sm-go','','التالي: التوقيعات',()=>{SM.step='sig';smRender()}),left>0&&el('small','باقي '+nAr(left,'معدة واحدة','معدتين','معدات','معدة'))))}
 else{const n=el('textarea');n.rows=2;n.value=r.note||'';n.placeholder='ملاحظة (اختياري)';n.setAttribute('aria-label','ملاحظة');n.onchange=()=>recEdit(k,est,z=>{z.note=n.value.trim()},'',true);
  b.replaceChildren(head(sub||'التوقيعات'),sw,el('div.sm-b',el('h3','مين وقّع؟'),...SIGS[k].map(z=>okRow(est,k,r,z,true)),n),el('div.sm-f',btn('sm-go ok','check','خلصت، اللي بعدها',()=>{n.onchange();SM.done[eqKey(est)]=1;smNext()})))}}
/* ===================== سطر الأوامر: اكتب اللي عايزه ===================== */
var CMD_EQ=[['TF',/محول|محوّل|\btf\b|\btr\b/],['SMART MRMU',/smart\s*mrmu|سمارت\s*mrmu/],['SMART RMU',/smart\s*rmu|سمارت\s*rmu|سمارت/],['MRMU',/\bmrmu\b/],['RMU',/\brmu\b/],['MV Cable',/كابل|كيبل|cable/],['OHL',/هوائي|ohl/],['LV Checklist',/لوح|check/],['LV Panel',/لوح|panel/],['LV Cable',/كابل|كيبل|cable/],['MP',/\bmp\b/]];
function cmdNorm(s){return String(s||'').toLowerCase().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[أإآ]/g,'ا').replace(/ّ/g,'').trim()}
function cmdEst(q){const w=q.split(/\s+/).filter(t=>/\d{3,}/.test(t));if(!w.length)return {t:null,L:[]};const t=w[0],n=norm(t),P=ppList(),end=P.filter(o=>eqKey(o.est).endsWith(n)),br=P.filter(o=>norm(o.branch)===n||norm(o.station)===n),any=P.filter(o=>norm(o.est).includes(n));const L=[...new Set([...end,...br,...any])].sort((a,b)=>((end.includes(b)||br.includes(b))-(end.includes(a)||br.includes(a)))||((b.cur?1:0)-(a.cur?1:0)));return {t,L}}
function cmdFind(raw){const q=cmdNorm(raw),out=[],add=(i,t,s,fn,sc)=>out.push({i,t,s,fn,sc:sc||0}),{t,L}=cmdEst(q),rest=(t?q.replace(t,''):q).trim(),has=re=>re.test(rest);
 L.slice(0,rest?2:4).forEach((o,ix)=>{const est=o.est,k=o.regLv?'lv':'mv',r=o.reg,lock=r&&(k==='lv'?isDoneLV(r):isDoneMV(r)),sub=[o.branch,wtOf(est,r).replace(/^(\d+) - /,'\u200Fأمر عمل $1: '),o.station&&'محطة '+o.station,o.region,whyOf(o)].filter(Boolean).join('، '),z=-ix*10,neg=has(/لسه|مخلص|مش /);
  add('book','افتح ملف '+est,sub,()=>vwGo('file',{est}),z+(!rest||has(/افتح|ملف/)?6:1));
  if(r&&!lock&&!neg){const un=Object.keys(r.eq||{}).filter(e=>r.eq[e]);un.forEach(e=>{const m=CMD_EQ.find(x=>x[0]===e),hit=m&&m[1].test(rest)&&!(e==='RMU'&&/smart|سمارت/.test(rest))&&!(e==='RMU'&&/mrmu/.test(rest)&&!/\brmu\b/.test(rest))&&!(e==='MRMU'&&/smart|سمارت/.test(rest)),dn=r.eq[e]==='done';if(dn)return;const c=e==='MV Cable'&&k==='mv',tt=parseInt(r.cabTotal,10)||0;if(c&&!tt)return;
     add('flask','علّم «'+eqAr(e)+'» تم الاختبار في '+est,c?'كل الكابلات: '+tt+' من '+tt:k==='mv'&&!r.date?'هيتسجل بتاريخ النهارده':'',()=>recEdit(k,est,x=>eqSet(x,k,e,true),eqAr(e)+' اتسجل تم الاختبار في '+est),z+(hit?20:has(/خلص|اتفحص|اختبر|اختبار|فحص/)&&!CMD_EQ.some(x=>x[1].test(rest))?8:-20))});
   SIGS[k].concat(AFTER[k]).forEach(([f,l])=>{if(r[f]==='OK')return;const a=/استشاري/.test(rest),b=/اصول/.test(rest),sg=/وقع|توقيع|امضا/.test(rest),hit={sigC:sg&&(a||!b),consSig:sg&&(a||!b),stampC:/ختم/.test(rest),sigA:sg&&(b||!a),assetSig:sg&&(b||!a),email:/ايميل|email|اعتماد/.test(rest),odoo:/اودو|odoo|بنود/.test(rest),photos:/صور/.test(rest),done:/انته|خلصت/.test(rest)&&!CMD_EQ.some(x=>x[1].test(rest))}[f];if(!hit)return;
     add('pen','سجّل «'+l+'» في '+est,'',()=>recEdit(k,est,x=>{x[f]='OK'},l+' اتسجل في '+est),z+(f==='done'?9:18))})}
  if(!r)add('plus','ضيف '+est+' للسجل','',()=>regAddOf(est),z+(has(/ضيف|سجل/)?15:0));
  add('msg','افتح كليشة '+est,'',()=>estOpen(est,'msg'),z+(has(/كليش/)?15:-1));if(k==='mv'){add('forms','افتح نماذج '+est,'',()=>estOpen(est,'forms'),z+(has(/نموذج|نماذج/)&&!has(/صدر|اكسيل|excel/)?15:-2));add('xls','صدّر نماذج '+est+' إكسيل','',()=>estExport(est),z+(has(/صدر|اكسيل|excel/)?16:-3))}
  const u=locFor(est);if(u)add('pin','افتح موقع '+est+' على الخرايط','',()=>window.open(u,'_blank','noopener'),z+(has(/موقع|خريط|خرايط/)?15:-2));if(r&&!lock)add('flask','افتح '+est+' في وضع الموقع','',()=>smOpen(est),z+(has(/وضع/)?16:-4))});
 const go=[['grid','الرئيسية',()=>vwGo('home'),'home'],['path','لوحة المراحل',()=>vwGo('board'),'board مراحل مسار'],['cal','جدول الأسبوع',()=>wkOpen(),'week'],['cal','تجهيز الأسبوع',()=>bcOpen(),'جهز كليشات'],['print','اطبع وابعت الأسبوع',()=>$('wpGoPrint').click(),'طباعة'],['book','سجل MV',()=>setTab('log'),'السجل جدول'],['book','سجل LV',()=>lvSub('reg'),''],['pin','وضع الموقع',()=>smOpen(),'فحص'],['msg','الكليشة',()=>setTab('msg'),'رسالة واتساب'],['forms','نماذج MV',()=>setTab('forms'),''],['lv','نموذج LV',()=>lvSub('form'),'check list'],['plus','مقايسة MV جديدة',()=>{setTab('log');newEditor();edModal('edcard',true)},'اضافة ضيف'],['gear','الإعدادات',()=>$('setBtn').click(),'خط']].concat(THEMES.map(([k,n])=>['look','ثيم '+n.replace(/^[^\u0600-\u06FF]+/,''),()=>document.querySelector('#themes [data-t="'+k+'"]').click(),'لون شكل']));
 if(!t){const nq=norm(rest),W=rest.split(/\s+/).map(norm).filter(Boolean);go.forEach(([i,n,fn,kw],x)=>{const s=norm(cmdNorm(n+' '+kw));if(!nq?x<8:W.every(w=>s.includes(w)))add(i,n,'',fn,nq?(norm(cmdNorm(n)).startsWith(nq)?12:6):10-x)})}
 if(raw.trim())add('search','بحث شامل عن «'+raw.trim()+'»','السجلات والنماذج المحفوظة',()=>{$('gsBtn').click();$('gsQ').value=(t||raw).trim();gsRender()},-60);
 out.forEach(x=>{const m=/\d{6,}/.exec(x.t),c=m&&cdOf(m[0]);if(c&&!(x.t+x.s).includes(c))x.s=[c,x.s].filter(Boolean).join('، ')});
 return out.filter(x=>x.sc>-15||x.i==='search').sort((a,b)=>b.sc-a.sc).slice(0,8)}
(function(){const inp=el('input'),box=el('div.cmd-l'),m=el('div.svmodal.hidden',el('div.svbox.cmdbox',el('div.cmd-i',elIc('search',24),inp,(()=>{const x=btn('cmd-x','x','',()=>m.classList.add('hidden'));x.setAttribute('aria-label','قفل البحث');return x})()),box,el('p.cmd-h','جرّب: «1001 المحول خلص» أو «1002 الاستشاري وقّع» أو «ثيم ليلي»')));m.id='cmdM';inp.type='text';inp.placeholder='اكتب رقم مقايسة أو أمر';inp.autocomplete='off';inp.setAttribute('aria-label','بحث أو أمر');inp.setAttribute('role','combobox');inp.setAttribute('aria-expanded','true');box.id='cmdL';box.setAttribute('role','listbox');inp.setAttribute('aria-controls','cmdL');document.body.append(m);
 let L=[],on=0;const close=()=>m.classList.add('hidden'),run=x=>{if(!x)return;close();inp.blur();x.fn()},mark=()=>[...box.children].forEach((b,i)=>{b.classList.toggle('on',i===on);b.setAttribute('aria-selected',i===on);if(i===on){b.scrollIntoView({block:'nearest'});inp.setAttribute('aria-activedescendant',b.id)}});
 const paint=()=>{L=cmdFind(inp.value);on=0;box.replaceChildren(...L.map((x,i)=>{const b=el('button',elIc(x.i,21),el('span',el('b',x.t),x.s&&el('small',x.s)));b.id='cmdO'+i;b.tabIndex=-1;b.setAttribute('role','option');b.onclick=()=>run(x);b.onpointermove=()=>{if(on!==i){on=i;mark()}};return b}));if(!L.length)box.append(el('p.v-empty','مفيش نتيجة. اكتب آخر 4 أرقام من المقايسة.'));mark()};
 inp.oninput=paint;inp.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(L.length){on=(on+(e.key==='ArrowDown'?1:L.length-1))%L.length;mark()}}else if(e.key==='Enter'){e.preventDefault();run(L[on])}else if(e.key==='Escape'){e.stopPropagation();close()}};m.onclick=e=>{if(e.target===m)close()};
 window.cmdOpen=(q)=>{inp.value=q||'';m.classList.remove('hidden');paint();setTimeout(()=>inp.focus(),40)};
 addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&e.code==='KeyK'){e.preventDefault();m.classList.contains('hidden')?cmdOpen():close()}})})();
navPaint();
/* ===================== معالجة الموقع والإحداثيات في ملف المقايسات =====================
   بتشتغل على كل ملف بيتحمّل (الدرايف أو الجهاز، MV وLV). بتعدّل اللي جوه الأداة بس، الملف الأصلي مش بيتلمس */
/* اللينك نفسه بيفتح على النقطة دي بالظبط؟ (مش معكوس ولا أرقامه لازقة) */
function geoLinkOk(l,g){if(geoLink(l)!==g)return false;let u=l;try{u=decodeURIComponent(l.replace(/\+/g,' '))}catch(e){}if(/!3d[\d.]+!4d/.test(u))return true;const m=/(?:=|\/|loc:)\s*(\d{2}(?:\.\d+)?\s*,\s*\d{2}(?:\.\d+)?)/i.exec(u);return !!m&&geoTidy(m[1],g)}
/* النقطة اللي جوه أي لينك خرايط */
function geoLink(l){l=String(l||'').trim();if(!l)return '';if(!/^https?:\/\//i.test(l))return geoOf(l);let u=l;try{u=decodeURIComponent(l.replace(/\+/g,' '))}catch(e){}
 const m=/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/.exec(u);if(m)return geoOf(m[1]+','+m[2]);
 for(const re of [/[?&](?:q|query|destination|daddr|ll|sll|center|cbll|viewpoint)=([^&]*)/i,/\/(?:search|place|dir)\/([^/?@]*)/i,/@(-?\d+(?:\.\d+)?,\s*-?\d+(?:\.\d+)?)/]){const x=re.exec(u),g=x?geoOf(x[1]):'';if(g)return g}return ''}
function geoKm(a,b){const [p,q]=[a,b].map(s=>s.split(',').map(Number)),r=Math.PI/180;return 6371*Math.hypot((p[0]-q[0])*r,(p[1]-q[1])*r*Math.cos((p[0]+q[0])/2*r))}
/* مكتوبة صح أصلاً (العرض الأول وبينهم فاصلة)؟ سيبها بحروفها */
function geoTidy(v,g){const m=/^\s*(\d{2}(?:\.\d+)?)\s*,\s*(\d{2}(?:\.\d+)?)\s*$/.exec(v);return !!m&&Number(m[1])+','+Number(m[2])===g}
/* c={coord,loc,est,branch} أسماء الأعمدة. بترجّع تقرير: fix (اتصلحت) وrev (محتاجة مراجعة) وnone (من غير إحداثيات) */
function geoClean(rows,c){const R={fix:[],rev:[],none:0,n:0};if(!rows||!rows.length||!c||(!c.coord&&!c.loc))return R;
 const P=rows.map(r=>{const rc=String(c.coord?r[c.coord]||'':'').trim(),rl=String(c.loc?r[c.loc]||'':'').trim();return {r,rc,rl,a:geoOf(rc),b:geoLink(rl)}});
 /* نص الملف: لو نقطة أبعد من 150 كم عن باقي المقايسات تبقى غالباً رقم مكتوب غلط */
 const pts=P.map(p=>p.a||p.b).filter(Boolean).map(s=>s.split(',').map(Number)),md=i=>{const s=pts.map(p=>p[i]).sort((x,y)=>x-y);return s[s.length>>1]},mid=pts.length>=8?md(0)+','+md(1):'',far=g=>!!mid&&geoKm(g,mid)>150;
 P.forEach(({r,rc,rl,a,b})=>{const has=!!coClean(rc),hl=!!rl&&!linkBad(rl)&&!/^[0٠\s]*$/.test(rl),who={est:String(r[c.est]||'').trim(),branch:String(c.branch?r[c.branch]||'':'').trim(),raw:rc,link:rl};
  let g=a||b,why='',km=0;if(!g){if(has){R.rev.push(Object.assign(who,{why:'الإحداثيات مكتوبة بشكل مش مفهوم'}))}else if(!hl)R.none++;return}
  R.n++;if(a&&b&&a!==b){km=geoKm(a,b);if(far(a)&&!far(b)){g=b;why='الإحداثيات كانت بعيدة، واتاخدت من اللينك'}}
  const [la,ln]=g.split(','),out=la+', '+ln,sw=a&&g===a&&(()=>{const n=(rc.match(/\d+(?:\.\d+)?/g)||[]).map(Number);return n.length===2&&n[0]>=34&&n[1]<=33})();
  if(c.coord&&!(g===a&&geoTidy(rc,g))){r[c.coord]=out;why=why||(!has?'كانت ناقصة، واتاخدت من اللينك':sw?'كانت معكوسة':a?'اتظبطت كتابتها':'كانت غلط، واتاخدت من اللينك')}
  if(c.loc&&rl&&!geoLinkOk(rl,g)){r[c.loc]='https://www.google.com/maps?q='+g;if(!why&&(linkBad(rl)||b))why=b===g?'اللينك كان معكوس أو مكتوب غلط':'اللينك كان على مكان غلط';else if(!why&&!/^https?:/i.test(rl))why='اللينك كان ناقص'}
  who.g=g;if(far(g)){R.rev.push(Object.assign(who,{why:'المكان بعيد '+Math.round(geoKm(g,mid))+' كم عن باقي المقايسات'}));return}
  if(km>1&&!far(a)&&!far(b)){R.rev.push(Object.assign(who,{why:'الإحداثيات واللينك كانوا على مكانين بينهم '+(km<10?km.toFixed(1):Math.round(km))+' كم. الأداة مشيت على الإحداثيات'}));return}
  if(why)R.fix.push(Object.assign(who,{why}))});
 return R}
var GEO=null;
function geoMv(){const c=cols();return geoClean(dataRows,{coord:c.coord,loc:c.loc,est:c.estimate,branch:c.branch})}
function geoLv(){const f=k=>lvHeaders.find(h=>norm(h)===norm(k));return geoClean(lvRows,{coord:lvCol('coords'),loc:f('الموقع')||f('رابط'),est:lvCol('est'),branch:lvCol('branch')})}
/* لو الخانة مكتوب فيها كلمة زي «الموقع» وتحتها لينك، ناخد اللينك نفسه */
function xlLinks(sh){try{Object.keys(sh).forEach(k=>{const x=sh[k];if(k[0]==='!'||!x||!x.l||!x.l.Target)return;const t=String(x.l.Target),s=String(x.w||x.v||'');if(/^https?:\/\/[^ ]*(google\.|goo\.gl)/i.test(t)&&!/^https?:/i.test(s)&&!geoOf(s)){x.t='s';x.v=x.w=t;delete x.r;delete x.h}})}catch(e){}return sh}
function geoPaint(){const a=$('xlDriveSt');if(!a)return;let e=$('geoSt');if(!e){e=el('div.geo-st');e.id='geoSt';a.after(e)}const R=GEO;e.replaceChildren();e.classList.toggle('hidden',!R||!(R.fix.length+R.rev.length));if(!R||!(R.fix.length+R.rev.length))return;
 e.append(elIc('pin',17),el('span',geoSay(R)),btn('ghost sm','','اعرضها',geoOpen))}
function geoN(n){return nAr(n,'موقع واحد','موقعين','مواقع','موقع')}
function geoSay(R){return [R.fix.length&&'اتصلح '+geoN(R.fix.length)+' في ملف المقايسات',R.rev.length&&geoN(R.rev.length)+' للمراجعة'].filter(Boolean).join('، و')}
function geoDone(R,quiet){GEO=R;geoPaint();if(!quiet&&R.fix.length+R.rev.length)toast(geoSay(R),R.rev.length?'bad':undefined,{label:'اعرضها',fn:geoOpen})}
function geoOpen(){const R=GEO;if(!R)return;const m=el('div.svmodal.v-ask.geo-m'),close=()=>m.remove(),x=btn('ghost','x','',close);x.setAttribute('aria-label','قفل');
 const row=(o,bad)=>{const u=o.g?mapUrl('',o.g):'',d=el('div.geo-r'+(bad?'.bad':''),el('div',el('b',ltr(o.est||'—'),cdLine(o.est,o)),el('p',o.why),o.g&&geoTidy(o.raw,o.g)?el('p.geo-x',el('strong',ltr(o.raw))):el('p.geo-x',el('span',ltr(o.raw||'فاضية')),o.g&&el('span','بقت'),o.g&&el('strong',ltr(o.g.replace(',',', '))))));
   if(u){const l=el('a.v-map',elIc('pin',17),'الخريطة');l.href=u;l.target='_blank';l.rel='noopener';d.append(l)}else if(o.est)d.append(btn('ghost','pen','اكتبها',()=>{close();estOpen(o.est,'msg')}));return d};
 const b=el('div.svbox',el('div.geo-h',el('h2','مواقع ملف المقايسات'),x),el('p','التصليح جوه الأداة بس. الملف اللي على الدرايف زي ما هو.'));
 if(R.rev.length)b.append(el('h3','محتاجة مراجعتك ('+R.rev.length+')'),...R.rev.slice(0,150).map(o=>row(o,true)));if(R.fix.length)b.append(el('h3','اتصلحت ('+R.fix.length+')'),...R.fix.slice(0,150).map(o=>row(o)));
 if(R.fix.length>150||R.rev.length>150)b.append(el('p','معروض أول 150 من كل قايمة.'));if(R.none)b.append(el('p.geo-n','غير دول، '+R.none+' صف في الملف من غير إحداثيات خالص (فاضية أو 0).'));
 m.append(b);m.onclick=e=>{if(e.target===m)close()};m.onkeydown=e=>{if(e.key==='Escape')close()};document.body.append(m);x.focus()}
/* ===================== التنقل: رجوع حقيقي، كل شاشة بتفتكر مكانها، وشاشة واحدة لكل شغلانة ===================== */
/* ---- الأسبوع وقايمة المراحل بقوا صفحات عادية بدل نوافذ فوق الشغل ---- */
var PG={week:'wkModal',list:'ppModal'};
function pgPark(keep){Object.values(PG).forEach(id=>{const m=$(id);if(m&&id!==keep&&m.classList.contains('aspage')){m.classList.remove('aspage');m.classList.add('hidden');document.body.append(m)}})}
function pgShow(box,id,title){const m=$(id);if(m.parentElement!==box){box.className='v-page v-in';box.dataset.v=VW.v;m.classList.add('aspage');box.replaceChildren(m)}m.classList.remove('hidden');const h=m.querySelector('.svhead h2');if(h.textContent!==title)h.textContent=title;return m}
var flR0=vwRender;vwRender=function(){pgPark(PG[VW.v]);flR0()};
var flO0=vwOff;vwOff=function(){pgPark();flO0()};
/* الأسبوع اللي كنت عليه بيفضل زي ما هو طول اليوم، حتى لو دخلت كليشة ورجعت */
var wkOp0=wkOpen;wkOpen=function(){VW.enter=true;vwGo('week')};
function wkKeep(){const d=ymd(new Date());if(WK.day&&WK.day!==d)WK.userSet=false;WK.day=d}
VW_R.week=function(box){const go=VW.enter||$('wkModal').parentElement!==box;VW.enter=false;pgShow(box,'wkModal','الأسبوع');wkKeep();if(go)wkOp0();else wkRender()};
var ppOp1=ppOpen;ppOpen=function(o){VW.pp=o||{};vwGo('list')};
VW_R.list=function(box){const o=VW.pp;VW.pp=null;if(o||!$('ppModal'))ppOp1(o||{});const m=pgShow(box,'ppModal','كل المقايسات بالمراحل'),h=m.querySelector('.svhead');if(!h.querySelector('.pg-b'))h.append(btn('ghost pg-b','path','عرض كلوحة',()=>{VW.kd=PP.kd||'';vwGo('board')}));if(!o)ppRender()};

/* ---- سجل LV ولا نموذج LV؟ (القايمة كانت بتعلّم على الغلط) ---- */
var LVT=$('lvRegPane').classList.contains('hidden')?'form':'reg';document.body.dataset.lvt=LVT;
document.querySelectorAll('.lvsubtabs [data-lvt]').forEach(b=>b.addEventListener('click',()=>{LVT=b.dataset.lvt;document.body.dataset.lvt=LVT;navPaint()},true));
navPaint=function(){const v=VW.v,page=v==='file'?VW.back:v,side={list:'board'}[page]||page||(tab==='lv'?(LVT==='reg'?'lvreg':'lvform'):tab),bot={list:'board',week:'home',log:'log',lvreg:'log'}[page||side]||(v?page:'more');
 document.querySelectorAll('#side [data-nav]').forEach(b=>{const a=b.dataset.nav===side;b.classList.toggle('on',a);a?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');if(b.dataset.nav==='board'){let n=0;try{n=kdList('mv').filter(o=>o.cur&&o.age>7).length}catch(e){}b.lastChild.textContent=n||'';b.title='لوحة المراحل'+(n?'، '+n+' MV متأخرة أكتر من 7 أيام':'')}});
 document.querySelectorAll('#botnav button').forEach(b=>{const a=b.dataset.bn===bot;b.classList.toggle('on',a);a?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});hxNote()};
bnPaint=navPaint;

/* ---- زرار الرجوع: بيقفل النافذة المفتوحة، أو يرجّعك للشاشة اللي قبلها على نفس المكان ---- */
var HX={s:Date.now().toString(36),i:0,p:0,L:[],t:0,ov:null,nav:false,jump:false};
function hxPush(o){HX.p++;try{history.pushState({s:HX.s,n:HX.i,o,p:HX.p},'')}catch(e){}}
function hxKey(){return VW.v?VW.v+(VW.v==='file'?'|'+eqKey(VW.est):''):'t:'+tab+(tab==='lv'?':'+LVT:'')}
function hxSnap(){return {key:hxKey(),v:VW.v,est:VW.est,kind:VW.kind,back:VW.back,tab,lvt:LVT,y:0}}
function hxNote(){clearTimeout(HX.t);HX.t=setTimeout(()=>{const k=hxKey(),c=HX.L[HX.i],m=HX.ov&&Date.now()-HX.ov.t<4000&&!ovList().includes(HX.ov.m)?HX.ov:null,re=m&&m.re,same=c&&c.key===k,jump=HX.jump;HX.jump=false;if(same&&!(jump&&re)){flBackPaint();return}
 HX.ov=null;if(c){c.p=HX.p;c.re=re||null}const n=hxSnap(),pi=HX.i;if(HX_W.test(k)&&c)n.or=re||(!HX.nav&&!HX_W.test(c.key))?pi:HX_W.test(c.key)?c.or:undefined;
 HX.i++;HX.L.length=HX.i;HX.L.push(n);hxPush(0);flBackPaint()})}
/* ---- دخلت الكليشة أو النماذج من فين؟ زرار رجوع ظاهر، ولو كنت في نافذة بترجع مفتوحة زي ما كانت ---- */
var HX_W=/^t:(msg|forms|lv:form)$/;
function hxRe(m){const y=Math.max(0,...[m,...m.querySelectorAll('.svbox,.wpbody,.edc')].map(x=>x.scrollTop)),top=p=>[m,...m.querySelectorAll('.svbox,.wpbody,.edc')].forEach(x=>{if(x.scrollHeight>x.clientHeight+4)x.scrollTop=y});
 if(m.id==='wpModal'){const it=m._items;return {k:'wp',l:'طباعة وإرسال الأسبوع',fn:()=>{if(WPF){wpfSave();WPF=null;wpfPaint()}const now=new Map(wkItems().map(d=>[d.key,d]));return Promise.resolve(wpOpen(it.map(d=>now.get(d.key)||d))).then(()=>{const w=$('wpModal');if(w)[w,...w.querySelectorAll('.svbox,.wpbody')].forEach(x=>{x.scrollTop=y})})}}}
 if(m.id==='gsModal')return {k:'gs',l:'نتايج البحث',fn:()=>{m.classList.remove('hidden');gsRender();top()}};
 if(m.id==='smM'){const e=SM.est,s=SM.step;return {k:'sm',l:'وضع الموقع',fn:()=>smOpen(e,e?s:undefined)}}
 if(m.classList.contains('geo-m'))return {k:'geo',l:'مراجعة المواقع',fn:geoOpen};
 if(m.id==='edcardM'&&ED&&ED.mode==='edit'){const e=ED.rec.est;return {k:'ed',l:'بيانات '+e+' في السجل',fn:()=>LOG[e]&&openEditor(LOG[e],'edit')}}
 if(m.id==='lvrEdM'&&LVE&&LVE.mode==='edit'){const e=LVE.rec.est;return {k:'ed',l:'بيانات '+e+' في السجل',fn:()=>LVREG[e]&&lvrOpen(LVREG[e],'edit')}}
 return null}
addEventListener('click',e=>{const L=ovList(),m=L[L.length-1];let re=null;if(m)try{re=hxRe(m)}catch(x){}if(!re&&!e.isTrusted)return;/* ضغطة من الكود نفسه */HX.ov=re?{m,re,t:Date.now()}:null;HX.nav=!!e.target.closest('#side,#botnav,#flSeg,#tabs,#toptabs,.popmenu')},true);
function hxOrigin(k){const c=HX.L[HX.i],o=c&&c.or!=null?HX.L[c.or]:null;return o&&(!k||(o.re&&o.re.k===k))?o:null}
function hxName(o){return o.re?o.re.l:{home:'الرئيسية',week:'الأسبوع',board:'لوحة المراحل',list:'كل المقايسات بالمراحل',file:'ملف المقايسة '+(o.est||'')}[o.v]||(o.key==='t:log'?'سجل MV':o.key==='t:lv:reg'?'سجل LV':'الشاشة اللي قبلها')}
function hxReturn(){const o=hxOrigin();if(!o)return;try{clxFlush()}catch(e){}const n=o.p-HX.p;n<0?history.go(n):history.back()}
function flBackPaint(){let b=$('flBack');if(!b){b=btn('ghost','back','',hxReturn);b.id='flBack';b.append(el('span'));$('curBar').prepend(b)}const o=VW.v?null:hxOrigin();b.classList.toggle('hidden',!o);if(o)b.querySelector('span').textContent='رجوع: '+hxName(o)}
addEventListener('scroll',()=>{const c=HX.L[HX.i];if(c&&c.key===hxKey()&&!document.body.classList.contains('modalopen'))c.y=scrollY},{passive:true});
function ovList(){return [...document.querySelectorAll('.svmodal:not(.hidden):not(.aspage),.edmodal.open,.popmenu')].filter(m=>getComputedStyle(m).display!=='none')}
function ovSync(){const n=ovList().length,s=history.state;if(n&&s&&s.s===HX.s&&(s.o||0)<n)hxPush(n)}
['click','keydown'].forEach(t=>addEventListener(t,()=>{setTimeout(ovSync,40);setTimeout(ovSync,600)}));
function ovClose(m){if(m.classList.contains('popmenu')){m.remove();return}if(m.classList.contains('edmodal')){edModal(m.id.slice(0,-1),false);return}if(m.id==='smM'){if(SM.est&&SM.step==='sig'){SM.step='eq';smRender();return}smClose();return}
 const x=m.querySelector('[data-x],.svhead button,.cmd-x,.geo-h button');if(x)x.click();else if(m.id)m.classList.add('hidden');else m.remove()}
addEventListener('popstate',e=>{const s=e.state;if(!s||s.s!==HX.s){if(s&&s.s)history.back();return}HX.p=s.p||0;HX.ov=null;try{clxFlush()}catch(x){}
 const O=ovList();if(O.length>(s.o||0)){ovClose(O[O.length-1]);setTimeout(ovSync,60);return}
 if(s.n!==HX.i&&HX.L[s.n]){const back=s.n<HX.i,c=HX.L[HX.i=s.n],dir=back?1:-1;if(c.v){VW.back=c.back;VW.enter=false;vwGo(c.v,{est:c.est,kind:c.kind,dir,y:c.y})}else vtRun(()=>{if(c.tab==='lv')lvSub(c.lvt);else setTab(c.tab);scrollTo(0,c.y||0)},dir);if(back&&c.re){const r=c.re;c.re=null;setTimeout(()=>{r.fn();setTimeout(ovSync,60)},120)}flBackPaint();return}
 if(s.n===0&&!s.o){toast('دوس رجوع كمان مرة عشان تقفل الأداة');return}history.back()});
HX.L[0]=hxSnap();try{history.scrollRestoration='manual';history.replaceState({s:HX.s,n:0,o:0,p:0},'')}catch(e){}
/* الرجوع من جوه الأداة = نفس زرار الموبايل */
function hxBack(fb){const p=HX.L[HX.i-1];if(p&&p.key!==hxKey())history.back();else fb()}
/* أي شاشة جديدة بتبدأ من فوق */
var flT0=setTab;setTab=function(x){const k=hxKey();flT0(x);if(hxKey()!==k)scrollTo(0,0)};

/* ---- السجل: خانة بحث واحدة ---- */
[['lgq','lgtq',()=>renderTable()],['lvrq','lvrtq',()=>lvrRender()]].forEach(([a,b,fn])=>{const i=$(a),f=$(b);i.enterKeyHint='search';i.placeholder='مقايسة أو كود أو محطة أو منطقة';let t=0;i.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(()=>{f.value=i.value;fn()},90)})});
/* كارت السجل على الموبايل بيفتح نفس ملف المقايسة اللي بيفتح من أي مكان */
var flC0=regCard;regCard=function(o){const op=o.open;return flC0(Object.assign({},o,{open:()=>o.est?vwGo('file',{est:o.est,kind:tab==='lv'?'lv':'mv'}):op()}))};

/* القوايم الطويلة على الموبايل بتكمّل لوحدها وإنت نازل */
/* الدفعة الجديدة بتتضاف تحت من غير ما اللي فوق يترسم تاني */
function flTail(id,fn){return function(rows,total){const b=$(id);if(!b)return;const p=b._r;b._r=null;if(p&&rows.length>p.length&&b.children.length===p.length&&p.every((r,i)=>r===rows[i])){const h=document.createElement('div');h.style.display='none';b.id='';h.id=id;document.body.append(h);try{fn(rows.slice(p.length),total)}finally{h.remove();b.id=id}b.append(...h.childNodes)}else fn(rows,total);b._r=rows.slice()}}
mvCards=flTail('lgcards',mvCards);lvCards=flTail('lvrcards',lvCards);
var flIO=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting&&CARDS.matches&&!e.target.classList.contains('hidden')){const y=scrollY;e.target.click();scrollTo(0,y)}}),{rootMargin:'900px 0px'});
var flCM=capMore;capMore=function(kind,total,render){flCM(kind,total,render);const b=$(kind+'More');if(b&&CARDS.matches){flIO.unobserve(b);flIO.observe(b)}};

/* ---- الموبايل: شريط واحد فوق حسب إنت فين: «السجلات» أو «التجهيز» ---- */
(function(){const n=document.querySelector('.navrow')||$('tabs'),s=el('div.fl-seg');s.id='flSeg';s.setAttribute('role','tablist');n.before(s);const G=[['log','سجل MV',()=>setTab('log'),1],['lvreg','سجل LV',()=>lvSub('reg'),1],['msg','الكليشة',()=>setTab('msg'),2],['forms','نماذج MV',()=>setTab('forms'),2],['lvform','نموذج LV',()=>lvSub('form'),2]];
 G.forEach(([k,t,fn,g],i)=>{const b=el('button',t);b.setAttribute('role','tab');b.dataset.k=k;b.dataset.g=g;b.onclick=()=>{if(b.classList.contains('on'))return;const w=G.findIndex(x=>x[0]===flSeg.on);hap(8);vtRun(fn,i<w?1:-1)};s.append(b)});
 window.flSeg=function(){const k=tab==='lv'?(LVT==='reg'?'lvreg':'lvform'):tab;flSeg.on=k;const g=(G.find(x=>x[0]===k)||[])[3];s.querySelectorAll('button').forEach(b=>{b.hidden=+b.dataset.g!==g;const a=b.dataset.k===k;b.classList.toggle('on',a);b.setAttribute('aria-selected',a)})}})();
var flN0=navPaint;navPaint=bnPaint=function(){flSeg();flN0()};

/* ---- اللوحة على الموبايل: اسحب يمين وشمال بين المراحل ---- */
(function(){const w=$('vw');let x=0,y=0,on=false;w.addEventListener('touchstart',e=>{on=VW.v==='board'&&!DK.matches&&e.touches.length===1&&!e.target.closest('.bd-tabs,input');x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 w.addEventListener('touchend',e=>{if(!on)return;on=false;const t=e.changedTouches[0],dx=t.clientX-x,dy=t.clientY-y;if(Math.abs(dx)<60||Math.abs(dx)<2*Math.abs(dy))return;const i=STG.findIndex(s=>s[0]===VW.stage)+(dx>0?1:-1);if(!STG[i])return;hap(10);const wrap=()=>{VW.stage=STG[i][0];vwRender()};vtRun(wrap,dx>0?-1:1)},{passive:true})})();
var flB0=VW_R.board;VW_R.board=function(b){flB0(b);const t=b.querySelector('.bd-tabs'),a=t&&t.querySelector('.on');if(a&&t.offsetWidth)t.scrollLeft+=a.getBoundingClientRect().left+a.offsetWidth/2-(t.getBoundingClientRect().left+t.offsetWidth/2)};

/* ---- الرسايل: واحدة بس في المرة، وبتقفل باللمس ---- */
var flM0=toast;toast=function(t,kind,act){const box=$('toasts');if(box)[...box.children].forEach(d=>{if(!d.querySelector('button'))d.remove()});flM0(t,kind,act);const d=box&&box.lastElementChild;if(d)d.addEventListener('click',e=>{if(!e.target.closest('button'))d.remove()})};
navPaint();
clxOpen=(f=>function(d){HX.jump=true;try{clxFlush()}catch(x){}return f(d)})(clxOpen);wpFill=(f=>function(a,b,c){HX.jump=true;const r=f(a,b,c);hxNote();return r})(wpFill);svOpenItem=(f=>function(x){HX.jump=true;return f(x)})(svOpenItem);
/* ===================== فولدرات المقايسات على الكمبيوتر =====================
   الصيغة: الكود الداخلي-النوع-المنطقة بالإنجليزي، زي A5451-UG-Modon
   المتوسط في الفولدر الرئيسي (UG أو OH)، والمنخفض في فولدر «أصول-LV-MP» باسم المعدة (MP، Cable، Panel…)
   الأداة بتعمل فولدرات جديدة بس: مش بتمسح ولا بتغيّر اسم أي فولدر موجود */
var FD={h:null,name:'',auto:lsFlag('secpc:fdauto',true),exp:lsFlag('secpc:fdexp',true),ix:null,ok:typeof showDirectoryPicker==='function'&&!/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)};
function lsFlag(k,d){try{const v=localStorage.getItem(k);return v==null?d:v==='1'}catch(e){return d}}
var FD_AREA={'العفجه':'Al Afja','المدينهالصناعيه':'Modon','مدنالصناعيه':'Modon','مدن':'Modon','الرفايع':'Al Rafaea','الرفاع':'Al Rafaea','مشرف':'Mishrf','المشرف':'Mishrf','مشرفه':'Mishrfa','مشيرفه':'Mishrfa','الهياثم':'Al Hayathem','السلام':'Al Salam','طريقالرياضالقديم':'Riyadh Road','طريقالرياض':'Riyadh Road','الحنيه':'Al Haneya','العزيزيه':'Al Azizya','السهباء':'Al Sahbaa','جبهه':'Al Sahbaa','اليمامه':'Al Yamama','اسكانالمصانع':'Eskan Masane3','الريحان':'Al Rihan','الرحمانيه':'Al Rahmania','المنتزه':'Al Montazah','طريقحرض':'Harad Road','الخزامي':'Al Khozama','البدع':'Al Bedaa','الضبيعه':'Al Dobiaa','الشديده':'Al Shadida','الملقا':'Al Malqa','العاليه':'Al Alia','التوضيحيه':'Al Tawdihya','التوضحيه':'Al Tawdihya','النهضه':'Al Nahda','الثليماء':'Al Tholyma','الخالديه':'Al Khaldiya','هيت':'Heet','غرناطه':'Ghernata','المروه':'Al Marwa','الفيصليه':'Al Faisalia','السليمانيه':'Al Sulymanya','جوهرهالخرج':'Al Jawhara','الجوهره':'Al Jawhara','الفرسان':'Al Forsan','المحمديه':'Al Mohamdia','الجامعه':'Al Gamaa','الناصفه':'Al Nasfa','مخططالاسكان':'Al Eskan','الاسكان':'Al Eskan','الوسيطاء':'Al Wasita','الهدا':'Al Hada','السلميه':'Al Salmia','الصفا':'Al Safaa','الصحنه':'Al Sahna','العماجيه':'Al Amagya','الزاهر':'Al Zahir','اليمني':'Al Yamny','السعاده':'Al Saada','الدانه':'Al Dana'};
function fdKey(s){return String(s||'').replace(/\(.*?\)/g,'').replace(/[\s\u00a0ـ]+/g,' ').trim().replace(/^حي /,'').replace(/ /g,'').replace(/^اا/,'ا').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')}
/* المناطق اللي المهندس كتبها بإيده بتتحفظ وتتزامن */
var FD_SV='cfg|fdareas';
function fdMine(){try{const a=JSON.parse(localStorage.getItem('secpc:fdareas')||'{}')||{},x=SVL[FD_SV]||(WK.remote||[]).find(z=>z.key===FD_SV);let b={};if(x)try{b=JSON.parse(x.label||'{}')||{}}catch(e){}return Object.assign({},b,a)}catch(e){return {}}}
function fdLearn(region,en){const k=fdKey(region);if(!k||!en||['الخرج','الرياض'].includes(k)||fdArea(region))return;/* اسم مدينة مش حي */const a=fdMine();a[k]=en;try{localStorage.setItem('secpc:fdareas',JSON.stringify(a))}catch(e){}svPut({key:FD_SV,kind:'cfg',est:'',branch:'',station:'',label:JSON.stringify(a)},a)}
function fdArea(r){const k=fdKey(r);return k?fdMine()[k]||FD_AREA[k]||'':''}
/* النوع: من المعدات المختارة الأول، وبعدها من نوع أمر العمل */
function fdType(d,q){const E=new Set(),r=LOG[d.est]||regFind(d.est),l=LVREG[d.est]||lvrFind(d.est);if(r)Object.keys(r.eq||{}).forEach(e=>r.eq[e]&&E.add(e));if(q)WP_EQ.forEach(e=>{if(+q[e.i])E.add(e.r||e[2])});
 const w=wtOf(d.est,{branch:d.branch}),n=(/^\s*(\d{3})/.exec(w)||[])[1]||'',conv=/من هوائ|هوائي ال/.test(w),over=/هوائ/.test(w)&&!conv,L=l?LVR_EQ.filter(e=>(l.eq||{})[e]):[],mv=[...E].some(e=>/RMU|^TF$|^MV|OHL/.test(e));
 if(!mv&&(L.length||['802','803'].includes(n)||(E.size&&[...E].every(e=>/^LV/.test(e)))))return {lv:true,sure:L.length>0,t:L.includes('Panel 800')?'MP800':L.includes('MP')?'MP':L.includes('LV Panel')?(over?'OH PANEL':'Panel'):L.includes('LV Cable')?'Cable':over?'OH PANEL':'MP'};
 if(E.has('OHL'))return {lv:false,t:'OH'};if([...E].some(e=>/RMU/.test(e)))return {lv:false,t:'UG'};
 return {lv:false,t:over?'OH':/[أا]رض/.test(w)||conv||['334','341','404','441'].includes(n)?'UG':''}}
function fdSafe(s){return String(s||'').replace(/[\\/:*?"<>|\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim().replace(/[. ]+$/,'')}
/* {name, lv, ok} : ok يعني الاسم كامل والأداة متأكدة منه */
function fdName(d,q){const cd=String(d.branch||cdOf(d.est,d)||'').trim().toUpperCase(),t=fdType(d,q),a=fdArea(d.region),full=/^[A-Z]+\d+$/.test(cd)&&!!t.t&&!!a,ok=full&&(!t.lv||t.sure);return {code:cd,name:fdSafe([cd||'؟',t.t||'؟',a||'؟'].join('-')),lv:t.lv,ok,why:!/^[A-Z]+\d+$/.test(cd)?'الكود الداخلي ناقص':!a?(d.region?'أول مرة أشوف منطقة «'+d.region+'»، اكتبها بالإنجليزي':'المنطقة ناقصة'):!t.t?'اكتب UG أو OH':t.lv&&!t.sure?'راجع النوع: MP ولا Cable ولا Panel؟':''}}
function fdValid(s){return !!s&&!/؟/.test(s)&&fdSafe(s)===s&&/^[A-Z]+\d+/i.test(s)}

/* ---- الفولدر الرئيسي ---- */
async function fdLoad(){if(!FD.ok)return;try{const h=await idbGet('fdroot');if(h&&h.kind==='directory'){FD.h=h;FD.name=h.name}}catch(e){}}
async function fdPerm(ask){if(!FD.h)return false;try{const o={mode:'readwrite'};if(!FD.h.queryPermission)return true;let p=await FD.h.queryPermission(o);if(p!=='granted'&&ask)p=await FD.h.requestPermission(o);return p==='granted'}catch(e){return false}}
async function fdPick(){if(!FD.ok)return false;let h;try{h=await showDirectoryPicker({id:'maqaysat',mode:'readwrite'})}catch(e){if(e&&e.name!=='AbortError')toast('تعذر فتح الفولدر: '+e.message,'bad');return false}
 FD.h=h;FD.name=h.name;try{await idbSet('fdroot',h)}catch(e){toast('الفولدر اتفتح، بس المتصفح مش هيفتكره بعد ما تقفل','bad')}fdSetPaint();return true}
/* كل الفولدرات الموجودة: الرئيسي، وجوه الفولدرات اللي مش مقايسات (زي أصول-LV-MP) */
async function fdScan(){const M=new Map(),put=(c,n,lv,at)=>{const k=c.toUpperCase();if(!M.has(k))M.set(k,[]);M.get(k).push({name:n,lv,at})};let lvh=null;const subs=[],code=n=>(/^([A-Z]+\d+)(?!\d)/i.exec(n.trim())||[])[1];
 for await(const [n,h] of FD.h.entries()){if(h.kind!=='directory')continue;const c=code(n);if(c&&/^A\d{3,}$/i.test(c))put(c,n,false,'');else subs.push([n,h])}
 for(const [n,h] of subs){const lv=/LV.?MP/i.test(n);if(lv)lvh=h;try{for await(const [m,x] of h.entries()){if(x.kind!=='directory')continue;const c=code(m);if(c&&/^A\d{3,}$/i.test(c))put(c,m,lv,n)}}catch(e){}}
 return {M,lvh}}
function fdHas(S,code,lv){const L=S.M.get(code.toUpperCase())||[];return L.find(x=>x.lv===lv)||(lv?L[0]:L.find(x=>!x.lv))||null}
function fdErr(e){return e&&e.name==='NotFoundError'?'مش لاقي فولدر «'+FD.name+'». لو اتنقل أو اتغيّر اسمه، اختاره تاني من الإعدادات':'تعذر عمل الفولدرات: '+(e&&e.message||e)}
/* L: [{d,name,lv}] ← بيعمل الناقص بس */
async function fdMake(L){const S=await fdScan(),made=[],had=[];for(const o of L){const c=(/^([A-Z]+\d+)/i.exec(o.name)||[])[1];if(!c)continue;const x=fdHas(S,c,o.lv);if(x){had.push(Object.assign({},o,{name:x.name}));continue}
  const at=o.lv&&S.lvh?S.lvh:FD.h;await at.getDirectoryHandle(o.name,{create:true});const k=c.toUpperCase();if(!S.M.has(k))S.M.set(k,[]);S.M.get(k).push({name:o.name,lv:!!o.lv,at:o.lv&&S.lvh?S.lvh.name:''});made.push(o)}
 fdLog(made.concat(had).map(o=>o.d&&o.d.est));return {made,had}}
/* اللي اتعمله فولدر قبل كده مش بيتعمل تاني لوحده لو المهندس شاله أو غيّر اسمه */
function fdLog(a){let m={};try{m=JSON.parse(localStorage.getItem('secpc:fdmade')||'{}')||{}}catch(e){}if(a){a.filter(Boolean).forEach(e=>m[eqKey(e)]=Date.now());const K=Object.keys(m);if(K.length>3000)K.sort((x,y)=>m[x]-m[y]).slice(0,K.length-3000).forEach(k=>delete m[k]);try{localStorage.setItem('secpc:fdmade',JSON.stringify(m))}catch(e){}}return m}
function fdN(n){return nAr(n,'فولدر واحد','فولدرين','فولدرات','فولدر')}

/* ---- جوه «تجهيز الأسبوع»: اسم الفولدر قبل الحفظ ---- */
function fdRow(v){const w=document.createElement('label');w.className='fdrow';if(!FD.h||!FD.auto){w.hidden=true;v.fd=null;return w}const i=document.createElement('input'),s=document.createElement('small');i.type='text';i.dir='ltr';i.autocomplete='off';i.spellcheck=false;i.setAttribute('aria-label','اسم الفولدر');w.append('الفولدر',i,s);
 const d=()=>({est:v.c.est,branch:v.info.branch||v.c.branch,region:v.info.region||v.c.region});
 const pt=()=>{const g=fdName(d(),v.q);if(!v.fdOwn)v.fdName=g.name;v.fd={name:v.fdName,lv:g.lv};if(document.activeElement!==i)i.value=v.fdName;const x=v.fdIx&&g.code?fdHas(v.fdIx,g.code,g.lv):null;i.hidden=!!x;w.classList.toggle('miss',!x&&!fdValid(v.fdName));s.textContent=x?'موجود: '+x.name:fdValid(v.fdName)?(g.lv&&v.fdIx&&v.fdIx.lvh?'جديد، جوه '+v.fdIx.lvh.name:'جديد')+(g.why&&!v.fdOwn?'. '+g.why:''):g.why||'الاسم مش كامل';s.dir='auto'};
 i.addEventListener('input',()=>{v.fdOwn=true;v.fdName=i.value.trim();pt()});v.fdPaint=pt;pt();
 if(!v.fdIx)fdPerm(false).then(ok=>ok?(FD.ix||(FD.ix=fdScan())):null).then(S=>{if(S){v.fdIx=S;pt()}}).catch(()=>{});return w}
function fdTeach(d,name){const m=/^[A-Z]+\d+-([^-]+)-(.+)$/i.exec(name);if(m&&/^[\x20-\x7e]+$/.test(m[2]))fdLearn(d.region,m[2].trim())}
/* بعد الحفظ */
async function fdAfter(V){FD.ix=null;if(!FD.h||!FD.auto)return;const L=V.filter(v=>v.fd&&fdValid(v.fd.name)).map(v=>({d:v.d||v.c,name:v.fd.name,lv:v.fd.lv}));if(!L.length)return;if(!await fdPerm(true))return;try{L.forEach(o=>fdTeach(o.d,o.name));const r=await fdMake(L);if(r.made.length)toast('اتعمل '+fdN(r.made.length)+' في «'+FD.name+'»');return r}catch(e){toast(fdErr(e),'bad')}}

/* ---- أي تصدير لمقايسة بيتحفظ في فولدرها. لو مفيش فولدر متحدد أو حصلت مشكلة، بيتحمّل عادي ---- */
function fdCur(){const c=cols(),a=approved||{};return {est:String(a[c.estimate]||'').trim(),branch:String(a[c.branch]||'').trim(),region:String(a[c.region]||'').trim()}}
function fdLvT(f){const c=lvCur(f),e=String(f.eqType||'').toUpperCase(),over=/هوائ/.test(wtOf(c.est,{branch:c.branch}));return {lv:true,t:/800/.test(e)?'MP800':/CABLE/.test(e)?'Cable':/PANEL/.test(e)?(over?'OH PANEL':'Panel'):/MP/.test(e)?'MP':''}}
/* مش بيكتب فوق ملف موجود: القديم بيفضل، والجديد بياخد (2) */
async function fdFree(dir,name){const m=/^(.*?)(\.[^.]+)?$/.exec(name),has=async n=>{try{await dir.getFileHandle(n);return true}catch(e){if(e&&e.name==='NotFoundError')return false;throw e}};let n=name,i=2;while(await has(n))n=m[1]+' ('+(i++)+')'+(m[2]||'');return n}
async function fdSave(blob,name,d,o){o=o||{};if(!FD.h||!FD.exp||!d||!eqKey(d.est))return null;try{if(!await fdPerm(true)){toast('محتاج إذنك على فولدر «'+FD.name+'». الملف هيتحمّل عادي','bad');return null}
 const S=await fdScan(),g=fdName(d,o.q),lv=o.lv!=null?o.lv:g.lv;let nm=g.name,ok=g.ok;if(o.t){nm=fdSafe([g.code||'؟',o.t,fdArea(d.region)||'؟'].join('-'));ok=fdValid(nm)}
 const x=g.code?fdHas(S,g.code,lv)||(S.M.get(g.code)||[])[0]:null;let dir,folder;if(x){dir=await (x.at?await FD.h.getDirectoryHandle(x.at):FD.h).getDirectoryHandle(x.name);folder=x.name}
 else if(ok){const at=lv&&S.lvh?S.lvh:FD.h;dir=await at.getDirectoryHandle(nm,{create:true});folder=nm;fdLog([d.est])}
 else{toast('المقايسة '+d.est+' ملهاش فولدر لسه ('+(g.why||'الاسم مش كامل')+')، فالملف هيتحمّل عادي','bad');return null}
 const file=await fdFree(dir,fdSafe(name)),h=await dir.getFileHandle(file,{create:true}),w=await h.createWritable();await w.write(blob);await w.close();if(!o.quiet)toast('اتحفظ '+file+' في فولدر '+folder);return {folder,file}}
 catch(e){if(window.logErr)logErr('folder save: '+(e&&e.message));toast(fdErr(e).replace('تعذر عمل الفولدرات','تعذر الحفظ في الفولدر')+'. الملف هيتحمّل عادي','bad');return null}}
async function fdOut(blob,name,d,o){const r=await fdSave(blob,name,d,o);if(!r)saveBlob(blob,name);return r}
/* الإذن بيتطلب مع الضغطة نفسها */
addEventListener('click',e=>{if(FD.h&&FD.exp&&e.target.closest('#exportBoth,#exportXlsx,#exportPdfDl,#lvXlsx,#lvPdf,#lvExport'))fdPerm(true)},true);

/* ---- جوه «الأسبوع جاهز» ---- */
function fdSection(box,items){if(!FD.ok||!DK.matches&&!FD.h)return;const sec=el('section.wpsec.fdsec',el('h3','فولدرات المقايسات')),body=el('div');sec.append(body);box.insertBefore(sec,box.lastElementChild);
 const draw=async ask=>{body.replaceChildren();
  if(!FD.h){body.append(el('p','اختار الفولدر اللي فيه فولدرات المقايسات مرة واحدة، والأداة تعمل فولدر لكل مقايسة.'),el('div.wpbtns',btn('ghost','','اختار الفولدر',async()=>{if(await fdPick())draw()})));return}
  if(!await fdPerm(ask)){body.append(el('p','محتاج إذنك عشان أكتب في «'+FD.name+'».'),el('div.wpbtns',btn('ghost','','اسمح',()=>draw(true))));return}
  let S;try{S=await fdScan()}catch(e){body.append(el('p.bad',fdErr(e)),el('div.wpbtns',btn('ghost','','اختار الفولدر',async()=>{if(await fdPick())draw()})));return}
  const seen=new Set(),miss=[];let had=0;items.forEach(d=>{const k=eqKey(d.est);if(seen.has(k))return;seen.add(k);const g=fdName(d);if(g.code&&fdHas(S,g.code,g.lv)){had++;return}miss.push({d,name:g.name,lv:g.lv,why:g.why})});
  if(!miss.length){body.append(el('p.fd-ok','كل المقايسات ليها فولدر في «'+FD.name+'».'));return}
  body.append(el('p',(had?fdN(had)+' موجود. ':'')+'الناقص '+fdN(miss.length)+'. راجع الاسم وعدّله لو عايز:'));const bt=btn('','','',async()=>{const L=miss.filter(o=>fdValid(o.name));if(!L.length)return;bt.disabled=true;try{L.forEach(o=>fdTeach(o.d,o.name));const r=await fdMake(L);toast('اتعمل '+fdN(r.made.length)+' في «'+FD.name+'»')}catch(e){toast(fdErr(e),'bad')}draw()}),sum=()=>{const n=miss.filter(o=>fdValid(o.name)).length;bt.lastChild.textContent=n?'اعمل '+fdN(n):'كمّل الأسماء';bt.disabled=!n};
  miss.forEach(o=>{const i=el('input'),s=el('small'),r=el('label.fdrow',el('b',ltr(o.d.est)),i,s),p=()=>{r.classList.toggle('miss',!fdValid(o.name));s.textContent=fdValid(o.name)?[o.lv&&S.lvh&&'جوه '+S.lvh.name,o.why].filter(Boolean).join('. '):o.why||'الاسم مش كامل'};i.type='text';i.dir='ltr';i.value=o.name;i.spellcheck=false;i.setAttribute('aria-label','اسم فولدر '+o.d.est);i.oninput=()=>{o.name=i.value.trim();p();sum()};p();body.append(r)});
  body.append(el('div.wpbtns',bt));sum()};draw()}

/* ---- لو الأسبوع اتجهز من الموبايل: الكمبيوتر يكمّل الفولدرات أول ما يفتح ---- */
async function fdCatch(){if(!FD.h||!FD.auto||!await fdPerm(false))return;const t=ymd(new Date()),done=fdLog(),seen=new Set(),L=[];wkItems().filter(d=>d.date>=t).forEach(d=>{const k=eqKey(d.est);if(done[k]||seen.has(k))return;seen.add(k);const g=fdName(d);if(g.ok)L.push({d,name:g.name,lv:g.lv})});if(!L.length)return;
 try{const r=await fdMake(L);if(r.made.length)toast('اتعمل '+fdN(r.made.length)+' لمقايسات الأسبوع في «'+FD.name+'»')}catch(e){if(window.logErr)logErr('folders: '+e.message)}}

/* ---- الإعدادات ---- */
(function(){const g=document.querySelector('#setModal .setgrp[data-g=work]');if(!g)return;const s=el('div.setsec');s.id='fdSet';s.innerHTML='<h3>فولدرات المقايسات (كمبيوتر)</h3><div class="bkst" id="fdSt"></div><div class="btns"><button class="ghost sm" id="fdPickB" type="button">اختار الفولدر</button><button class="ghost sm" id="fdOff" type="button">افصله</button></div><label class="swt"><input type="checkbox" id="fdAuto"><span class="sw-t"></span><span>اعمل فولدر لكل مقايسة أول ما أجهّز الأسبوع</span></label><label class="swt"><input type="checkbox" id="fdExp"><span class="sw-t"></span><span>احفظ أي تصدير في فولدر المقايسة بتاعته</span></label><p class="mnote" style="margin-top:8px">الصيغة: الكود-النوع-المنطقة، زي A5451-UG-Modon. الأداة بتعمل فولدرات جديدة بس، ومش بتمسح ولا بتغيّر الموجود.</p>';g.append(s);s.querySelector('h3').prepend(elIc('folder',18),' ');
 $('fdPickB').onclick=()=>fdPick().then(ok=>{if(ok)toast('اتحدد فولدر «'+FD.name+'»')});$('fdOff').onclick=()=>{FD.h=null;FD.name='';idbDel('fdroot').catch(()=>{});fdSetPaint()};$('fdAuto').onchange=e=>{FD.auto=e.target.checked;try{localStorage.setItem('secpc:fdauto',FD.auto?'1':'0')}catch(x){}};$('fdExp').onchange=e=>{FD.exp=e.target.checked;try{localStorage.setItem('secpc:fdexp',FD.exp?'1':'0')}catch(x){}}})();
function fdSetPaint(){if(!$('fdSt'))return;$('fdSt').textContent=!FD.ok?'الخاصية دي بتشتغل من الكمبيوتر على Chrome أو Edge.':FD.h?'الفولدر: '+FD.name:'لسه مفيش فولدر متحدد.';$('fdPickB').hidden=!FD.ok;$('fdPickB').textContent=FD.h?'غيّر الفولدر':'اختار الفولدر';$('fdOff').hidden=!FD.h;$('fdAuto').checked=FD.auto;$('fdExp').checked=FD.exp;['fdAuto','fdExp'].forEach(i=>$(i).closest('label').hidden=!FD.ok)}
fdSetPaint();fdLoad().then(()=>{fdSetPaint();setTimeout(fdCatch,6000);setTimeout(fdCatch,45000)});
/* ===================== رقم تواصل لكل استشاري =====================
   الكليشة بتاخد رقم الاستشاري بتاعها لوحده، واللي ملوش رقم خانته بتفضل فاضية */
var PH_SV='cfg|phones';
function phMap(){let a=null;const e=SVL[PH_SV]||(WK.remote||[]).find(z=>z.key===PH_SV),r=(WK.remote||[]).find(z=>z.key===PH_SV),x=r&&e&&(r.ts||0)>(e.ts||0)?r:e;if(x)try{a=JSON.parse(x.label||'null')}catch(z){}if(!a)try{a=JSON.parse(localStorage.getItem('secpc:phones')||'null')}catch(z){}return a&&typeof a==='object'?a:{}}
function phDig(s){return String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d+]/g,'')}
function phOf(cons){return phMap()[cleanConsultant(cons||'')]||''}
/* رقم معروف = رقم استشاري متسجل، أو الرقم الواحد القديم اللي كان بيتحط للكل */
function phKnown(p){const k=phDig(p),V=Object.values(phMap()).filter(Boolean).map(phDig);return !!k&&V.length>0&&(V.includes(k)||k===phDig(mgLoad().phone))}
/* رقم كتبته بإيدك للمقايسة دي بيفضل، غير كده رقم الاستشاري */
function phFor(cons,cur){cur=String(cur||'').trim();return !cur||phKnown(cur)?phOf(cons):cur}
function phSet(cons,p){const c=cleanConsultant(cons||'');if(!SEL.consultant.includes(c))return false;const a=Object.assign({},phMap()),before=a[c]||'',v=String(p||'').trim();if(before===v)return false;if(v)a[c]=v;else delete a[c];try{localStorage.setItem('secpc:phones',JSON.stringify(a))}catch(e){}svPut({key:PH_SV,kind:'cfg',est:'',branch:'',station:'',label:JSON.stringify(a)},a);phSync(c,before);phPaint();return true}
/* كليشات النهارده واللي بعده: اللي فاضية أو فيها رقم استشاري تاني بتتظبط. القديمة واللي رقمها متكتب بالإيد مش بتتلمس */
function phSync(cons,before){const t=ymd(new Date());let n=0;wkItems().filter(d=>d.date>=t&&cleanConsultant(d.consultant||'')===cons).forEach(d=>{const cur=String(d.phone||'').trim(),p=cur&&phDig(cur)===phDig(before)?phOf(cons):phFor(cons,cur);if(p===cur)return;const y=Object.assign({},d,{phone:p});delete y.key;delete y.ts;svPut({key:d.key,kind:'clx',est:d.est,branch:d.branch||'',station:d.station||'',label:JSON.stringify(y)},y);n++});
 if(approved&&cleanConsultant(M.consultant||'')===cons){const cur=String(M.phone||'').trim();M.phone=cur&&phDig(cur)===phDig(before)?phOf(cons):phFor(cons,cur);const i=document.querySelector('#mfields .mf[data-k=phone] input');if(i)i.value=M.phone;paintMsg()}
 if(n&&VW.v==='week')wkRender();return n}
/* أول رقم تكتبه لاستشاري ملوش رقم بيتحفظ ليه */
function phLearn(cons,p){const c=cleanConsultant(cons||'');if(!SEL.consultant.includes(c)||phOf(c)||phDig(p).length<9||phKnown(p))return false;phSet(c,p);toast('اتحفظ الرقم لاستشاري '+c,undefined,{label:'تراجع',fn:()=>phSet(c,'')});return true}
$('mfields').addEventListener('change',e=>{const w=e.target.closest('.mf');if(w&&w.dataset.k==='phone')phLearn(M.consultant,M.phone)});
$('mfields').addEventListener('input',e=>{const w=e.target.closest&&e.target.closest('.mf');if(!w||w.dataset.k!=='consultant')return;const p=phFor(M.consultant,M.phone);if(p===(M.phone||''))return;M.phone=p;delete EDITED.phone;const i=document.querySelector('#mfields .mf[data-k=phone] input');if(i)i.value=p;mgSave();paintMsg()});
/* الإعدادات */
(function(){const g=document.querySelector('#setModal .setgrp[data-g=work]');if(!g)return;const s=el('div.setsec');s.id='phSetS';s.append(el('h3',elIc('msg',18),' أرقام تواصل الاستشاريين'));
 SEL.consultant.forEach(c=>{const i=el('input');i.type='text';i.inputMode='tel';i.dir='ltr';i.autocomplete='off';i.dataset.c=c;i.placeholder='05xxxxxxxx';i.onchange=()=>{const v=i.value.trim();if(phSet(c,v))toast(v?'اتحفظ رقم '+c:'اتشال رقم '+c)};s.append(el('label.phrow',el('span',c),i))});
 s.append(el('p.mnote','الكليشة بتاخد رقم الاستشاري بتاعها لوحدها. اللي تسيبه من غير رقم خانته بتفضل فاضية.'));const b=g.querySelector('summary');b.after(s)})();
function phPaint(){const m=phMap();document.querySelectorAll('#phSetS input').forEach(i=>{if(i!==document.activeElement)i.value=m[i.dataset.c]||''})}
phPaint();$('setBtn').addEventListener('click',phPaint);
