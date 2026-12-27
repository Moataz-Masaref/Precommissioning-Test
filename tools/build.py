# يبني app.js و app.css من الأجزاء اللي في src/ (كل جزء = خاصية في الأداة)
#   python3 tools/build.py          ← يبني الملفات
#   python3 tools/build.py --check  ← يتأكد إن الملفات المنشورة مطابقة للمصدر ورقم النسخة متطابق
import sys, glob, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def cat(d, ext):
    fs = sorted(glob.glob(f'{R}/src/{d}/*.{ext}'))
    assert fs, f'مفيش ملفات في src/{d}'
    return b''.join(open(f, 'rb').read() for f in fs)
out = {'app.js': cat('js', 'js'), 'app.css': cat('css', 'css')}
if '--check' not in sys.argv:
    for n, b in out.items(): open(f'{R}/{n}', 'wb').write(b)
    print('✔ اتبنى app.js و app.css'); sys.exit(0)
bad = [n for n, b in out.items() if open(f'{R}/{n}', 'rb').read() != b]
if bad: sys.exit('✘ الملفات دي مش مطابقة للمصدر في src/: ' + ', '.join(bad) + ' — شغّل python3 tools/build.py')
js = out['app.js'].decode('utf-8'); sw = open(f'{R}/sw.js', encoding='utf-8').read(); html = open(f'{R}/index.html', encoding='utf-8').read()
v_sw = re.search(r"sec-pc-([vV]\d+(?:\.\d+)?)", sw); v_html = re.search(r'vbadge">([vV]\d+(?:\.\d+)?)<', html)
v_app = re.search(r'window\.APPV="([vV]\d+(?:\.\d+)?)"', html)
vs = {'APPV': v_app and v_app.group(1), 'sw.js': v_sw and v_sw.group(1), 'index.html': v_html and v_html.group(1)}
if None in vs.values() or len(set(vs.values())) != 1: sys.exit('✘ رقم النسخة مش متطابق: ' + str(vs))
# كل الملفات اللي الـ service worker بيحفظها لازم تكون موجودة، وإلا الأداة مش هتشتغل أوفلاين
core = re.search(r'const CORE = \[(.*?)\];', sw, re.S)
assets = re.findall(r"'\./([^']*)'", core.group(1)) if core else []
if not assets: sys.exit('✘ مش لاقي قايمة الملفات CORE في sw.js')
miss = [a for a in assets if a and not os.path.exists(f'{R}/{a}')]
if miss: sys.exit('✘ ملفات ناقصة من sw.js: ' + ', '.join(miss))
print('✔ المصدر مطابق، النسخة', vs['sw.js'], '، وكل ملفات الأوفلاين موجودة (', len(assets), ')')
