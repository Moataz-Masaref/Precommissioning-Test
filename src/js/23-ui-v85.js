/* ===================== v85: ترتيب الواجهة (هيدر الموبايل + كارت ملف الإكسيل) ===================== */
(function(){
 const MQ=matchMedia('(max-width:700px)'),p=document.querySelector('.brand p'),h1=document.querySelector('.brand h1'),ins=$('appInstall');
 // رقم الإصدار بيظهر في سطر الشركة على الموبايل عشان العنوان يفضل سطر واحد
 if(p&&!p.querySelector('.vmini')){const v=document.createElement('span');v.className='vmini';v.textContent=(window.APPV||'')+' · ';p.prepend(v)}
 // زرار «تثبيت كتطبيق»: على الموبايل بيتحط تحت العنوان بدل ما يكسره
 function placeIns(){if(!ins||!p||!h1)return;if(MQ.matches){if(ins.parentNode!==p.parentNode)p.after(ins)}else if(ins.parentNode!==h1)h1.append(ins)}
 placeIns();if(MQ.addEventListener)MQ.addEventListener('change',placeIns);else if(MQ.addListener)MQ.addListener(placeIns);
 // كارت ملف الإكسيل: بعد ما الملف يتحمّل بيصغر لشريط فيه اسم الملف وزرار «تغيير الملف»
 function mini(dropId,titleId,fileId,count){
  const drop=$(dropId),title=$(titleId),file=$(fileId);if(!drop||!title||!file)return;
  const card=drop.closest('.card'),bar=document.createElement('div'),t=document.createElement('span'),b=document.createElement('button');
  bar.className='xlmini hidden';t.className='xlm-t';b.type='button';b.className='ghost sm';b.textContent='تغيير الملف';b.onclick=()=>file.click();
  bar.append(t,b);drop.after(bar);
  const upd=()=>{const s=title.textContent.trim(),ok=s.charAt(0)==='✔';if(card)card.classList.toggle('xlloaded',ok);bar.classList.toggle('hidden',!ok);
   if(ok){const n=count?count():0,nm=document.createElement('bdi');nm.textContent=s.replace(/^✔\s*/,'').replace(/\s*—\s*اضغط لتغيير الملف\s*$/,'');t.replaceChildren('📄 ',nm);if(n)t.append(' · '+n+' مقايسة')}};
  new MutationObserver(upd).observe(title,{childList:true,characterData:true,subtree:true});upd();
 }
 // تبويبات MV على الموبايل بأسماء قصيرة عشان تبقى سطر واحد
 const TL={msg:['كليشة الأصول','الكليشة'],forms:['نماذج ما قبل التشغيل','النماذج'],log:['سجل الاختبارات','السجل']};
 function tabLabels(){document.querySelectorAll('#tabs button').forEach(b=>{const l=TL[b.dataset.tab],s=b.querySelector('span');if(l&&s)s.textContent=l[MQ.matches?1:0]})}
 tabLabels();if(MQ.addEventListener)MQ.addEventListener('change',tabLabels);else if(MQ.addListener)MQ.addListener(tabLabels);
 mini('drop','dropTitle','source',()=>dataRows.length);
 mini('lvDrop','lvDropTitle','lvFile',null);
})();
