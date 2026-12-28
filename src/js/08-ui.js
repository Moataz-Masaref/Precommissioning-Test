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
