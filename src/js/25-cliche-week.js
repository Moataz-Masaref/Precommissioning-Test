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
