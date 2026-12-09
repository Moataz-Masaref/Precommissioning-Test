/* ===================== تنبيه الخانات الناقصة في النموذج نفسه ===================== */
var NEED_ON=false;
function needPaint(){if(!NEED_ON)return;
 const u=typeof units==='function'?units().find(x=>x.key===selectedKey):null;
 if(u){const lab=FIELD_LABELS[u.f.name]||{};document.querySelectorAll('#paper input[data-a]').forEach(inp=>{const a=inp.dataset.a,l=(lab[a]||'').replace(/[:=]\s*$/,'');let v=inp.value.trim();if((u.f.pre||[]).includes(a)&&v===SS_PREFIX)v='';
  const td=inp.closest('td');if(td)td.classList.toggle('need',!!l&&IMP_RE.test(l)&&!v)})}
 document.querySelectorAll('#lvPaper input[data-a]').forEach(inp=>{const a=inp.dataset.a;if(!LV_IMP[a])return;let v=inp.value.trim();if(a==='D6'&&v===SS_PREFIX)v='';const td=inp.closest('td');if(td)td.classList.toggle('need',!v)})}
document.addEventListener('input',e=>{if(NEED_ON&&e.target.matches&&e.target.matches('#paper input[data-a],#lvPaper input[data-a]')){const td=e.target.closest('td');if(td&&td.classList.contains('need')&&e.target.value.trim())td.classList.remove('need')}});
/* مراجعة قبل التصدير: نافذة فيها الناقص، وكل سطر بيوديك للنموذج */
function reviewOk(list){if(!list.length)return Promise.resolve(true);
 return new Promise(res=>{const m=document.createElement('div');m.className='svmodal';m.innerHTML='<div class="svbox" style="width:min(620px,100%)"><div class="svhead"><h2>⚠ راجع قبل التصدير</h2><button class="ghost sm" type="button">✕</button></div><p class="mnote">فيه خانات مهمة فاضية. اضغط على أي سطر يوديك للنموذج، والخانات الناقصة هتبقى متعلّم عليها بالأحمر.</p><div class="rvlist"></div><div class="rvbtns"></div></div>';
  const L=m.querySelector('.rvlist'),done=v=>{m.remove();res(v)},back=()=>{NEED_ON=true;needPaint();done(false)};
  list.forEach((t,i)=>{const go=(list.go||[])[i];if(go){const b=document.createElement('button');b.type='button';b.append(t);const s=document.createElement('span');s.textContent='روح للنموذج ‹';b.append(s);b.onclick=()=>{NEED_ON=true;done(false);go();setTimeout(needPaint,80)};L.append(b)}else{const d=document.createElement('div');d.textContent=t;L.append(d)}});
  const bb=m.querySelector('.rvbtns'),b1=document.createElement('button');b1.type='button';b1.textContent='↩ ارجع أكمّل';b1.onclick=()=>{back();if(list.go&&list.go[0])list.go[0]()};const b2=document.createElement('button');b2.type='button';b2.className='ghost';b2.textContent='صدّر برضه';b2.onclick=()=>done(true);bb.append(b1,b2);
  m.querySelector('.svhead button').onclick=()=>back();m.addEventListener('click',e=>{if(e.target===m)back()});document.body.append(m);setTimeout(()=>b1.focus(),50)})}

