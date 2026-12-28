/* ===================== لوحة المراحل ===================== */
var BD={n:{},cap:30};
var STG=PIPE_ST.map(([k,,t])=>[k,k==='email'?'الإيميل':t]);
/* إيه اللي هيتسجل لو المقايسة عدّت من مرحلتها لمرحلة تانية */
function mvPlan(o,to){const keys=STG.map(x=>x[0]).concat('fin'),a=keys.indexOf(o.cur),b=keys.indexOf(to),k=o.regLv?'lv':'mv',r=o.reg,P={say:[],marks:[],rec:[],stop:''};if(b<=a){P.stop='back';return P}
 for(const s of keys.slice(a,b)){if(o.done[s])continue;
  if(s==='clx'){P.say.push('الكليشة اتبعتت');P.marks.push('clx')}else if(s==='forms'){P.say.push('النماذج جاهزة');P.marks.push('forms')}
  else if(s==='reg'){P.stop='reg';return P}
  else if(s==='test'){const st=stOf(r,k);if(!st.req.length){P.stop='eq';return P}if(k==='mv'&&r.eq['MV Cable']&&!(parseInt(r.cabTotal,10)>0)){P.stop='cab';return P}P.say.push('تم اختبار: '+st.un.map(eqAr).join('، ')+(k==='mv'&&!r.date?' (بتاريخ النهارده)':''));P.rec.push(x=>st.req.forEach(e=>{if(x.eq[e]!=='done'||e==='MV Cable')eqSet(x,k,e,true)}))}
  else if(s==='sig'){const m=SIGS[k].filter(([f])=>r[f]!=='OK');P.say.push(m.map(x=>x[1]).join('، '));P.rec.push(x=>m.forEach(([f])=>x[f]='OK'))}
  else if(s==='email'){P.say.push('إيميل الاعتماد اتبعت');P.rec.push(x=>x.email='OK')}
  else if(s==='done'){const m=AFTER[k].filter(([f])=>f!=='done'&&f!=='email'&&r[f]!=='OK').map(x=>x[1]);P.say.push('تم الانتهاء'+(m.length?' (لسه ناقص: '+m.join('، ')+')':''));P.rec.push(x=>x.done='OK')}}
 return P}
function mvAsk(o,to){const P=mvPlan(o,to),est=o.est,name=to==='fin'?'خلصت':STG.find(x=>x[0]===to)[1];
 if(P.stop==='back'){toast('الرجوع لمرحلة قديمة بيتعمل من ملف المقايسة','bad');return}
 if(P.stop==='reg'){toast('المقايسة '+est+' لازم تتسجل في السجل الأول','bad',{label:'ضيفها',fn:()=>regAddOf(est)});return}
 if(P.stop==='eq'||P.stop==='cab'){toast(P.stop==='eq'?'حدّد المعدات المطلوبة الأول':'اكتب عدد الكابلات الأول','bad',{label:'افتحها',fn:()=>vwGo('file',{est})});return}
 const m=el('div.svmodal.v-ask'),close=()=>m.remove(),yes=btn('','check','أيوه، سجّل',()=>{close();const k=o.regLv?'lv':'mv',u=P.rec.length?recEdit(k,est,x=>P.rec.forEach(f=>f(x)),'',true):null;P.marks.forEach(s=>pipeMark(est,s,true));vwDirty();toast('المقايسة '+est+' اتنقلت لـ «'+name+'»',undefined,{label:'تراجع',fn:()=>{if(u)u();P.marks.forEach(s=>pipeMark(est,s,false));vwDirty()}})});
 m.append(el('div.svbox',el('h2','نقل ',ltr(est),' لـ «'+name+'»؟',cdLine(est,o)),el('p','هيتسجل:'),el('ul',...P.say.map(t=>el('li',t))),el('div.v-fb',yes,btn('ghost','','إلغاء',close))));m.onclick=e=>{if(e.target===m)close()};m.onkeydown=e=>{if(e.key==='Escape')close()};document.body.append(m);yes.focus()}
function bdCard(o){const r=o.reg,k=o.regLv?'lv':'mv',eq=r?Object.keys(r.eq||{}).filter(e=>r.eq[e]):[],cd=String(o.branch||(r&&r.branch)||'').trim(),c=el('div.bd-card',el('button.bd-t',ltr(o.est),cdLine(o.est,{branch:cd}),el('span',[o.regLv?'LV':'',o.station&&'محطة '+o.station,o.region].filter(Boolean).join('، ')),norm(VW.q)?el('span',wtOf(o.est,r)):null),ageTag(o),eq.length>0&&el('div.bd-eq',...eq.map(e=>el('span'+(r.eq[e]==='done'?'.ok':''),eqAr(e)))));
 c.querySelector('.bd-t').onclick=()=>{if(!c._drag)vwGo('file',{est:o.est,kind:k})};const i=STG.findIndex(x=>x[0]===o.cur),mv=btn('ghost bd-mv','','انقل',e=>popMenu(e.currentTarget,STG.slice(i+1).concat([['fin','خلصت']]).map(([s,t])=>['لـ «'+t+'»',()=>mvAsk(o,s)])));mv.setAttribute('aria-label','انقل المقايسة '+o.est);c.append(mv);bdDrag(c,o);return c}
function bdDrag(c,o){c.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button||e.target.closest('.bd-mv'))return;const x0=e.clientX,y0=e.clientY;let g=null,over=null;const b=c.getBoundingClientRect();
  const mv=ev=>{if(!g){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)<7)return;g=c.cloneNode(true);g.classList.add('bd-ghost');g.style.width=b.width+'px';document.body.append(g);c.classList.add('bd-src');c._drag=true;document.body.classList.add('bd-on')}
   g.style.transform='translate('+(b.left+ev.clientX-x0)+'px,'+(b.top+ev.clientY-y0)+'px) rotate(-2.5deg)';const t=document.elementsFromPoint(ev.clientX,ev.clientY).map(x=>x.closest&&x.closest('[data-stg]')).find(Boolean)||null;if(t!==over){if(over)over.classList.remove('bd-over');over=t;if(over&&over.dataset.stg!==o.cur)over.classList.add('bd-over')}
   const w=c.closest('.bd-cols');if(w){const r=w.getBoundingClientRect();if(ev.clientX<r.left+50)w.scrollLeft-=14;else if(ev.clientX>r.right-50)w.scrollLeft+=14}};
  const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!g)return;g.remove();c.classList.remove('bd-src');document.body.classList.remove('bd-on');setTimeout(()=>c._drag=false,50);if(over){over.classList.remove('bd-over');if(ev.type==='pointerup'&&over.dataset.stg!==o.cur)mvAsk(o,over.dataset.stg)}};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});c.addEventListener('dragstart',e=>e.preventDefault())}
VW_R.board=function(box){const q=norm(VW.q),L=kdList(VW.kd).filter(o=>o.cur&&(!q||norm([o.est,o.branch,o.station,o.region,o.consultant].join(' ')).includes(q))).sort(lateSort),by={};L.forEach(o=>(by[o.cur]=by[o.cur]||[]).push(o));
 if(!VW.stage||!STG.some(x=>x[0]===VW.stage)){const f=STG.find(([k])=>(by[k]||[]).length);VW.stage=f?f[0]:'test'}
 const old=box.querySelector('.bd-cols'),sl=old?old.scrollLeft:null,oq=box.querySelector('.bd-q'),foc=oq&&document.activeElement===oq;
 const s=oq||el('input.bd-q');if(!oq){s.type='search';s.placeholder='مقايسة أو كود أو محطة أو منطقة';s.setAttribute('aria-label','فلترة اللوحة');s.oninput=()=>{VW.q=s.value;vwRender()}}s.value=VW.q;
 const tabs=el('div.bd-tabs');STG.forEach(([k,t])=>{const b=el('button'+(k===VW.stage?'.on':''),t,el('em',String((by[k]||[]).length)));b.onclick=()=>{VW.stage=k;vwRender()};tabs.append(b)});
 const cols=el('div.bd-cols');STG.forEach(([k,t])=>{const A=by[k]||[],n=BD.n[k]||BD.cap,c=el('section.bd-col'+(k===VW.stage?'.cur':''),el('h3',elIc(PP_IC[k],17),t,el('em',String(A.length))),...A.slice(0,n).map(bdCard));c.dataset.stg=k;if(!A.length)c.append(el('p.v-empty','فاضية'));if(A.length>n)c.append(btn('ghost v-all','','اعرض '+Math.min(BD.cap,A.length-n)+' كمان',()=>{BD.n[k]=n+BD.cap;vwRender()}));cols.append(c)});
 const fin=el('section.bd-fin',elIc('check',20),el('b','خلصت'),el('small','اسحب هنا المقايسة اللي انتهت'));fin.dataset.stg='fin';
 const t=box.dataset.v==='board';box.dataset.v='board';box.className='v-board'+(t?'':' v-in');
 const hd=el('div.bd-hd',el('h2','لوحة المراحل'),kdSeg(VW.kd,k=>{VW.kd=k;VW.stage=null;vwRender()}),s,btn('ghost','menu','عرض كقايمة',()=>ppOpen({kd:VW.kd})));box.replaceChildren(hd,tabs,cols,fin);if(sl!=null)cols.scrollLeft=sl;if(foc)s.focus()};
