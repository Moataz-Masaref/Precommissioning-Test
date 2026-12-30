/* ===== حركة سلسة: التبويبات تعدّي بنعومة بدل ما تتبدّل فجأة ===== */
function vtRun(fn,dir){const D=document.documentElement;if(vtRun.busy||!vtRun.on||document.getElementById('splash')||D.classList.contains('nomotion')||!document.startViewTransition||document.hidden)return fn();
 D.classList.add('vt');D.style.setProperty('--vd',dir||1);const t=document.startViewTransition(()=>{vtRun.busy=1;try{fn()}catch(e){setTimeout(()=>{throw e})}finally{vtRun.busy=0}});
 const end=()=>{if(vtRun.cur===t)D.classList.remove('vt')};vtRun.cur=t;t.ready.catch(()=>{});t.finished.then(end,end)}
/* الاتجاه حسب مكان الزرار (عربي: الجاي على الشمال) */
(function(){const wrap=box=>{const B=[...box.querySelectorAll('button')];B.forEach((b,i)=>{const o=b.onclick;if(!o||b._vt)return;b._vt=1;
  b.onclick=e=>{if(b.classList.contains('on')||b.dataset.bn&&!/^(mv|lv)$/.test(b.dataset.bn))return o.call(b,e);const was=B.findIndex(x=>x.classList.contains('on'));vtRun(()=>o.call(b,e),was>=0&&i<was?1:-1)}})};
 ['tabs','toptabs','botnav'].forEach(i=>{const e=$(i);if(e)wrap(e)});document.querySelectorAll('.lvsubtabs').forEach(wrap)})();
var wtG0=wtGo;wtGo=function(k){const D=document.documentElement,open=WT.findIndex(x=>{const m=$(x[2]);return m&&!m.classList.contains('hidden')}),to=WT.findIndex(x=>x[0]===k);
 if(open>=0&&open!==to){D.style.setProperty('--vd',to>open?-1:1);D.classList.add('wtswap');clearTimeout(wtGo.t);wtGo.t=setTimeout(()=>D.classList.remove('wtswap'),360)}return wtG0(k)};
/* مفيش حركة انتقال وقت فتح الأداة: كانت بتترسم فوق شاشة البدء وتبيّن الرئيسية قبلها */
setTimeout(()=>{vtRun.on=1},0);
