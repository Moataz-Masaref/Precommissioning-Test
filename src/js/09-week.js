/* ================= جدول الأسبوع من الكليشات ================= */
var WK_DAYS=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var WK_COL=['FDE2E4','DCF2E3','E1ECFB','FFEFD2','ECE2F7','DDF3F5','F4F0D6'];
function clxData(){const c=cols(),a=approved||{};return {est:String(M.reqNo||'').trim(),branch:String(a[c.branch]||'').trim(),station:String(a[c.station]||'').trim(),region:String(M.district||'').trim(),consultant:cleanConsultant(M.consultant||''),desc:String(M.desc||'').trim(),date:M.date||'',time:M.time||'',coords:String(M.coords||'').trim(),link:String(M.link||'').trim(),notice:String(M.notice||'').trim(),phone:String(M.phone||'').trim()}}
/* المقايسة ممكن تتفحص على كذا يوم: كل يوم ليه سطر في الجدول (مفتاح لوحده)، والكليشة المفتوحة مربوطة بيوم واحد منهم */
var CLX={key:null};
function clxEntries(est){const k=eqKey(est);if(!k)return [];return (tickGet('clxBy',()=>{const m=new Map();wkItems().forEach(d=>{const q=eqKey(d.est);if(m.has(q))m.get(q).push(d);else m.set(q,[d])});return m}).get(k)||[]).slice().sort((a,b)=>((a.date||'9')+(a.time||'99')).localeCompare((b.date||'9')+(b.time||'99')))}
function clxCurKey(){const est=String(M.reqNo||'').trim();if(!est)return null;const E=clxEntries(est);if(CLX.key&&E.some(x=>x.key===CLX.key))return CLX.key;return E.length===1?E[0].key:null}
function clxNewKey(est){return 'clx|'+est+'|'+Date.now().toString(36)}
function clxSave(silent,mode){if(!approved)return;const d=clxData();if(!d.est)return;const E=clxEntries(d.est);
 let key=mode==='new'?null:clxCurKey();
 if(!key&&mode!=='new'){const same=E.find(x=>x.date&&x.date===d.date);if(same)key=same.key;else if(!E.length)key='clx|'+d.est}
 const isNew=!key;if(isNew)key=clxNewKey(d.est);
 svPut({key,kind:'clx',est:d.est,branch:d.branch,station:d.station,label:JSON.stringify(d)},d);CLX.key=key;clxSyncEst(d,key);try{clxStrip()}catch(e){}
 if(!silent)toast('📅 '+(isNew&&E.length?'اتضاف يوم فحص تاني للمقايسة':'اتضافت لجدول الأسبوع')+(d.date?' — '+WK_DAYS[new Date(d.date+'T00:00').getDay()]+' '+fmtDate(d.date):' (من غير تاريخ)'))}
/* المنطقة والاستشاري والمحطة والإحداثيات… بيانات للمقايسة كلها: لو اتعدّلت في يوم تتعدّل في كل أيام فحصها */
var CLX_EST=['region','consultant','branch','station','coords','link','notice','phone'];
function clxSyncEst(d,exceptKey){let n=0;clxEntries(d.est).forEach(x=>{if(x.key===exceptKey)return;const ch=CLX_EST.filter(f=>d[f]!==undefined&&String(d[f]||'')&&String(x[f]||'')!==String(d[f]||''));if(!ch.length)return;
 const y=Object.assign({},x);ch.forEach(f=>y[f]=d[f]);const key=y.key;delete y.key;delete y.ts;svPut({key,kind:'clx',est:y.est,branch:y.branch||'',station:y.station||'',label:JSON.stringify(y)},y);n++});return n}
/* ملف المقايسات اتغيّر (من الجهاز أو الدرايف): اللي جاي من الإكسيل في الجدول يتحدّث، واللي إنت عدّلته بإيدك يفضل زي ما هو */
function clxXlFields(a){const c=cols();return {region:String(a[c.region]||'').trim(),consultant:cleanConsultant(a[c.consultant]||''),branch:String(a[c.branch]||'').trim(),station:String(a[c.station]||'').trim(),coords:coClean(a[c.coord]),notice:String(a[c.notice]||'').trim()}}
function clxXlMap(rows){const m={},c=cols();(rows||[]).forEach(r=>{const k=eqKey(r[c.estimate]);if(!k)return;const x=clxXlFields(r),mt=isMeter(r[c.wtype]);m[k+'|'+norm(x.branch)]=x;if(!m[k]||m[k]._m&&!mt)m[k]=Object.defineProperty(Object.assign({},x),'_m',{value:mt})});return m}
function clxFromExcel(oldMap,force){let n=0;if(!dataRows||!dataRows.length)return 0;const nw=clxXlMap(dataRows),from=ymd(wkStartOf(new Date()));
 wkItems().forEach(x=>{const k=eqKey(x.est),kb=k+'|'+norm(x.branch),nv=nw[kb]||nw[k];if(!nv)return;if(!force&&x.date&&x.date<from)return;const ov=(oldMap||{})[kb]||(oldMap||{})[k];
  const eq=(f,p,q)=>String(p||'')===String(q||'')||(f==='coords'&&!!geoOf(p)&&geoOf(p)===geoOf(q)),ch=Object.keys(nv).filter(f=>nv[f]&&!eq(f,x[f],nv[f])&&(force||!x[f]||(ov&&eq(f,x[f],ov[f]))));if(!ch.length)return;
  const y=Object.assign({},x);ch.forEach(f=>y[f]=nv[f]);if(ch.includes('coords')&&(force||!x.link||(ov&&x.link===buildLink('',ov.coords))||(x.coords&&geoLink(x.link)===geoOf(x.coords))))y.link=buildLink('',nv.coords);
  const key=y.key;delete y.key;delete y.ts;svPut({key,kind:'clx',est:y.est,branch:y.branch||'',station:y.station||'',label:JSON.stringify(y)},y);n++});
 if(n){try{if(!$('wkModal').classList.contains('hidden'))wkRender()}catch(e){}}return n}
function clxNextDay(base){const d=base?new Date(base+'T00:00'):new Date();d.setDate(d.getDate()+1);while(d.getDay()===5)d.setDate(d.getDate()+1);return ymd(d)}
/* أيام المقايسة في الجدول (تحت أزرار الكليشة) */
function clxStrip(){const box=$('clxDays'),add=$('clxAddDay');if(!box)return;const est=approved?String(M.reqNo||'').trim():'';const E=est?clxEntries(est):[];
 box.replaceChildren();box.classList.toggle('hidden',!E.length);if(add)add.classList.toggle('hidden',!E.length);
 if(!E.length)return;const cur=clxCurKey();const t=document.createElement('span');t.textContent=E.length>1?'📅 المقايسة دي في الجدول '+E.length+' أيام — اختار اليوم اللي بتعدّل كليشته:':'📅 المقايسة دي في الجدول:';box.append(t);
 E.forEach(x=>{const b=document.createElement('button');b.type='button';b.className='ghost sm'+(x.key===cur?' on':'');
  b.textContent=x.date?WK_DAYS[new Date(x.date+'T00:00').getDay()]+' '+fmtDate(x.date)+(x.time?' · '+fmtTime(x.time):''):'من غير تاريخ';
  b.onclick=()=>{CLX.key=x.key;['date','time','desc'].forEach(k=>{M[k]=x[k]||'';EDITED[k]=!!x[k];const i=document.querySelector('#mfields .mf[data-k='+k+'] input');if(i)i.value=M[k]});paintMsg();toast('✎ بتعدّل كليشة يوم '+(x.date?fmtDate(x.date):'من غير تاريخ'))};box.append(b)})}
function clxParse(x){try{const d=JSON.parse(x.label||'{}');d.key=x.key;d.ts=x.ts||0;coPair(d);return d.est?d:null}catch(e){return null}}
var WK={start:null,remote:null};
try{const c=JSON.parse(localStorage.getItem('secpc:svcache')||'null');if(c&&Array.isArray(c.l)){WK.remote=c.l;svRemote=c.l;svRemoteAt=c.t||0}}catch(e){}
function wkStartOf(d){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+1)%7));return x} // الأسبوع من السبت
function ymd(d){const p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())}
function wkItems(){return tickGet('wk',wkItems0).slice()}
function wkItems0(){const m={};(WK.remote||[]).filter(x=>x.kind==='clx').forEach(x=>m[x.key]=x);Object.values(SVL).filter(x=>x.kind==='clx').forEach(x=>{if(!m[x.key]||(x.ts||0)>=(m[x.key].ts||0))m[x.key]=x});
 return Object.values(m).filter(x=>!PEND_DEL.sv.has(x.key)).map(clxParse).filter(Boolean)}
function wkRange(){const s=WK.start,e=new Date(s);e.setDate(e.getDate()+5);return [ymd(s),ymd(e)]} // السبت ← الخميس
function wkEndAll(){const e=new Date(WK.start);e.setDate(e.getDate()+6);return ymd(e)}
function wkRows(){const [a]=wkRange(),b=wkEndAll();return wkItems().filter(d=>d.date>=a&&d.date<=b).sort((x,y)=>(x.date+(x.time||'99')).localeCompare(y.date+(y.time||'99')))}
/* كل قطعة لوحدها عشان الموعد (AM/PM) ورقم المقايسة ما يتلخبطوش في الكلام العربي */
function wkBdi(c,t){const e=document.createElement('bdi');e.className=c;e.textContent=t;return e}
function wkRender(){const [a,b]=wkRange();$('wkTitle').textContent='من السبت '+fmtDate(a)+' إلى الخميس '+fmtDate(b);
 const box=$('wkList');box.replaceChildren();const rows=wkRows();let last='';
 rows.forEach(d=>{if(d.date!==last){last=d.date;const h=document.createElement('div');h.className='wk-day';h.dataset.d=d.date;const di=new Date(d.date+'T00:00').getDay();h.style.background='#'+WK_COL[di];h.textContent=WK_DAYS[di]+' — '+fmtDate(d.date);box.append(h)}
  const r=document.createElement('div');r.className='wk-row';r.title='افتح الكليشة';r.innerHTML='<b></b><span></span><span class="go">‹</span><button type="button" class="ghost sm wk-more" title="خيارات" aria-label="خيارات">⋯</button><button type="button" class="wk-dup hidden"></button><button type="button" class="wk-del hidden"></button>';r.onclick=()=>clxOpen(d);
  r.querySelector('.wk-more').onclick=ev=>{ev.stopPropagation();const u=locFor(d.est);popMenu(ev.currentTarget,[['افتح واتساب بالكليشة',()=>clxWa(d)],['⧉ كرّرها ليوم فحص تاني',()=>r.querySelector('.wk-dup').click()],xlRowOf(d.est,d.branch)&&['↻ هات المنطقة والبيانات من ملف المقايسات',()=>{const nv=clxXlFields(xlRowOf(d.est,d.branch));const y=Object.assign({},d,nv);if(nv.coords)y.link=buildLink('',nv.coords);svPut({key:d.key,kind:'clx',est:d.est,branch:y.branch||'',station:y.station||'',label:JSON.stringify((()=>{const z=Object.assign({},y);delete z.key;delete z.ts;return z})())},(()=>{const z=Object.assign({},y);delete z.key;delete z.ts;return z})());clxSyncEst(y,d.key);wkRender();toast('↻ اتحدّثت '+d.est+' من ملف المقايسات'+(nv.region?' — المنطقة: '+nv.region:''))}],u&&['📍 افتح موقع المحطة',()=>window.open(u,'_blank','noopener')],['✕ شيلها من الجدول',()=>r.querySelector('.wk-del').click(),'bad']].filter(Boolean))};
  {const c=document.createElement('button');c.type='button';c.className='ghost sm wk-copy';c.textContent='انسخ';c.title='انسخ الكليشة دي لوحدها';c.onclick=ev=>{ev.stopPropagation();clxCopy(d)};r.querySelector('.wk-more').before(c)}
  {const E=clxEntries(d.est);r.children[0].replaceChildren(wkBdi('wk-t',fmtTime(d.time)||'—'),(()=>{const w=document.createElement('span');w.className='wk-ec';w.append(wkBdi('wk-e',d.est),cdLine(d.est,d));return w})(),...(E.length>1?[wkBdi('wk-n','يوم '+(E.findIndex(x=>x.key===d.key)+1)+' من '+E.length)]:[]))}
  r.querySelector('.wk-dup').onclick=ev=>{ev.stopPropagation();const E=clxEntries(d.est);let nd=clxNextDay(d.date||ymd(new Date()));while(E.some(x=>x.date===nd))nd=clxNextDay(nd);
   const n=Object.assign({},d,{date:nd});delete n.key;delete n.ts;const key=clxNewKey(d.est);svPut({key,kind:'clx',est:n.est,branch:n.branch||'',station:n.station||'',label:JSON.stringify(n)},n);wkRender();
   toast('⧉ اتكررت '+d.est+' ليوم '+WK_DAYS[new Date(nd+'T00:00').getDay()]+' '+fmtDate(nd)+' — افتحها وغيّر اليوم أو الموعد لو عايز')};r.children[1].textContent=[d.station&&'محطة '+d.station,d.region,d.consultant].filter(Boolean).join(' · ')+(d.desc?' — '+d.desc:'');
  r.querySelector('.wk-del').onclick=ev=>{ev.stopPropagation();const loc=SVL[d.key];delete SVL[d.key];svStore();if(WK.remote)WK.remote=WK.remote.filter(z=>z.key!==d.key);wkRender();undoable('اتشالت '+d.est+' من الجدول',()=>{if(loc){SVL[d.key]=loc;svStore()}wkRender()},()=>qOp({type:'delform',key:d.key}),'sv',d.key)};box.append(r)});
 if(!rows.length){const other={};wkItems().filter(d=>d.date).forEach(d=>{const w=ymd(wkStartOf(new Date(d.date+'T00:00')));other[w]=(other[w]||0)+1});Object.keys(other).sort().forEach(w=>{const b=document.createElement('button');b.type='button';b.className='ghost sm';b.style.margin='4px';b.textContent='فيه '+other[w]+' كليشة في أسبوع '+fmtDate(w)+' ← اعرضه';b.onclick=()=>{WK.userSet=true;WK.start=new Date(w+'T00:00');wkRender()};box.append(b)})}
 if(!rows.length){const e=document.createElement('div');e.className='empty';e.textContent='مفيش كليشات في الأسبوع ده. الكليشة بتتضاف لوحدها لما تدوس «نسخ للواتساب» أو «فتح واتساب»، أو «＋ أضفها للجدول».';box.append(e)}
 const nodate=wkItems().filter(d=>!d.date);$('wkWarn').textContent=nodate.length?'⚠ فيه '+nodate.length+' كليشة من غير تاريخ فحص ('+nodate.map(d=>cdText(String(d.est))).slice(0,5).join('، ')+') — مش ظاهرين في أي أسبوع.':'';
 $('wkXlsx').disabled=$('wkPdf').disabled=!rows.length;$('wkCount').textContent=rows.length?rows.length+' مقايسة في '+new Set(rows.map(r=>r.date)).size+' يوم':''}
function xlRowOf(est,branch){if(!dataRows||!dataRows.length)return null;const c=cols(),I=xlIndex(c.estimate),k=eqKey(est);if(!k)return null;if(branch&&c.branch){const b=norm(branch),m=(I.all.get(k)||[]).find(r=>norm(r[c.branch])===b);if(m)return m}return I.key.get(k)||null}
function wkBest(){const cur=ymd(wkStartOf(new Date())),ws=[...new Set(wkItems().filter(d=>d.date).map(d=>ymd(wkStartOf(new Date(d.date+'T00:00')))))].sort();const up=ws.find(w=>w>=cur);const pick=up||ws[ws.length-1]||cur;return new Date(pick+'T00:00')}
async function wkOpen(){if(!WK.userSet)WK.start=wkBest();$('wkModal').classList.remove('hidden');try{wtStrip('wkModal')}catch(e){}wkRender();
 if(!SYNC_URL){$('wkSt').textContent='المزامنة مش مفعّلة — ظاهر كليشات الجهاز ده بس';return}
 const age=Date.now()-svRemoteAt;$('wkSt').textContent=svRemoteAt?'✔ آخر تحديث من الشيت '+(age<60000?'من أقل من دقيقة':'من '+Math.round(age/60000)+' دقيقة')+' · بيتحدّث…':'⏳ بيجيب الكليشات من الشيت…';
 if(age<20000){$('wkSt').textContent='✔ محدّث من كل الأجهزة';return}
 try{await svListGet()}catch(e){$('wkSt').textContent=svRemoteAt?'⚠ تعذر التحديث دلوقتي — ظاهر آخر نسخة من الشيت':'⚠ تعذر الاتصال — ظاهر اللي على الجهاز ده بس'}}
function xesc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
async function wkXlsx(){const rows=wkRows();if(!rows.length)return;progStart('جدول الأسبوع Excel');progSet(30,'بيرتّب الكليشات…');
 try{await libs;const [a,b]=wkRange();
 const H=['اليوم','التاريخ','موعد الفحص','رقم الأساس','رقم المقايسة','رقم المحطة','المنطقة','الأستشاري','وصف الفحص'],W=[12,13,12,13,14,12,16,16,42],L='ABCDEFGHI';
 const fills=WK_COL.map(c=>'<fill><patternFill patternType="solid"><fgColor rgb="FF'+c+'"/><bgColor indexed="64"/></patternFill></fill>').join('');
 const styles='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="14"/><color rgb="FF1F3A68"/><name val="Calibri"/></font></fonts>'
  +'<fills count="'+(3+WK_COL.length)+'"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1F3A68"/><bgColor indexed="64"/></patternFill></fill>'+fills+'</fills>'
  +'<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFB8C2D1"/></left><right style="thin"><color rgb="FFB8C2D1"/></right><top style="thin"><color rgb="FFB8C2D1"/></top><bottom style="thin"><color rgb="FFB8C2D1"/></bottom><diagonal/></border></borders>'
  +'<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="'+(3+2*WK_COL.length)+'"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
  +'<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'
  +'<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'
  +WK_COL.map((c,i)=>'<xf numFmtId="0" fontId="0" fillId="'+(3+i)+'" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="'+(3+i)+'" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" wrapText="1" readingOrder="2"/></xf>').join('')
  +'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
 const cell=(r,ci,v,s)=>'<c r="'+L[ci]+r+'" s="'+s+'" t="inlineStr"><is><t xml:space="preserve">'+xesc(v)+'</t></is></c>';
 let sd='<row r="1" ht="30" customHeight="1">'+cell(1,0,'الجدول الأسبوعي لاختبارات ما قبل التشغيل — من السبت '+fmtDateMsg(a)+' إلى الخميس '+fmtDateMsg(b),1)+'</row>';
 sd+='<row r="2" ht="26" customHeight="1">'+H.map((h,i)=>cell(2,i,h,2)).join('')+'</row>';
 const merges=['A1:I1'];let r=3,gStart=3,gDate=null;
 rows.forEach((d,k)=>{const di=new Date(d.date+'T00:00').getDay(),sc=3+2*di,sr=sc+1;
  const v=[WK_DAYS[di],fmtDateRaw(d.date),fmtTime(d.time),d.branch,d.est,d.station,d.region,d.consultant,d.desc];
  sd+='<row r="'+r+'" ht="22" customHeight="1">'+v.map((x,i)=>cell(r,i,x,i===8?sr:sc)).join('')+'</row>';
  if(gDate!==d.date){if(gDate&&r-1>gStart){merges.push('A'+gStart+':A'+(r-1),'B'+gStart+':B'+(r-1))}gDate=d.date;gStart=r}r++});
 if(r-1>gStart)merges.push('A'+gStart+':A'+(r-1),'B'+gStart+':B'+(r-1));
 const sheet='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:I'+(r-1)+'"/>'
  +'<sheetViews><sheetView workbookViewId="0"><pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="20"/>'
  +'<cols>'+W.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')+'</cols><sheetData>'+sd+'</sheetData>'
  +'<mergeCells count="'+merges.length+'">'+merges.map(m=>'<mergeCell ref="'+m+'"/>').join('')+'</mergeCells>'
  +'<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>';
 const z=new JSZip();
 z.file('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
 z.file('_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
 z.file('xl/workbook.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets><sheet name="جدول الأسبوع" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm.Print_Titles" localSheetId="0">\'جدول الأسبوع\'!$2:$2</definedName></definedNames></workbook>');
 z.file('xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
 z.file('xl/styles.xml',styles);z.file('xl/worksheets/sheet1.xml',sheet);
 progSet(80,'بيحفظ الملف…');const blob=await z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
 const fn='جدول-الأسبوع-'+fmtDateRaw(a)+'.xlsx';saveBlob(blob,fn);progEnd(true,'✔ اتحمّل '+fn);toast('✔ اتحمّل جدول الأسبوع ('+rows.length+' مقايسة)')}
 catch(e){console.error(e);progEnd(false,'⚠ '+(e.message||e))}}
$('wkPrev').onclick=()=>{WK.userSet=true;WK.start.setDate(WK.start.getDate()-7);wkRender()};$('wkNext').onclick=()=>{WK.userSet=true;WK.start.setDate(WK.start.getDate()+7);wkRender()};$('wkModal').addEventListener('click',e=>{if(e.target.id==='wkClose'||e.target.id==='wkModal')WK.userSet=false});

