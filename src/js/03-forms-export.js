/* ---------- Step 2: choose forms ---------- */
function units(){return FORMS.flatMap((f,i)=>Array.from({length:quantities[i]||0},(_,j)=>({i,j,f,key:i+':'+j})))}
function renderChoices(){
 const box=$('choices');box.replaceChildren();
 FORMS.forEach((f,i)=>{
  const t=document.createElement('div');t.className='type'+(quantities[i]?' has':'');
  const info=document.createElement('div');info.innerHTML='<strong></strong><small></small>';info.children[0].textContent=AR_NAME[f.name]||f.name;info.children[1].textContent=f.name+' · '+f.fields.length+' خانة إدخال';
  const q=document.createElement('div');q.className='qty';
  const minus=document.createElement('button');minus.textContent='−';minus.setAttribute('aria-label','إنقاص');
  const inp=document.createElement('input');inp.type='number';inp.min=0;inp.max=30;inp.value=quantities[i]||0;inp.setAttribute('aria-label','عدد '+f.name);
  const plus=document.createElement('button');plus.textContent='+';plus.setAttribute('aria-label','زيادة');
  const set=n=>{n=Math.max(0,Math.min(30,Math.floor(Number(n))||0));quantities[i]=n;inp.value=n;t.classList.toggle('has',n>0);afterQty();};
  minus.onclick=()=>set((quantities[i]||0)-1);plus.onclick=()=>set((quantities[i]||0)+1);inp.onchange=()=>set(inp.value);
  q.append(minus,inp,plus);t.append(info,q);box.append(t)});
 afterQty(true);
}
function afterQty(first){
 prefillAll();const arr=units();if(typeof onQtyChange==='function')onQtyChange();
 if(!arr.length){$('s3').classList.add('hidden');$('toggleTypes').classList.add('hidden');selectedKey=null;setStep(2);updateExport();saveDraft();return}
 if(!arr.find(u=>u.key===selectedKey))selectedKey=arr[0].key;
 $('s3').classList.remove('hidden');$('toggleTypes').classList.remove('hidden');setStep(3);renderUnits();renderForm();updateExport();saveDraft();
}

/* ---------- progress ---------- */
function unitProg(u){const st=values[u.key]||{},fs=u.f.fields.filter(a=>!(u.f.wo||[]).includes(a));const n=fs.filter(a=>{const v=String(st[a]??'').trim();return v!==''&&!((u.f.pre||[]).includes(a)&&v===SS_PREFIX)}).length;return [n,fs.length]}
function renderUnits(){
 const box=$('units');box.replaceChildren();
 units().forEach(u=>{
  const b=document.createElement('button');b.className='unit'+(u.key===selectedKey?' on':'');b.dataset.key=u.key;
  const [n,t]=unitProg(u);
  b.innerHTML='<span></span><small><span></span><span></span></small><div class="bar"><i></i></div>';
  b.children[0].textContent=(AR_NAME[u.f.name]||u.f.name)+' — '+(u.j+1);
  b.querySelector('small').children[0].textContent=u.f.name;b.querySelector('small').children[1].textContent=n+'/'+t;
  b.querySelector('i').style.width=(t?n/t*100:0)+'%';
  b.onclick=()=>{selectedKey=u.key;renderUnits();renderForm();$('s3').scrollIntoView({behavior:'smooth',block:'start'})};
  box.append(b)});
}
function refreshProg(){
 const arr=units();document.querySelectorAll('#units .unit').forEach(b=>{const u=arr.find(x=>x.key===b.dataset.key);if(!u)return;const [n,t]=unitProg(u);b.querySelector('small').children[1].textContent=n+'/'+t;b.querySelector('i').style.width=(t?n/t*100:0)+'%'});
 updateExport();
}
function setExportMsg(extra){
 const arr=units();let n=0,t=0;arr.forEach(u=>{const p=unitProg(u);n+=p[0];t+=p[1]});
 $('exportMsg').innerHTML='<b>'+arr.length+'</b> نموذج · تم ملء <b>'+n+'</b> من <b>'+t+'</b> خانة'+(extra?' — '+extra:'');
}
function updateExport(){setExportMsg('');const no=!units().length;['exportBoth','exportXlsx','exportPdf','exportPdfDl','expToggle','svSaveMain'].forEach(i=>$(i).disabled=no);$('exportbar').classList.toggle('none',no)}

/* ---------- Excel-like sheet rendering ---------- */
const BORD={thin:'1px solid',hair:'1px solid',medium:'2px solid',thick:'3px solid',dashed:'1px dashed',dotted:'1px dotted',double:'3px double',mediumDashed:'2px dashed',dashDot:'1px dashed',slantDashDot:'2px dashed',mediumDashDot:'2px dashed',dashDotDot:'1px dotted',mediumDashDotDot:'2px dotted'};
function bcss(v){if(!v)return null;const [s,c]=v.split('|');return (BORD[s]||'1px solid')+' #'+c}
const HMAP={left:'left',right:'right',center:'center',centerContinuous:'center',justify:'justify',general:'left',fill:'left'};
const VMAP={center:'middle',top:'top',bottom:'bottom',justify:'middle',distributed:'middle'};
function colPx(w){return w===0?0:Math.round(w*7+5)}
function rowPx(h){return Math.max(0,Math.round(h*96/72))}
function buildSheet(u,static){
 const L=LAYOUT[u.f.name],store=values[u.key]||(values[u.key]={});
 const fields=new Set(u.f.fields);const fmap={};Object.entries(u.f.footer).forEach(([k,a])=>fmap[a]=k);
 const wrap=document.createElement('div');wrap.className='sheet';wrap.style.position='relative';wrap.style.overflow='hidden';
 const tbl=document.createElement('table');
 const cg=document.createElement('colgroup');let tw=0,th=0;
 L.cols.forEach(w=>{const c=document.createElement('col');const px=colPx(w);c.style.width=px+'px';tw+=px;cg.append(c)});
 tbl.append(cg);tbl.style.width=tw+'px';
 const order=[];
 L.rows.forEach(r=>{
  const tr=document.createElement('tr');const hp=rowPx(r.h);tr.style.height=hp+'px';th+=hp;
  r.c.forEach(c=>{
   const td=document.createElement('td');
   if(c.rs)td.rowSpan=c.rs;if(c.cs)td.colSpan=c.cs;
   let s='';
   if(c.bg)s+='background:#'+c.bg+';';
   if(c.fc)s+='color:#'+c.fc+';';
   if(c.b)s+='font-weight:700;';if(c.i)s+='font-style:italic;';
   if(c.sz)s+='font-size:'+Math.round(c.sz*96/72*10)/10+'px;';
   if(c.fn)s+='font-family:"'+c.fn+'",Arial,sans-serif;';
   s+='text-align:'+(HMAP[c.h]||'left')+';vertical-align:'+(VMAP[c.va]||'bottom')+';';
   s+='white-space:'+(c.wr?'pre-wrap':'pre')+';';
   const bl=bcss(c.bl),br=bcss(c.br),bt=bcss(c.bt),bb=bcss(c.bb);
   if(bl)s+='border-left:'+bl+';';if(br)s+='border-right:'+br+';';if(bt)s+='border-top:'+bt+';';if(bb)s+='border-bottom:'+bb+';';
   td.style.cssText=s;
   if(fields.has(c.a)){
    if(static){
     td.style.color='#0a3a8a';td.style.fontWeight='700';td.style.textAlign=HMAP[c.h]||'center';td.style.verticalAlign='middle';
     td.textContent=store[c.a]??'';
    }else{
     td.className='f';td.title=(FIELD_LABELS[u.f.name]||{})[c.a]||c.a;
     const inp=document.createElement('input');inp.type='text';inp.value=store[c.a]??'';inp.dataset.a=c.a;
     inp.style.textAlign=HMAP[c.h]||'center';inp.setAttribute('aria-label',td.title);inp.autocomplete='off';acHook(inp,'m|'+u.f.name+'|'+c.a,(FIELD_LABELS[u.f.name]||{})[c.a]);
     inp.addEventListener('input',()=>{store[c.a]=inp.value;if((u.f.grp||{})[c.a])syncGroup(u,u.f.grp[c.a],inp.value);refreshProg();saveDraft()});
     if((u.f.pre||[]).includes(c.a)){
      const P=SS_PREFIX;if(!inp.value.startsWith(P))inp.value=P+inp.value;store[c.a]=inp.value;
      inp.addEventListener('keydown',e=>{const s=inp.selectionStart,en=inp.selectionEnd;if((e.key==='Backspace'&&en<=P.length)||(e.key==='Delete'&&s<P.length))e.preventDefault()});
      inp.addEventListener('input',()=>{let v=inp.value;if(!v.startsWith(P)){let k=0;while(k<P.length&&k<v.length&&v[k]===P[k])k++;v=P+v.slice(k);inp.value=v;store[c.a]=v;refreshProg();saveDraft()}});
      inp.addEventListener('focus',()=>setTimeout(()=>{if(inp.selectionStart<P.length&&inp.selectionStart===inp.selectionEnd)inp.setSelectionRange(inp.value.length,inp.value.length)},0));
     }
     order.push(inp);td.append(inp);
    }
   }else if(fmap[c.a]&&approved){
    const val=store[c.a]??(approved[cols()[fmap[c.a]]]||'');
    if(static)td.textContent=val;
    else{
     td.className='fa';td.title=FOOT_LBL[fmap[c.a]]+' (قابل للتعديل لهذا النموذج فقط)';
     const inp=document.createElement('input');inp.type='text';inp.value=val;inp.dataset.a=c.a;inp.style.textAlign=HMAP[c.h]||'center';inp.autocomplete='off';inp.setAttribute('aria-label',td.title);
     inp.addEventListener('input',()=>{store[c.a]=inp.value;saveDraft()});
     order.push(inp);td.append(inp);
    }
   }
   else td.textContent=c.v||'';
   tr.append(td)});
  tbl.append(tr)});
 order.forEach((inp,k)=>inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const n=order[e.shiftKey?k-1:k+1];if(n){n.focus();n.select();n.scrollIntoView({block:'center',inline:'center',behavior:'smooth'})}}}));
 wrap.append(tbl);wrap.style.width=tw+'px';wrap.style.height=th+'px';wrap._tbl=tbl;
 wrap._ims=[];(L.imgs||[]).forEach(m=>{
  if(m.cb){const d=document.createElement('div');d.style.cssText='position:absolute;pointer-events:none;box-sizing:border-box;width:13px;height:13px;border:1px solid #444;background:#fff;left:'+(m.l+(m.dx||0)+1)+'px;font:700 12px/11px Arial;text-align:center;color:#000;';if(m.chk)d.textContent='✔';wrap.append(d);wrap._ims.push({el:d,m});return}
  const im=document.createElement('img');im.src=IMGS[m.i];im.style.cssText='position:absolute;pointer-events:none;left:'+m.l+'px;top:'+m.t+'px;width:'+m.w+'px;height:'+m.h+'px;';wrap.append(im);wrap._ims.push({el:im,m})});
 return {wrap,w:tw,h:th};
}
function placeImgs(s){const tb=s.wrap._tbl,rows=tb.rows;const top=i=>i<0?0:(i<rows.length?rows[i].offsetTop:tb.offsetHeight+(i-rows.length)*20);
 (s.wrap._ims||[]).forEach(({el,m})=>{const a=top(m.r0)+m.o0,b=top(m.r1)+m.o1;if(m.cb){el.style.top=Math.round((a+b)/2-6.5)+'px';return}el.style.top=a+'px';el.style.height=Math.max(1,b-a)+'px'})}
function fitWrap(s){const tb=s.wrap._tbl;placeImgs(s);s.w=Math.ceil(tb.getBoundingClientRect().width)+2;s.h=Math.ceil(tb.getBoundingClientRect().height)+2;s.wrap.style.width=s.w+'px';s.wrap.style.height=s.h+'px'}
function pageBox(f){const L=f.land;return {pw:L?1123:794,ph:L?794:1123,cw:L?1063:734,ch:L?734:1063}}
function renderSheet(u){
 const paper=$('paper'),pb=pageBox(u.f);
 paper.replaceChildren();paper.style.zoom=1;paper.style.width=pb.pw+'px';paper.style.height=pb.ph+'px';
 const s=buildSheet(u,false),box=document.createElement('div');box.append(s.wrap);paper.append(box);
 fitWrap(s);
 const z=Math.min(pb.cw/s.w,pb.ch/s.h);box.style.zoom=z;box.style.width=s.w+'px';box.style.marginLeft=Math.max(0,(pb.cw/z-s.w)/2)+'px';
 paper.dataset.w=pb.pw;
 applyZoom();mainListBuild();needPaint();
}
function syncGroup(src,g,v){units().forEach(o=>{if(o.key===src.key)return;const st=values[o.key]||(values[o.key]={});Object.entries(o.f.grp||{}).forEach(([a,gg])=>{if(gg===g)st[a]=v})})}
/* Functional Location: البادئة الثابتة ورقم المحطة 6 أرقام، زي 4100-KKS-000152 */
function flOf(station){const m=/^(?:S\s*\/?\s*S[\s\-]*)?(\d{3,6})$/i.exec(String(station??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim());return m&&+m[1]?SS_PREFIX+m[1].padStart(6,'0'):''}
function ensureDefaults(u){const st=values[u.key]||(values[u.key]={});const est=approved?approved[cols().estimate]:'';(u.f.wo||[]).forEach(a=>{if(st[a]===undefined&&est)st[a]=est});
 if(approved)Object.entries(u.f.footer).forEach(([k,a])=>{if(st[a]===undefined)st[a]=approved[cols()[k]]||''});
 (u.f.pre||[]).forEach(a=>{const v=String(st[a]??'').trim();if(!v||v===SS_PREFIX)st[a]=(approved&&flOf(approved[cols().station]))||SS_PREFIX;else if(!v.startsWith(SS_PREFIX))st[a]=SS_PREFIX+v});
 const crd=approved?(approved[cols().coord]||''):'';(u.f.co||[]).forEach(a=>{if(st[a]===undefined&&crd)st[a]=crd});
 Object.entries(u.f.grp||{}).forEach(([a,g])=>{if(st[a]!==undefined)return;for(const o of units()){if(o.key===u.key)continue;for(const [b,gg] of Object.entries(o.f.grp||{})){const v=(values[o.key]||{})[b];if(gg===g&&v){st[a]=v;return}}}})}
function prefillAll(){units().forEach(ensureDefaults)}
function renderForm(){
 const u=units().find(x=>x.key===selectedKey);if(!u)return;ensureDefaults(u);
 $('curTitle').textContent=(AR_NAME[u.f.name]||u.f.name)+' — الوحدة '+(u.j+1);
 $('curSub').textContent=u.f.name;
 const ab=$('autobar'),c=cols();ab.replaceChildren();
 const l=document.createElement('span');l.className='lbl';l.textContent='من المقايسة (تلقائي):';ab.append(l);
 if(u.f.wo&&u.f.wo.length){const s=document.createElement('span');s.className='chip';const b=document.createElement('b');b.textContent='Work order (Main / Testing)';s.append(b,approved[c.estimate]||'—');ab.append(s)}
 if((u.f.co||[]).length&&c.coord){const s=document.createElement('span');s.className='chip';const b=document.createElement('b');b.textContent='الإحداثيات';s.append(b,approved[c.coord]||'—');ab.append(s)}
 Object.keys(u.f.footer).forEach(k=>{const s=document.createElement('span');s.className='chip';const b=document.createElement('b');b.textContent=FOOT_LBL[k];s.append(b,approved[c[k]]||'—');ab.append(s)});
 $('copyPrev').disabled=!units().some(x=>x.i===u.i&&x.j<u.j);
 renderSheet(u);
}
function applyZoom(){
 const p=$('paper');if(!p.firstChild)return;
 const w=+p.dataset.w,avail=$('paperwrap').clientWidth-(window.innerWidth<900?20:44);
 if(fitMode)zoom=Math.max(.35,Math.min(1.5,avail/w));
 p.style.zoom=zoom;$('zVal').textContent=Math.round(zoom*100)+'%';
}
$('zIn').onclick=()=>{fitMode=false;zoom=Math.min(2,zoom+.1);applyZoom()};
$('zOut').onclick=()=>{fitMode=false;zoom=Math.max(.3,zoom-.1);applyZoom()};
$('zFit').onclick=()=>{fitMode=true;applyZoom()};
window.addEventListener('resize',()=>{if(fitMode)applyZoom()});
$('copyPrev').onclick=()=>{
 const arr=units(),u=arr.find(x=>x.key===selectedKey);const prev=arr.filter(x=>x.i===u.i&&x.j<u.j).pop();if(!prev)return;
 values[u.key]=Object.assign({},values[prev.key]||{});renderUnits();renderForm();refreshProg();saveDraft();
};
$('clearUnit').onclick=()=>{if(!confirm('مسح كل الخانات المدخلة في هذا النموذج؟'))return;values[selectedKey]={};renderUnits();renderForm();refreshProg();saveDraft()};

/* ---------- Export (Excel keeps the original workbook; PDF is rendered from the same layout) ---------- */
function b64bytes(s){const bin=atob(s),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return bytes}
function xmlParse(s){return new DOMParser().parseFromString(s,'application/xml')}
function xmlString(doc){return new XMLSerializer().serializeToString(doc)}
const NS='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
function setCell(doc,address,value){
 const cell=Array.from(doc.getElementsByTagNameNS(NS,'c')).find(x=>x.getAttribute('r')===address);
 if(!cell)throw Error('الخلية '+address+' غير موجودة في النموذج');
 for(const el of Array.from(cell.children)){if(['v','is','f'].includes(el.localName))cell.removeChild(el)}
 cell.removeAttribute('t');
 if(value===undefined||value===null||String(value).trim()==='')return; /* empty = blank cell, never 0 */
 cell.setAttribute('t','inlineStr');
 const is=doc.createElementNS(NS,'is'),t=doc.createElementNS(NS,'t');t.textContent=String(value);t.setAttribute('xml:space','preserve');is.append(t);cell.append(is);
}
function safe(s){return String(s||'').replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').trim()}
function msg(t){$('exportMsg').textContent=t}
function baseName(){const c=cols();return safe(approved[c.branch]||'بدون-كود')+'-'+safe(approved[c.estimate]||'بدون-مقايسة')+'-Equip. Test'}
function saveBlob(blob,name){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)}

/* X اختياري: بيانات مقايسة تانية غير المفتوحة قدامك {h,row,v} */
async function makeXlsx(arr,X){
 const vals=X?X.v:values,app=X?X.row:approved;
 await libs;if(typeof JSZip==='undefined')throw Error('مكتبة تصدير Excel غير متاحة؛ يلزم إنترنت');
 const c=X?colsFor(X.h):cols(),zip=await JSZip.loadAsync(await getTpl('main')),parser=xmlParse;
 const workbook=parser(await zip.file('xl/workbook.xml').async('string'));
 const rels=parser(await zip.file('xl/_rels/workbook.xml.rels').async('string'));
 const types=parser(await zip.file('[Content_Types].xml').async('string'));
 const rns='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
 const pns='http://schemas.openxmlformats.org/package/2006/relationships';
 const tns='http://schemas.openxmlformats.org/package/2006/content-types';
 const sheets=[...workbook.getElementsByTagNameNS(NS,'sheet')],sheetsNode=sheets[0].parentNode;
 let nextSheet=Math.max(...Object.keys(zip.files).map(x=>/^xl\/worksheets\/sheet(\d+)\.xml$/.exec(x)?.[1]||0).map(Number))+1;
 let nextId=Math.max(...sheets.map(x=>Number(x.getAttribute('sheetId'))||0))+1;
 let nextRid=Math.max(...[...rels.getElementsByTagNameNS(pns,'Relationship')].map(x=>Number((x.getAttribute('Id')||'').replace('rId',''))||0))+1;
 for(let i=0;i<FORMS.length;i++){const original=sheets.find(x=>x.getAttribute('name')===FORMS[i].name)||sheets[i];if(original)original.setAttribute('state','hidden');}
 for(const u of arr){
  const f=u.f,basePath='xl/worksheets/sheet'+f.index+'.xml';
  const doc=parser(await zip.file(basePath).async('string'));
  for(const a of f.fields)setCell(doc,a,vals[u.key]?.[a]);
  for(const [k,a] of Object.entries(f.footer))setCell(doc,a,vals[u.key]?.[a]??(app[c[k]]||''));
  const ps=doc.getElementsByTagNameNS(NS,'pageSetup')[0];
  if(ps){ps.removeAttributeNS(rns,'id');ps.setAttribute('fitToWidth','1');ps.setAttribute('fitToHeight','1');ps.setAttribute('paperSize','9');ps.setAttribute('copies','1')}
  const newPath='xl/worksheets/sheet'+nextSheet+'.xml';zip.file(newPath,xmlString(doc));
  const baseRel='xl/worksheets/_rels/sheet'+f.index+'.xml.rels';
  if(zip.file(baseRel)){
   const relDoc=parser(await zip.file(baseRel).async('string'));
   for(const r of Array.from(relDoc.getElementsByTagNameNS(pns,'Relationship'))){
    if(r.getAttribute('TargetMode')==='External')continue;
    if(/printerSettings/.test(r.getAttribute('Target'))){r.parentNode.removeChild(r);continue}
    const abs='xl/'+r.getAttribute('Target').replace(/^\.\.\//,''),m=/^(.*\/)([A-Za-z]+)(\d+)\.(\w+)$/.exec(abs);
    if(!m||!['drawing','vmlDrawing','ctrlProp','printerSettings'].includes(m[2])||!zip.file(abs))continue;
    let mx=0;for(const k of Object.keys(zip.files)){const mm=new RegExp('/'+m[2]+'(\\d+)\\.\\w+$').exec(k);if(mm)mx=Math.max(mx,+mm[1])}
    const newAbs=m[1]+m[2]+(mx+1)+'.'+m[4];
    zip.file(newAbs,await zip.file(abs).async('uint8array'));
    const pr=m[1]+'_rels/'+m[2]+m[3]+'.'+m[4]+'.rels';
    if(zip.file(pr))zip.file(m[1]+'_rels/'+m[2]+(mx+1)+'.'+m[4]+'.rels',await zip.file(pr).async('uint8array'));
    const ov=Array.from(types.getElementsByTagNameNS(tns,'Override')).find(o=>o.getAttribute('PartName')==='/'+abs);
    if(ov){const o2=types.createElementNS(tns,'Override');o2.setAttribute('PartName','/'+newAbs);o2.setAttribute('ContentType',ov.getAttribute('ContentType'));types.documentElement.append(o2)}
    r.setAttribute('Target','../'+newAbs.replace(/^xl\//,''));
   }
   zip.file('xl/worksheets/_rels/sheet'+nextSheet+'.xml.rels',xmlString(relDoc));
  }
  const newName=(f.name+' '+(u.j+1)).slice(0,31);
  const sIdx=sheetsNode.children.length;
  let dn=workbook.getElementsByTagNameNS(NS,'definedNames')[0];if(!dn){dn=workbook.createElementNS(NS,'definedNames');sheetsNode.after(dn)}
  const dnode=workbook.createElementNS(NS,'definedName');dnode.setAttribute('name','_xlnm.Print_Area');dnode.setAttribute('localSheetId',String(sIdx));dnode.textContent="'"+newName+"'!"+f.pa;dn.append(dnode);
  const sh=workbook.createElementNS(NS,'sheet');sh.setAttribute('name',newName);sh.setAttribute('sheetId',String(nextId++));sh.setAttributeNS(rns,'r:id','rId'+nextRid);sheetsNode.append(sh);
  const rel=rels.createElementNS(pns,'Relationship');rel.setAttribute('Id','rId'+nextRid++);rel.setAttribute('Type',rns+'/worksheet');rel.setAttribute('Target','worksheets/sheet'+nextSheet+'.xml');rels.documentElement.append(rel);
  const over=types.createElementNS(tns,'Override');over.setAttribute('PartName','/'+newPath);over.setAttribute('ContentType','application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml');types.documentElement.append(over);
  nextSheet++;
 }
 const views=workbook.getElementsByTagNameNS(NS,'workbookView');if(views.length)views[0].setAttribute('activeTab',String(sheets.length));
 zip.file('xl/workbook.xml',xmlString(workbook));zip.file('xl/_rels/workbook.xml.rels',xmlString(rels));zip.file('[Content_Types].xml',xmlString(types));
 await fixVmlIds(zip);return zip.generateAsync({type:'blob',compression:'DEFLATE'});
}

let photos=[];
function phUpdate(){const t=photos.length?photos.length+' صورة ('+Math.ceil(photos.length/4)+' صفحة)':'بدون صور';['phCnt','lvPhCnt'].forEach(i=>{const e=$(i);if(e)e.textContent=t});['phClr','lvPhClr'].forEach(i=>{const e=$(i);if(e)e.hidden=!photos.length});const tb=$('lvThumbs');if(tb){tb.replaceChildren();photos.forEach((u,i)=>{const d=document.createElement('div');d.className='th';const im=new Image();im.src=u;const x=document.createElement('button');x.type='button';x.textContent='✕';x.title='شيل الصورة دي';x.onclick=()=>{photos.splice(i,1);phUpdate()};d.append(im,x);tb.append(d)})}}
function phPages(root,land){for(let i=0;i<photos.length;i+=4){const pg=document.createElement('div');pg.className='ppage'+(land?' land':'');const g=document.createElement('div');g.className='pgrid'+(land?' land':'');photos.slice(i,i+4).forEach(d=>{const c=document.createElement('div');c.className='ph';const im=new Image();im.src=d;c.append(im);g.append(c)});pg.append(g);root.append(pg)}}
function phShrink(file){return new Promise(res=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.85))};im.onerror=()=>{URL.revokeObjectURL(u);res(null)};im.src=u})}
$('lvCam').onchange=$('lvPhIn').onchange=async e=>{let ok=0,bad=0;for(const f of [...e.target.files]){const d=await phShrink(f);if(d){photos.push(d);ok++}else bad++}e.target.value='';phUpdate();if(ok&&typeof toast==='function')toast('🖼 اتضافت '+ok+' صورة');if(bad&&typeof toast==='function')toast('⚠ '+bad+' صورة ما اتفتحتش (ممكن تكون HEIC) — غيّر صيغة الكاميرا لـ JPG','bad')};
$('lvPhClr').onclick=()=>{photos=[];phUpdate()};
async function printPdf(arr){
 const old=$('printRoot');if(old)old.remove();
 const root=document.createElement('div');root.id='printRoot';
 const pages=arr.map(u=>{const pg=document.createElement('div');pg.className='ppage'+(u.f.land?' land':'');const s=buildSheet(u,true);pg.append(s.wrap);root.append(pg);return {pg,s}});
 document.body.append(root);
 pages.forEach(({pg,s},k)=>{const pb=pageBox(arr[k].f);fitWrap(s);pg.style.width=s.w+'px';pg.style.zoom=Math.min(pb.cw/s.w,pb.ch/s.h)});
 await Promise.all([...root.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):0));
 window.addEventListener('afterprint',()=>{const r=$('printRoot');if(r)r.remove()},{once:true});
 await new Promise(r=>setTimeout(r,150));
 window.print();
}
async function runExport(wantX,wantP){
 const arr=units();if(!arr.length){msg('حدد كمية نموذج واحد على الأقل');return}if(!approved){msg('اعتمد سجل المقايسة أولًا');return}
 prefillAll();if(!(await reviewOk(mainIssues())))return;
 const btns=['exportBoth','exportXlsx','exportPdf','exportPdfDl'].map($),sv=await svAuto('main');btns.forEach(b=>b.disabled=true);
 try{
  const base=baseName(),done=[];let fx=null;
  progStart(wantX&&wantP?'تصدير Excel + PDF':wantX?'تصدير Excel':'تجهيز PDF');
  if(wantX){msg('جارٍ إنشاء ملف Excel مع الحفاظ على التنسيق الأصلي…');progSet(20,'بيجهّز ملف Excel ('+arr.length+' نموذج)…');fx=await fdOut(await makeXlsx(arr),base+'.xlsx',fdCur(),{q:quantities});done.push('Excel');progSet(wantP?65:95,fx?'✔ Excel اتحفظ في فولدر '+fx.folder:'✔ ملف Excel اتحمّل')}
  if(wantP){msg('افتح نافذة الطباعة واختار الوجهة Save as PDF (حفظ كـ PDF)');progSet(80,'بيجهّز صفحات الـ PDF…');await printPdf(arr);done.push('PDF')}
  progEnd(true,'✔ جاهز: '+done.join(' + '));pipeFormsMV();
  setStep(4);msg('✔ تم '+done.join(' + ')+' ('+arr.length+' نموذج).'+(wantP&&photos.length?' + '+photos.length+' صورة':'')+(fx?' الإكسيل في فولدر '+fx.folder+'.':'')+(wantP?' في نافذة الطباعة اختار الوجهة «Save as PDF» عشان تحفظ الـ PDF.':'')+sv);
 }catch(err){console.error(err);msg('تعذر التصدير: '+err.message);progEnd(false,'⚠ '+err.message)}
 finally{btns.forEach(b=>b.disabled=!units().length)}
}
$('exportBoth').onclick=()=>runExport(true,true);
$('exportXlsx').onclick=()=>runExport(true,false);
$('exportPdf').onclick=()=>runExport(false,true);
/* تحميل PDF مباشر لنماذج MV (كل نموذج بصفحته بالطول أو بالعرض زي الإكسيل) */
async function mvDownloadPdf(){
 const arr=units();if(!arr.length){msg('حدد كمية نموذج واحد على الأقل');return}if(!approved){msg('اعتمد سجل المقايسة أولًا');return}
 prefillAll();if(!(await reviewOk(mainIssues())))return;
 const btns=['exportBoth','exportXlsx','exportPdf','exportPdfDl'].map($),sv=await svAuto('main');btns.forEach(b=>{if(b)b.disabled=true});
 const host=document.createElement('div');host.style.cssText='position:fixed;left:-30000px;top:0;background:#fff;direction:ltr;font-family:Cairo,Tahoma,Arial,sans-serif';host.dir='ltr';document.body.append(host);
 const name=baseName()+'.pdf';progStart('تحميل PDF');
 try{const pages=[];
  for(let i=0;i<arr.length;i++){const u=arr[i];progSet(5+85*i/arr.length,'بيجهّز النموذج '+(i+1)+' من '+arr.length+'…');
   host.replaceChildren();const s=buildSheet(u,true);host.append(s.wrap);fitWrap(s);
   await Promise.all([...host.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):0));
   const cv=await domToCanvas(s.wrap,2),PW=u.f.land?842:595,PH=u.f.land?595:842,M=20,k=Math.min((PW-2*M)/cv.width,(PH-2*M)/cv.height),fw=cv.width*k,fh=cv.height*k;
   pages.push({w:PW,h:PH,ops:[{img:{bytes:dataUrlBytes(cv.toDataURL('image/jpeg',0.88)),iw:cv.width,ih:cv.height},x:(PW-fw)/2,y:PH-M-fh,w:fw,h:fh}]});cv.width=cv.height=1}
  const fx=await fdOut(buildPdf(pages),name,fdCur(),{q:quantities}),ms=fx?'✔ اتحفظ '+fx.file+' في فولدر '+fx.folder:'✔ اتحمّل '+name;progEnd(true,ms);pipeFormsMV();if(!fx)toast(ms);setStep(4);msg(ms+' ('+pages.length+' صفحة).'+sv)}
 catch(e){console.error(e);progEnd(false,'⚠ تعذر عمل PDF');msg('⚠ تعذر عمل PDF مباشر: '+(e.message||e)+' — استخدم «PDF بالطباعة»')}
 finally{host.remove();btns.forEach(b=>{if(b)b.disabled=!units().length})}}
$('exportPdfDl').onclick=mvDownloadPdf;

