"""Hotel search animation: runs, counts to the real total, and gives way to the list."""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang,w,rm in(('en-GB',390,'no-preference'),('ar-SA',360,'no-preference'),('en-US',390,'reduce')):
    pg=b.new_context(viewport={'width':w,'height':844},has_touch=True,is_mobile=True,locale=lang,reduced_motion=rm).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));ok=lambda n,v:print(lang,'ok ' if v else 'FAIL',n)
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate("setInsets(34);A.guestIn()");pg.wait_for_timeout(900)
    for c in('dubai','riyadh','cairo'):
        r=pg.evaluate("""c=>new Promise(d=>{A.city(c);const s=[],t=setInterval(()=>{const e=document.querySelector('#ldh');if(e)s.push([+document.querySelector('#ldn').textContent,e.querySelectorAll('rect.on').length,document.querySelector('#ldw').textContent,e.scrollWidth<=innerWidth]);else if(s.length){clearInterval(t);d(s)}},30)})""",c)
        pg.wait_for_timeout(900);n=pg.evaluate("document.querySelectorAll('#scr>.scr:last-child .hc9').length");cs=[x[0] for x in r]
        ok(f'{c}: counts up to {cs[-1]}, all windows lit, list shows {n}',cs==sorted(cs) and cs[-1]==n and r[-1][1]==22 and all(x[3] for x in r) and not any(x[0]==1 and x[2].startswith('hotels') for x in r))
        pg.evaluate('goBack()');pg.wait_for_timeout(600)
    pg.evaluate("A.city('doha')");pg.wait_for_timeout(500);pg.evaluate('goBack()');pg.wait_for_timeout(2200);ok('leaving halfway is safe',pg.locator('#scr>.scr:last-child .gr9').count()==1)
print('errors',errs)
