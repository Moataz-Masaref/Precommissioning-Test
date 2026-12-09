/* ===================== قوالب وصف الفحص ===================== */
var DTPL_K='secpc:desctpl',DTPL_DEF=['فحص محول وRMU وكابلات جهد متوسط','فحص محول وكابلات جهد متوسط','فحص RMU وكابلات جهد متوسط','فحص كابلات جهد متوسط','فحص محول','فحص لوحة توزيع جهد منخفض'];
/* القوالب بتتحفظ في الشيت (cfg|desctpl) فتظهر على كل الأجهزة، ونسخة على الجهاز للشغل من غير نت */
var DTPL_SV='cfg|desctpl';
function dtplEntry(){let a=SVL[DTPL_SV],b=null;try{b=(svRemote||[]).find(x=>x.key===DTPL_SV)||null}catch(e){}if(a&&b)return (a.ts||0)>=(b.ts||0)?a:b;return a||b}
function dtplLocal(){try{const a=JSON.parse(localStorage.getItem(DTPL_K)||'null');if(Array.isArray(a))return a}catch(e){}return null}
function dtplGet(){const e=dtplEntry();if(e){try{const a=JSON.parse(e.label||'null');if(Array.isArray(a))return a}catch(x){}}return dtplLocal()||DTPL_DEF.slice()}
function dtplSet(a){try{localStorage.setItem(DTPL_K,JSON.stringify(a))}catch(e){}svPut({key:DTPL_SV,kind:'cfg',est:'',branch:'',station:'',label:JSON.stringify(a)},a);dtplPaintAll()}
/* أول مزامنة: لو فيه قوالب معمولة على الجهاز ده ومفيش في الشيت، ارفعها */
function dtplMigrate(){if(dtplEntry())return;const l=dtplLocal();if(l)svPut({key:DTPL_SV,kind:'cfg',est:'',branch:'',station:'',label:JSON.stringify(l)},l)}
function dtplPaintAll(){document.querySelectorAll('.dtpl').forEach(d=>d._paint&&d._paint());const dl=$('dtplList');if(dl){dl.replaceChildren();dtplGet().forEach(t=>{const o=document.createElement('option');o.value=t;dl.append(o)})}}
/* صف القوالب تحت خانة الوصف: دوسة تحط القالب، ✕ تمسحه، ⭐ تحفظ الوصف المكتوب كقالب */
function dtplRow(inp){const d=document.createElement('div');d.className='dtpl';
 const put=t=>{inp.value=t;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.focus()};
 d._paint=()=>{d.replaceChildren();const L=dtplGet();
  L.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='dt';b.title='حطّ الوصف ده';b.append(t);const x=document.createElement('i');x.textContent='✕';x.title='امسح القالب';
   x.onclick=e=>{e.stopPropagation();const a=dtplGet();const j=a.indexOf(t);if(j<0)return;a.splice(j,1);dtplSet(a);toast('اتمسح القالب','ok',{label:'↶ تراجع',fn:()=>{const z=dtplGet();z.splice(Math.min(j,z.length),0,t);dtplSet(z)}})};
   b.append(x);b.onclick=()=>put(t);d.append(b)});
  const ad=document.createElement('button');ad.type='button';ad.className='dt add';ad.textContent='⭐ احفظ الوصف المكتوب كقالب';
  ad.onclick=()=>{const v=String(inp.value||'').trim();if(!v){toast('اكتب الوصف الأول','bad');inp.focus();return}const a=dtplGet();if(a.includes(v)){toast('القالب ده موجود');return}a.unshift(v);dtplSet(a);toast('⭐ اتحفظ كقالب')};d.append(ad)};
 d._paint();return d}
(function(){const dl=document.createElement('datalist');dl.id='dtplList';document.body.append(dl);dtplPaintAll()})();

