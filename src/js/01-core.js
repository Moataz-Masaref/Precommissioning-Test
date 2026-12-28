
const LAYOUT=DATA.layout,IMGS=DATA.imgs;
/* ================= فهرس الكود =================
  1. Step 1: data file
  2. التخزين: localStorage للصغير، IndexedDB للبيانات الكبيرة
  3. draft persistence
  4. Step 2: choose forms
  5. progress
  6. Excel-like sheet rendering
  7. Export (Excel keeps the original workbook; PDF is rendered from the same layout)
  8. Tab 2: consultant WhatsApp message
  9. Tab 3: assets register (table + editor)
 10. editor
 11. search + table
 12. cross-device sync via Google Apps Script (optional)
 13. تعارض: نفس المقايسة اتعدلت من جهازين
 14. تنبيه: المقايسة دي موجودة في سجل الأصول؟
 15. تبويب LV (مستقل عن باقي الأداة)
 16. سجل اختبارات LV (متزامن مع شيت «سجل LV»)
 17. النماذج المحفوظة (منفصلة عن السجلات — متزامنة مع شيت «النماذج المحفوظة»)
 18. مقايسة MV يدوي (من غير ملف)
 19. واجهة v44: أيقونات + رسائل منبثقة + نوافذ التعديل + كروت + شريط سفلي
 20. رسائل منبثقة
 21. نوافذ إضافة/تعديل المقايسة
 22. كروت السجل على الموبايل
 23. تحميل السجل (شكل رمادي بدل الفاضي)
 24. الشريط السفلي
 25. الهيدر بيصغر مع النزول (موبايل)
 26. زرار التصدير المجمّع (موبايل)
 27. أزرار «مقايسة جديدة»
 28. الأيقونات
 29. وضع القايمة (إدخال سهل على الموبايل)
 30. علامة المزامنة
 31. تراجع بعد الحذف
 32. جدول الأسبوع من الكليشات
 33. صور جاية من «مشاركة» في الاستوديو
 34. الحركة والاهتزاز
 35. بحث شامل
 36. تنبيه النسخة الجديدة
 37. تحميل PDF مباشر (النموذج بالعرض + الصور بالطول) — بيتعمل جوه الأداة من غير نافذة طباعة
 38. اقتراحات الكتابة + التحقق من الإحداثيات + مراجعة قبل التصدير
 39. لوحات المتابعة
 40. الإعدادات: الشكل + النسخ الاحتياطي
 41. صفحة النهارده
 42. الأرشيف (المكتمل يتخفى من السجل)
 43. وضع التركيز
 44. دليل الاستخدام
 45. جدول السجل الذكي (أعمدة ثابتة + ترتيب + إخفاء أعمدة)
 46. شريط المقايسة الحالية
 47. تنبيه الخانات الناقصة في النموذج نفسه
 48. شكل الواجهة + الخط
   (دوّر على عنوان القسم عشان توصله)
================================================= */
const META={"labels":{"MV Cable":{"B2":"City/Area","E2":"Rated Voltage (KV)","B4":"Main work order No","E4":"Testing work order No","E5":"Feeder Functional Location","B6":"Date of cable Installation","E6":"Number of joint","C7":"Length (m)","B8":"Number of cores","B9":"Site coordinate (from)","E9":"Site coordinate (to)"},"RMU":{"C3":"Main work order No","I3":"Testing work order No","C4":"S/S Functional location","I4":"Feeder Functional Location","C5":"Substation NO","I5":"Rated voltage (KV)","C6":"Substation coordinates: (X,Y)","I6":"Serial No.","C7":"RMU Manufacturer","B27":"Substation rating( KVA)","D27":"Protection relay type","G27":"CT Ratio Available","J27":"CT Ratio Connected","A31":"O/C — Over-current (A)","C31":"O/C — Curve","D31":"O/C — Time/ TMS","E31":"O/C — Instantaneous (A)","F31":"O/C — Inst. Time (S)","G31":"E/F — Over-current (A)","H31":"E/F — Curve","I31":"E/F — Time/ TMS","J31":"E/F — Instantaneous (A)","K31":"E/F — Inst. Time (S)"},"MRMU":{"D4":"Main work order No","I4":"Testing work order No","D5":"Substation NO","I5":"Rated voltage (KV)","D6":"Substation coordinates: (X ,Y)","I6":"Serial No.","D7":"RMU Manufacturer"},"TR":{"C4":"Main work order No","G4":"Testing work order No","C5":"Manufacturer","G5":"Primary Rated voltage (KV)","C6":"Rated power (kVA)","G6":"Secondary rated voltage (V)","C7":"Location (X,Y)","G7":"Serial No.","G8":"Functional Location"},"MV OVERHEAD LINES":{"C4":"Main work order No","F4":"Testing work order No","C5":"Rated voltage (KV)","F5":"Main SS & Feeder","C6":"Site coordinate (from)","F6":"Site coordinate (to)"},"SMART MRMU":{"C3":"Main work order No","I3":"Testing work order No","C4":"Main Substaion/Feeder","I4":"Feeder Functional Location","C5":"Substation NO","I5":"Rated voltage (KV)","C6":"Substation coordinates: (X,Y)","I6":"Serial No.","C7":"RMU Manufacturer"},"SMART RMU":{"D4":"Main work order No","J4":"Testing work order No","D5":"Main Substaion/Feeder","J5":"Feeder Functional Location","D6":"Substation NO","J6":"Rated voltage (KV)","D7":"Substation coordinates: (X,Y)=","J7":"Serial No.","D8":"RMU Manufacturer"},"LV equipements check list":{"D5":"Main work order No","I5":"Testing work order No","D6":"Substation Functional Loc","D7":"site coordinates: (X,Y)","I7":"Serial no."}},"forms":[{"name":"MV Cable","index":1,"fields":["B2","E2","B4","E4","E5","B6","E6","C7","B8","B9","E9"],"footer":{"branch":"E48","consultant":"E49","station":"E50"},"wo":["B4","E4"],"co":[],"grp":{"E5":"feeder"},"pre":[],"pa":"$A$1:$E$51","land":false,"box":[1,1,5,51]},{"name":"RMU","index":2,"fields":["C3","I3","C4","I4","C5","I5","C6","I6","C7","B27","D27","G27","J27","A31","C31","D31","E31","F31","G31","H31","I31","J31","K31"],"footer":{"branch":"H47","consultant":"H48","station":"H49"},"wo":["C3","I3"],"co":["C6"],"grp":{"C6":"coord","I4":"feeder"},"pre":["C4"],"pa":"$A$1:$K$50","land":false,"box":[1,1,11,50]},{"name":"MRMU","index":3,"fields":["D4","I4","D5","I5","D6","I6","D7"],"footer":{"branch":"I57","consultant":"I58","station":"I59"},"wo":["D4","I4"],"co":["D6"],"grp":{"D6":"coord"},"pre":[],"pa":"$B$2:$K$61","land":false,"box":[2,2,11,61]},{"name":"TR","index":4,"fields":["C4","G4","C5","G5","C6","G6","C7","G7","G8"],"footer":{"branch":"G36","consultant":"G37","station":"G38"},"wo":["C4","G4"],"co":["C7"],"grp":{"C7":"coord"},"pre":["G8"],"pa":"$B$2:$I$39","land":true,"box":[2,2,9,39]},{"name":"MV OVERHEAD LINES","index":5,"fields":["C4","F4","C5","F5","C6","F6"],"footer":{"branch":"F26","consultant":"F27","station":"F28"},"wo":["C4","F4"],"co":[],"grp":{},"pre":[],"pa":"$B$2:$G$30","land":true,"box":[2,2,7,30]},{"name":"SMART MRMU","index":6,"fields":["C3","I3","C4","I4","C5","I5","C6","I6","C7"],"footer":{"branch":"I43","consultant":"I44","station":"I45"},"wo":["C3","I3"],"co":["C6"],"grp":{"C6":"coord","I4":"feeder"},"pre":[],"pa":"$A$1:$K$46","land":true,"box":[1,1,11,46]},{"name":"SMART RMU","index":7,"fields":["D4","J4","D5","J5","D6","J6","D7","J7","D8"],"footer":{"branch":"J40","consultant":"J41","station":"J42"},"wo":["D4","J4"],"co":["D7"],"grp":{"D7":"coord","J5":"feeder"},"pre":[],"pa":"$B$2:$L$43","land":true,"box":[2,2,12,43]},{"name":"LV equipements check list","index":8,"fields":["D5","I5","D6","D7","I7"],"footer":{"branch":"H29","consultant":"H30","station":"H31"},"wo":["D5","I5"],"co":["D7"],"grp":{"D7":"coord"},"pre":["D6"],"pa":"$B$3:$L$32","land":true,"box":[2,3,12,32]}]};
const FORMS=META.forms,FIELD_LABELS=META.labels;
const TEMPLATE='';
const AR_NAME={'MV Cable':'كابل أرضي جهد متوسط','RMU':'RMU تقليدي','MRMU':'RMU بعدّاد (Metered)','TR':'محوّل توزيع','MV OVERHEAD LINES':'خطوط هوائية جهد متوسط','SMART MRMU':'Smart RMU بعدّاد','SMART RMU':'Smart RMU','LV equipements check list':'قائمة فحص جهد منخفض (LV)'};
const $=id=>document.getElementById(id);
let dataRows=[],headers=[],chosen=null,approved=null,values={},quantities={},selectedKey=null,zoom=1,fitMode=true;

function norm(x){return String(x??'').trim().toLowerCase().replace(/[\s_\-–—:：/\\()]+/g,'').replace(/أ|إ|آ/g,'ا').replace(/ة/g,'ه')}
function column(keys){return headers.find(h=>keys.some(k=>norm(h)===norm(k)))||headers.find(h=>keys.some(k=>norm(h).includes(norm(k))))}
/* نتيجة التعرّف على الأعمدة بتتحفظ لكل ملف بدل ما تتحسب مع كل صف */
const COLS_C=new WeakMap();
const cols=()=>{let x=COLS_C.get(headers);if(!x||x.n!==headers.length){x={n:headers.length,c:Object.freeze(colsFind())};COLS_C.set(headers,x)}return x.c};
/* ذاكرة قصيرة: نفس الحسبة ما تتعادش جوه نفس اللحظة، وبتتمسح مع أي حفظ */
var TICK=null;function tickClear(){TICK=null}
function tickGet(k,fn){if(!TICK){TICK={};queueMicrotask(tickClear)}return k in TICK?TICK[k]:(TICK[k]=fn())}
const colsFind=()=>({estimate:column(['العنوان','رقم المقايسة','المقايسة']),branch:column(['الكود الداخلي للفرع','رقم الكود الداخلي للفرع']),consultant:column(['الاستشاري','الأستشاري']),station:column(['رقم المحطة']),coord:column(['الاحداثيات','احداثيات','الإحداثيات','coordinates','coordinate']),region:column(['المنطقة','الحي']),loc:column(['الموقع','رابط']),wtype:column(['نوع أمر العمل','نوع العمل']),notice:column(['رقم الفصل','رقم الأشعار','الفصل'])});
const SS_PREFIX='4100-KKS-';
const FOOT_LBL={branch:'الكود الداخلي للفرع',consultant:'الاستشاري',station:'رقم المحطة'};
function note(t,cls){const m=$('message');m.textContent=cdText(t);m.className='note '+(cls||'')}
function setStep(n){document.querySelectorAll('.step').forEach(s=>{const k=+s.dataset.s;s.classList.toggle('on',k===n);s.classList.toggle('done',k<n)})}

