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
sw_v = re.search(r"sec-pc-(v\d+)", open(os.path.join(ROOT, 'sw.js'), encoding='utf-8').read()).group(1)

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
        check('مفيش أخطاء في الصفحة', not errs, errs[:3])
        c.close()
    b.close()
srv.shutdown()
print('\nالنتيجة:', 'كله تمام ✔' if not fails else 'فشل ✘ ' + ' | '.join(fails))
sys.exit(1 if fails else 0)
