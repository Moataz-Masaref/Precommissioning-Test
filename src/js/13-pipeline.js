/* ===================== مسار المقايسة ===================== */
/* المراحل: كليشة ← فحص ← نماذج ← سجل ← توقيع الاستشاري ← الانتهاء
   الحالة بتتحسب من البيانات الموجودة (الكليشات، النماذج المحفوظة، السجلات)، والفحص/النماذج/الكليشة تقدر تعلّمهم بإيدك */
var PIPE_ST=[['clx','💬','الكليشة'],['forms','📋','النماذج'],['reg','📒','السجل'],['test','🧪','الفحص'],['sig','✍','التوقيعات'],['email','📧','إيميل الاعتماد'],['done','🏁','الانتهاء']];
var PIPE_WAIT={clx:'مستني الكليشة',forms:'مستني النماذج',reg:'مستني التسجيل في السجل',test:'مستني الفحص',sig:'مستني التوقيعات',email:'مستني إيميل الاعتماد',done:'مستني الانتهاء'};
var PIPE_MAN={clx:1,forms:1,test:1};
function svAll(){const m={};(svRemote||[]).forEach(x=>m[x.key]=x);Object.values(SVL).forEach(x=>{if(!m[x.key]||(x.ts||0)>=(m[x.key].ts||0))m[x.key]=x});return Object.values(m).filter(x=>!PEND_DEL.sv.has(x.key))}
function pipeMap(){return tickGet('pipe',pipeMap0)}
function pipeMap0(){const all=svAll(),M={};
 const get=est=>{const k=eqKey(est);if(!k)return null;return M[k]||(M[k]={k,est:String(est).trim(),lv:false,branch:'',station:'',region:'',consultant:'',clx:null,forms:0,reg:null,regLv:false,mk:{}})};
 const fill=(o,x)=>['branch','station','region','consultant'].forEach(f=>{if(!o[f]&&x&&x[f])o[f]=String(x[f]).trim()});
 all.forEach(x=>{if(x.kind==='clx'){const d=clxParse(x);const o=d&&get(d.est);if(!o)return;if(!o.clx||(d.ts||0)>(o.clx.ts||0))o.clx=d;fill(o,d)}
  else if(x.kind==='main'||x.kind==='lv'){const o=get(x.est);if(!o)return;o.forms++;if(x.kind==='lv')o.lv=true;fill(o,x)}
  else if(x.kind==='pipe'){const o=get(x.est);if(!o)return;try{o.mk=JSON.parse(x.label||'{}')||{}}catch(e){}}});
 Object.values(LOG).forEach(l=>{const o=get(l.est);if(!o)return;o.reg=l;fill(o,l)});
 Object.values(LVREG).forEach(l=>{const o=get(l.est);if(!o)return;if(!o.reg){o.reg=l;o.regLv=true}o.lv=true;fill(o,l)});
 Object.values(M).forEach(o=>{if(!o.clx&&!o.reg&&!o.forms)delete M[o.k]});
 return M}
function pipeEval(o){const r=o.reg,today=ymd(new Date());let st=null;if(r)st=o.regLv?lvrStatus(r):recStatus(r);
 const raw={clx:!!o.clx||!!o.mk.clx,
  forms:!!o.mk.forms||o.forms>0,
  reg:!!r,
  test:!!o.mk.test||!!(st&&st.req.length&&!(o.regLv?st.un:st.untested).length),
  sig:!!(r&&(o.regLv?(r.consSig==='OK'&&r.assetSig==='OK'):(r.sigC==='OK'&&r.stampC==='OK'&&r.sigA==='OK'))),
  email:!!(r&&r.email==='OK'),
  done:!!(r&&(o.regLv?isDoneLV(r):isDoneMV(r)))};
 const keys=PIPE_ST.map(x=>x[0]),done={},man={};let later=false;
 for(let i=keys.length-1;i>=0;i--){const k=keys[i];done[k]=raw[k]||later;if(raw[k])later=true;man[k]=!!o.mk[k]&&!(k==='clx'?o.clx:k==='forms'?o.forms:false)}
 /* السجل بيقول إن فيه معدات لسه ما اتختبرتش ← الفحص مش خلصان حتى لو المراحل اللي بعده متعلّمة */
 if(st&&st.req.length&&(o.regLv?st.un:st.untested).length&&!o.mk.test)done.test=false;
 const cur=keys.find(k=>!done[k])||null;
 const tdate=(o.clx&&o.clx.date)||(r&&!o.regLv&&r.date)||'',age=tdate?tdAgeDays(tdate):null;
 return Object.assign(o,{done,raw,man,cur,idx:cur?keys.indexOf(cur):keys.length,tdate,age})}
function pipeFor(est){const k=eqKey(est);if(!k)return null;const o=pipeMap()[k];return o?pipeEval(o):null}
function pipeMark(est,k,on){const cur=svAll().find(x=>x.key==='pipe|'+est);let m={};try{m=cur?JSON.parse(cur.label||'{}')||{}:{}}catch(e){}
 if(on)m[k]=ymd(new Date());else delete m[k];svPut({key:'pipe|'+est,kind:'pipe',est,branch:'',station:'',label:JSON.stringify(m)},m);try{cbPaint()}catch(e){}}
/* النقط الصغيرة جنب رقم المقايسة */
function pipeMini(est){const o=pipeFor(est);const b=document.createElement('button');b.type='button';b.className='mpipe';b.title='مسار المقايسة';
 const keys=PIPE_ST.map(x=>x[0]);
 keys.forEach(k=>{const d=document.createElement('s');if(o&&o.done[k])d.className='d';else if(o?o.cur===k:k==='clx')d.className='c';b.append(d)});
 const lbl=o&&!o.cur?'✔ خلصت كل المراحل':PIPE_WAIT[o?o.cur:'clx'];if(o&&!o.cur)b.classList.add('fin');b.title='مسار المقايسة: '+lbl+' — اضغط للتفاصيل';b.setAttribute('aria-label',b.title);
 b.onclick=e=>{e.stopPropagation();vwGo('file',{est})};return b}

var PP={f:'open',q:'',n:60};
function ppOpen(o){o=o||{};PP.q=o.q||'';PP.f=o.f||(o.q?'all':'open');PP.n=60;PP.hl=o.q?eqKey(o.q):'';
 let m=$('ppModal');if(!m){m=document.createElement('div');m.className='svmodal hidden';m.id='ppModal';
  m.innerHTML='<div class="svbox ppbox"><div class="svhead"><h2>📅 شغلي</h2><button class="ghost sm" type="button" data-x>✕</button></div>'
   +'<details class="pphelp"><summary>المراحل بتتحسب إزاي؟</summary><p class="mnote">لوحدها من الكليشات والنماذج المحفوظة والمتصدّرة وخانات السجل. الفحص بيخلص لما كل المعدات المطلوبة تتعلّم «تم الاختبار». اضغط على أي مقايسة تفتح مراحلها، والكليشة والنماذج والفحص تقدر تعلّمهم بإيدك.</p></details>'
   +'<div class="ppfilt"></div><input type="search" class="ppq" placeholder="مقايسة / كود الفرع / محطة / استشاري"><div class="pplist"></div></div>';
  document.body.append(m);const close=()=>m.classList.add('hidden');m.querySelector('[data-x]').onclick=close;m.addEventListener('click',e=>{if(e.target===m)close()});
  m.querySelector('.ppq').addEventListener('input',e=>{PP.q=e.target.value;PP.n=60;ppRender()})}
 m.querySelector('.ppq').value=PP.q;m.classList.remove('hidden');wtStrip('ppModal');ppRender();m.querySelector('.svbox').scrollTop=0}
function ppClose(){const m=$('ppModal');if(m)m.classList.add('hidden')}
function ppList(){return Object.values(pipeMap()).map(pipeEval)}
function ppRender(){const m=$('ppModal');if(!m||m.classList.contains('hidden'))return;const all=ppList(),F=m.querySelector('.ppfilt'),L=m.querySelector('.pplist');
 const cnt={all:all.length,open:all.filter(o=>o.cur).length,fin:all.filter(o=>!o.cur).length};all.forEach(o=>{if(o.cur)cnt[o.cur]=(cnt[o.cur]||0)+1});
 F.replaceChildren();[['open','⏳ الشغالة'],...PIPE_ST.map(([k,ic])=>[k,ic+' '+PIPE_WAIT[k].replace('مستني ','')]),['fin','✔ خلصت'],['all','الكل']].forEach(([k,t])=>{
  if(!['open','all','fin'].includes(k)&&!cnt[k])return;const b=document.createElement('button');b.type='button';b.className='ghost sm'+(PP.f===k?' on':'');b.textContent=t+' ('+(cnt[k]||0)+')';
  b.onclick=()=>{PP.f=k;PP.n=60;ppRender()};F.append(b)});
 const q=norm(PP.q||'');let L2=all.filter(o=>(PP.f==='all'||(PP.f==='open'&&o.cur)||(PP.f==='fin'&&!o.cur)||o.cur===PP.f)&&(!q||norm([o.est,o.branch,o.station,o.region,o.consultant].join(' ')).includes(q)));
 L2.sort((a,b)=>(PP.hl&&(a.k===PP.hl)?-1:0)-(PP.hl&&(b.k===PP.hl)?-1:0)||(a.cur?0:1)-(b.cur?0:1)||(b.age==null?-1e9:b.age)-(a.age==null?-1e9:a.age)||a.idx-b.idx);
 L.replaceChildren();if(!L2.length){const e=document.createElement('div');e.className='ppmore';e.textContent=all.length?'مفيش مقايسات في الفلتر ده':'لسه مفيش مقايسات — اعمل كليشات أو احفظ نماذج أو سجّل مقايسات وهتظهر هنا.';L.append(e);return}
 L.append(ppHead());L2.slice(0,PP.n).forEach(o=>L.append(ppRow(o)));
 if(L2.length>PP.n){const b=document.createElement('button');b.type='button';b.className='ghost';b.textContent='اعرض كمان ('+(L2.length-PP.n)+')';b.onclick=()=>{PP.n+=60;ppRender()};L.append(b)}}
function ppRefresh(){ppRender();const td=$('tdModal');if(td&&!td.classList.contains('hidden'))tdRender();const g=$('gsModal');if(g&&!g.classList.contains('hidden'))gsRender()}
function ppRow(o){const r=document.createElement('div');r.className='pprow'+(PP.hl&&o.k===PP.hl?' hl':'');
 const h=document.createElement('div');h.className='pp-h';const b=document.createElement('b');b.textContent=o.est;h.append(b);const cdx=cdLine(o.est,o);
 if(o.lv){const t=document.createElement('span');t.className='eh-tag';t.textContent='LV';h.append(t)}
 h.append(cdx);const sm=document.createElement('small');const gq=$('gsModal'),sq=(gq&&!gq.classList.contains('hidden')&&norm($('gsQ').value))||norm(PP.q||'');sm.textContent=[sq&&wtOf(o.est,o.reg),o.station&&'محطة '+o.station,o.region,o.consultant&&cleanConsultant(o.consultant)].filter(Boolean).join(' · ')||'—';h.append(sm);
 {const ne=noteEl(o.reg&&o.reg.note);if(ne)h.append(ne)}
 const st=document.createElement('div');st.className='ppsteps';
 PIPE_ST.forEach(([k,ic,lb])=>{const d=document.createElement('button');d.type='button';d.className='ppst'+(o.done[k]?' d':o.cur===k?' c':'')+(o.man[k]?' m':'');
  const i=document.createElement('i');i.textContent=ic;const e=document.createElement('em');e.textContent=lb;d.append(i,e);
  const auto=o.raw[k]&&!o.man[k];
  if(PIPE_MAN[k]&&!auto&&!(o.done[k]&&!o.raw[k])){d.classList.add('tg');d.title=o.done[k]?'اضغط تشيل العلامة':'اضغط تعلّمها إنها خلصت';
   d.onclick=()=>{const on=!o.done[k];pipeMark(o.est,k,on);ppRefresh();toast(on?'✔ اتعلّمت: '+lb+' — '+o.est:'اتشالت العلامة','ok',{label:'↶ تراجع',fn:()=>{pipeMark(o.est,k,!on);ppRefresh()}})}}
  else d.title=lb+(o.done[k]?' ✔':'');
  st.append(d)});
 const f=document.createElement('div');f.className='pp-f';const w=document.createElement('span');
 if(!o.cur){w.className='ppwait ok';w.textContent='✔ خلصت كل المراحل'}
 else{w.className='ppwait'+(o.age!=null&&o.age>7&&o.idx>=1?' r':'');w.textContent=PIPE_WAIT[o.cur];
  const sm2=document.createElement('small');if(o.tdate){sm2.textContent=o.age==null?'':o.age<0?'الفحص يوم '+fmtDate(o.tdate):o.age===0?'الفحص النهارده':'الفحص من '+o.age+' يوم'}w.append(sm2)}
 const a=document.createElement('span');a.className='ppacts';const btn=(t,fn,cls)=>{const x=document.createElement('button');x.type='button';x.className='sm '+(cls||'ghost');x.textContent=t;x.onclick=()=>{const g=$('gsModal');if(g&&!g.classList.contains('hidden')&&!/^✔/.test(t))g.classList.add('hidden');fn()};a.append(x)};
 if(o.cur==='clx')btn('✔ اتبعتت',()=>{pipeMark(o.est,'clx',true);ppRefresh()});
 if(o.cur==='test')btn('✔ اتعمل الفحص',()=>{pipeMark(o.est,'test',true);ppRefresh();toast('✔ الفحص اتعمل — '+o.est,'ok',{label:'↶ تراجع',fn:()=>{pipeMark(o.est,'test',false);ppRefresh()}})},'');
 if(o.cur==='forms')btn('✔ النماذج خلصت',()=>{pipeMark(o.est,'forms',true);ppRefresh();toast('✔ النماذج خلصت — '+o.est,'ok',{label:'↶ تراجع',fn:()=>{pipeMark(o.est,'forms',false);ppRefresh()}})},'');
 if(o.clx)btn('💬 الكليشة',()=>{ppClose();edModal('edcard',false);edModal('lvrEd',false);clxOpen(o.clx)});
 if(o.reg)btn('📒 السجل',()=>{if(!splitOn())ppClose();if(o.regLv){setTab('lv');const t=document.querySelector('[data-lvt=reg]');if(t)t.click();lvrOpen(o.reg,'edit')}else{setTab('log');openEditor(o.reg,'edit')}});
 else btn('＋ للسجل',()=>{if(!splitOn())ppClose();const x={est:o.est,branch:o.branch,station:o.station,region:o.region,consultant:o.consultant};
  if(o.lv){setTab('lv');const t=document.querySelector('[data-lvt=reg]');if(t)t.click();lvrNew(x);edModal('lvrEd',true)}else{setTab('log');ED={mode:'add',rec:Object.assign(blankRec(),x),orig:null};renderEditor();edModal('edcard',true)}},o.cur==='reg'?'':'ghost');
 f.append(w,a);r.append(h,st,f);return r}
/* قايمة «المزيد» في الكليشة: تتقفل بعد أي اختيار أو دوسة برّه */
(function(){const d=$('mMore');if(!d)return;d.querySelectorAll('.mmenu button').forEach(b=>b.addEventListener('click',()=>{d.open=false}));
 document.addEventListener('click',e=>{if(d.open&&!d.contains(e.target))d.open=false})})();
/* قايمة صغيرة بتظهر جنب الزرار */
function popMenu(anchor,items){document.querySelectorAll('.popmenu').forEach(x=>x.remove());const m=document.createElement('div');m.className='popmenu';
 items.forEach(([t,fn,cls])=>{const b=document.createElement('button');b.type='button';b.textContent=t;if(cls)b.className=cls;b.onclick=e=>{e.stopPropagation();m.remove();fn()};m.append(b)});
 document.body.append(m);const r=anchor.getBoundingClientRect(),w=m.offsetWidth,h=m.offsetHeight;let left=Math.min(Math.max(8,r.left),innerWidth-w-8),top=r.bottom+4;if(top+h>innerHeight-8)top=Math.max(8,r.top-h-4);m.style.left=left+'px';m.style.top=top+'px';
 const off=e=>{if(!m.contains(e.target)){m.remove();document.removeEventListener('pointerdown',off,true);removeEventListener('scroll',sc,true)}},sc=()=>{m.remove();document.removeEventListener('pointerdown',off,true);removeEventListener('scroll',sc,true)};
 setTimeout(()=>{document.addEventListener('pointerdown',off,true);addEventListener('scroll',sc,true)},0);return m}
/* أقسام الإعدادات: بتفتكر اللي كان مفتوح (أول مرة: «الشغل» بس مفتوح) */
(function(){let st={work:1};try{st=JSON.parse(localStorage.getItem('secpc:setgrp')||'null')||st}catch(e){}
 document.querySelectorAll('#setModal .setgrp').forEach(d=>{d.open=!!st[d.dataset.g];d.addEventListener('toggle',()=>{st[d.dataset.g]=d.open?1:0;try{localStorage.setItem('secpc:setgrp',JSON.stringify(st))}catch(e){}})})})();
