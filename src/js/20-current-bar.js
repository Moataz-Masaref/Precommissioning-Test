/* ===================== شريط المقايسة الحالية ===================== */
function cbPaint(){const bar=$('curBar');if(!bar)return;const t=$('cbT');
 const lvMode=tab==='lv',f=lvMode&&typeof lvForms!=='undefined'?lvForms.find(z=>z.key===lvSel):null;
 let est='',inReg=false,kind='mv',info={};
 if(lvMode){if(!f){bar.classList.add('hidden');return}const c=lvCur(f),x=f.src||{};est=c.est;info={branch:c.branch||x.branch,station:c.station||x.station,region:x.region,consultant:c.consultant||x.consultant,extra:f.eqType};inReg=!!(est&&lvrFind(est));kind='lv'}
 else{if(!approved){bar.classList.add('hidden');return}const c=cols();est=String(approved[c.estimate]||'').trim();info={branch:approved[c.branch],station:approved[c.station],region:approved[c.region],consultant:approved[c.consultant]};inReg=!!(est&&regFind(est))}
 bar.classList.remove('hidden');heroPaint(t,Object.assign(info,{est,lv:lvMode,tag:tab==='msg'?'💬 الكليشة':tab==='lv'?'🔌 نموذج LV':tab==='forms'?'📋 النماذج':''}));
 $('cbMsg').classList.toggle('hidden',lvMode);$('cbForms').classList.toggle('hidden',lvMode);
 $('cbMsg').classList.toggle('on',tab==='msg');$('cbForms').classList.toggle('on',tab==='forms');
 $('cbReg').textContent=inReg?'📒 افتحها في السجل':'＋ أضفها للسجل';$('cbReg').dataset.kind=kind;$('cbReg').dataset.est=est||''}
$('cbMsg').onclick=()=>setTab('msg');$('cbForms').onclick=()=>setTab('forms');
$('cbChange').onclick=()=>{if(tab==='lv'){const q=$('lvq');const t=document.querySelector('[data-lvt=form]');if(t)t.click();if(q){q.value='';q.focus();q.scrollIntoView({behavior:'smooth',block:'center'})}}else $('change').click()};
$('cbReg').onclick=()=>{const k=$('cbReg').dataset.kind,est=$('cbReg').dataset.est;
 if(k==='lv'){if(est&&lvrFind(est)){setTab('lv');const t=document.querySelector('[data-lvt=reg]');if(t)t.click();lvrOpen(lvrFind(est),'edit')}else $('lvToReg').click();return}
 const rec=est&&regFind(est);if(rec){openEditor(rec,'edit');return}if(approved){const x=xlInfo(approved);ED={mode:'add',rec:Object.assign(blankRec(),x),orig:null};renderEditor();edModal('edcard',true)}};
/* ارتفاع الهيدر (لما يكون ثابت فوق على الموبايل) عشان الشريط يقف تحته */
(function(){const h=document.querySelector('header.top'),set=()=>{const st=getComputedStyle(h).position==='sticky';document.documentElement.style.setProperty('--hdrH',(st?h.offsetHeight:0)+'px')};if(!h)return;set();try{new ResizeObserver(set).observe(h)}catch(e){}addEventListener('resize',set)})();

