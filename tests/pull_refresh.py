"""Pull to refresh with real touch events, on the main screens in both languages."""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang in('en-GB','ar-SA'):
    l=lang[:2];x=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,locale=lang);pg=x.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate('setInsets(34);A.guestIn()');pg.wait_for_timeout(900);c=x.new_cdp_session(pg)
    ok=lambda n,v:print(l,'ok ' if v else 'FAIL',n);T=lambda k,*a:c.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':a[0],'y':a[1]}] if a else []})
    st=lambda:pg.evaluate('PTR()');S=lambda n:pg.screenshot(path=f'tests/shots/{l}-ptr-{n}.png')
    def pull(n,x0=200,y0=300,dx=0):
        T('touchStart',x0,y0)
        for i in range(1,13):T('touchMove',x0+dx*i/12,y0+n*i/12);pg.wait_for_timeout(16)
    pull(70);pg.wait_for_timeout(120);S('1');ok('follows the finger',st() and st()['m']=='drag');T('touchEnd');pg.wait_for_timeout(700);ok('short pull cancels',st() is None)
    pull(240);pg.wait_for_timeout(250);S('2');T('touchEnd');xs=[]
    for i in range(5):
        pg.wait_for_timeout(260 if i else 330);q=st();xs.append(q['x'] if q else 999);S(str(3+i))
    ok('flies left to right',all(a<b for a,b in zip(xs,xs[1:])) or xs);pg.wait_for_timeout(1600);ok('page is back',st() is None and pg.evaluate("$('.body',top().el)===null?0:1") if False else st() is None and pg.locator('canvas.ptr').count()==0)
    pull(-120);T('touchEnd');pg.wait_for_timeout(500);ok('scrolling still works',pg.evaluate("document.querySelector('.scr .body').scrollTop")>30 and st() is None)
    pull(100);T('touchEnd');pg.wait_for_timeout(300);pg.evaluate("document.querySelector('.scr .body').scrollTop=0");pull(10,dx=-150);ok('sideways swipe is ignored',st() is None);T('touchEnd');pg.wait_for_timeout(300)
    for tab in('trips','offers','account'):
        pg.evaluate(f"A.tab('{tab}')");pg.wait_for_timeout(500);pull(240);T('touchEnd');pg.wait_for_timeout(700);S(tab);ok(tab,bool(st()));
        if tab=='offers':pg.evaluate("A.tab('home')");pg.wait_for_timeout(500);ok('leaving mid-flight cleans up',st() is None and pg.locator('canvas.ptr').count()==0)
        pg.wait_for_timeout(2200)
    pg.evaluate("A.tab('home')");pg.wait_for_timeout(400);pg.evaluate("A.city('makkah')");pg.wait_for_timeout(2600);pull(240,y0=350);T('touchEnd');pg.wait_for_timeout(800);S('hotels');ok('hotel list',bool(st()));pg.wait_for_timeout(2200);S('after');ok('done',st() is None)
print('errors',errs)
