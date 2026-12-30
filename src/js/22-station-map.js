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
