/* ===================== جدول السجل الذكي (أعمدة ثابتة + ترتيب + إخفاء أعمدة) ===================== */
var RT;   /* بيتقري أول ما السجل يترسم */
function rtInit(){if(RT)return;RT={mv:{sort:null},lv:{sort:null}};try{const x=JSON.parse(localStorage.getItem('secpc:rtsort')||'null');if(x){RT.mv.sort=x.mv||null;RT.lv.sort=x.lv||null}}catch(e){}}
function rtOkCls(v,a,b){return v==='OK'?a:v==='NOT OK'?b:''}
function rtCols(kind){
 if(kind==='mv'){const okc=k=>({v:l=>l[k]||'',cls:l=>rtOkCls(l[k],'okc','nokc')});
  return [{id:'branch',l:'الكود الداخلي للفرع',fixed:1},{id:'est',l:'رقم المقايسه',fixed:1,bold:1},{id:'wtype',l:'نوع أمر العمل'},{id:'net',l:'نوع الشبكة'},{id:'date',l:'تاريخ الفحص'},{id:'consultant',l:'الأستشاري'},{id:'region',l:'المنطقة'},{id:'station',l:'رقم المحطة'},{id:'supervisor',l:'مشرف الأصول'}]
  .concat(EQS.map(e=>({id:'eq:'+e,l:e,g:'المعدات المطلوب أختبارها',v:l=>(l.eq||{})[e]==='done'?'✔':'',sv:l=>({done:2,req:1})[(l.eq||{})[e]]||0,cls:l=>(l.eq||{})[e]?'q':''})))
  .concat([{id:'cabTotal',l:'عدد الكابلات',g:'كابلات الاختبار (MV Cable)',num:1},{id:'cabDone',l:'تم أختبار',g:'كابلات الاختبار (MV Cable)',num:1},
   Object.assign({id:'sigC',l:'التوقيع',g:'توقيع و ختم الأستشاري'},okc('sigC')),Object.assign({id:'stampC',l:'الختم',g:'توقيع و ختم الأستشاري'},okc('stampC')),
   Object.assign({id:'sigA',l:'توقيع الأصول'},okc('sigA')),Object.assign({id:'email',l:'أرسال الأيميل لأعتماد الأصول'},okc('email')),Object.assign({id:'odoo',l:'إضافة البنود وكشف الإنجاز في Odoo'},okc('odoo')),Object.assign({id:'done',l:'تم الأنتهاء'},okc('done')),
   {id:'note',l:'ملاحظات'},{id:'status',l:'الحالة (في الأداة)',sv:l=>recStatus(l).complete?1:0,badge:l=>badge(recStatus(l))}])}
 return LVR_TXT.map(([k,l],i)=>({id:k,l,fixed:i<2?1:0,bold:k==='est'}))
  .concat(LVR_EQ.map(e=>({id:'eq:'+e,l:e,v:r=>{const v=(r.eq||{})[e]||'';return v==='done'?'✔':v==='req'?'مطلوب':''},sv:r=>({done:2,req:1})[(r.eq||{})[e]]||0,cls:r=>'eq'+((r.eq||{})[e]?' on':'')})))
  .concat(LVR_OK.map(([k,l])=>({id:k,l,v:r=>r[k]||'',cls:r=>'ok '+rtOkCls(r[k],'g','r')})))
  .concat([{id:'note',l:'ملاحظات'},{id:'status',l:'الحالة',sv:r=>lvrStatus(r).complete?1:0,badge:r=>{const s=lvrStatus(r),b=document.createElement('span');b.className='sbdg '+(s.complete?'ok':'bad');b.textContent=s.complete?'✔ مكتمل':'ناقص'+(s.un.length?' · '+s.un.join('، '):'');return b}}])}
/* نوع العمود للشكل بس */
function rtKind(c){return c.id.startsWith('eq:')?'eq':c.id==='note'?'note':c.id==='status'?'st':c.num?'num':/^(sigC|stampC|sigA|email|odoo|done|photos|consSig|assetSig)$/.test(c.id)?'ok':'tx'}
function rtHidden(kind){try{return new Set(JSON.parse(localStorage.getItem('secpc:cols:'+kind)||'[]'))}catch(e){return new Set()}}
function rtVal(c,r){const v=c.v?c.v(r):(r[c.id]==null?'':r[c.id]);return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)?fmtDate(v):v}
function rtCmp(a,b){const ea=a===''||a==null,eb=b===''||b==null;if(ea||eb)return ea&&eb?0:ea?1:-1;if(typeof a==='number'&&typeof b==='number')return a-b;return String(a).localeCompare(String(b),'ar',{numeric:true})}
function rtSort(kind,rows){rtInit();const S=RT[kind].sort,c=S&&rtCols(kind).find(x=>x.id===S.id);
 if(!c)return rows.slice().sort((a,b)=>(b.ts||0)-(a.ts||0));const f=c.sv||(r=>c.v?c.v(r):(r[c.id]==null?'':r[c.id]));
 return rows.slice().sort((a,b)=>{const x=f(a),y=f(b),ex=x===''||x==null,ey=y===''||y==null;if(ex||ey)return ex&&ey?0:ex?1:-1;return S.dir*rtCmp(x,y)||((b.ts||0)-(a.ts||0))})}
function rtSetSort(kind,id,dir){rtInit();RT[kind].sort=id?{id,dir:dir||1}:null;lsSet('secpc:rtsort',JSON.stringify({mv:RT.mv.sort,lv:RT.lv.sort}));if(kind==='mv')renderTable();else lvrRender()}
function rtBuild(kind,rows,o){rtInit();const H=rtHidden(kind),cols=rtCols(kind).filter(c=>c.fixed||!H.has(c.id)),S=RT[kind].sort,th=o.head,tb=o.body;
 cols.forEach((c,i)=>{const p=cols[i-1],k=x=>rtKind(x)==='tx'?'tx':x.g||rtKind(x);c.g0=!!p&&k(p)!==k(c)});th.replaceChildren();tb.replaceChildren();const hasG=cols.some(c=>c.g),r1=document.createElement('tr'),r2=document.createElement('tr');r2.className='h2';let lastG=null,gTh=null;
 const leaf=(tr,c,rs)=>{const x=document.createElement('th');x.textContent=c.l;if(rs)x.rowSpan=rs;x.className='so'+(c.fixed?' fx'+(cols.indexOf(c)+1):'');x.title=c.l+' (اضغط للترتيب)';x.dataset.t=rtKind(c);x.dataset.c=c.id;if(c.g0)x.dataset.g='';
  if(S&&S.id===c.id){const a=document.createElement('span');a.className='ar';a.textContent=S.dir>0?'▲':'▼';x.append(a)}
  x.onclick=()=>{const cur=RT[kind].sort;if(!cur||cur.id!==c.id)rtSetSort(kind,c.id,1);else if(cur.dir>0)rtSetSort(kind,c.id,-1);else rtSetSort(kind,null)};tr.append(x)};
 cols.forEach(c=>{if(c.g){if(c.g!==lastG){gTh=document.createElement('th');gTh.textContent=c.g;gTh.colSpan=1;gTh.dataset.g='';r1.append(gTh);lastG=c.g}else gTh.colSpan++;leaf(r2,c)}else{lastG=null;leaf(r1,c,hasG?2:0)}});
 th.append(r1);if(hasG&&r2.children.length)th.append(r2);
 if(!rows.length&&o.empty){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=cols.length;td.className='ph';td.textContent=o.empty;tr.append(td);tb.append(tr)}
 rows.forEach(r=>{const tr=document.createElement('tr');tr.dataset.k=r.est;tr.onclick=()=>o.open(r);
  cols.forEach((c,i)=>{const td=document.createElement('td');td.className='c'+(c.cls?' '+c.cls(r):'')+(c.fixed?' fx'+(i+1):'');td.dataset.t=rtKind(c);td.dataset.c=c.id;if(c.g0)td.dataset.g='';
   if(c.badge){td.className='st'+(c.fixed?' fx'+(i+1):'');td.append(c.badge(r))}else{td.textContent=rtVal(c,r);if(c.sv&&c.id.startsWith('eq:')&&c.sv(r)===2)td.classList.add('dn');if((c.id==='note'||c.id==='wtype'||c.id==='region')&&td.textContent.length>24)td.title=td.textContent;if(c.bold)td.style.fontWeight='700'}tr.append(td)});tb.append(tr)});
 const bar=document.querySelector('.rtbar[data-k='+kind+'] .rtsort');if(bar){bar.replaceChildren();const c=S&&rtCols(kind).find(x=>x.id===S.id);
  if(c){bar.append('مترتب حسب: '+c.l+(S.dir>0?' ▲':' ▼'));const x=document.createElement('button');x.type='button';x.className='ghost sm';x.textContent='✕';x.title='رجّع الترتيب العادي (الأحدث الأول)';x.onclick=()=>rtSetSort(kind,null);bar.append(x)}
  if(H.size){const h=document.createElement('span');h.textContent='· '+H.size+' عمود مخفي';bar.append(h)}}
 rtMark()}
function rtMark(){try{rtMark0()}catch(e){}}
function rtMark0(){const m=$('edcardM'),l=$('lvrEdM'),om=m&&m.classList.contains('open'),ol=l&&l.classList.contains('open');
 document.querySelectorAll('#lgbody tr').forEach(tr=>tr.classList.toggle('sel',!!om&&typeof ED!=='undefined'&&ED.mode==='edit'&&tr.dataset.k===ED.orig));
 document.querySelectorAll('#lvrBody tr').forEach(tr=>tr.classList.toggle('sel',!!ol&&typeof LVE!=='undefined'&&LVE.mode==='edit'&&LVE.rec&&tr.dataset.k===LVE.orig))}
function rtMenu(bar){rtInit();const kind=bar.dataset.k;let m=bar.querySelector('.rtmenu');if(m){m.remove();return}
 m=document.createElement('div');m.className='rtmenu';const all=rtCols(kind),H=rtHidden(kind),S=RT[kind].sort;
 const h1=document.createElement('h4');h1.textContent='↕ الترتيب';m.append(h1);const rw=document.createElement('div');rw.className='row';
 const sel=document.createElement('select');const o0=document.createElement('option');o0.value='';o0.textContent='الأحدث تعديلاً الأول (العادي)';sel.append(o0);
 all.forEach(c=>{const op=document.createElement('option');op.value=c.id;op.textContent=(c.g&&!c.id.startsWith('eq:')?c.g+' — ':'')+c.l;sel.append(op)});sel.value=S?S.id:'';
 const dir=document.createElement('select');[['1','تصاعدي ▲'],['-1','تنازلي ▼']].forEach(([v,t])=>{const op=document.createElement('option');op.value=v;op.textContent=t;dir.append(op)});dir.value=String(S?S.dir:1);
 const ap=()=>rtSetSort(kind,sel.value||null,+dir.value);sel.onchange=ap;dir.onchange=ap;rw.append(sel,dir);m.append(rw);
 const cs=document.createElement('div');cs.className='colsec';const h2=document.createElement('h4');h2.textContent='👁 الأعمدة الظاهرة في الجدول';cs.append(h2);
 const ck=document.createElement('div');ck.className='cks';let lg=null;
 all.filter(c=>!c.fixed).forEach(c=>{if(c.g&&c.g!==lg){lg=c.g;const g=document.createElement('div');g.className='g';g.textContent=c.g;ck.append(g)}else if(!c.g&&lg){lg=null;const g=document.createElement('div');g.className='g';g.textContent='—';ck.append(g)}
  const lb=document.createElement('label');const i=document.createElement('input');i.type='checkbox';i.checked=!H.has(c.id);i.onchange=()=>{const hs=rtHidden(kind);if(i.checked)hs.delete(c.id);else hs.add(c.id);lsSet('secpc:cols:'+kind,JSON.stringify([...hs]));if(kind==='mv')renderTable();else lvrRender()};lb.append(i,c.l);ck.append(lb)});
 cs.append(ck);const rs=document.createElement('button');rs.type='button';rs.className='ghost sm';rs.style.marginTop='10px';rs.textContent='إظهار كل الأعمدة';rs.onclick=()=>{try{localStorage.removeItem('secpc:cols:'+kind)}catch(e){}m.remove();if(kind==='mv')renderTable();else lvrRender()};cs.append(rs);
 const note=document.createElement('p');note.className='mnote';note.style.margin='8px 0 0';note.textContent='الكود الداخلي ورقم المقايسة ثابتين دايماً. تقدر كمان تضغط على اسم أي عمود في الجدول عشان ترتب بيه.';cs.append(note);m.append(cs);bar.append(m)}
document.querySelectorAll('.rtbar [data-rt=menu]').forEach(b=>b.onclick=e=>{e.stopPropagation();rtMenu(b.closest('.rtbar'))});
document.addEventListener('click',e=>{document.querySelectorAll('.rtmenu').forEach(m=>{if(!m.contains(e.target))m.remove()})});
(function(){const c=$('optSplit');if(!c)return;let on=true;try{on=localStorage.getItem('secpc:split')!=='0'}catch(e){}c.checked=on;c.onchange=()=>{lsSet('secpc:split',c.checked?'1':'0');if(c.checked)document.documentElement.removeAttribute('data-split');else document.documentElement.setAttribute('data-split','0')}})();

