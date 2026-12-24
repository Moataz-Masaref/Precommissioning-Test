/* ===================== واجهة الموقع (موبايل): خط المسار · السجل · الإدخال ===================== */
/* تنبيه السجل بقى خط مسار واحد: المقايسة واقفة فين وإيه اللي ناقص دلوقتي */
var fuAlert0=regAlertFill;
regAlertFill=function(el){
 fuAlert0(el);if(!el||!approved)return;const est=String(approved[cols().estimate]||'').trim(),rec=regFind(est);if(!rec)return;
 const s=recStatus(rec),o=pipeFor(est);if(s.complete||!o)return;
 fuTrack(el,o,s.untested,s.miss,()=>openEditor(rec,'edit'))};
function fuTrack(el,o,un,miss,open){
 el.className='regalert futrack';el.replaceChildren();
 const line=document.createElement('ol');line.className='fu-line';
 PIPE_ST.forEach(([k,,lb])=>{const li=document.createElement('li');li.className=o.done[k]?'d':o.cur===k?'c':'';if(o.cur===k)li.setAttribute('aria-current','step');li.append(document.createElement('i'),k==='email'?'الإيميل':lb);line.append(li)});
 const now=document.createElement('div');now.className='fu-now';const h=document.createElement('b');h.textContent=o.cur?PIPE_WAIT[o.cur]:'فيه بيانات ناقصة';now.append(h);
 const add=(t,a)=>{if(!a.length)return;const p=document.createElement('p');const q=document.createElement('span');q.textContent=t;p.append(q,a.join('، '));now.append(p)};
 add('معدات لسه ما اتختبرتش: ',un);add('ناقص في السجل: ',miss);
 const b=document.createElement('button');b.type='button';b.textContent='افتحها في السجل';b.onclick=open;el.append(line,now,b)}
/* أيقونات الشريط من نفس عيلة أيقونات التطبيق */
var fuCb0=cbPaint;
cbPaint=function(){fuCb0();const r=$('cbReg');if(!r)return;
 [['cbMsg','msg'],['cbForms','forms'],['cbReg',/افتحها/.test(r.textContent)?'book':'plus'],['cbChange','swap']].forEach(([id,n])=>{const b=$(id),t=b.textContent.replace(/^[^\u0600-\u06FF]+/,'').trim();b.innerHTML=ic(n,19)+'<span>'+t+'</span>';b.title=t;b.setAttribute('aria-label',t)});
 document.body.classList.toggle('has-est',!!approved&&tab!=='lv');fuLv()};
/* LV: نفس خط المسار، وكارت الاختيار بيتطوي لما نموذج يتفتح */
var fuSel=null;
function fuLv(){const f=tab==='lv'?lvForms.find(z=>z.key===lvSel):null,B=document.body.classList;B.toggle('has-lv',!!f);
 if(!f||f.key!==fuSel){fuSel=f?f.key:null;B.remove('lv-pick')}
 let el=$('lvTrack');if(!el){el=document.createElement('div');el.id='lvTrack';$('lvFormPane').prepend(el)}
 const est=f?lvCur(f).est:'',r=est&&lvrFind(est),o=r&&pipeFor(est),s=r&&lvrStatus(r);
 const show=!!(o&&o.regLv&&s&&!s.complete&&(s.un.length||s.miss.length));el.className='hidden';B.toggle('lv-tracked',show);
 if(show)fuTrack(el,o,s.un,s.miss,()=>lvrOpen(r,'edit'))}
var fuCh0=$('cbChange').onclick;$('cbChange').onclick=e=>{if(tab==='lv')document.body.classList.add('lv-pick');fuCh0(e)};
try{cbPaint();paintRegAlert()}catch(e){if(window.logErr)logErr('field-ui: '+e.message)}
