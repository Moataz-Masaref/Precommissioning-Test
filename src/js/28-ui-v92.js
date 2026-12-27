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
var EMO_RE=new RegExp('^\\s*('+Object.keys(EMO).join('|')+')\\uFE0F?\\s*','u'),EMO_SEL='button,h2,h3,summary,.lockbar,.xlm-t,.drop .ic,.gsgrp,.cabbox>b,.eh-tag';
function emoFix(el){const n=[...el.childNodes].find(x=>x.nodeType!==3||x.data.trim());if(!n||n.nodeType!==3)return;const m=EMO_RE.exec(n.data);if(!m)return;
 const t=document.createElement('template');t.innerHTML=ic(EMO[m[1]],17);const rest=n.data.slice(m[0].length);n.data=(rest?' ':'')+rest;n.before(t.content);el.classList.add('hasic')}
function emoAll(root){if(root.nodeType!==1)return;if(root.matches(EMO_SEL))emoFix(root);root.querySelectorAll(EMO_SEL).forEach(emoFix)}
emoAll(document.body);
new MutationObserver(L=>{const S=new Set();L.forEach(m=>{if(m.target.closest&&m.target.closest('.paper,#printRoot'))return;const p=m.target.nodeType===3?m.target.parentElement:m.target;if(p&&p.matches&&p.matches(EMO_SEL))S.add(p);m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.localName!=='svg')emoAll(n)})});S.forEach(emoFix)}).observe(document.body,{childList:true,subtree:true,characterData:true});
try{renderChoices();if(ED&&ED.rec)renderEditor();if(LVE&&LVE.rec)lvrRenderEd()}catch(e){if(window.logErr)logErr('ui-v92: '+e.message)}
/* الأعمدة الثابتة (الكود ورقم المقايسة) بتتثبت بس لو فيه سحب بالعرض */
(function(){if(typeof ResizeObserver==='undefined')return;
 document.querySelectorAll('.lgtbl-wrap').forEach(w=>{const t=w.querySelector('table'),f=()=>w.classList.toggle('fits',t.scrollWidth<=w.clientWidth+1),o=new ResizeObserver(f);o.observe(w);o.observe(t)})})();
