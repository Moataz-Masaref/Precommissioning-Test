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

