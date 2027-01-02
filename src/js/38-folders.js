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
