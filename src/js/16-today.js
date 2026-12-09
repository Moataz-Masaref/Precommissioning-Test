/* ===================== صفحة النهارده ===================== */
const AR_DAYS=['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'];
function tdDayLbl(iso){const d=new Date(iso+'T00:00');return AR_DAYS[d.getDay()]+' '+fmtDate(iso)}
function tdNextWork(){const d=new Date();d.setDate(d.getDate()+1);if(d.getDay()===5)d.setDate(d.getDate()+1);return ymd(d)}   /* بكرة (ولو جمعة يبقى السبت) */
function tdRecOpen(est,kind){const m=LOG[est],l=LVREG[est];if(!splitOn())$('tdModal').classList.add('hidden');
 if(kind!=='lv'&&m){setTab('log');openEditor(m,'edit')}else if(l){setTab('lv');const t=document.querySelector('[data-lvt=reg]');if(t)t.click();lvrOpen(l,'edit')}else if(m){setTab('log');openEditor(m,'edit')}
 else{$('gsBtn').click();$('gsQ').value=est;$('gsQ').dispatchEvent(new Event('input'))}}
function tdRow(o){const r=document.createElement('div');r.className='tdrow';
 const tm=document.createElement('div');tm.className='tm';tm.textContent=o.tm||'';const tx=document.createElement('div');tx.className='tx';const b=document.createElement('b');b.textContent=o.title;const sm=document.createElement('small');sm.textContent=o.sub||'';tx.append(b,sm);
 if(o.tm!=null)r.append(tm);r.append(tx);if(o.est){const pn=pinEl(o.est);if(pn)r.append(pn)}(o.tags||[]).forEach(([t,c])=>{const g=document.createElement('span');g.className='tg '+(c||'');g.textContent=t;r.append(g)});r.onclick=o.go;return r}
function tdSec(box,ic,title,n){const d=document.createElement('div');d.className='tdsec';const h=document.createElement('h3');h.textContent=ic+' '+title;if(n!=null){const c=document.createElement('span');c.className='n';c.textContent=n;h.append(c)}d.append(h);box.append(d);return d}
function tdEmpty(sec,t){const e=document.createElement('div');e.className='tdempty';e.textContent=t;sec.append(e)}
function tdMissMV(l){const s=recStatus(l);return s.untested.map(e=>e+' لم يُختبر').concat(OKF.filter(([k])=>l[k]!=='OK').map(x=>x[1]))}
function tdAgeDays(d){if(!d)return null;const t=new Date(String(d).slice(0,10)+'T00:00');if(isNaN(t))return null;return Math.floor((Date.now()-t)/86400000)}
function tdRender(){const box=$('tdBody');box.replaceChildren();const today=ymd(new Date()),nxt=tdNextWork();
 $('tdDate').textContent=tdDayLbl(today);
 /* 1) الفحوصات */
 const items=wkItems().sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));
 [[today,'🗓','فحوصات النهارده'],[nxt,'⏭','فحوصات '+(new Date(nxt+'T00:00').getDay()===6&&new Date().getDay()===4?'السبت':'بكرة')+' ('+tdDayLbl(nxt)+')']].forEach(([d,ic,t])=>{
  const L=items.filter(x=>x.date===d),sec=tdSec(box,ic,t,L.length);
  if(!L.length){tdEmpty(sec,'مفيش فحوصات متسجلة'+(SYNC_URL?'':' على الجهاز ده'));return}
  L.forEach(x=>{const inReg=!!(LOG[x.est]||LVREG[x.est]);sec.append(tdRow({est:x.est,tm:x.time||'—',title:'المقايسة '+x.est,sub:[x.branch,x.station&&'محطة '+x.station,x.consultant,x.desc].filter(Boolean).join(' · '),
   tags:inReg?[]:[['مش في السجل','w']],go:()=>tdRecOpen(x.est)}))})});
 /* ملخص */
 const tl=items.filter(x=>x.date===today).length,tn=items.filter(x=>x.date===nxt).length;$('tdSum').textContent=(tl?tl+' فحص النهارده':'مفيش فحوصات النهارده')+' · '+(tn?tn+' بكرة':'مفيش بكرة')}
