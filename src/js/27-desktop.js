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
