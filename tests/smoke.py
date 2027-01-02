# اختبارات تلقائية للأداة — بتشتغل على GitHub مع كل تحديث، ولو حاجة فشلت التحديث مش بيتنشر.
# تشغيلها على جهازك:  pip install playwright && python -m playwright install chromium && python3 tests/smoke.py
import json, os, re, sys, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright

ROOT = os.environ.get('APP_ROOT') or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
H = ['العنوان', 'الكود الداخلي للفرع', 'رقم المحطة', 'الاستشاري', 'المنطقة']
GRID = [['تقرير المقايسات'], H] + [['2613' + str(1000 + i), 'D' + str(i), str(500 + i), 'الصخرة', 'الخرج'] for i in range(6)]
fails = []
def check(name, ok, info=''):
    print(('  ✔ ' if ok else '  ✘ ') + name + ('' if ok else '  → ' + str(info)))
    if not ok: fails.append(name)

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = 'http://127.0.0.1:%d/' % srv.server_address[1]
sw_v = re.search(r"sec-pc-([vV][\d.]+)", open(os.path.join(ROOT, 'sw.js'), encoding='utf-8').read()).group(1)

DRIVE = {'t': 1765000000000, 'gets': 0}
def gas(route):
    u = route.request.url
    J = lambda o: route.fulfill(status=200, headers={'access-control-allow-origin': '*', 'content-type': 'application/json'}, body=json.dumps(o))
    if 'xl=meta' in u: return J({'ok': True, 'folder': 'https://drive.google.com/x', 'file': {'id': '1', 'name': 'مقايسات.xlsx', 't': DRIVE['t'], 'size': 10}})
    if 'xl=get' in u:
        DRIVE['gets'] += 1; return J({'ok': True, 'name': 'مقايسات.xlsx', 't': DRIVE['t'], 'grid': GRID})
    if 'saved=list' in u: return J({'ok': True, 'list': []})
    return J({'ok': True, 'entries': [], 'lv': [], 'now': 0})

with sync_playwright() as p:
    b = p.chromium.launch()
    for dev, kw in [('كمبيوتر', {'viewport': {'width': 1400, 'height': 900}}), ('موبايل', p.devices['Pixel 7'])]:
        print('—', dev)
        errs = []
        c = b.new_context(**kw); c.route('https://script.google.com/**', gas)
        if os.environ.get('JSZIP_FILE'): c.route('**/jszip*.js', lambda r: r.fulfill(status=200, content_type='application/javascript', body=open(os.environ['JSZIP_FILE']).read()))
        pg = c.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(URL); pg.wait_for_timeout(2500)
        check('الأداة بتفتح', pg.evaluate("typeof setTab==='function' && !!document.getElementById('search')"))
        check('رقم النسخة متطابق (' + sw_v + ')', pg.evaluate('window.APPV') == sw_v, pg.evaluate('window.APPV'))
        ok = pg.evaluate("""async()=>{try{const r=await Promise.race([navigator.serviceWorker.ready,new Promise((_,j)=>setTimeout(()=>j('timeout'),20000))]);
          for(let i=0;i<40;i++){const ks=await caches.keys();if(ks.includes('sec-pc-'+window.APPV)){const c=await caches.open('sec-pc-'+window.APPV);if(await c.match('./app.js'))return true}await new Promise(r=>setTimeout(r,500))}return 'no cache'}catch(e){return String(e)}}""")
        check('بتشتغل أوفلاين (service worker + الكاش)', ok is True, ok)
        for t in ['forms', 'msg', 'log', 'forms']:
            pg.evaluate("t=>setTab(t)", t); pg.wait_for_timeout(250)
        check('التبويبات بتتنقل', True)
        check('صيغة التاريخ DD-MM-YYYY', pg.evaluate("fmtDateRaw('2026-12-09')") == '09-12-2026', pg.evaluate("fmtDateRaw('2026-12-09')"))
        pg.evaluate("g=>loadGrid(g,'test.xlsx')", GRID)
        check('ملف المقايسات بيتقري', pg.evaluate('dataRows.length') == 6, pg.evaluate('dataRows.length'))
        pg.fill('#search', '26131003'); pg.wait_for_timeout(200)
        check('البحث برقم المقايسة', pg.locator('#results .res').count() == 1, pg.locator('#results .res').count())
        pg.fill('#search', 'D4'); pg.wait_for_timeout(200)
        check('البحث بالكود الداخلي', pg.locator('#results .res').count() >= 1)
        # ☁ الدرايف
        pg.evaluate("dataRows=[];XLD.t=0;try{localStorage.removeItem('secpc:xldt')}catch(e){};SYNC_URL='https://script.google.com/macros/s/TEST/exec'")
        pg.evaluate('xlDriveCheck(true)'); pg.wait_for_timeout(1500)
        check('ملف المقايسات بيتسحب من الدرايف', pg.evaluate('dataRows.length') == 6, pg.inner_text('#xlDriveSt'))
        check('LV بياخد نفس ملف الدرايف', pg.evaluate('lvRows.length') == 6, pg.evaluate('lvRows.length'))
        n = DRIVE['gets']; pg.evaluate('XLD.last=0;xlDriveCheck(false)'); pg.wait_for_timeout(1000)
        check('مش بيعيد التحميل لو الملف ماتغيرش', DRIVE['gets'] == n)
        # LV: لو اخترت ملف بإيدك، الدرايف مايغيّرهوش إلا لو دوست «من الدرايف»
        pg.evaluate("lvLoadGrid([['العنوان','الكود الداخلي للفرع','رقم المحطة'],['999','Z9','9']],'mine.xlsx');localStorage.setItem('secpc:lvsrc','file')")
        DRIVE['t'] += 5000; pg.evaluate('XLD.last=0;xlDriveCheck(false)'); pg.wait_for_timeout(1500)
        check('ملف LV اللي اخترته بإيدك مش بيتغيّر لوحده', pg.evaluate('lvRows.length') == 1, pg.evaluate('lvRows.length'))
        pg.evaluate("$('lvDrive').click()"); pg.wait_for_timeout(1500)
        check('زرار «☁ من الدرايف» في LV بيرجّع ملف الدرايف', pg.evaluate('lvRows.length') == 6, pg.evaluate('lvRows.length'))
        # المسار: النماذج تتعلّم لوحدها بعد التصدير
        pg.evaluate("""()=>{const d={est:'26131001',branch:'D1',date:'2026-12-10'};svPut({key:'clx|26131001',kind:'clx',est:d.est,branch:'D1',station:'',label:JSON.stringify(d)},d)}""")
        before = pg.evaluate("pipeFor('26131001').cur"); pg.evaluate("pipeFormsDone(['26131001'])"); after = pg.evaluate("pipeFor('26131001').cur")
        check('المسار: «النماذج» بتتعلّم بعد التصدير', before == 'forms' and after != 'forms', (before, after))
        # جدول الأسبوع: المنطقة واحدة في كل أيام المقايسة + بتتحدّث من ملف المقايسات الجديد
        r = pg.evaluate("""()=>{const t=ymd(new Date()),mk=(k,d)=>{const x={est:'26131002',branch:'D2',station:'502',region:'الخرج',consultant:'الصخرة',date:d};svPut({key:k,kind:'clx',est:x.est,branch:'D2',station:'502',label:JSON.stringify(x)},x)};
          mk('clx|26131002|a',t);mk('clx|26131002|b',t);clxSyncEst({est:'26131002',region:'الدلم'},null);const r1=clxEntries('26131002').map(x=>x.region).join(',');
          svPut({key:'clx|26131003|c',kind:'clx',est:'26131003',branch:'D3',station:'503',label:JSON.stringify({est:'26131003',region:'الخرج',date:t})},{est:'26131003',region:'الخرج',date:t});
          return r1}""")
        check('المنطقة بتتعدّل في كل أيام المقايسة', r == 'الدلم,الدلم', r)
        g2 = [row[:] for row in GRID]; g2[5][4] = 'الخرج الجديدة'
        pg.evaluate("g=>loadGrid(g,'new.xlsx',{silent:true})", g2)
        r = pg.evaluate("clxEntries('26131003').map(x=>x.region).join(',')")
        check('جدول الأسبوع بياخد المنطقة الجديدة من ملف المقايسات', r == 'الخرج الجديدة', r)
        # تصدير MV: كل نسخة من نموذج فيه Check Boxes ليها أرقام أشكال مختلفة (وإلا Excel بيبوّظها بعد الحفظ)
        r = pg.evaluate("""async()=>{try{chosen=dataRows[0];$('approve').disabled=false;$('approve').click();const L=FORMS.find(f=>/LV/i.test(f.name));
          const bl=await makeXlsx([{f:L,key:'a',j:0},{f:L,key:'b',j:1}]);const z=await JSZip.loadAsync(bl);const ids=[];
          for(const k of Object.keys(z.files).filter(k=>/vmlDrawing\\d+\\.vml$/.test(k))){const t=await z.file(k).async('string');const m=/idmap v:ext="edit" data="([^"]*)"/.exec(t);if(m)ids.push(m[1])}
          return ids.length>=3&&new Set(ids).size===ids.length?'ok':ids.join(',')}catch(e){return 'err '+e.message}}""")
        check('Check Boxes في الإكسيل المتصدّر مش بتتلخبط', r == 'ok', r)
        # تجهيز الأسبوع: كليشات + نماذج، من غير ما يمسح قراءات قديمة أو يلمس المتسجل، والسجل بعد الموافقة بس
        r = pg.evaluate("""async()=>{const su=SYNC_URL;SYNC_URL='';try{const mv=WP_EQ.find(e=>e.r==='MV Cable').i,tf=WP_EQ.find(e=>e.r==='TF').i,c={est:'26131004',branch:'D4',station:'504'};
          Object.keys(SVL).filter(k=>/^main\\|26131004/.test(k)).forEach(k=>delete SVL[k]);const x=wpRow(c);
          svPut({key:'main|26131004|D4',kind:'main',est:c.est,branch:'D4',station:'504',label:''},{h:x.h,row:x.row,q:{[mv]:1},v:{[mv+':0']:{B2:'قراءة'}}});
          const before=approved&&approved[cols().estimate];const n0=Object.keys(LOG).length;await wpSaveForms(c,{[mv]:2,[tf]:1});const o=await wpExisting(c);
          const d={est:c.est,branch:'D4',station:'504',date:'2026-12-28',consultant:'الصخرة'},pages=wpPages([Object.assign({},o,{d})]).length,quiet=Object.keys(LOG).length===n0;
          delete LOG[c.est];wpRegAdd([Object.assign({},o,{d})]);const g=LOG[c.est];
          SVL['main|26131004|D4'].data=null;SVL['main|26131004|D4'].idb=0;localStorage.removeItem(wpCtx({h:o.h,row:o.row,q:{},v:{}},draftKey));const bad=await wpSaveForms(c,{[tf]:5});
          return [wpTotal(o.q),o.v[mv+':0'].B2,pages,quiet,before===(approved&&approved[cols().estimate]),g&&g.eq['MV Cable'],g&&g.cabTotal,wpDesc(o.q),!!bad.err].join('|')}catch(e){return 'err '+e.message}finally{SYNC_URL=su}}""")
        check('تجهيز الأسبوع', r == '3|قراءة|3|true|true|req|2|فحص محول وكابلات جهد متوسط|true', r)
        # بيانات الكليشة اللي اتعدّلت بتنزل في النماذج، واللي مكتوب في النموذج بإيدك بيفضل
        r = pg.evaluate("""()=>{const t=WP_EQ.find(e=>e.r==='TF').i,f=FORMS[t].footer,x={h:['العنوان','رقم المحطة'],row:{'العنوان':'1','رقم المحطة':''},v:{[t+':0']:{[f.station]:''},[t+':1']:{[f.station]:'بإيدي'}}};
          wpApply(x,{station:'777'});return [x.row['رقم المحطة'],x.v[t+':0'][f.station],x.v[t+':1'][f.station]].join('|')}""")
        check('تعديل بيانات الكليشة بينزل في النماذج', r == '777|777|بإيدي', r)
        # لينك الموقع بيتملا من الإحداثية حتى لو كان فيه لينك قديم، ولسه موجود بعد إعادة الفتح
        r = pg.evaluate("""()=>{chosen=dataRows[2];$('approve').disabled=false;$('approve').click();setTab('msg');const f=k=>document.querySelector('#mfields .mf[data-k='+k+'] input'),put=(k,v)=>{f(k).value=v;f(k).dispatchEvent(new Event('input',{bubbles:true}))};
          put('link','https://old.example/x');put('coords','24.15, 47.30');const a=f('link').value;$('approve').click();setTab('msg');return a+'|'+f('link').value+'|'+M.link}""")
        L = 'https://www.google.com/maps?q=24.15,47.3'
        check('لينك الموقع بيتملا من الإحداثية', r == '|'.join([L] * 3), r)
        r = pg.evaluate("[coLink('24.15 47.31'),coLink('47.31, 24.15'),coLink('24.15,47.31')].every(x=>x==='https://www.google.com/maps?q=24.15,47.31')&&coLink('501')===''")
        check('اللينك مظبوط بأي شكل كتابة للإحداثية', r is True, r)
        r = pg.evaluate("[CO_RE.test('Site coordinate (from)'),CO_RE.test('Site coordinate (to)'),CO_RE.test('Substation coordinates: (X,Y)'),CO_RE.test('site coordinates: (X,Y)')].join()")
        check('نموذج الكابل: رقم المحطة مش بيتعامل كإحداثية', r == 'false,false,true,true', r)
        # مقايسة ليها ميعاد جاي في الجدول: تجهيز الأسبوع ياخد ميعادها، ولو اتغيّر ينقله مش يكرره
        r = pg.evaluate("""async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),su=SYNC_URL;SYNC_URL='';const cf=window.confirm;window.confirm=()=>true;try{const D=n=>{const x=new Date();x.setDate(x.getDate()+n);return ymd(x)},est='26131005';
          clxEntries(est).forEach(x=>delete SVL[x.key]);const d={est,branch:'D5',station:'505',date:D(20),time:'10:30',desc:'وصف'};svPut({key:'clx|'+est,kind:'clx',est,branch:'D5',station:'505',label:JSON.stringify(d)},d);
          bcOpen();await w(150);const l=[...document.querySelectorAll('#bcModal .bccand label')].find(x=>x.textContent.includes(est));l.querySelector('input').click();await w(400);
          const i=document.querySelector('#bcModal .bcrow [data-k=date]'),a=i.value===D(20)&&document.querySelector('#bcModal .bcrow [data-k=time]').value==='10:30';i.value=D(21);i.dispatchEvent(new Event('input',{bubbles:true}));
          document.querySelector('#bcModal [data-save]').click();await w(700);const E=clxEntries(est);const o=a+'|'+E.length+'|'+(E[0].date===D(21));document.querySelector('#wpModal').remove();$('wkModal').classList.add('hidden');return o}catch(e){return 'err '+e.message}finally{SYNC_URL=su;window.confirm=cf}}""")
        check('تجهيز الأسبوع مش بيكرر مقايسة ليها ميعاد', r == 'true|1|true', r)
        # نموذج LV لازم يتقاس صح وهو بيتفتح أول مرة (مش مضغوط ولا أسود)
        r = pg.evaluate("""async()=>{setTab('lv');lvForms=[];lvSel=null;lvRender();cbPaint();document.querySelector('#lvType [data-t=MP]').click();$('lvManual').click();await new Promise(r=>setTimeout(r,600));const p=$('lvPaper'),t=p.querySelector('table'),w=t?t.offsetWidth:0,h=t?t.offsetHeight:0;let z=1;for(let e=t;e&&e!==p;e=e.parentElement)z*=parseFloat(getComputedStyle(e).zoom)||1;return [w,h,z.toFixed(2)].join('|')}""")
        w, t, z = r.split('|'); good = int(w) > 500 and int(t) > 300 and 0.3 < float(z) < 2
        check('نموذج LV بيتفتح بمقاسه', good, r)
        # تعبئة النماذج من شاشة الأسبوع: النموذج بمقاسه، واللي اتكتب بيوصل للطباعة من غير تكرار
        r = pg.evaluate("""async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),su=SYNC_URL;SYNC_URL='';try{setTab('log');const tf=WP_EQ.find(e=>e.r==='TF').i,D=['26131000','26131003'].map((e,i)=>({est:e,branch:'D'+(i?3:0),station:'5',date:'2026-12-28',consultant:'الصخرة'}));
          for(const d of D)await wpSaveForms(d,{[tf]:1},d);const n=svAll().filter(x=>x.kind==='main').length,L=[];for(const d of D)L.push(Object.assign(await wpExisting(d),{d}));
          wpFill(L[0],D,D);await w(300);const z=parseFloat($('paper').firstChild.style.zoom),i=document.querySelector('#paper input[data-a]'),a=i.dataset.a;i.value='كتبتها';i.dispatchEvent(new Event('input',{bubbles:true}));
          await wpfNext();await w(300);const e=String(approved[cols().estimate]);wpfBack();await w(400);const x=await wpExisting(D[0]);$('wpModal').remove();
          return [z>0.3&&z<3,e,x.v[tf+':0'][a],svAll().filter(x=>x.kind==='main').length===n,!WPF].join('|')}catch(e){return 'err '+e.message}finally{SYNC_URL=su}}""")
        check('تعبئة النماذج من شاشة الأسبوع', r == 'true|26131003|كتبتها|true|true', r)
        # Excel + طباعة: كل ملف فيه بيانات مقايسته هي، حتى لو فيه مقايسة تانية مفتوحة
        r = pg.evaluate("""async()=>{const su=SYNC_URL,sb=saveBlob,pr=window.print,got=[];let printed=0;SYNC_URL='';saveBlob=(b,n)=>got.push([b,n]);window.print=()=>{printed=document.querySelectorAll('#printRoot .ppage').length};try{
          chosen=dataRows[2];$('approve').disabled=false;$('approve').click();const tf=WP_EQ.find(e=>e.r==='TF').i,L=[];for(const e of ['26131000','26131003']){const d={est:e,branch:'B'+e.slice(-1),station:'S'+e.slice(-1),date:'2026-12-28',consultant:'الصخرة'};L.push(Object.assign(await wpExisting(d),{d}))}
          const txt=async b=>{const z=await JSZip.loadAsync(b);let t='';for(const k of Object.keys(z.files).filter(k=>/worksheets\\/sheet\\d+\\.xml$/.test(k)))t+=await z.file(k).async('string');return t};
          await wpXlsx([L[0]],true);const t=await txt(got[0][0]);await wpXlsx(L,false);const z=await JSZip.loadAsync(got[1][0]),n=Object.keys(z.files),t2=await txt(await z.file(n.find(x=>x.includes('26131003'))).async('blob'));$('printRoot')&&$('printRoot').remove();
          return [got[0][1].endsWith('.xlsx'),t.includes('26131000')&&!t.includes('26131002'),printed>0,got[1][1].endsWith('.zip'),n.length,t2.includes('26131003')&&!t2.includes('26131000')].join('|')}catch(e){return 'err '+e.message}finally{SYNC_URL=su;saveBlob=sb;window.print=pr}}""")
        check('Excel + طباعة لكل مقايسة ببياناتها', r == 'true|true|true|true|2|true', r)
        # تجهيز الأسبوع ظاهر في تبويب الكليشة من غير مقايسة مختارة
        r = pg.evaluate("""()=>{$('change').click();setTab('msg');const a=!!$('wpGo').offsetParent;$('wpGo').click();const b=!!$('bcModal');$('bcModal').remove();setTab('log');const c=!$('wpGo').offsetParent;return [a,b,c].join()}""")
        check('زرار تجهيز الأسبوع في تبويب الكليشة', r == 'true,true,true', r)
        # السرعة: 100 مقايسة في المرة، وشكل واحد بس بيترسم، والبحث بيدوّر في الكل
        r = pg.evaluate("""()=>{const keep=LOG,sc=SCOPE.mv,su=SYNC_URL;SYNC_URL='';try{LOG={};for(let i=0;i<250;i++){const e='77'+(1000+i);LOG[e]=Object.assign(blankRec(),{est:e,branch:'Z'+i,station:String(i),ts:i})}SCOPE.mv='all';$('lgtq').value='';setTab('log');renderTable();
          const cnt=()=>$('lgbody').querySelectorAll('tr').length+$('lgcards').querySelectorAll('.rcard').length,a=cnt();$('mvMore').click();const b=cnt();for(let k=0;k<9&&!$('mvMore').classList.contains('hidden');k++)$('mvMore').click();const c=cnt(),h=$('mvMore').classList.contains('hidden');
          $('lgtq').value='771003';renderTable();const d=cnt();$('lgtq').value='';renderTable();return [a,b,c,h,d,cnt()].join()}catch(e){return 'err '+e.message}finally{LOG=keep;SCOPE.mv=sc;SYNC_URL=su;tickClear();renderTable()}}""")
        check('السجل بيعرض جزء في المرة والبحث في الكل', r == ('100,200,250,true,1,100' if dev == 'كمبيوتر' else '40,80,250,true,1,40'), r)
        # تنضيف المسودات: يمسح الفاضي، ويسيب اللي فيه قراءات
        r = pg.evaluate("""()=>{localStorage.setItem('secpc:9991|a',JSON.stringify({q:{},v:{}}));localStorage.setItem('secpc:9992|a',JSON.stringify({q:{0:1},v:{'0:0':{B2:'x'}}}));localStorage.setItem('secpc:9993|a',JSON.stringify({q:{},v:{'0:0':{B2:'x'}}}));localStorage.setItem('secmsg:secpc:9992|a',JSON.stringify({desc:'x'}));tidyDrafts();
          const r=['secpc:9991|a','secpc:9992|a','secpc:9993|a','secmsg:secpc:9992|a','secpc:log'].map(k=>localStorage.getItem(k)!=null).join();['secpc:9992|a','secpc:9993|a','secmsg:secpc:9992|a'].forEach(k=>localStorage.removeItem(k));return r}""")
        check('تنضيف المسودات بيمسح الفاضي بس', r == 'false,true,true,true,true', r)
        # أي تصدير بيحفظ النموذج لوحده (MV و LV)، ومش بيمسح محفوظ أحدث فيه بيانات مش قدامك إلا لو وافقت
        r = pg.evaluate("""async()=>{const su=SYNC_URL,sb=saveBlob,ro=reviewOk,cf=window.confirm,pr=window.print,files=[];let asks=0;SYNC_URL='';saveBlob=(b,n)=>files.push(n);reviewOk=()=>Promise.resolve(true);window.print=()=>{};window.confirm=()=>{asks++;return false};try{
          const tf=WP_EQ.find(e=>e.r==='TF').i,k='main|26131001|D1',V=()=>JSON.parse(SVL[k].data).v[tf+':0'];Object.keys(SVL).filter(x=>/^main.26131001/.test(x)).forEach(x=>delete SVL[x]);SV_SEEN={};
          chosen=dataRows[1];$('approve').disabled=false;$('approve').click();setTab('forms');quantities={[tf]:1};values={};renderChoices();const a=FORMS[tf].fields[0];
          values[tf+':0'][a]='أول';await runExport(true,false);const r1=V()[a];values[tf+':0'][a]='تاني';await mvDownloadPdf();const r2=V()[a];values[tf+':0'][a]='تالت';await runExport(false,true);const r3=V()[a],a0=asks;
          svPut({key:k,kind:'main',est:'26131001',branch:'D1',station:'',label:''},{h:headers,row:approved,q:{[tf]:2},v:{[tf+':0']:{[a]:'جهاز تاني'},[tf+':1']:{[a]:'قراءة'}}});SVL[k].ts+=5000;
          await runExport(true,false);const r4=V()[a],a1=asks;window.confirm=()=>{asks++;return true};await runExport(true,false);const r5=V()[a];
          setTab('lv');lvForms=[];lvSel=null;document.querySelector('#lvType [data-t=MP]').click();$('lvManual').click();await new Promise(r=>setTimeout(r,300));const f=lvForms[0],lk=()=>Object.keys(SVL).filter(x=>/^lv.5551/.test(x)).length,nf=files.length;
          const L0=Object.keys(SVL).length;await lvDownloadPdf();const noEst=Object.keys(SVL).length===L0&&files.length===nf+1;const lc=lvCur;lvCur=x=>Object.assign({},lc(x),{est:'5551'});await $('lvXlsx').onclick();const s1=lk(),t1=SVL['lv|5551|MP'].ts;await new Promise(r=>setTimeout(r,5));await lvDownloadPdf();const t2=SVL['lv|5551|MP'].ts;await new Promise(r=>setTimeout(r,5));await $('lvPrint').onclick();const t3=SVL['lv|5551|MP'].ts;lvCur=lc;
          return [r1,r2,r3,a0,r4,a1,r5,noEst,s1,t2>t1&&t3>t2].join('|')}catch(e){return 'err '+e.message+e.stack.slice(0,200)}finally{SYNC_URL=su;saveBlob=sb;reviewOk=ro;window.confirm=cf;window.print=pr;const x=$('printRoot');if(x)x.remove()}}""")
        check('التصدير بيحفظ النموذج لوحده', r == 'أول|تاني|تالت|0|جهاز تاني|1|تالت|true|1|true', r)
        # تعديل السجل بالترتيب الجديد: المعدات والتوقيعات بتتحفظ، والحذف من «المزيد»
        r = pg.evaluate("""()=>{const su=SYNC_URL;SYNC_URL='';try{LOG['88001']=Object.assign(blankRec(),{est:'88001',branch:'Q',station:'1',ts:1});setTab('log');openEditor(LOG['88001'],'edit');const q=s=>document.querySelector('#edForm '+s);
          q('.eqchip[data-eq=TF]').click();q('.eqchip[data-eq=TF]').click();const s=q('.okrow[data-k=sigC] select');s.value='OK';s.dispatchEvent(new Event('change'));const i=$('ed_region');i.value='الدلم';i.dispatchEvent(new Event('input',{bubbles:true}));q('.edsave').click();
          const g=LOG['88001'];openEditor(g,'edit');q('.edmore').click();const m=[...document.querySelectorAll('.popmenu button')].map(b=>b.textContent.trim());[...document.querySelectorAll('.popmenu button')].pop().click();return [g.eq.TF,g.sigC,g.region,m.join('+'),!LOG['88001']].join('|')}catch(e){return 'err '+e.message}finally{SYNC_URL=su}}""")
        check('تعديل السجل بالترتيب الجديد', r == 'done|OK|الدلم|مقايسة جديدة+حذف|true', r)
        # سكرول الجدول على الكمبيوتر: العناوين كتلة واحدة ثابتة، ومفيش صفوف بتبان من تحتها أو فوق بعض
        if dev == 'كمبيوتر':
            r = pg.evaluate("""async()=>{const keep=LOG,sc=SCOPE.mv,su=SYNC_URL;SYNC_URL='';try{LOG={};for(let i=0;i<60;i++){const e='66'+(1000+i);LOG[e]=Object.assign(blankRec(),{est:e,branch:'A'+i,region:'المدينة الصناعية ( مدن )',supervisor:'عبد الرحمن العتيق',consultant:'المكيال السعودي',note:'باقي اعتماد الأصول بتاريخ طويل',ts:i})}SCOPE.mv='all';setTab('log');renderTable();
              const w=document.querySelector('#panelLog .lgtbl-wrap'),out=[];for(const y of [0,137,900]){w.scrollTop=y;await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,60)));const W=w.getBoundingClientRect(),H=w.querySelector('thead').getBoundingClientRect(),g=Math.max(...[...w.querySelectorAll('thead tr:first-child th[colspan]')].map(e=>e.getBoundingClientRect().bottom)),h=w.querySelector('tr.h2 th').getBoundingClientRect().top;out.push(Math.abs(H.top-W.top)<3&&g-h<=1)}
              const T=w.querySelector(':scope>table').tBodies[0],P=w.querySelector('.fzp tbody');w.scrollLeft=400;await new Promise(r=>setTimeout(r,80));const X=w.getBoundingClientRect().left,same=[...P.rows].every((r,i)=>Math.abs(r.getBoundingClientRect().top-T.rows[i].getBoundingClientRect().top)<1&&r.cells[1].textContent===T.rows[i].cells[1].textContent),one=new Set([...T.rows].map(r=>r.offsetHeight)).size===1,fix=Math.abs(w.querySelector('.fzp').getBoundingClientRect().left-X)<3;
              P.rows[3].click();const op=ED.mode==='edit'&&ED.orig===T.rows[3].dataset.k&&P.rows[3].classList.contains('sel');edModal('edcard',false);return out.join()+'|'+(w.scrollTop>0)+'|'+[P.rows.length===T.rows.length,same,one,fix,op].join()}catch(e){return 'err '+e.message}finally{LOG=keep;SCOPE.mv=sc;SYNC_URL=su;tickClear();renderTable()}}""")
            check('سكرول الجدول: العناوين والعمودين ثابتين وكل مقايسة سطر واحد', r == 'true,true,true|true|true,true,true,true,true', r)
        r = pg.evaluate("""async()=>{const e=FORMS.filter(f=>['MV Cable','TR','SMART RMU','SMART MRMU'].includes(f.name)).every(f=>DATA.layout[f.name].imgs.filter(m=>m.cb).every(m=>m.dx!=null));renderEditor();await new Promise(r=>setTimeout(r,600));return e+'|'+/[\\u{1F300}-\\u{1FAFF}]/u.test([...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent).join(''))}""")
        check('أماكن المربعات في النماذج، والزراير من غير إيموجي', r == 'true|false', r)
        r = pg.evaluate("""()=>{const D=document.documentElement,g=k=>localStorage.getItem('secpc:'+k),t0=g('theme')||'blue',f0=g('font')||'cairo',c=k=>document.querySelector('#themes [data-t='+k+']').click(),bg=()=>getComputedStyle(D).getPropertyValue('--bg').trim();applyFont('cairo');
          c('violet');const a=[D.dataset.theme,D.dataset.tone,g('font'),bg()].join();c('violetday');const b=[D.dataset.theme,D.dataset.tone||'',g('font'),bg()].join();c('blue');const d=[D.dataset.theme||'',g('font')].join();applyTheme(t0);applyFont(f0);return a+'|'+b+'|'+d}""")
        check('ثيمات البنفسجي بتتبدّل وترجع', r == 'dark,violet,alexandria,#06040c|violetday,,alexandria,#f8f8f6|,cairo', r)
        # لينكات الموقع: «0» مش مكان، وكل أشكال الإحداثيات بتفتح صح
        r = pg.evaluate("""()=>{const U='https://www.google.com/maps/search/?api=1&query=',G='24.184458,47.399319',m=(l,c)=>{const u=mapUrl(buildLink(l,c),c);return u.replace(U,'')},O=[dataRows,headers];
          const a=[m('','0'),m('https://www.google.com/maps/search/0','0'),mapUrl('https://www.google.com/maps?q=0','0'),m('https://www.google.com/maps/search/24.184458, 47.399319','24.184458, 47.399319'),m('','24.184458 47.399319'),m('','47.399319,24.184458'),m('','24°11\\'04"N 47°23\\'57"E'),m('https://maps.app.goo.gl/abc','0'),mapUrl('https://www.google.com/maps?q=0',G)];
          const ok=a[0]===''&&a[1]===''&&a[2]===''&&a[3]===G&&a[4]===G&&a[5]===G&&/^24\\.18\\d+,47\\.39\\d+$/.test(a[6])&&a[7]==='https://maps.app.goo.gl/abc'&&a[8]===U+G;
          headers=['العنوان','الكود الداخلي للفرع','رقم المحطة','الاستشاري','المنطقة','الموقع','الأحداثيات'];const R=(e,s,c)=>Object.fromEntries(headers.map((h,i)=>[h,[e,'B',s,'','','',c][i]]));dataRows=[R('9001','015',"0"),R('9002','15',G),R('9003','16','0')];tickClear();
          const n=locNear('9001'),b=[locFor('9001')==='',n&&n.g===G,locNear('9003')===null,clxXlFields(dataRows[0]).coords==='',clxParse({key:'k',label:JSON.stringify({est:'1',coords:'0',link:'https://www.google.com/maps?q=0'})}).link===''].join();[dataRows,headers]=O;tickClear();return ok+'|'+b+(ok?'':JSON.stringify(a))}""")
        r2 = pg.evaluate("""()=>{const O=[dataRows,headers],G='24.184458,47.399319',K='clx|9001';headers=['العنوان','الكود الداخلي للفرع','رقم المحطة','الاستشاري','المنطقة','الموقع','الأحداثيات'];const R=(e,c)=>Object.fromEntries(headers.map((h,i)=>[h,[e,'B9','015','','','',c][i]]));dataRows=[R('9001','0'),R('9004','24.1,47.1'),R('9005','0')];
          const y=(e,c)=>SVL['clx|'+e]={key:'clx|'+e,kind:'clx',est:e,ts:9,label:JSON.stringify({est:e,coords:c,link:''})};y('9001',G);y('9004',G);localStorage.setItem('secmsg:secpc:'+norm('9005')+'|'+norm('B9'),JSON.stringify({coords:G}));tickClear();
          const a=['9001','9004','9005'].map(e=>locFor(e).endsWith('query='+G)&&locCo(e)===G).join();delete SVL['clx|9001'];delete SVL['clx|9004'];localStorage.removeItem('secmsg:secpc:'+norm('9005')+'|'+norm('B9'));[dataRows,headers]=O;tickClear();return a}""")
        check('إحداثيات الكليشة بتتعرض الأول حتى لو ملف المقايسات فيه 0', r2 == 'true,true,true', r2)
        r3 = pg.evaluate("""async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),d=ymd(new Date()),K=[];const add=(i)=>{const e='95'+i,y={est:e,branch:'A7'+i,region:'الخرج',date:d,time:'08:00',desc:'x'};SVL['clx|'+e]={key:'clx|'+e,kind:'clx',est:e,ts:9,label:JSON.stringify(y)};K.push('clx|'+e)};
          add(1);tickClear();vwGo('home');await w(900);const h1=document.querySelector('.v-week').offsetHeight,c=[...document.querySelectorAll('.v-ev')].find(x=>x.textContent.includes('951')),ok=c.querySelector('.cd').textContent==='A71'&&c.style.getPropertyValue('--dc')==='#'+WK_COL[new Date().getDay()];
          for(let i=2;i<7;i++)add(i);tickClear();vwRender();await w(60);const h2=document.querySelector('.v-week').offsetHeight;K.forEach(k=>delete SVL[k]);tickClear();vwRender();await w(60);const h3=document.querySelector('.v-week').offsetHeight;setTab('msg');return [ok,h2>h1+150,h3<=h1].join()}""")
        check('الأسبوع بيكبر ويصغر حسب المقايسات، والكود ولون اليوم في الكارت', r3 == 'true,true,true', r3)
        r4 = pg.evaluate("""()=>{const O=[dataRows,headers,GEO,idbSet,clxFromExcel],G='24.184458, 47.399319',S='https://www.google.com/maps/search/',H=['العنوان','الكود الداخلي للفرع','رقم المحطة','الاستشاري','المنطقة','الموقع','الأحداثيات'];
          const C=[[S+G,G],[S+'47.399319, 24.184458','47.399319, 24.184458'],['https://www.google.com/maps?q=47.399319,24.184458',G],['https://www.google.com/maps?q=47.399319,24.184458','0'],[S+'0','24.184458 47.399319'],[S+'0','24.18445847.399319'],[S+'0','24184458 47399319'],['','24,184458 , 47,399319'],['الموقع','٢٤.١٨٤٤٥٨، ٤٧.٣٩٩٣١٩'],[S+'0','0'],['','بجوار المسجد']];
          idbSet=()=>Promise.resolve();try{loadGrid([H].concat(C.map((x,i)=>['88'+i,'K'+i,'1','','',x[0],x[1]])),'t.xlsx',{silent:true});const c=cols(),b=dataRows.map(r=>[r[c.coord],buildLink(r[c.loc],r[c.coord])]);
          const a=[dataRows[0][c.loc]===S+G&&b[0][0]===G,b.slice(0,9).every(x=>x[0].replace(/\\s/g,'')===G.replace(' ','')&&x[1]==='https://www.google.com/maps?q=24.184458,47.399319'),b[9][1]===''&&b[10][1]==='',GEO.fix.length===8,GEO.rev.length===1&&GEO.none===1];
          const y=clxParse({key:'k',label:JSON.stringify({est:'1',coords:'47.399319,24.184458',link:'https://www.google.com/maps?q=47.399319,24.184458'})});a.push(y.coords===G&&y.link.endsWith('q=24.184458,47.399319'));geoOpen();a.push(document.querySelectorAll('.geo-r').length===9);document.querySelector('.geo-m').remove();return a.join()+(a.every(Boolean)?'':JSON.stringify([b,GEO]))}finally{[dataRows,headers,GEO,idbSet]=O;tickClear();geoPaint()}}""")
        check('ملف المقايسات: الإحداثيات المعكوسة واللينكات الغلط بتتصلح، والسليم مش بيتلمس', r4 == ','.join(['true'] * 7), r4)
        r5 = pg.evaluate("""()=>{const O=[dataRows,headers];headers=['العنوان','الكود الداخلي للفرع','رقم المحطة','الاستشاري','المنطقة','نوع أمر العمل'];dataRows=[Object.fromEntries(headers.map((h,i)=>[h,['9771','W1','5','','الخرج','804 -  تركيب محطة '][i]]))];tickClear();
          LOG['9771']=Object.assign(blankRec(),{est:'9771',branch:'W1',eq:{TF:'req'}});LOG['9772']=Object.assign(blankRec(),{est:'9772',branch:'W2',wtype:'804',eq:{TF:'req'}});tickClear();$('search').value='9771';$('search').oninput();const a=[$('results').querySelector('.res').children[3].textContent.endsWith('804 - تركيب محطة'),wtOf('9772')==='804 - تركيب محطة'];
          smOpen();const q=document.querySelector('#smM input');q.value='9772';q.oninput();const p=document.querySelector('.sm-pick');a.push(p.querySelector('.cdl').textContent==='W2',/تركيب محطة/.test(p.textContent),/تركيب محطة/.test(cmdFind('9771')[0].s));smClose();$('search').value='';$('results').replaceChildren();delete LOG['9771'];delete LOG['9772'];[dataRows,headers]=O;tickClear();return a.join()}""")
        check('الكود في وضع الموقع ونوع أمر العمل في نتايج البحث', r5 == 'true,true,true,true,true', r5)
        # أي رقم مقايسة ظاهر في أي شاشة لازم يبقى معاه الكود الداخلي (لو ضفت شاشة جديدة ضيفها هنا)
        pg.evaluate("""()=>{window._a=[LOG,LVREG,Object.assign({},SVL),SYNC_URL,qOp];SYNC_URL='';qOp=()=>{};LOG={};LVREG={};const d=ymd(new Date());[1,2,3].forEach(i=>{const e='26130000'+i,b='ZQ10'+i,y={est:e,branch:b,station:'7',region:'الخرج',consultant:'الصخرة',date:d,time:'08:00',desc:'فحص'};SVL['clx|'+e]={key:'clx|'+e,kind:'clx',est:e,branch:b,ts:9,label:JSON.stringify(y)};if(i!==2)LOG[e]=Object.assign(blankRec(),{est:e,branch:b,date:'2026-01-0'+i,eq:{TF:i===3?'done':'req'},ts:1})});const L=lvrBlank({est:'261300002',branch:'ZQ102'});L.eq={'LV Panel':'req'};L.ts=1;LVREG[L.est]=L;tickClear()}""")
        SCAN = r"""()=>{const EST=/\b26(?:13|14)\d{5}\b|\b2613\d{4}\b/g,bad=[];const known=e=>cdOf(e);const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n,tot=0;
 while(n=w.nextNode()){const p=n.parentElement;if(!p||p.closest('script,style,.paper,#printRoot,#msgPreview,.preview,select,option'))continue;const r=p.getBoundingClientRect();if(!r.width||!r.height)continue;const cs=getComputedStyle(p);if(cs.visibility==='hidden'||cs.opacity==='0')continue;
  for(const m of n.data.matchAll(EST)){const c=known(m[0]);if(!c)continue;tot++;let a=p,ok=false;for(let i=0;i<4&&a&&a!==document.body;i++,a=a.parentElement){const s=a.innerText||'';if(new RegExp('(^|[^A-Za-z0-9])'+c+'([^0-9]|$)').test(s)){ok=true;break}if((s.match(EST)||[]).filter(x=>!x.startsWith(m[0])).length)break}if(!ok)bad.push(m[0]+' «'+n.data.trim().slice(0,60)+'» '+[...Array(3)].reduce((o,_,i)=>{const e=i?o.e&&o.e.parentElement:p;return {e,s:o.s+' < '+(e?e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&e.className.baseVal===undefined?'.'+String(e.className).replace(/ /g,'.'):''):'')}},{e:null,s:''}).s)}}return [tot,[...new Set(bad)]]}"""
        CLR = "document.querySelectorAll('.svmodal').forEach(m=>{if(m.id&&m.id!=='wpModal'&&m.id!=='bcModal')m.classList.add('hidden');else m.remove()});['edcard','lvrEd'].forEach(i=>edModal(i,false))"
        bad, seen = [], 0
        for n, js in (('الرئيسية', "vwGo('home')"), ('اللوحة', "VW.kd='';VW.stage='test';vwGo('board')"), ('تأكيد النقل', "mvAsk(pipeFor('261300003'),'email')"), ('ملف المقايسة', "vwGo('file',{est:'261300001'})"), ('وضع الموقع', "smOpen()"), ('فحص الموقع', "smOpen('261300001')"), ('الأوامر', "cmdOpen('300001')"), ('الأسبوع', "()=>{WK.start=wkStartOf(new Date());wkOpen()}"), ('المسار', "ppOpen()"), ('بحث شامل', "()=>{$('gsBtn').click();$('gsQ').value='2613';gsRender()}"), ('تجهيز الأسبوع', "bcOpen()"), ('الأسبوع جاهز', "()=>{wpOpen(wkRows())}"), ('السجل', "()=>{setTab('log');$('lgq').value='2613';renderSearch()}"), ('تعديل', "openEditor(LOG['261300001'],'edit')"), ('سجل LV', "lvSub('reg')"), ('رسالة', "()=>{setTab('msg');toast('اتحفظ تعديل المقايسة 261300001')}")):
            if n != 'تأكيد النقل': pg.evaluate(CLR)
            pg.evaluate(js); pg.wait_for_timeout(700); k, miss = pg.evaluate(SCAN); seen += k; bad += [n + ': ' + x[:120] for x in miss]
        pg.evaluate("()=>{" + CLR + ";$('lgq').value='';renderSearch();const s=_a[2];Object.keys(SVL).forEach(k=>{if(!s[k])delete SVL[k]});[LOG,LVREG]=_a;SYNC_URL=_a[3];qOp=_a[4];logSave();lvrSave();tickClear();setTab('msg')}")
        check('الكود الداخلي مع كل رقم مقايسة في كل الشاشات (' + str(seen) + ' رقم)', seen > 40 and not bad, bad[:6])
        # التنقل: زرار الرجوع، ومكانك في الشاشة، والقايمة بتعلّم على الصح
        pg.evaluate("()=>{setTab('msg');vwGo('home')}"); pg.wait_for_timeout(700); pg.evaluate("vwGo('board')"); pg.wait_for_timeout(700)
        o = []
        pg.evaluate("document.body.style.minHeight='3000px';scrollTo(0,300)"); pg.wait_for_timeout(120); pg.evaluate("vwGo('file',{est:'1'})"); pg.wait_for_timeout(700); o.append(pg.evaluate("VW.v==='file'&&scrollY===0"))
        pg.go_back(); pg.wait_for_timeout(700); o.append(pg.evaluate("VW.v==='board'&&Math.abs(scrollY-300)<3||[VW.v,scrollY].join()"))
        pg.evaluate("()=>{cmdOpen('');document.body.click()}"); pg.wait_for_timeout(200); pg.go_back(); pg.wait_for_timeout(300); o.append(pg.evaluate("VW.v==='board'&&$('cmdM').classList.contains('hidden')"))
        pg.go_back(); pg.wait_for_timeout(700); o.append(pg.evaluate("VW.v==='home'"))
        o.append(pg.evaluate("""async()=>{document.body.style.minHeight='';const w=t=>new Promise(r=>setTimeout(r,t)),on=()=>document.querySelector('#side .on').dataset.nav,r=[];lvSub('reg');await w(500);r.push(on()==='lvreg');lvSub('form');await w(500);r.push(on()==='lvform');wkOpen();await w(700);r.push(on()==='week'&&$('wkModal').parentElement===$('vw')&&$('wkModal').offsetHeight>0);ppOpen();await w(700);r.push($('ppModal').parentElement===$('vw')&&$('wkModal').parentElement===document.body);setTab('log');await w(300);r.push($('ppModal').parentElement===document.body&&!$('lgtq').offsetParent);
          $('lgq').value='zz9';$('lgq').dispatchEvent(new Event('input'));await w(200);r.push($('lgtq').value==='zz9');$('lgq').value='';$('lgq').dispatchEvent(new Event('input'));await w(200);setTab('msg');return r.every(Boolean)||r.join()}"""))
        check('التنقل: الرجوع بيقفل النافذة أو يرجّع لنفس المكان، والقايمة بتعلّم صح، وبحث السجل واحد', all(x is True for x in o), o)
        check('لينكات الموقع سليمة، والإحداثيات «0» بتتحسب ناقصة', r == 'true|true,true,true,true,true', r)
        # الشكل الجديد: الرئيسية، ملف المقايسة، اللوحة، وضع الموقع، الأوامر
        pg.evaluate("""()=>{window._k=[SYNC_URL,qOp,LOG,LVREG,window.confirm];SYNC_URL='';window.Q=[];qOp=o=>{if(o.type!=='delete'&&o.type!=='delform')Q.push(o)};window.confirm=()=>window._yes!==false;LOG={};LVREG={};const D=n=>{const x=new Date();x.setDate(x.getDate()+n);return ymd(x)};
          const mk=(est,eq,o)=>LOG[est]=Object.assign(blankRec(),{est,branch:'Z'+est,station:'7'+est.slice(-2),date:D(-9),eq,ts:5,note:'x'},o||{});
          mk('77001',{RMU:'done',TF:'req','MV Cable':'req'},{cabTotal:'3',cabDone:'1'});mk('77002',{TF:'done'},{sigC:'OK'});mk('77003',{TF:'done'},{sigC:'OK',stampC:'OK',sigA:'OK',email:'OK',odoo:'OK',done:'OK'});const l=lvrBlank({est:'78001'});l.eq={'LV Panel':'req'};l.ts=5;LVREG['78001']=l;logSave();lvrSave();window._snap=JSON.stringify(LOG['77001'])}""")
        r = pg.evaluate("""async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),v=$('vw'),out=[];vwGo('home');await w(900);const n=[...document.querySelectorAll('.v-need .v-id bdi')].map(x=>x.textContent);out.push(n.includes('77001')&&n.includes('77002')&&!n.includes('77003')&&!$('s1').offsetParent);
          vwGo('file',{est:'77001'});await w(900);const e=[...v.querySelectorAll('.v-eq')];out.push(e.length===3&&e.filter(x=>x.classList.contains('ok')).length===1);
          e[1].click();await w(80);out.push(LOG['77001'].eq.TF==='done'&&Q.length===1&&Q[0].type==='upsert'&&LOG['77001'].ts>5&&LOG['77001'].note==='x');
          [...document.querySelectorAll('.toast button')].pop().click();await w(80);const z=JSON.parse(_snap),y=JSON.parse(JSON.stringify(LOG['77001']));delete z.ts;delete y.ts;out.push(JSON.stringify(z)===JSON.stringify(y)&&Q.length===2);
          v.querySelector('.v-step button:last-child').click();await w(80);v.querySelector('.v-step button:last-child').click();await w(80);out.push(LOG['77001'].cabDone==='3'&&LOG['77001'].eq['MV Cable']==='done');
          vwGo('file',{est:'77003'});await w(700);out.push(!!v.querySelector('.v-lock')&&[...v.querySelectorAll('.v-eq,.v-ok')].every(b=>b.disabled));
          vwGo('file',{est:'78001'});await w(700);v.querySelector('.v-eq').click();await w(80);out.push(LVREG['78001'].eq['LV Panel']==='done'&&Q[Q.length-1].type==='lvupsert');setTab('log');out.push(!document.body.dataset.view&&!!$('panelLog').offsetParent);return out.join()}""")
        check('الرئيسية وملف المقايسة: بتحفظ في السجل، والتراجع بيرجّع زي ما كان، والمنتهية مقفولة', r == ','.join(['true'] * 8), r)
        r = pg.evaluate("""()=>{const L=lvrBlank({est:'78002'});L.eq={'LV Panel':'req'};L.ts=5;LVREG['78002']=L;const B=lvrBlank({est:'77003'});B.eq={'LV Panel':'done'};B.ts=5;LVREG['77003']=B;logSave();lvrSave();
          const E=(k,f)=>kdList(k).filter(o=>/^7[78]00/.test(o.est)&&f(o)).map(o=>o.est).sort().join('+');const a=[E('mv',o=>1),E('mv',o=>!o.cur),E('lv',o=>1),E('lv',lvReady),pipeFor('77003').cur===null].join('|');delete LVREG['78002'];delete LVREG['77003'];lvrSave();return a}""")
        check('الإنجاز متقسم MV وLV، وLV الجاهزة لوحدها', r == '77001+77002+77003|77003|77003+78001+78002|77003+78001|true', r)
        pg.evaluate("Q.length=0;vwGo('board')"); pg.wait_for_timeout(900)
        if dev == 'كمبيوتر':
            def drag(est, stg):
                A = pg.evaluate("e=>{const r=[...document.querySelectorAll('.bd-card')].find(c=>c.textContent.includes(e)).getBoundingClientRect();return [r.x+r.width/2,r.y+18]}", est); B = pg.evaluate("s=>{const r=document.querySelector('[data-stg='+s+']').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}", stg)
                pg.mouse.move(*A); pg.mouse.down(); pg.mouse.move((A[0] + B[0]) / 2, B[1], steps=4); pg.mouse.move(*B, steps=4); pg.mouse.up(); pg.wait_for_timeout(200)
            drag('77002', 'email')
        else:
            pg.evaluate("VW.stage='sig';vwRender();[...document.querySelectorAll('.bd-card')].find(c=>c.textContent.includes('77002')).querySelector('.bd-mv').click();[...document.querySelectorAll('.popmenu button')][0].click()")
        check('الكود الداخلي ظاهر على كروت اللوحة', pg.evaluate("[...document.querySelectorAll('.bd-card')].some(c=>c.textContent.includes('77002')&&c.querySelector('.cdl').textContent==='Z77002')"))
        r = pg.evaluate("""async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),m=()=>document.querySelector('.v-ask'),out=[!!m()&&/ختم الاستشاري/.test(m().textContent)&&!Q.length&&LOG['77002'].stampC!=='OK'];m().querySelector('.ghost').click();out.push(!m()&&!Q.length);
          mvAsk(pipeFor('77002'),'email');m().querySelector('button').click();await w(100);out.push(LOG['77002'].stampC==='OK'&&LOG['77002'].sigA==='OK'&&!LOG['77002'].email&&pipeFor('77002').cur==='email'&&Q.length===1);[...document.querySelectorAll('.toast button')].pop().click();await w(80);out.push(LOG['77002'].stampC===''&&LOG['77002'].sigC==='OK');return out.join()}""")
        check('لوحة المراحل: النقل بيسأل الأول، والإلغاء مش بيسجّل، والتراجع شغال', r == 'true,true,true,true', r)
        r = pg.evaluate("""async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),m=$('smM'),out=[];smOpen('77001');await w(100);m.querySelector('.v-eq:not(.ok)').click();out.push(LOG['77001'].eq.TF==='done');m.querySelector('.sm-go').click();out.push(SM.step==='sig');m.querySelectorAll('.v-ok').length;for(let i=0;i<3;i++)m.querySelectorAll('.v-ok')[i].click();m.querySelector('textarea').value='مع المهندس';m.querySelector('.sm-go').click();
          const r=LOG['77001'];out.push([r.sigC,r.stampC,r.sigA,r.note].join('/')==='OK/OK/OK/مع المهندس'&&SM.est!=='77001');smClose();
          const top=q=>cmdFind(q)[0].t;const a=[top('7002 الأصول وقعوا'),top('ثيم ليلي'),top('78001'),top('7001 صدر اكسيل')];out.push(/توقيع الأصول.*77002/.test(a[0])&&/ثيم/.test(a[1])&&/ملف 78001/.test(a[2])&&/صدّر/.test(a[3])||a.join('|'));
          cmdOpen('7002 الأصول وقعوا');await w(80);document.querySelector('.cmd-i input').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));out.push(LOG['77002'].sigA==='OK'&&$('cmdM').classList.contains('hidden'));
          await phoDo('readwrite',s=>s.add({est:'77001',t:1,d:'data:image/gif;base64,R0lGODlhAQABAAAAACw='}));out.push((await phoDo('readonly',s=>s.index('est').getAll('77001'))).length>=1);out.push(!document.documentElement.hasAttribute('data-oldnav')&&($('side').offsetWidth>0)===(innerWidth>=1000));return out.join()}""")
        check('وضع الموقع وسطر الأوامر والصور', r == ','.join(['true'] * 7), r)
        pg.evaluate("[SYNC_URL,qOp,LOG,LVREG,window.confirm]=_k;logSave();lvrSave();setTab('msg')")
        check('مفيش أخطاء في الصفحة', not errs, errs[:3])
        c.close()
        # فتح الأداة كتطبيق مثبت: شاشة البدء الأول ومفيش أي شاشة بتبان قبلها، وبعدها الرئيسية
        c = b.new_context(service_workers='block', **kw); c.route('https://script.google.com/**', gas)
        c.add_init_script("""(()=>{Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false});const m=matchMedia.bind(window);window.matchMedia=q=>/standalone/.test(q)?{matches:true,media:q,addEventListener(){},addListener(){}}:m(q);
          const S=window.__S={vt:0,over:0,seen:0,off:0},v=document.startViewTransition;if(v)document.startViewTransition=function(f){if(!S.off)S.vt++;return v.call(document,f)};
          const t=()=>{const s=document.getElementById('splash');if(s){S.seen++;if(!s.classList.contains('out')&&![[.5,.5],[.5,.03],[.9,.5]].every(([x,y])=>{const e=document.elementFromPoint(innerWidth*x,innerHeight*y);return e&&e.closest('#splash')}))S.over++}else if(S.seen&&!S.off)S.off=performance.now();requestAnimationFrame(t)};t()})()""")
        pg = c.new_page(); pg.goto(URL); pg.wait_for_function('__S.off>0', timeout=9000)
        r = pg.evaluate("async()=>{const h=VW.v;setTab('log');await new Promise(r=>setTimeout(r,1700));return [__S.vt,__S.over,__S.off<6000,h,VW.v===''&&tab==='log'].join()}")
        check('شاشة البدء بتظهر الأول ومرة واحدة، وبعدها الرئيسية', r == '0,0,true,home,true', r)
        # المقايسة المكتوبة مرتين (801 وصف الشغل) وكل طرق الإضافة للسجلين
        r = pg.evaluate("""async()=>{const H=['الكود الداخلي للفرع','العنوان','نوع أمر العمل','رقم المحطة','المنطقة','الاستشاري','الأحداثيات'],X=[H,['K1','261900001','801 - تركيب عداد','011','الدلم','المكيال','24.1, 47.1'],['K2','261900001','802 - تمديد شبكة أرضية LV','011','الدلم','المكيال','24.2, 47.2'],['K3','261900002','402 - توصيل عداد','012','السيح','الصخرة','24.3, 47.3']];
          LVREG={'261900002':Object.assign(lvrBlank(),{est:'261900002',ts:1})};loadGrid(X,'t.xlsx',{silent:true});const out=[LVREG['261900002'].wtype.slice(0,3)+LVREG['261900002'].consultant+LVREG['261900002'].branch==='402الصخرةK3'];
          const ty=(id,v)=>{const e=$(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},ok=r=>r.branch==='K2'&&/^802/.test(r.wtype)&&r.consultant==='المكيال السعودي'&&r.region==='الدلم';
          for(const f of [()=>{lvRows=[];lvHeaders=[]},()=>lvLoadGrid(X,'t.xlsx')]){f();lvrNew();ty('lvr_est','261900001');out.push(ok(LVE.rec)&&$('lvr_consultant').value==='المكيال السعودي'&&!!$('lvrHint').querySelector('button'))}
          $('lvrHint').querySelector('button').click();out.push(LVE.rec.branch==='K1');ty('lvr_est','261900009');out.push(!LVE.rec.branch&&!LVE.rec.wtype);
          newEditor();ty('ed_est','261900001');out.push(ok(ED.rec));lvrNew({est:'261900001'});out.push(ok(LVE.rec));lvrNew({est:'261900001',branch:'K1'});out.push(/^801/.test(LVE.rec.wtype));
          out.push(lvrAddQuiet({est:'261900001'})&&ok(LVREG['261900001']),xlRowOf('261900001')[H[0]]==='K2'&&xlRowOf('261900001','K1')[H[0]]==='K1');
          const last=q=>{const L=[...document.querySelectorAll(q)];return L.length>1&&!L[0].classList.contains('is801')&&L.at(-1).classList.contains('is801')&&!!L.at(-1).querySelector('.tag801')};LVREG={};LOG={};
          $('search').value='2619';$('search').oninput();out.push(last('#results .res'));$('lvq').value='2619';lvSearch();out.push(last('#lvres .res'));$('lvrq').value='2619';lvrSearch();out.push(last('#lvrres .res'));$('lgq').value='2619';renderSearch();out.push(last('#lgres .lgbanner.maybe'));
          loadGrid(X.concat([['K4','261800001','801 - تركيب عداد','013','السيح','الصخرة','24.4, 47.4']]).sort((a,b)=>a===H?-1:b===H?1:a[1]-b[1]),'t.xlsx',{silent:true});bcOpen();out.push(last('.bccand label'));$('bcModal').remove();lvrNew();ty('lvr_est','261800001');out.push($('lvrHint').classList.contains('est-801')&&LVE.rec.branch==='K4');return out.join()}""")
        check('إضافة المقايسة للسجل: أمر العمل والاستشاري وباقي البيانات بتتملا لوحدها', r == ','.join(['true'] * 16), r)
        # الأسبوع: كليشة من نافذة الطباعة أو من الجدول، والرجوع لنفس المكان ونفس الأسبوع، ونسخ كليشة واحدة
        r = pg.evaluate("""async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),o=[];SVL={};const D=new Date();D.setDate(D.getDate()+16);while(D.getDay()===5)D.setDate(D.getDate()+1);const dt=ymd(D);
          ['261900001','261900002'].forEach((e,i)=>{const d={est:e,branch:'K'+(i+2),station:'011',region:'الدلم',consultant:'المكيال السعودي',desc:'',date:dt,time:'09:00',coords:'24.1, 47.1',link:''};svPut({key:'clx|'+e,kind:'clx',est:e,branch:d.branch,station:'011',label:JSON.stringify(d)},d)});
          vwGo('home');await w(700);WK.userSet=true;WK.start=wkStartOf(new Date(dt+'T00:00'));wkOpen();await w(800);const wk=ymd(WK.start);
          await wpOpen(wkRows());await w(300);let C='';const cp=copyText;copyText=async s=>{C=s;return true};document.querySelector('#wpModal .wp-copy').click();await w(150);o.push(C.split('رقم الطلب').length===2&&C.includes('261900001')&&document.querySelectorAll('#wpModal .wpcl.sent').length===1);
          const ed=[...document.querySelectorAll('#wpModal .wpcl')].at(-1).querySelectorAll('button');ed[2].click();await w(900);o.push(tab==='msg'&&!VW.v&&!!$('flBack').offsetParent);
          const i=document.querySelector('#mfields .mf[data-k=desc] :is(input,textarea)');i.value='وصف ت';i.dispatchEvent(new Event('input',{bubbles:true}));$('flBack').click();await w(1300);o.push(VW.v==='week'&&!!$('wpModal')&&ymd(WK.start)===wk,wkItems().some(d=>d.desc==='وصف ت'));
          $('wpModal').querySelector('[data-x]').click();HX.ov=null;await w(200);document.querySelector('.wk-row .wk-copy').click();await w(150);o.push(C.split('رقم الطلب').length===2&&VW.v==='week');
          document.querySelector('.wk-row').click();await w(900);setTab('forms');await w(500);o.push(!!$('flBack').offsetParent);$('flBack').click();await w(1200);o.push(VW.v==='week'&&!$('wpModal')&&ymd(WK.start)===wk);copyText=cp;return o.join()}""")
        check('الأسبوع: الرجوع من الكليشة لنفس النافذة ونفس الأسبوع، ونسخ كل كليشة لوحدها', r == ','.join(['true'] * 7), r)
        # فولدرات المقايسات: الصيغة، والناقص بس بيتعمل، والموجود زي ما هو
        r = pg.evaluate("""async()=>{const o=[],c=cols(),R=await navigator.storage.getDirectory(),h=await R.getDirectoryHandle('fd'+Date.now(),{create:true}),ls=async x=>{const a=[];for await(const [n] of x.entries())a.push(n);return a.sort().join()};LOG={};LVREG={};
          const X=[['الكود الداخلي للفرع','العنوان','نوع أمر العمل','رقم المحطة','المنطقة','الاستشاري'],['A9001','271900001','804 - تركيب محطة ش أرضية MV','1','المدينة  الصناعية','المكيال'],['A9002','271900002','805 - تركيب محول ش هوائية MV','1','العفجة','المكيال'],['A9003','271900003','802 - تمديد شبكة أرضية LV','1','مشرفة','المكيال'],['A9004','271900004','804 - تركيب محطة ش أرضية MV','1','حي تجربة','المكيال'],['A9005','271900005','804 - تركيب محطة ش أرضية MV','1','السلا م','المكيال']];loadGrid(X,'t.xlsx',{silent:true});
          const D=X.slice(1).map(r=>({est:r[1],branch:r[0],region:r[4]})),N=D.map(d=>fdName(d));o.push(N.map(n=>n.name).join()==='A9001-UG-Modon,A9002-OH-Al Afja,A9003-MP-Mishrfa,A9004-UG-؟,A9005-UG-Al Salam',N.map(n=>n.ok).join()==='true,true,false,false,true');
          const lv=await h.getDirectoryHandle('أصول-LV-MP',{create:true}),old=await h.getDirectoryHandle('A9001-UG-اسم قديم',{create:true});await old.getFileHandle('x.txt',{create:true});FD.h=h;FD.name='t';
          const m=await fdMake(D.map((d,i)=>({d,name:N[i].name,lv:N[i].lv})).filter(x=>fdValid(x.name)));o.push(m.made.length===3&&m.had.length===1,await ls(h)==='A9001-UG-اسم قديم,A9002-OH-Al Afja,A9005-UG-Al Salam,أصول-LV-MP',await ls(lv)==='A9003-MP-Mishrfa',await ls(old)==='x.txt');
          const m2=await fdMake(D.slice(0,3).map((d,i)=>({d,name:N[i].name,lv:N[i].lv})));o.push(m2.made.length===0);fdLearn('حي تجربة','Al Tagroba');o.push(fdName(D[3]).name==='A9004-UG-Al Tagroba',!fdValid('A1/b')&&!fdValid('x'));FD.h=null;localStorage.removeItem('secpc:fdareas');return o.join()}""")
        check('فولدرات المقايسات: الصيغة صح، وبيتعمل الناقص بس، والموجود مش بيتلمس', r == ','.join(['true'] * 9), r)
        # رقم لكل استشاري، والـ Functional Location من غير بادئة ثابتة
        r = pg.evaluate("""async()=>{const w=t=>new Promise(r=>setTimeout(r,t)),o=[],X=[['الكود الداخلي للفرع','العنوان','نوع أمر العمل','رقم المحطة','المنطقة','الاستشاري'],['A1','281900001','804 - MV','1','الهدا','شركة تطوير المشاريع PDC +المكيال'],['A2','281900002','804 - MV','1','الهدا','سعود كونسلت'],['A3','281900003','804 - MV','1','الهدا','الصخرة']];
          SVL={};WK.remote=[];localStorage.removeItem('secpc:phones');localStorage.setItem(MG,JSON.stringify({phone:'0500000009'}));loadGrid(X,'t.xlsx',{silent:true});
          const op=i=>{chosen=dataRows[i];$('approve').disabled=false;$('approve').click();setTab('msg');return M.phone};o.push(op(0)==='');
          const t=ymd(new Date()),sv=(e,c,p,d)=>{const x={est:e,branch:'',consultant:c,date:d||t,phone:p};svPut({key:'clx|'+e,kind:'clx',est:e,branch:'',station:'',label:JSON.stringify(x)},x)},ph=e=>(wkItems().find(d=>d.est===e)||{}).phone;
          sv('281900001','المكيال السعودي','');sv('281900002','سعود كونسلت','0500000001');sv('281900003','الصخرة','0577777777');sv('281900009','المكيال السعودي','','2026-01-05');await w(30);
          phSet('المكيال السعودي','0500000001');await w(30);phSet('سعود كونسلت','0500000002');await w(30);
          o.push(ph('281900001')==='0500000001',ph('281900002')==='0500000002',ph('281900003')==='0577777777',!ph('281900009'));
          localStorage.removeItem('secmsg:'+draftKey());o.push(op(0)==='0500000001',op(1)==='0500000002',op(2)==='');
          const c=document.querySelector('#mfields .mf[data-k=consultant] input');c.value='المكيال';c.dispatchEvent(new Event('input',{bubbles:true}));o.push(M.phone==='0500000001'&&document.querySelector('#mfields .mf[data-k=phone] input').value==='0500000001');
          c.value='الصخرة';c.dispatchEvent(new Event('input',{bubbles:true}));o.push(M.phone==='');const p=document.querySelector('#mfields .mf[data-k=phone] input');p.value='0500000003';p.dispatchEvent(new Event('input',{bubbles:true}));p.dispatchEvent(new Event('change',{bubbles:true}));o.push(phOf('الصخرة')==='0500000003',wpText({est:'1',consultant:'سعود كونسلت'}).includes('0500000002'));
          const q=FORMS.findIndex(f=>f.name==='RMU'),u={key:q+':0',f:FORMS[q],i:q,j:0};op(0);values={};ensureDefaults(u);const P=SS_PREFIX,C=s=>{dataRows[0][cols().station]=s;values[u.key]={};ensureDefaults(u);return values[u.key].C4};o.push(C('152')===P+'000152',C('015980')===P+'015980',C('S/S-12643')===P+'012643',C('N/A')===P&&C('0')===P);
          values[u.key]={C4:P};dataRows[0][cols().station]='152';ensureDefaults(u);o.push(values[u.key].C4===P+'000152');values[u.key]={C4:P+'777'};ensureDefaults(u);o.push(values[u.key].C4===P+'777',lvDefaults({station:'1496'}).D6===P+'001496',estSeed('lv',{est:'281900001'}).ssloc===P+'000152');
          quantities={};quantities[q]=1;values={};setTab('forms');renderChoices();await w(200);const f=document.querySelector('#paper input[data-a=C4]');f.value=P+'000999';f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}));o.push(!JSON.stringify(ACD).includes('000999')&&!f.getAttribute('list'));localStorage.removeItem('secpc:phones');localStorage.removeItem(MG);return o.join()}""")
        q_ = pg.evaluate("""async()=>{const o=[],R=await navigator.storage.getDirectory(),h=await R.getDirectoryHandle('fx'+Date.now(),{create:true}),ls=async x=>{const a=[];for await(const [n] of x.entries())a.push(n);return a.sort().join()};
          const old=await h.getDirectoryHandle('A9001-UG-Modon',{create:true}),k=await old.getFileHandle('a.xlsx',{create:true}),w=await k.createWritable();await w.write('old');await w.close();const lv=await h.getDirectoryHandle('أصول-LV-MP',{create:true});
          const B=new Blob(['new']),sb=saveBlob;let dn=[];saveBlob=(b,n)=>dn.push(n);FD.h=h;FD.name='t';FD.exp=true;
          const r=await fdOut(B,'a.xlsx',{est:'1',branch:'A9001',region:'مشرف'});o.push(r.folder==='A9001-UG-Modon'&&r.file==='a (2).xlsx',await ls(old)==='a (2).xlsx,a.xlsx',await (await k.getFile()).text()==='old',dn.length===0);
          const l=await fdOut(B,'b.pdf',{est:'2',branch:'A9002',region:'العفجة'},{lv:true,t:'Cable'});o.push(l.folder==='A9002-Cable-Al Afja'&&await ls(lv)==='A9002-Cable-Al Afja');
          await fdOut(B,'c.pdf',{est:'3',branch:'',region:''});o.push(dn.join()==='c.pdf');FD.exp=false;await fdOut(B,'d.pdf',{est:'1',branch:'A9001',region:''});o.push(dn.join()==='c.pdf,d.pdf');FD.exp=true;FD.h=null;saveBlob=sb;return o.join()}""")
        check('التصدير بيتحفظ في فولدر المقايسة ومش بيكتب فوق ملف موجود', q_ == ','.join(['true'] * 7), q_)
        check('رقم التواصل حسب الاستشاري، وFunctional Location برقم المحطة ومن غير اقتراحات محفوظة', r == ','.join(['true'] * 21), r)
        c.close()
    b.close()
srv.shutdown()
print('\nالنتيجة:', 'كله تمام ✔' if not fails else 'فشل ✘ ' + ' | '.join(fails))
sys.exit(1 if fails else 0)
