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
 let on=true;try{on=localStorage.getItem('secpc:todayOpen')!=='0'}catch(e){}$('optToday').checked=on;$('optToday').onchange=()=>lsSet('secpc:todayOpen',$('optToday').checked?'1':'0');
 /* تفتح لوحدها أول ما التطبيق يفتح (مش لو جاي من مشاركة صور) */
 if(on&&!/[?&]shared=/.test(location.search)&&!navigator.webdriver)setTimeout(()=>{if(document.querySelector('.svmodal:not(.hidden),.edmodal.open'))return;const has=wkItems().length||Object.keys(LOG).length||Object.keys(LVREG).length;if(has)tdOpen()},1300)})();
addEventListener('keydown',e=>{if(e.key==='Escape'){const m=$('tdModal');if(m&&!m.classList.contains('hidden')){m.classList.add('hidden');bnPaint()}}});

