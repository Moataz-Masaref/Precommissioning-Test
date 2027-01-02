/* ===================== كليشات لكذا مقايسة مرة واحدة ===================== */
/* المصادر: شيت المقايسات المرفوع + سجل الأصول MV */
function bcCands(){const out=[],seen=new Set(),add=(o)=>{if(!o.est||seen.has(o.est))return;seen.add(o.est);out.push(o)};
 if(dataRows&&dataRows.length){const c=cols();dataRows.forEach(r=>xlRowOf(r[c.estimate])===r&&add({est:String(r[c.estimate]||'').trim(),branch:String(r[c.branch]||'').trim(),station:String(r[c.station]||'').trim(),region:String(r[c.region]||'').trim(),consultant:cleanConsultant(r[c.consultant]||''),coords:coClean(r[c.coord]),link:buildLink(r[c.loc],r[c.coord]),notice:String(r[c.notice]||'').trim(),src:'xmv'}))}
 if(typeof lvRows!=='undefined'&&lvRows.length)lvRows.forEach(r=>{const x=lvInfo(r);add({est:x.est,branch:x.branch,station:x.station,region:x.region,consultant:cleanConsultant(x.consultant||''),coords:x.coords,link:'',notice:'',wtype:x.wtype,src:'xlv'})});
 Object.values(LOG).forEach(l=>add({est:String(l.est||'').trim(),branch:String(l.branch||'').trim(),station:String(l.station||'').trim(),region:String(l.region||'').trim(),consultant:cleanConsultant(l.consultant||''),coords:String(l.coords||'').trim(),link:'',notice:'',src:'rmv'}));
 Object.values(LVREG).forEach(l=>add({est:String(l.est||'').trim(),branch:String(l.branch||'').trim(),station:String(l.station||'').trim(),region:String(l.region||'').trim(),consultant:cleanConsultant(l.consultant||''),coords:String(l.coords||'').trim(),link:'',notice:'',src:'rlv'}));
 return out}
var BC_SRC={xmv:'إكسيل MV',xlv:'إكسيل LV',rmv:'سجل MV',rlv:'سجل LV'};
function bcExisting(est){const E=clxEntries(est);return E.length?E[E.length-1]:null}
function bcNextWorkDay(){const d=new Date();d.setDate(d.getDate()+1);while(d.getDay()===5)d.setDate(d.getDate()+1);return ymd(d)}
function bcOpen(){const old=$('bcModal');if(old)old.remove();
 const m=document.createElement('div');m.className='svmodal';m.id='bcModal';
 m.innerHTML='<div class="svbox bcbox"><div class="svhead"><h2>🗓 تجهيز الأسبوع</h2><button class="ghost sm" type="button" data-x>✕</button></div>'
  +'<p class="mnote">اختار مقايسات الأسبوع، وحدّد لكل واحدة اليوم والموعد والمعدات. الكليشات والنماذج المبدئية بيتجهزوا مع بعض، والوصف بيتكتب لوحده من المعدات.</p>'
  +'<div class="bcdef"><label>التاريخ<input type="date" data-d="date"></label><label>الموعد<input type="time" data-d="time"></label><label class="full">وصف الفحص<input type="text" data-d="desc" list="dtplList" placeholder="اختار قالب أو اكتب"></label><button type="button" class="ghost sm" data-apply>طبّق على الكل</button></div>'
  +'<div class="bcsrc"><span>المصدر:</span><div class="bcchips"></div><button type="button" class="ghost sm" data-upb title="ارفع ملف إكسيل المقايسات MV">📂 ارفع ملف المقايسات</button><input type="file" accept=".xlsx,.xls,.csv" hidden data-up></div>'
  +'<div class="bcsrch"><input type="search" placeholder="مقايسة / كود الفرع / محطة / حي" data-q><span class="mnote" data-n></span></div>'
  +'<div class="bccand"></div><div class="bcsel"><h3></h3><div class="bclist"></div></div>'
  +'<div class="bcfoot"><span class="mnote" data-st></span><div class="btns"><button type="button" class="ghost" data-x>إلغاء</button><button type="button" data-save>جهّز الأسبوع</button></div></div></div>';
 document.body.append(m);
 const Q=s=>m.querySelector(s),SEL=new Map(),def={date:bcNextWorkDay(),time:'',desc:''};let cands=bcCands(),SRC='all';
 Q('[data-d=date]').value=def.date;
 const defDesc=Q('[data-d=desc]');Q('.bcdef').append(Object.assign(dtplRow(defDesc),{}));
 ['date','time','desc'].forEach(k=>Q('[data-d='+k+']').addEventListener('input',e=>{def[k]=e.target.value}));
 const close=()=>{m.remove();window.bcRefresh=null},ask=()=>{if(!SEL.size||confirm('المقايسات اللي اخترتها لسه ما اتحفظتش. تقفل من غير حفظ؟'))close()};m.querySelectorAll('[data-x]').forEach(b=>b.onclick=ask);m.addEventListener('click',e=>{if(e.target===m)ask()});
 function rowEl(c){const r=document.createElement('div');r.className='bcrow';const v=SEL.get(c.est);
  r.innerHTML='<div class="bcest"><b></b><small></small></div><label>التاريخ<input type="date" data-k="date"></label><label>الموعد<input type="time" data-k="time"></label><label class="bcdesc">وصف الفحص<input type="text" data-k="desc" list="dtplList"></label><button type="button" class="ghost sm" title="شيلها">✕</button>';
  r.querySelector('b').append(c.est,cdLine(c.est,c));r.querySelector('small').textContent=[c.station&&'محطة '+c.station,c.region].filter(Boolean).join(' · ')+(v.had?' · ✎ ليها كليشة قبل كده':'');
  ['date','time','desc'].forEach(k=>{const i=r.querySelector('[data-k='+k+']');i.value=v[k]||'';i.addEventListener('input',()=>{v[k]=i.value;if(k==='desc')v.auto=!i.value.trim()})});
  r.append(wpEqRow(v,()=>{if(v.auto){v.desc=wpDesc(v.q);r.querySelector('[data-k=desc]').value=v.desc}if(v.fdPaint)v.fdPaint();sum()}),wpInfoRow(v,m,()=>{if(v.fdPaint)v.fdPaint();sum()}),fdRow(v));
  r.querySelector('button').onclick=()=>{SEL.delete(c.est);paint()};return r}
 function paintSel(){const L=Q('.bclist');L.replaceChildren();Q('.bcsel h3').textContent=SEL.size?'المقايسات المختارة ('+SEL.size+')':'';
  if(!SEL.size){const e=document.createElement('div');e.className='bcempty';e.textContent='لسه مختارتش مقايسات — علّم عليها من القايمة اللي فوق.';L.append(e)}
  SEL.forEach(v=>L.append(rowEl(v.c)));sum()}
 function sum(){let n=0;SEL.forEach(v=>n+=wpTotal(v.q));const b=Q('[data-save]');b.disabled=!SEL.size||[...SEL.values()].some(v=>v.load);b.textContent=SEL.size?'جهّز الأسبوع: '+wpM(SEL.size)+(n?' و'+wpN(n):''):'جهّز الأسبوع'}
 function paintCand(){const q=norm(Q('[data-q]').value||''),box=Q('.bccand');box.replaceChildren();
  if(!cands.length){const e=document.createElement('div');e.className='bcempty';e.textContent='مفيش مقايسات — ارفع ملف إكسيل المقايسات من زرار «📂 ارفع ملف المقايسات».';box.append(e);Q('[data-n]').textContent='';return}
  const f=cands.filter(c=>(SRC==='all'||c.src===SRC)&&(!q||norm([c.est,c.branch,c.station,c.region,c.consultant].join(' ')).includes(q)));const w8=c=>{const r=/^x/.test(c.src)&&xlRowOf(c.est,c.branch);return r?r[cols().wtype]:c.wtype||''},show=last801(f,w8).slice(0,150);
  show.forEach(c=>{const l=document.createElement('label');const cb=document.createElement('input');cb.type='checkbox';cb.checked=SEL.has(c.est);
   const b=document.createElement('b');b.append(c.est,cdLine(c.est,c));const sp=document.createElement('span');sp.textContent=[q&&wtOf(c.est),c.station&&'محطة '+c.station,c.region,c.consultant].filter(Boolean).join(' · ');
   const ex=bcExisting(c.est),em=document.createElement('em');em.textContent=(ex&&ex.date?'📅 '+fmtDate(ex.date)+' · ':'')+BC_SRC[c.src];
   cb.onchange=()=>{if(cb.checked){const e=bcExisting(c.est);const up=!!e&&(!e.date||e.date>=ymd(new Date())),v={c,had:!!e,date:up?e.date||def.date:def.date||'',time:up&&e.time||def.time||(e&&e.time)||'',desc:up&&e.desc||def.desc||(e&&e.desc)||'',ekey:up?e.key:null,q:{},load:true,info:wpInfo(c,e)};v.auto=!v.desc;SEL.set(c.est,v);
     wpExisting(c).then(x=>{v.q=x.q;v.err=x.err}).catch(()=>{v.err=true}).then(()=>{v.load=false;if(v.auto)v.desc=wpDesc(v.q);if(SEL.get(c.est)===v&&document.body.contains(m))paintSel()})}else SEL.delete(c.est);paintSel()};
   l.append(cb,b,sp,em);mark801(l,w8(c),sp);box.append(l)});
  Q('[data-n]').textContent=f.length>show.length?'ظاهر '+show.length+' من '+f.length+' — دقّق البحث':f.length+' مقايسة'}
 function paintSrc(){const box=Q('.bcchips');box.replaceChildren();const n={all:cands.length};cands.forEach(c=>n[c.src]=(n[c.src]||0)+1);
  if(SRC!=='all'&&!n[SRC])SRC='all';
  [['all','الكل']].concat(Object.entries(BC_SRC)).forEach(([k,t])=>{if(k!=='all'&&!n[k])return;const b=document.createElement('button');b.type='button';b.className='ghost sm'+(SRC===k?' on':'');b.textContent=t+' ('+(n[k]||0)+')';b.onclick=()=>{SRC=k;paintSrc();paintCand()};box.append(b)})}
 function paint(){paintSrc();paintCand();paintSel()}
 window.bcRefresh=()=>{if(!document.body.contains(m))return;cands=bcCands();if(dataRows.length&&SRC==='all')SRC='xmv';paintSrc();paintCand()};
 Q('[data-upb]').onclick=()=>Q('[data-up]').click();
 Q('[data-up]').onchange=e=>{const f=e.target.files[0];if(f){Q('[data-n]').textContent='⏳ بيقرا الملف…';readFile(f)}e.target.value=''};
 if(dataRows.length)SRC='xmv';
 Q('[data-q]').addEventListener('input',paintCand);
 Q('[data-apply]').onclick=()=>{if(!SEL.size){toast('اختار مقايسات الأول','bad');return}SEL.forEach(v=>{['date','time','desc'].forEach(k=>{if(def[k]){v[k]=def[k];if(k==='desc')v.auto=false}})});paintSel();toast('✔ اتطبّق على '+SEL.size+' مقايسة')};
 Q('[data-save]').onclick=async()=>{const g=mgLoad(),miss=[],made=[];let n=0;const sb=Q('[data-save]');sb.disabled=true;sb.textContent='بيجهّز…';if(FD.h&&FD.auto)fdPerm(true);
  SEL.forEach(v=>{const c=v.c;if(!v.date)miss.push(c.est);
   const d={est:c.est,branch:v.info.branch,station:v.info.station,region:v.info.region,consultant:v.info.consultant,desc:String(v.desc||'').trim(),date:v.date||'',time:v.time||'',
    coords:v.info.coords,link:v.info.link,notice:v.info.notice,phone:v.info.phone||g.phone||''};v.d=d;
   if(!d.link&&d.coords)d.link=buildLink('',d.coords);
   const E=clxEntries(d.est),same=E.find(x=>x.date&&x.date===d.date),key=same?same.key:v.ekey&&E.some(x=>x.key===v.ekey)?v.ekey:E.length?clxNewKey(d.est)+n:'clx|'+d.est;
   svPut({key,kind:'clx',est:d.est,branch:d.branch,station:d.station,label:JSON.stringify(d)},d);made.push(Object.assign({key},d));clxSyncEst(d,key);n++});
  const bad=[];for(const v of SEL.values()){let r;try{r=v.err?{err:true}:await wpSaveForms(v.c,v.q,v.d)}catch(e){r={err:true};if(window.logErr)logErr('week-prep: '+e.message)}if(r.err)bad.push(v.c.est)}
  if(bad.length)toast('⚠ الكليشات اتحفظت، بس نماذج '+bad.join('، ')+' ما اتحفظتش','bad');
  close();window.bcRefresh=null;toast('📅 اتحفظت '+n+' كليشة في جدول الأسبوع'+(miss.length?' — '+miss.length+' من غير تاريخ':''));
  await fdAfter([...SEL.values()]);
  const first=[...SEL.values()].map(v=>v.date).filter(Boolean).sort()[0];if(first){WK.userSet=true;WK.start=wkStartOf(new Date(first+'T00:00'))}
  if($('wkModal').classList.contains('hidden'))wkOpen();else wkRender();wpOpen(made)};
 paint();setTimeout(()=>Q('[data-q]').focus(),60)}
$('bcOpenWk').onclick=bcOpen;
