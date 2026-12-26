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
