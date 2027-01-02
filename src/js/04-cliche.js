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

