/* ===== تثبيت الكود ورقم المقايسة في جدول السجل: لوح عرض بس، والجدول الأصلي زي ما هو ===== */
function fzWrap(tb){return tb&&tb.closest('.lgtbl-wrap')}
function fzBuild(w){if(!w)return;let p=w.querySelector(':scope>.fzp');if(!p){p=document.createElement('div');p.className='fzp';p.setAttribute('aria-hidden','true');w.append(p);fzHook(w,p)}
 const T=w.querySelector(':scope>table'),R=[...T.tBodies[0].rows].filter(r=>r.dataset.k!=null);p.classList.toggle('hidden',!R.length);p.replaceChildren();if(!R.length)return;
 const t=document.createElement('table'),h=document.createElement('thead'),hr=document.createElement('tr'),b=document.createElement('tbody');t.className=T.className;t.dir='ltr';
 T.querySelectorAll('thead th.fx1,thead th.fx2').forEach(x=>{const c=x.cloneNode(true);c.removeAttribute('rowspan');c.onclick=()=>x.click();hr.append(c)});h.append(hr);
 R.forEach(r=>{const c=r.cloneNode(false);c.append(...[...r.cells].slice(0,2).map(x=>x.cloneNode(true)));c.onclick=()=>r.click();b.append(c)});t.append(h,b);p.append(t);fzSize(w)}
/* المقاسات من الجدول نفسه، عشان الصف يفضل قصاد صفه */
function fzSize(w){const p=w.querySelector(':scope>.fzp'),T=w.querySelector(':scope>table');if(!p||!p.firstChild||!w.offsetParent)return;const t=p.firstChild,H=T.tHead.getBoundingClientRect().height,r=T.tBodies[0].rows[0];if(!r||!H)return;const rh=r.getBoundingClientRect().height;
 const W=['fx1','fx2'].map(c=>T.tHead.querySelector('th.'+c).getBoundingClientRect().width);t.style.width=W[0]+W[1]+'px';p.style.width=W[0]+W[1]+'px';
 [...t.tHead.rows[0].cells].forEach((c,i)=>{c.style.cssText='box-sizing:border-box;height:'+H+'px;width:'+W[i]+'px;min-width:'+W[i]+'px;max-width:'+W[i]+'px'});
 [...t.tBodies[0].rows].forEach(x=>{[...x.cells].forEach((c,i)=>{c.style.boxSizing='border-box';c.style.height=rh+'px';c.style.width=c.style.minWidth=c.style.maxWidth=W[i]+'px'})})}
function fzHook(w,p){let on=null;const set=k=>{if(k===on)return;on=k;w.querySelectorAll('tbody tr').forEach(r=>r.classList.toggle('hv',k!=null&&r.dataset.k===k))};
 w.addEventListener('mouseover',e=>{const r=e.target.closest('tbody tr');set(r?r.dataset.k:null)});w.addEventListener('mouseleave',()=>set(null));
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>fzSize(w)).observe(w.querySelector(':scope>table'))}
var fzB0=rtBuild;rtBuild=function(k,rows,o){fzB0(k,rows,o);try{fzBuild(fzWrap(o.body));rtMark()}catch(e){if(window.logErr)logErr('freeze: '+e.message)}};
var fzM0=rtMark;rtMark=function(){fzM0();document.querySelectorAll('.lgtbl-wrap>.fzp').forEach(p=>{const T=p.parentElement.querySelector(':scope>table').tBodies[0].rows;[...p.querySelectorAll('tbody tr')].forEach((r,i)=>r.classList.toggle('sel',!!T[i]&&T[i].classList.contains('sel')))})};
try{renderTable();lvrRender()}catch(e){if(window.logErr)logErr('freeze: '+e.message)}
