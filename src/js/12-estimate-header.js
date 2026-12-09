/* ===================== رأس المقايسة الكبير ===================== */
function heroPaint(el,o){el.replaceChildren();
 const id=document.createElement('div');id.className='eh-id';const b=document.createElement('b');b.className='eh-est'+(o.est?'':' none');b.textContent=o.est||(o.empty||'بدون رقم مقايسة');
 const br=document.createElement('span');br.className='eh-br';br.textContent=String(o.branch||'').trim()||'—';id.append(b,br);
 const inf=document.createElement('div');inf.className='eh-info';const l1=document.createElement('div');l1.className='eh-l1';
 if(o.tag){const t=document.createElement('span');t.className='eh-tag'+(o.lv?' lv':'');t.textContent=(o.lv?'LV · ':'MV · ')+o.tag;l1.append(t)}
 if(o.est){const mp=pipeMini(o.est);if(mp)l1.append(mp)}
 const sub=document.createElement('div');sub.className='eh-sub';
 const parts=[o.station&&'محطة '+o.station,o.region,o.consultant&&cleanConsultant(o.consultant),o.extra].map(x=>String(x||'').trim()).filter(Boolean);
 parts.forEach((x,i)=>{if(i){const d=document.createElement('i');d.textContent='•';sub.append(d)}sub.append(x)});if(!parts.length)sub.textContent='—';
 inf.append(sub);if(l1.childNodes.length)inf.prepend(l1);el.append(id,inf)}
function edHeroPaint(cardId){const c=$(cardId);if(!c)return;let h=c.querySelector(':scope > .edhero');
 if(!h){h=document.createElement('div');h.className='edhero';h.innerHTML='<div class="esthero"></div>';const t=c.querySelector(':scope > h2');if(t)t.before(h);else c.prepend(h);

  c.addEventListener('input',()=>{if(h._raf)return;h._raf=requestAnimationFrame(()=>{h._raf=0;edHeroPaint(cardId)})});c.addEventListener('change',()=>edHeroPaint(cardId))}
 {const x=c.querySelector(':scope > .edclose');if(x)h.append(x)} /* زرار القفل يفضل ظاهر مع الرأس */
 const lv=cardId==='lvrEd',E=lv?LVE:ED;if(!E||!E.rec)return;const r=E.rec;
 heroPaint(h.querySelector('.esthero'),{est:String(r.est||'').trim(),lv,branch:r.branch,station:r.station,region:r.region,consultant:r.consultant,empty:'مقايسة جديدة',tag:(E.mode==='add'?'＋ إضافة للسجل':'✎ السجل')})}

