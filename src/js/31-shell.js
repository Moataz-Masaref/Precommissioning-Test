/* ===================== الشكل الجديد: القايمة الجانبية + الرئيسية ===================== */
/* عنصر بسطر واحد: el('div.cls','نص',عنصر,...) */
function el(t,...k){const [n,...c]=t.split('.'),e=document.createElement(n||'div');if(c.length)e.className=c.join(' ');if(n==='button')e.type='button';k.flat().forEach(x=>{if(x!=null&&x!==false)e.append(x)});return e}
function elIc(n,s){const t=document.createElement('template');t.innerHTML=ic(n,s||19);return t.content.firstChild}
function btn(cls,icn,label,fn){const b=el('button'+(cls?'.'+cls.trim().replace(/\s+/g,'.'):''),icn&&elIc(icn,18),label&&el('span',label));b.onclick=e=>{e.stopPropagation();fn(e)};return b}
var VW={v:'',est:null,kind:'',back:'home',stage:null,q:''},VW_R={};
(function(){const s=el('section');s.id='vw';document.querySelector('main.wrap').prepend(s)})();
function vwGo(v,o){o=o||{};['tdModal','wkModal','ppModal','gsModal','setModal','svModal','cmdM','smM'].forEach(i=>{const m=$(i);if(m)m.classList.add('hidden')});['edcard','lvrEd'].forEach(i=>{const m=$(i+'M');if(m&&m.classList.contains('open'))edModal(i,false)});
 const run=()=>{if(v!=='file')VW.back=v;else if(VW.v!=='file')VW.back=VW.v||(tab==='lv'&&LVT==='reg'?'lvreg':tab==='log'?'log':'home');VW.v=v;if(v==='file'){VW.est=o.est;VW.kind=o.kind||''}if(o.stage)VW.stage=o.stage;document.body.dataset.view=v;vwRender();navPaint();scrollTo(0,o.y||0)};
 if(VW.v===v&&v!=='file')run();else vtRun(run,o.dir||-1)}
function vwOff(){if(!VW.v)return;VW.v='';delete document.body.dataset.view;$('vw').replaceChildren()}
function vwRender(){const f=VW_R[VW.v];if(!f)return;try{f($('vw'))}catch(e){setTimeout(()=>{throw e})}}
/* أي حفظ (من الجهاز أو المزامنة) يحدّث الشاشة المفتوحة */
var vwT=0;function vwDirty(){if(!VW.v||vwT)return;vwT=requestAnimationFrame(()=>{vwT=0;if(VW.v&&!document.querySelector('.bd-ghost'))vwRender();navPaint()})}
(function(){const a=logSave,b=lvrSave,c=svStore,d=svApplyRemote;logSave=function(){a();vwDirty()};lvrSave=function(){b();vwDirty()};svStore=function(){const r=c.apply(this,arguments);vwDirty();return r};svApplyRemote=function(){const r=d.apply(this,arguments);vwDirty();return r}})();
var vwTab0=setTab;setTab=function(x){vwOff();vwTab0(x);navPaint()};

/* ---------- أسماء وحسابات مشتركة ---------- */
var EQ_AR={TF:'محول','MV Cable':'كابل MV',OHL:'خط هوائي','LV Checklist':'لوحة LV','SMART RMU':'Smart RMU','SMART MRMU':'Smart MRMU','LV Cable':'كابل LV','LV Panel':'لوحة LV'};
function eqAr(e){const m=/^MV Cable \((\d+) من (\d+)/.exec(e);return m?'كابل MV ('+m[1]+' من '+m[2]+')':EQ_AR[e]||e}
function nAr(n,one,two,few,many){return n===1?one:n===2?two:n<=10?n+' '+few:n+' '+many}
function dAr(n){return nAr(n,'يوم','يومين','أيام','يوم')}
function recOf(est,kind){return kind==='lv'?lvrFind(est):regFind(est)}
function kindOf(est){return regFind(est)?'mv':lvrFind(est)?'lv':'mv'}
function stOf(r,kind){return kind==='lv'?(s=>({un:s.un,miss:s.miss,req:s.req,complete:s.complete}))(lvrStatus(r)):(s=>({un:s.untested,miss:s.miss,req:s.req,complete:s.complete}))(recStatus(r))}
var SIGS={mv:[['sigC','توقيع الاستشاري'],['stampC','ختم الاستشاري'],['sigA','توقيع الأصول']],lv:[['consSig','توقيع وختم الاستشاري'],['assetSig','توقيع الأصول']]};
var AFTER={mv:[['email','إيميل الاعتماد'],['odoo','البنود وكشف الإنجاز في Odoo'],['done','تم الانتهاء']],lv:[['photos','صور المعدة'],['email','إيميل الاعتماد'],['done','تم الانتهاء']]};
/* واقفة عند إيه بالظبط */
function whyOf(o){const r=o.reg,k=o.regLv?'lv':'mv';if(!o.cur)return 'خلصت كل المراحل';if(o.cur==='test'&&r){const u=stOf(r,k).un;return u.length?'باقي اختبار '+u.map(eqAr).join(' و'):'المعدات لسه ما اتحددتش'}
 if(o.cur==='sig'&&r){const m=SIGS[k].filter(([f])=>r[f]!=='OK').map(x=>x[1]);return 'مستنية '+m.join(' و')}return {clx:'محتاجة كليشة',forms:'محتاجة نماذج',reg:'مش متسجلة في السجل',test:'مستنية الفحص',sig:'مستنية التوقيعات',email:'مستنية إيميل الاعتماد',done:'مستنية تأكيد الانتهاء'}[o.cur]}
/* حفظ تعديل سريع على مقايسة في السجل، بنفس طريق الحفظ والمزامنة العادي ومع تراجع */
function recPut(kind,rec){rec.ts=Math.max(Date.now(),(rec.ts||0)+1);if(kind==='lv'){LVREG[rec.est]=rec;lvrSave();lvrQ(rec);lvrRender()}else{LOG[rec.est]=rec;logSave();qOp({type:'upsert',entry:rec});if(tab==='log'&&!VW.v)renderLog()}
 try{cbPaint();if(approved)paintRegAlert()}catch(e){}}
function recEdit(kind,est,fn,msg,quiet){const old=recOf(est,kind);if(!old)return null;const prev=JSON.parse(JSON.stringify(old)),rec=JSON.parse(JSON.stringify(old));rec.eq=rec.eq||{};fn(rec);if(JSON.stringify(rec)===JSON.stringify(old))return null;recPut(kind,rec);
 const mine=rec.ts,undo=()=>{const c=recOf(est,kind);if(!c||c.ts!==mine){toast('المقايسة اتعدّلت بعدها، فمينفعش التراجع. عدّلها من ملفها','bad');return}prev.ts=c.ts;recPut(kind,prev);if(typeof smRender==='function')smRender()};document.querySelectorAll('.toast').forEach(x=>{if(x._qe)x.remove()});if(!quiet){toast(msg||'اتحفظ',undefined,{label:'تراجع',fn:undo});const z=$('toasts').lastElementChild;if(z)z._qe=1}return undo}
/* المعدة خلصت أو رجعت مطلوبة */
function eqSet(r,kind,e,on){if(kind==='mv'&&e==='MV Cable'){const t=parseInt(r.cabTotal,10)||0;if(on&&t)r.cabDone=String(t);if(!on)r.cabDone='0'}r.eq[e]=on?'done':'req';if(on&&kind==='mv'&&!r.date)r.date=ymd(new Date())}
function cabSet(r,n){const t=parseInt(r.cabTotal,10)||0;n=Math.max(0,Math.min(t||99,n));r.cabDone=String(n);r.eq['MV Cable']=t&&n>=t?'done':'req';if(n&&!r.date)r.date=ymd(new Date())}
/* فتح المقايسة في الكليشة أو النماذج */
function estOpen(est,where){const o=pipeMap()[eqKey(est)]||{},d=clxEntries(est)[0]||{est,branch:o.branch||'',station:o.station||'',region:o.region||'',consultant:o.consultant||''};clxOpen(d);if(where==='forms'){setTab('forms');if(!units().length){const it=svAll().filter(x=>x.kind==='main'&&eqKey(x.est)===eqKey(est)).sort((a,b)=>(b.ts||0)-(a.ts||0))[0];if(it)return Promise.resolve(svOpenItem(it))}}return Promise.resolve()}
async function estExport(est){await estOpen(est,'forms');if(!units().length){toast('مفيش نماذج للمقايسة دي. اختار المعدات الأول','bad');return}runExport(true,false)}
function regAddOf(est){const o=pipeMap()[eqKey(est)]||{},r=xlRowOf(est),x=r?xlInfo(r):{est,branch:o.branch||'',station:o.station||'',region:o.region||'',consultant:SEL.consultant.includes(cleanConsultant(o.consultant||''))?cleanConsultant(o.consultant):''};
 if(o.lv&&!svAll().some(z=>z.kind==='main'&&eqKey(z.est)===eqKey(est))){lvrNew(x);edModal('lvrEd',true)}else{ED={mode:'add',rec:Object.assign(blankRec(),x),orig:null};renderEditor();edModal('edcard',true)}}
/* الخطوة الجاية */
function nextAct(o){const est=o.est,k=o.regLv?'lv':'mv',ok=(f,q,m)=>{if(confirm(cdText(q)))recEdit(k,est,r=>{r[f]='OK'},m)};
 return {clx:['msg','اكتب الكليشة',()=>estOpen(est,'msg')],forms:['forms','جهّز النماذج',()=>estOpen(est,'forms')],reg:['plus','ضيفها للسجل',()=>regAddOf(est)],test:['flask','كمّل الفحص',()=>smOpen(est,'eq')],sig:['pen','سجّل التوقيع',()=>smOpen(est,'sig')],
  email:['mail','الإيميل اتبعت',()=>ok('email','تسجّل إن إيميل الاعتماد اتبعت للمقايسة '+est+'؟','اتسجل إيميل الاعتماد')],
  done:['flag','علّمها انتهت',()=>{const m=o.reg?AFTER[k].filter(([f])=>f!=='done'&&o.reg[f]!=='OK').map(x=>x[1]):[];ok('done','تسجّل إن المقايسة '+est+' انتهت؟'+(m.length?'\n\nخد بالك، لسه ناقص: '+m.join('، '):''),'اتسجلت منتهية')}]}[o.cur]||null}
function openList(){return ppList().filter(o=>o.cur)}
/* MV ولا LV؟ المقايسة اللي في السجلين بتتحسب في الاتنين، كل واحدة بحالتها */
function kdList(kd){const P=ppList0();if(!kd)return P;const main=tickGet('mainEst',()=>new Set(svAll().filter(x=>x.kind==='main').map(x=>eqKey(x.est)))),onlyLv=o=>o.regLv||(!o.reg&&o.lv&&!main.has(o.k));
 if(kd==='mv')return P.filter(o=>!onlyLv(o));const M={};Object.values(LVREG).forEach(r=>M[eqKey(r.est)]=r);
 return P.filter(o=>M[o.k]||onlyLv(o)).map(o=>o.regLv||!M[o.k]?o:pipeEval(Object.assign({},o,{reg:M[o.k],regLv:true})))}
/* LV خلصت من عندنا (كل المعدات اتعلّمت) ومستنية الاستشاري يطلبها */
function lvReady(o){return !!o.cur&&['sig','email','done'].includes(o.cur)}
var ppList0=ppList;ppList=function(){return PP.busy&&PP.kd?kdList(PP.kd):ppList0()};
function kdSeg(cur,fn){const s=el('div.kd-seg');[['','الكل'],['mv','MV'],['lv','LV']].forEach(([k,t])=>{const b=el('button'+(k===(cur||'')?'.on':''),t);b.setAttribute('aria-pressed',k===(cur||''));b.onclick=()=>fn(k);s.append(b)});return s}
var ppRn0=ppRender;ppRender=function(){PP.busy=1;try{ppRn0()}finally{PP.busy=0}const F=document.querySelector('#ppModal .ppfilt');if(F)F.prepend(kdSeg(PP.kd,k=>{PP.kd=k;PP.n=60;ppRender()}))};
var ppOp0=ppOpen;ppOpen=function(o){PP.kd=(o&&o.kd)||'';ppOp0(o)};
function lateSort(a,b){return (b.age==null?-1e9:b.age)-(a.age==null?-1e9:a.age)}
function ageTag(o){return o.cur&&o.age>0?el('span.v-tag.bad',dAr(o.age)):o.cur&&o.age===0?el('span.v-tag','النهارده'):null}
function ltr(t){const b=document.createElement('bdi');b.textContent=t;return b}

/* ---------- القايمة الجانبية (كمبيوتر) ---------- */
function newMenu(a){popMenu(a,[['مقايسة MV',()=>{setTab('log');newEditor();edModal('edcard',true)}],['مقايسة LV',()=>{setTab('lv');document.querySelector('[data-lvt=reg]').click();lvrNew();edModal('lvrEd',true)}]])}
/* يختار الجزء الأول وبعدين يعرضه، عشان النموذج ما يومضش قبل السجل */
var lvSub=k=>{const b=vtRun.busy;vtRun.busy=1;try{const t=document.querySelector('[data-lvt='+k+']');if(t&&(typeof LVT==='undefined'||LVT!==k))t.click();if(tab!=='lv'||VW.v)setTab('lv')}finally{vtRun.busy=b}navPaint()};
var NAV=[['','المتابعة'],['home','grid','الرئيسية',()=>vwGo('home')],['week','cal','الأسبوع',()=>wkOpen()],['board','path','لوحة المراحل',()=>{VW.kd='';vwGo('board')}],['log','book','سجل MV',()=>vtRun(()=>setTab('log'))],['lvreg','folder','سجل LV',()=>vtRun(()=>lvSub('reg'))],['site','pin','وضع الموقع',()=>smOpen()],
 ['','التجهيز'],['msg','msg','الكليشة',()=>vtRun(()=>setTab('msg'))],['forms','forms','نماذج MV',()=>vtRun(()=>setTab('forms'))],['lvform','lv','نموذج LV',()=>vtRun(()=>lvSub('form'))]];
(function(){const s=el('aside');s.id='side';const img=document.createElement('img');img.src='asas-logo.svg';img.alt='شركة الأساس العريض';const nb=btn('sd-new','plus','مقايسة جديدة',e=>newMenu(e.currentTarget));s.append(img,nb);
 const nav=el('nav');nav.setAttribute('aria-label','أقسام الأداة');NAV.forEach(([k,i,t,fn])=>{if(!k){nav.append(el('div.sd-g',i));return}const b=btn('sd-a',i,t,fn);b.dataset.nav=k;b.title=t;b.append(el('em'));nav.append(b)});s.append(nav);
 const ft=el('div.sd-f'),st=btn('sd-a','gear','الإعدادات',()=>$('setBtn').click());st.title='الإعدادات';ft.append(st,el('div.sd-by','Eng. Moataz Medhat',el('small',(document.querySelector('.vbadge')||{}).textContent||'')));s.append(ft);document.body.prepend(s);
 const c=btn('ghost cmdbtn','search','ابحث أو اكتب أمر',()=>cmdOpen());c.id='cmdBtn';c.setAttribute('aria-label','ابحث أو اكتب أمر');c.append(el('kbd','Ctrl K'));const ti=document.querySelector('.top-in');ti.insertBefore(c,ti.querySelector('.topleft'));
 const d=el('span.topdate',WK_DAYS[new Date().getDay()]+' '+fmtDate(ymd(new Date())));c.after(d)})();
function navPaint(){const lvReg=tab==='lv'&&!$('lvRegPane').classList.contains('hidden'),on=VW.v?(VW.v==='file'?VW.back:VW.v):tab==='lv'?(lvReg?'lvreg':'lvform'):tab;
 document.querySelectorAll('#side [data-nav]').forEach(b=>{const a=b.dataset.nav===on;b.classList.toggle('on',a);a?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');if(b.dataset.nav==='board'){let n=0;try{n=kdList('mv').filter(o=>o.cur&&o.age>7).length}catch(e){}b.lastChild.textContent=n||'';b.title='لوحة المراحل'+(n?'، '+n+' MV متأخرة أكتر من 7 أيام':'')}});
 document.querySelectorAll('#botnav button').forEach(b=>{const k=b.dataset.bn;b.classList.toggle('on',k===(VW.v?(VW.v==='file'?'log':VW.v):tab==='log'||lvReg?'log':'more'))})}
bnPaint=navPaint;
document.querySelectorAll('.lvsubtabs button').forEach(b=>b.addEventListener('click',()=>setTimeout(navPaint)));
/* الشريط السفلي (موبايل) */
(function(){const n=$('botnav');n.replaceChildren();[['home','grid','الرئيسية',()=>vwGo('home')],['board','path','المراحل',()=>vwGo('board')],['site','pin','الموقع',()=>smOpen()],['log','book','المقايسات',()=>vtRun(()=>setTab('log'))],['more','menu','المزيد',e=>moreMenu(e.currentTarget)]].forEach(([k,i,t,fn])=>{const b=btn('',i,t,fn);b.dataset.bn=k;n.append(b)})})();
function moreMenu(a){popMenu(a,[['بحث وأوامر',()=>cmdOpen()],['الكليشة',()=>vtRun(()=>setTab('msg'))],['نماذج MV',()=>vtRun(()=>setTab('forms'))],['نموذج LV',()=>vtRun(()=>lvSub('form'))],['سجل LV',()=>vtRun(()=>lvSub('reg'))],['جدول الأسبوع',()=>wkOpen()],['مقايسة جديدة',()=>newMenu(a)],['الإعدادات',()=>$('setBtn').click()]])}
tdOpen=function(){vwGo('home')};

/* ---------- الرئيسية ---------- */
function weekDays(){const s=wkStartOf(new Date()),A=[];for(let i=0;i<7;i++){const x=new Date(s);x.setDate(x.getDate()+i);A.push(ymd(x))}return A}
VW_R.home=function(box){const D=weekDays(),all=wkItems(),W=all.filter(d=>D.includes(d.date)).sort((a,b)=>(a.date+(a.time||'99')).localeCompare(b.date+(b.time||'99'))),today=ymd(new Date()),left=W.filter(d=>d.date>=today),bad=left.filter(d=>wpMiss(d).length),P=kdList('mv'),LV=kdList('lv'),lvF=LV.filter(o=>!o.cur).length,lvR=LV.filter(lvReady).length,lvW=LV.length-lvF-lvR,op=P.filter(o=>o.cur),late=op.filter(o=>o.age>0).sort(lateSort),l7=op.filter(o=>o.age>7).length,fin=P.length-op.length;
 const nx=left[0],hero=el('div.v-hero',el('div',el('h2',W.length?nAr(W.length,'فحص واحد','فحصين','فحوصات','فحص')+' الأسبوع ده':'مفيش فحوصات الأسبوع ده'),el('p',W.length?(!left.length?'خلصت مواعيد الأسبوع':bad.length?nAr(bad.length,'كليشة واحدة ناقصها','كليشتين ناقصهم','كليشات ناقصها','كليشة ناقصها')+' بيانات':'أقرب ميعاد '+(nx.date===today?'النهارده':WK_DAYS[new Date(nx.date+'T00:00').getDay()])+(nx.time?' '+fmtTime(nx.time):'')+(nx.region?'، '+nx.region:'')):'جهّز كليشات ونماذج الأسبوع مرة واحدة')),
  el('div.v-hb',btn('v-white','cal','تجهيز الأسبوع',()=>bcOpen()),W.length>0&&btn('v-line','print','اطبع وابعت',()=>{WK.start=wkStartOf(new Date());wpOpen(wkRows())})));
 const pct=P.length?Math.round(fin*100/P.length):0,C=2*Math.PI*50,ring=el('div.v-ring');ring.innerHTML='<svg viewBox="0 0 120 120" role="img" aria-label="خلص '+pct+' في المية"><circle cx="60" cy="60" r="50"/><circle class="f" cx="60" cy="60" r="50" stroke-dasharray="'+C*pct/100+' '+C+'" transform="rotate(-90 60 60)"/><text x="60" y="69" text-anchor="middle">'+pct+'%</text></svg>';
 const row=(t,n,cls,fn)=>{const b=el('button.v-kv'+(cls?'.'+cls:''),el('span',t),el('b',String(n)));b.onclick=fn;return b};
 const goB=kd=>()=>{VW.kd=kd;vwGo('board')},lvb=el('i.lv-bar',el('i'),el('i.r'));lvb.children[0].style.width=(LV.length?lvF*100/LV.length:0)+'%';lvb.children[1].style.width=(LV.length?lvR*100/LV.length:0)+'%';
 const prog=el('section.v-card.v-prog',el('h3','إنجاز مقايسات MV',el('small',String(P.length))),ring,el('div',row('خلصت',fin,'',()=>ppOpen({f:'fin',kd:'mv'})),row('شغالة',op.length,'',goB('mv')),row('متأخرة أكتر من 7 أيام',l7,l7?'bad':'',()=>ppOpen({f:'open',kd:'mv'}))),
  LV.length>0&&el('div.v-lvp',el('h4','مقايسات LV',el('small',String(LV.length))),lvb,row('خلصت',lvF,'k1',()=>ppOpen({f:'fin',kd:'lv'})),row('جاهزة ومستنية الاستشاري',lvR,'k2',goB('lv')),row('لسه بتتجهز',lvW,'k3',goB('lv'))));
 const wk=el('section.v-card.v-week',el('h3',elIc('cal'),'الأسبوع',btn('ghost v-more','','الجدول كامل',()=>{WK.userSet=true;WK.start=wkStartOf(new Date());wkOpen()}))),g=el('div.v-days');
 D.forEach(d=>{const L=W.filter(x=>x.date===d),dow=new Date(d+'T00:00').getDay();if(dow===5&&!L.length)return;const c=el('div.v-day'+(d===today?'.now':'')+(L.length?'':'.none')+(d<today?'.past':''),el('div.v-dh',el('b',WK_DAYS[dow]),el('span',d===today?'النهارده':d.slice(8))));
  L.forEach(x=>{const cd=String(x.branch||(pipeMap()[eqKey(x.est)]||{}).branch||'').trim(),b=el('button.v-ev',el('span.v-en',ltr(x.est),cd&&el('small.cd',ltr(cd))),el('small',x.time?ltr(fmtTime(x.time)):'من غير ميعاد'),x.region&&el('small.rg',x.region),wpMiss(x).length>0&&el('small.ms',elIc('warn',13),'ناقص'));b.style.setProperty('--dc','#'+WK_COL[dow]);if(wpMiss(x).length){b.classList.add('miss');b.title='ناقص في الكليشة: '+wpMiss(x).join('، ')}b.onclick=()=>vwGo('file',{est:x.est});c.append(b)});if(!L.length)c.append(el('p','فاضي'));g.append(c)});wk.append(g);
 const need=el('section.v-card.v-need',el('h3',elIc('warn'),'محتاجة منك دلوقتي',late.length>0&&el('small',late.length>6?'أول 6 من '+late.length:'الأكتر تأخير الأول')));
 late.slice(0,6).forEach(o=>{const a=nextAct(o),r=el('div.v-row',el('button.v-id',ltr(o.est),cdLine(o.est,o),el('span',whyOf(o))),ageTag(o),a&&btn('ghost','',a[1],a[2]));r.firstChild.onclick=()=>vwGo('file',{est:o.est});need.append(r)});
 if(!late.length)need.append(el('p.v-empty',P.length?'مفيش مقايسات MV متأخرة.':'لسه مفيش مقايسات. ابدأ بـ «تجهيز الأسبوع» أو ارفع ملف المقايسات من الكليشة.'));
 if(late.length>6)need.append(btn('ghost v-all','','اعرض الكل في لوحة المراحل',goB('mv')));
 const t=box.dataset.v==='home';box.dataset.v='home';box.className='v-home'+(t?'':' v-in');box.replaceChildren(btn('ghost v-srch','search','ابحث أو اكتب أمر',()=>cmdOpen()),hero,wk,prog,need)};
/* بداية التطبيق على الرئيسية */
(function(){let on=true;try{on=localStorage.getItem('secpc:todayOpen')!=='0'}catch(e){}if(on&&!/[?&]shared=/.test(location.search)&&!navigator.webdriver)vwGo('home',{dir:-1})})();
/* الرجوع للشكل القديم من الإعدادات */
(function(){const D=document.documentElement,o=$('optNav');let on=true;try{on=localStorage.getItem('secpc:nav')!=='0'}catch(e){}const set=()=>D.toggleAttribute('data-oldnav',!on);set();if(o){o.checked=on;o.onchange=()=>{on=o.checked;lsSet('secpc:nav',on?'1':'0');set()}}})();
