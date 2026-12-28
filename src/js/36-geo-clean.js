/* ===================== معالجة الموقع والإحداثيات في ملف المقايسات =====================
   بتشتغل على كل ملف بيتحمّل (الدرايف أو الجهاز، MV وLV). بتعدّل اللي جوه الأداة بس، الملف الأصلي مش بيتلمس */
/* اللينك نفسه بيفتح على النقطة دي بالظبط؟ (مش معكوس ولا أرقامه لازقة) */
function geoLinkOk(l,g){if(geoLink(l)!==g)return false;let u=l;try{u=decodeURIComponent(l.replace(/\+/g,' '))}catch(e){}if(/!3d[\d.]+!4d/.test(u))return true;const m=/(?:=|\/|loc:)\s*(\d{2}(?:\.\d+)?\s*,\s*\d{2}(?:\.\d+)?)/i.exec(u);return !!m&&geoTidy(m[1],g)}
/* النقطة اللي جوه أي لينك خرايط */
function geoLink(l){l=String(l||'').trim();if(!l)return '';if(!/^https?:\/\//i.test(l))return geoOf(l);let u=l;try{u=decodeURIComponent(l.replace(/\+/g,' '))}catch(e){}
 const m=/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/.exec(u);if(m)return geoOf(m[1]+','+m[2]);
 for(const re of [/[?&](?:q|query|destination|daddr|ll|sll|center|cbll|viewpoint)=([^&]*)/i,/\/(?:search|place|dir)\/([^/?@]*)/i,/@(-?\d+(?:\.\d+)?,\s*-?\d+(?:\.\d+)?)/]){const x=re.exec(u),g=x?geoOf(x[1]):'';if(g)return g}return ''}
function geoKm(a,b){const [p,q]=[a,b].map(s=>s.split(',').map(Number)),r=Math.PI/180;return 6371*Math.hypot((p[0]-q[0])*r,(p[1]-q[1])*r*Math.cos((p[0]+q[0])/2*r))}
/* مكتوبة صح أصلاً (العرض الأول وبينهم فاصلة)؟ سيبها بحروفها */
function geoTidy(v,g){const m=/^\s*(\d{2}(?:\.\d+)?)\s*,\s*(\d{2}(?:\.\d+)?)\s*$/.exec(v);return !!m&&Number(m[1])+','+Number(m[2])===g}
/* c={coord,loc,est,branch} أسماء الأعمدة. بترجّع تقرير: fix (اتصلحت) وrev (محتاجة مراجعة) وnone (من غير إحداثيات) */
function geoClean(rows,c){const R={fix:[],rev:[],none:0,n:0};if(!rows||!rows.length||!c||(!c.coord&&!c.loc))return R;
 const P=rows.map(r=>{const rc=String(c.coord?r[c.coord]||'':'').trim(),rl=String(c.loc?r[c.loc]||'':'').trim();return {r,rc,rl,a:geoOf(rc),b:geoLink(rl)}});
 /* نص الملف: لو نقطة أبعد من 150 كم عن باقي المقايسات تبقى غالباً رقم مكتوب غلط */
 const pts=P.map(p=>p.a||p.b).filter(Boolean).map(s=>s.split(',').map(Number)),md=i=>{const s=pts.map(p=>p[i]).sort((x,y)=>x-y);return s[s.length>>1]},mid=pts.length>=8?md(0)+','+md(1):'',far=g=>!!mid&&geoKm(g,mid)>150;
 P.forEach(({r,rc,rl,a,b})=>{const has=!!coClean(rc),hl=!!rl&&!linkBad(rl)&&!/^[0٠\s]*$/.test(rl),who={est:String(r[c.est]||'').trim(),branch:String(c.branch?r[c.branch]||'':'').trim(),raw:rc,link:rl};
  let g=a||b,why='',km=0;if(!g){if(has){R.rev.push(Object.assign(who,{why:'الإحداثيات مكتوبة بشكل مش مفهوم'}))}else if(!hl)R.none++;return}
  R.n++;if(a&&b&&a!==b){km=geoKm(a,b);if(far(a)&&!far(b)){g=b;why='الإحداثيات كانت بعيدة، واتاخدت من اللينك'}}
  const [la,ln]=g.split(','),out=la+', '+ln,sw=a&&g===a&&(()=>{const n=(rc.match(/\d+(?:\.\d+)?/g)||[]).map(Number);return n.length===2&&n[0]>=34&&n[1]<=33})();
  if(c.coord&&!(g===a&&geoTidy(rc,g))){r[c.coord]=out;why=why||(!has?'كانت ناقصة، واتاخدت من اللينك':sw?'كانت معكوسة':a?'اتظبطت كتابتها':'كانت غلط، واتاخدت من اللينك')}
  if(c.loc&&rl&&!geoLinkOk(rl,g)){r[c.loc]='https://www.google.com/maps?q='+g;if(!why&&(linkBad(rl)||b))why=b===g?'اللينك كان معكوس أو مكتوب غلط':'اللينك كان على مكان غلط';else if(!why&&!/^https?:/i.test(rl))why='اللينك كان ناقص'}
  who.g=g;if(far(g)){R.rev.push(Object.assign(who,{why:'المكان بعيد '+Math.round(geoKm(g,mid))+' كم عن باقي المقايسات'}));return}
  if(km>1&&!far(a)&&!far(b)){R.rev.push(Object.assign(who,{why:'الإحداثيات واللينك كانوا على مكانين بينهم '+(km<10?km.toFixed(1):Math.round(km))+' كم. الأداة مشيت على الإحداثيات'}));return}
  if(why)R.fix.push(Object.assign(who,{why}))});
 return R}
var GEO=null;
function geoMv(){const c=cols();return geoClean(dataRows,{coord:c.coord,loc:c.loc,est:c.estimate,branch:c.branch})}
function geoLv(){const f=k=>lvHeaders.find(h=>norm(h)===norm(k));return geoClean(lvRows,{coord:lvCol('coords'),loc:f('الموقع')||f('رابط'),est:lvCol('est'),branch:lvCol('branch')})}
/* لو الخانة مكتوب فيها كلمة زي «الموقع» وتحتها لينك، ناخد اللينك نفسه */
function xlLinks(sh){try{Object.keys(sh).forEach(k=>{const x=sh[k];if(k[0]==='!'||!x||!x.l||!x.l.Target)return;const t=String(x.l.Target),s=String(x.w||x.v||'');if(/^https?:\/\/[^ ]*(google\.|goo\.gl)/i.test(t)&&!/^https?:/i.test(s)&&!geoOf(s)){x.t='s';x.v=x.w=t;delete x.r;delete x.h}})}catch(e){}return sh}
function geoPaint(){const a=$('xlDriveSt');if(!a)return;let e=$('geoSt');if(!e){e=el('div.geo-st');e.id='geoSt';a.after(e)}const R=GEO;e.replaceChildren();e.classList.toggle('hidden',!R||!(R.fix.length+R.rev.length));if(!R||!(R.fix.length+R.rev.length))return;
 e.append(elIc('pin',17),el('span',geoSay(R)),btn('ghost sm','','اعرضها',geoOpen))}
function geoN(n){return nAr(n,'موقع واحد','موقعين','مواقع','موقع')}
function geoSay(R){return [R.fix.length&&'اتصلح '+geoN(R.fix.length)+' في ملف المقايسات',R.rev.length&&geoN(R.rev.length)+' للمراجعة'].filter(Boolean).join('، و')}
function geoDone(R,quiet){GEO=R;geoPaint();if(!quiet&&R.fix.length+R.rev.length)toast(geoSay(R),R.rev.length?'bad':undefined,{label:'اعرضها',fn:geoOpen})}
function geoOpen(){const R=GEO;if(!R)return;const m=el('div.svmodal.v-ask.geo-m'),close=()=>m.remove(),x=btn('ghost','x','',close);x.setAttribute('aria-label','قفل');
 const row=(o,bad)=>{const u=o.g?mapUrl('',o.g):'',d=el('div.geo-r'+(bad?'.bad':''),el('div',el('b',ltr(o.est||'—'),o.branch&&el('small',ltr(o.branch))),el('p',o.why),o.g&&geoTidy(o.raw,o.g)?el('p.geo-x',el('strong',ltr(o.raw))):el('p.geo-x',el('span',ltr(o.raw||'فاضية')),o.g&&el('span','بقت'),o.g&&el('strong',ltr(o.g.replace(',',', '))))));
   if(u){const l=el('a.v-map',elIc('pin',17),'الخريطة');l.href=u;l.target='_blank';l.rel='noopener';d.append(l)}else if(o.est)d.append(btn('ghost','pen','اكتبها',()=>{close();estOpen(o.est,'msg')}));return d};
 const b=el('div.svbox',el('div.geo-h',el('h2','مواقع ملف المقايسات'),x),el('p','التصليح جوه الأداة بس. الملف اللي على الدرايف زي ما هو.'));
 if(R.rev.length)b.append(el('h3','محتاجة مراجعتك ('+R.rev.length+')'),...R.rev.slice(0,150).map(o=>row(o,true)));if(R.fix.length)b.append(el('h3','اتصلحت ('+R.fix.length+')'),...R.fix.slice(0,150).map(o=>row(o)));
 if(R.fix.length>150||R.rev.length>150)b.append(el('p','معروض أول 150 من كل قايمة.'));if(R.none)b.append(el('p.geo-n','غير دول، '+R.none+' صف في الملف من غير إحداثيات خالص (فاضية أو 0).'));
 m.append(b);m.onclick=e=>{if(e.target===m)close()};m.onkeydown=e=>{if(e.key==='Escape')close()};document.body.append(m);x.focus()}
