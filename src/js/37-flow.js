/* ===================== التنقل: رجوع حقيقي، كل شاشة بتفتكر مكانها، وشاشة واحدة لكل شغلانة ===================== */
/* ---- الأسبوع وقايمة المراحل بقوا صفحات عادية بدل نوافذ فوق الشغل ---- */
var PG={week:'wkModal',list:'ppModal'};
function pgPark(keep){Object.values(PG).forEach(id=>{const m=$(id);if(m&&id!==keep&&m.classList.contains('aspage')){m.classList.remove('aspage');m.classList.add('hidden');document.body.append(m)}})}
function pgShow(box,id,title){const m=$(id);if(m.parentElement!==box){box.className='v-page v-in';box.dataset.v=VW.v;m.classList.add('aspage');box.replaceChildren(m)}m.classList.remove('hidden');const h=m.querySelector('.svhead h2');if(h.textContent!==title)h.textContent=title;return m}
var flR0=vwRender;vwRender=function(){pgPark(PG[VW.v]);flR0()};
var flO0=vwOff;vwOff=function(){pgPark();flO0()};
/* الأسبوع اللي كنت عليه بيفضل زي ما هو طول اليوم، حتى لو دخلت كليشة ورجعت */
var wkOp0=wkOpen;wkOpen=function(){VW.enter=true;vwGo('week')};
function wkKeep(){const d=ymd(new Date());if(WK.day&&WK.day!==d)WK.userSet=false;WK.day=d}
VW_R.week=function(box){const go=VW.enter||$('wkModal').parentElement!==box;VW.enter=false;pgShow(box,'wkModal','الأسبوع');wkKeep();if(go)wkOp0();else wkRender()};
var ppOp1=ppOpen;ppOpen=function(o){VW.pp=o||{};vwGo('list')};
VW_R.list=function(box){const o=VW.pp;VW.pp=null;if(o||!$('ppModal'))ppOp1(o||{});const m=pgShow(box,'ppModal','كل المقايسات بالمراحل'),h=m.querySelector('.svhead');if(!h.querySelector('.pg-b'))h.append(btn('ghost pg-b','path','عرض كلوحة',()=>{VW.kd=PP.kd||'';vwGo('board')}));if(!o)ppRender()};

/* ---- سجل LV ولا نموذج LV؟ (القايمة كانت بتعلّم على الغلط) ---- */
var LVT=$('lvRegPane').classList.contains('hidden')?'form':'reg';document.body.dataset.lvt=LVT;
document.querySelectorAll('.lvsubtabs [data-lvt]').forEach(b=>b.addEventListener('click',()=>{LVT=b.dataset.lvt;document.body.dataset.lvt=LVT;navPaint()},true));
navPaint=function(){const v=VW.v,page=v==='file'?VW.back:v,side={list:'board'}[page]||page||(tab==='lv'?(LVT==='reg'?'lvreg':'lvform'):tab),bot={list:'board',week:'home',log:'log',lvreg:'log'}[page||side]||(v?page:'more');
 document.querySelectorAll('#side [data-nav]').forEach(b=>{const a=b.dataset.nav===side;b.classList.toggle('on',a);a?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');if(b.dataset.nav==='board'){let n=0;try{n=kdList('mv').filter(o=>o.cur&&o.age>7).length}catch(e){}b.lastChild.textContent=n||'';b.title='لوحة المراحل'+(n?'، '+n+' MV متأخرة أكتر من 7 أيام':'')}});
 document.querySelectorAll('#botnav button').forEach(b=>{const a=b.dataset.bn===bot;b.classList.toggle('on',a);a?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});hxNote()};
bnPaint=navPaint;

/* ---- زرار الرجوع: بيقفل النافذة المفتوحة، أو يرجّعك للشاشة اللي قبلها على نفس المكان ---- */
var HX={s:Date.now().toString(36),i:0,p:0,L:[],t:0,ov:null,nav:false,jump:false};
function hxPush(o){HX.p++;try{history.pushState({s:HX.s,n:HX.i,o,p:HX.p},'')}catch(e){}}
function hxKey(){return VW.v?VW.v+(VW.v==='file'?'|'+eqKey(VW.est):''):'t:'+tab+(tab==='lv'?':'+LVT:'')}
function hxSnap(){return {key:hxKey(),v:VW.v,est:VW.est,kind:VW.kind,back:VW.back,tab,lvt:LVT,y:0}}
function hxNote(){clearTimeout(HX.t);HX.t=setTimeout(()=>{const k=hxKey(),c=HX.L[HX.i],m=HX.ov&&Date.now()-HX.ov.t<4000&&!ovList().includes(HX.ov.m)?HX.ov:null,re=m&&m.re,same=c&&c.key===k,jump=HX.jump;HX.jump=false;if(same&&!(jump&&re)){flBackPaint();return}
 HX.ov=null;if(c){c.p=HX.p;c.re=re||null}const n=hxSnap(),pi=HX.i;if(HX_W.test(k)&&c)n.or=re||(!HX.nav&&!HX_W.test(c.key))?pi:HX_W.test(c.key)?c.or:undefined;
 HX.i++;HX.L.length=HX.i;HX.L.push(n);hxPush(0);flBackPaint()})}
/* ---- دخلت الكليشة أو النماذج من فين؟ زرار رجوع ظاهر، ولو كنت في نافذة بترجع مفتوحة زي ما كانت ---- */
var HX_W=/^t:(msg|forms|lv:form)$/;
function hxRe(m){const y=Math.max(0,...[m,...m.querySelectorAll('.svbox,.wpbody,.edc')].map(x=>x.scrollTop)),top=p=>[m,...m.querySelectorAll('.svbox,.wpbody,.edc')].forEach(x=>{if(x.scrollHeight>x.clientHeight+4)x.scrollTop=y});
 if(m.id==='wpModal'){const it=m._items;return {k:'wp',l:'طباعة وإرسال الأسبوع',fn:()=>{if(WPF){wpfSave();WPF=null;wpfPaint()}const now=new Map(wkItems().map(d=>[d.key,d]));return Promise.resolve(wpOpen(it.map(d=>now.get(d.key)||d))).then(()=>{const w=$('wpModal');if(w)[w,...w.querySelectorAll('.svbox,.wpbody')].forEach(x=>{x.scrollTop=y})})}}}
 if(m.id==='gsModal')return {k:'gs',l:'نتايج البحث',fn:()=>{m.classList.remove('hidden');gsRender();top()}};
 if(m.id==='smM'){const e=SM.est,s=SM.step;return {k:'sm',l:'وضع الموقع',fn:()=>smOpen(e,e?s:undefined)}}
 if(m.classList.contains('geo-m'))return {k:'geo',l:'مراجعة المواقع',fn:geoOpen};
 if(m.id==='edcardM'&&ED&&ED.mode==='edit'){const e=ED.rec.est;return {k:'ed',l:'بيانات '+e+' في السجل',fn:()=>LOG[e]&&openEditor(LOG[e],'edit')}}
 if(m.id==='lvrEdM'&&LVE&&LVE.mode==='edit'){const e=LVE.rec.est;return {k:'ed',l:'بيانات '+e+' في السجل',fn:()=>LVREG[e]&&lvrOpen(LVREG[e],'edit')}}
 return null}
addEventListener('click',e=>{const L=ovList(),m=L[L.length-1];let re=null;if(m)try{re=hxRe(m)}catch(x){}if(!re&&!e.isTrusted)return;/* ضغطة من الكود نفسه */HX.ov=re?{m,re,t:Date.now()}:null;HX.nav=!!e.target.closest('#side,#botnav,#flSeg,#tabs,#toptabs,.popmenu')},true);
function hxOrigin(k){const c=HX.L[HX.i],o=c&&c.or!=null?HX.L[c.or]:null;return o&&(!k||(o.re&&o.re.k===k))?o:null}
function hxName(o){return o.re?o.re.l:{home:'الرئيسية',week:'الأسبوع',board:'لوحة المراحل',list:'كل المقايسات بالمراحل',file:'ملف المقايسة '+(o.est||'')}[o.v]||(o.key==='t:log'?'سجل MV':o.key==='t:lv:reg'?'سجل LV':'الشاشة اللي قبلها')}
function hxReturn(){const o=hxOrigin();if(!o)return;try{clxFlush()}catch(e){}const n=o.p-HX.p;n<0?history.go(n):history.back()}
function flBackPaint(){let b=$('flBack');if(!b){b=btn('ghost','back','',hxReturn);b.id='flBack';b.append(el('span'));$('curBar').prepend(b)}const o=VW.v?null:hxOrigin();b.classList.toggle('hidden',!o);if(o)b.querySelector('span').textContent='رجوع: '+hxName(o)}
addEventListener('scroll',()=>{const c=HX.L[HX.i];if(c&&c.key===hxKey()&&!document.body.classList.contains('modalopen'))c.y=scrollY},{passive:true});
function ovList(){return [...document.querySelectorAll('.svmodal:not(.hidden):not(.aspage),.edmodal.open,.popmenu')].filter(m=>getComputedStyle(m).display!=='none')}
function ovSync(){const n=ovList().length,s=history.state;if(n&&s&&s.s===HX.s&&(s.o||0)<n)hxPush(n)}
['click','keydown'].forEach(t=>addEventListener(t,()=>{setTimeout(ovSync,40);setTimeout(ovSync,600)}));
function ovClose(m){if(m.classList.contains('popmenu')){m.remove();return}if(m.classList.contains('edmodal')){edModal(m.id.slice(0,-1),false);return}if(m.id==='smM'){if(SM.est&&SM.step==='sig'){SM.step='eq';smRender();return}smClose();return}
 const x=m.querySelector('[data-x],.svhead button,.cmd-x,.geo-h button');if(x)x.click();else if(m.id)m.classList.add('hidden');else m.remove()}
addEventListener('popstate',e=>{const s=e.state;if(!s||s.s!==HX.s){if(s&&s.s)history.back();return}HX.p=s.p||0;HX.ov=null;try{clxFlush()}catch(x){}
 const O=ovList();if(O.length>(s.o||0)){ovClose(O[O.length-1]);setTimeout(ovSync,60);return}
 if(s.n!==HX.i&&HX.L[s.n]){const back=s.n<HX.i,c=HX.L[HX.i=s.n],dir=back?1:-1;if(c.v){VW.back=c.back;VW.enter=false;vwGo(c.v,{est:c.est,kind:c.kind,dir,y:c.y})}else vtRun(()=>{if(c.tab==='lv')lvSub(c.lvt);else setTab(c.tab);scrollTo(0,c.y||0)},dir);if(back&&c.re){const r=c.re;c.re=null;setTimeout(()=>{r.fn();setTimeout(ovSync,60)},120)}flBackPaint();return}
 if(s.n===0&&!s.o){toast('دوس رجوع كمان مرة عشان تقفل الأداة');return}history.back()});
HX.L[0]=hxSnap();try{history.scrollRestoration='manual';history.replaceState({s:HX.s,n:0,o:0,p:0},'')}catch(e){}
/* الرجوع من جوه الأداة = نفس زرار الموبايل */
function hxBack(fb){const p=HX.L[HX.i-1];if(p&&p.key!==hxKey())history.back();else fb()}
/* أي شاشة جديدة بتبدأ من فوق */
var flT0=setTab;setTab=function(x){const k=hxKey();flT0(x);if(hxKey()!==k)scrollTo(0,0)};

/* ---- السجل: خانة بحث واحدة ---- */
[['lgq','lgtq',()=>renderTable()],['lvrq','lvrtq',()=>lvrRender()]].forEach(([a,b,fn])=>{const i=$(a),f=$(b);i.enterKeyHint='search';i.placeholder='مقايسة أو كود أو محطة أو منطقة';let t=0;i.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(()=>{f.value=i.value;fn()},90)})});
/* كارت السجل على الموبايل بيفتح نفس ملف المقايسة اللي بيفتح من أي مكان */
var flC0=regCard;regCard=function(o){const op=o.open;return flC0(Object.assign({},o,{open:()=>o.est?vwGo('file',{est:o.est,kind:tab==='lv'?'lv':'mv'}):op()}))};

/* القوايم الطويلة على الموبايل بتكمّل لوحدها وإنت نازل */
/* الدفعة الجديدة بتتضاف تحت من غير ما اللي فوق يترسم تاني */
function flTail(id,fn){return function(rows,total){const b=$(id);if(!b)return;const p=b._r;b._r=null;if(p&&rows.length>p.length&&b.children.length===p.length&&p.every((r,i)=>r===rows[i])){const h=document.createElement('div');h.style.display='none';b.id='';h.id=id;document.body.append(h);try{fn(rows.slice(p.length),total)}finally{h.remove();b.id=id}b.append(...h.childNodes)}else fn(rows,total);b._r=rows.slice()}}
mvCards=flTail('lgcards',mvCards);lvCards=flTail('lvrcards',lvCards);
var flIO=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting&&CARDS.matches&&!e.target.classList.contains('hidden')){const y=scrollY;e.target.click();scrollTo(0,y)}}),{rootMargin:'900px 0px'});
var flCM=capMore;capMore=function(kind,total,render){flCM(kind,total,render);const b=$(kind+'More');if(b&&CARDS.matches){flIO.unobserve(b);flIO.observe(b)}};

/* ---- الموبايل: شريط واحد فوق حسب إنت فين: «السجلات» أو «التجهيز» ---- */
(function(){const n=document.querySelector('.navrow')||$('tabs'),s=el('div.fl-seg');s.id='flSeg';s.setAttribute('role','tablist');n.before(s);const G=[['log','سجل MV',()=>setTab('log'),1],['lvreg','سجل LV',()=>lvSub('reg'),1],['msg','الكليشة',()=>setTab('msg'),2],['forms','نماذج MV',()=>setTab('forms'),2],['lvform','نموذج LV',()=>lvSub('form'),2]];
 G.forEach(([k,t,fn,g],i)=>{const b=el('button',t);b.setAttribute('role','tab');b.dataset.k=k;b.dataset.g=g;b.onclick=()=>{if(b.classList.contains('on'))return;const w=G.findIndex(x=>x[0]===flSeg.on);hap(8);vtRun(fn,i<w?1:-1)};s.append(b)});
 window.flSeg=function(){const k=tab==='lv'?(LVT==='reg'?'lvreg':'lvform'):tab;flSeg.on=k;const g=(G.find(x=>x[0]===k)||[])[3];s.querySelectorAll('button').forEach(b=>{b.hidden=+b.dataset.g!==g;const a=b.dataset.k===k;b.classList.toggle('on',a);b.setAttribute('aria-selected',a)})}})();
var flN0=navPaint;navPaint=bnPaint=function(){flSeg();flN0()};

/* ---- اللوحة على الموبايل: اسحب يمين وشمال بين المراحل ---- */
(function(){const w=$('vw');let x=0,y=0,on=false;w.addEventListener('touchstart',e=>{on=VW.v==='board'&&!DK.matches&&e.touches.length===1&&!e.target.closest('.bd-tabs,input');x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 w.addEventListener('touchend',e=>{if(!on)return;on=false;const t=e.changedTouches[0],dx=t.clientX-x,dy=t.clientY-y;if(Math.abs(dx)<60||Math.abs(dx)<2*Math.abs(dy))return;const i=STG.findIndex(s=>s[0]===VW.stage)+(dx>0?1:-1);if(!STG[i])return;hap(10);const wrap=()=>{VW.stage=STG[i][0];vwRender()};vtRun(wrap,dx>0?-1:1)},{passive:true})})();
var flB0=VW_R.board;VW_R.board=function(b){flB0(b);const t=b.querySelector('.bd-tabs'),a=t&&t.querySelector('.on');if(a&&t.offsetWidth)t.scrollLeft+=a.getBoundingClientRect().left+a.offsetWidth/2-(t.getBoundingClientRect().left+t.offsetWidth/2)};

/* ---- الرسايل: واحدة بس في المرة، وبتقفل باللمس ---- */
var flM0=toast;toast=function(t,kind,act){const box=$('toasts');if(box)[...box.children].forEach(d=>{if(!d.querySelector('button'))d.remove()});flM0(t,kind,act);const d=box&&box.lastElementChild;if(d)d.addEventListener('click',e=>{if(!e.target.closest('button'))d.remove()})};
navPaint();
clxOpen=(f=>function(d){HX.jump=true;try{clxFlush()}catch(x){}return f(d)})(clxOpen);wpFill=(f=>function(a,b,c){HX.jump=true;const r=f(a,b,c);hxNote();return r})(wpFill);svOpenItem=(f=>function(x){HX.jump=true;return f(x)})(svOpenItem);
