/* ===================== رقم تواصل لكل استشاري =====================
   الكليشة بتاخد رقم الاستشاري بتاعها لوحده، واللي ملوش رقم خانته بتفضل فاضية */
var PH_SV='cfg|phones';
function phMap(){let a=null;const e=SVL[PH_SV]||(WK.remote||[]).find(z=>z.key===PH_SV),r=(WK.remote||[]).find(z=>z.key===PH_SV),x=r&&e&&(r.ts||0)>(e.ts||0)?r:e;if(x)try{a=JSON.parse(x.label||'null')}catch(z){}if(!a)try{a=JSON.parse(localStorage.getItem('secpc:phones')||'null')}catch(z){}return a&&typeof a==='object'?a:{}}
function phDig(s){return String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d+]/g,'')}
function phOf(cons){return phMap()[cleanConsultant(cons||'')]||''}
/* رقم معروف = رقم استشاري متسجل، أو الرقم الواحد القديم اللي كان بيتحط للكل */
function phKnown(p){const k=phDig(p),V=Object.values(phMap()).filter(Boolean).map(phDig);return !!k&&V.length>0&&(V.includes(k)||k===phDig(mgLoad().phone))}
/* رقم كتبته بإيدك للمقايسة دي بيفضل، غير كده رقم الاستشاري */
function phFor(cons,cur){cur=String(cur||'').trim();return !cur||phKnown(cur)?phOf(cons):cur}
function phSet(cons,p){const c=cleanConsultant(cons||'');if(!SEL.consultant.includes(c))return false;const a=Object.assign({},phMap()),before=a[c]||'',v=String(p||'').trim();if(before===v)return false;if(v)a[c]=v;else delete a[c];try{localStorage.setItem('secpc:phones',JSON.stringify(a))}catch(e){}svPut({key:PH_SV,kind:'cfg',est:'',branch:'',station:'',label:JSON.stringify(a)},a);phSync(c,before);phPaint();return true}
/* كليشات النهارده واللي بعده: اللي فاضية أو فيها رقم استشاري تاني بتتظبط. القديمة واللي رقمها متكتب بالإيد مش بتتلمس */
function phSync(cons,before){const t=ymd(new Date());let n=0;wkItems().filter(d=>d.date>=t&&cleanConsultant(d.consultant||'')===cons).forEach(d=>{const cur=String(d.phone||'').trim(),p=cur&&phDig(cur)===phDig(before)?phOf(cons):phFor(cons,cur);if(p===cur)return;const y=Object.assign({},d,{phone:p});delete y.key;delete y.ts;svPut({key:d.key,kind:'clx',est:d.est,branch:d.branch||'',station:d.station||'',label:JSON.stringify(y)},y);n++});
 if(approved&&cleanConsultant(M.consultant||'')===cons){const cur=String(M.phone||'').trim();M.phone=cur&&phDig(cur)===phDig(before)?phOf(cons):phFor(cons,cur);const i=document.querySelector('#mfields .mf[data-k=phone] input');if(i)i.value=M.phone;paintMsg()}
 if(n&&VW.v==='week')wkRender();return n}
/* أول رقم تكتبه لاستشاري ملوش رقم بيتحفظ ليه */
function phLearn(cons,p){const c=cleanConsultant(cons||'');if(!SEL.consultant.includes(c)||phOf(c)||phDig(p).length<9||phKnown(p))return false;phSet(c,p);toast('اتحفظ الرقم لاستشاري '+c,undefined,{label:'تراجع',fn:()=>phSet(c,'')});return true}
$('mfields').addEventListener('change',e=>{const w=e.target.closest('.mf');if(w&&w.dataset.k==='phone')phLearn(M.consultant,M.phone)});
$('mfields').addEventListener('input',e=>{const w=e.target.closest&&e.target.closest('.mf');if(!w||w.dataset.k!=='consultant')return;const p=phFor(M.consultant,M.phone);if(p===(M.phone||''))return;M.phone=p;delete EDITED.phone;const i=document.querySelector('#mfields .mf[data-k=phone] input');if(i)i.value=p;mgSave();paintMsg()});
/* الإعدادات */
(function(){const g=document.querySelector('#setModal .setgrp[data-g=work]');if(!g)return;const s=el('div.setsec');s.id='phSetS';s.append(el('h3',elIc('msg',18),' أرقام تواصل الاستشاريين'));
 SEL.consultant.forEach(c=>{const i=el('input');i.type='text';i.inputMode='tel';i.dir='ltr';i.autocomplete='off';i.dataset.c=c;i.placeholder='05xxxxxxxx';i.onchange=()=>{const v=i.value.trim();if(phSet(c,v))toast(v?'اتحفظ رقم '+c:'اتشال رقم '+c)};s.append(el('label.phrow',el('span',c),i))});
 s.append(el('p.mnote','الكليشة بتاخد رقم الاستشاري بتاعها لوحدها. اللي تسيبه من غير رقم خانته بتفضل فاضية.'));const b=g.querySelector('summary');b.after(s)})();
function phPaint(){const m=phMap();document.querySelectorAll('#phSetS input').forEach(i=>{if(i!==document.activeElement)i.value=m[i.dataset.c]||''})}
phPaint();$('setBtn').addEventListener('click',phPaint);
