"""Greeting, bell count, notification list and links."""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang,w in(('en-GB',390),('ar-SA',390),('en-US',360)):
    l=lang if w==360 else lang[:2];pg=b.new_context(viewport={'width':w,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,locale=lang).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(5000)
    ok=lambda n,v:print(l,'ok ' if v else 'FAIL',n);V='#scr>.scr:last-child ';T=lambda q,ms=700:(pg.locator(V+q).first.tap(),pg.wait_for_timeout(ms));S=lambda n:pg.screenshot(path=f'tests/shots/{l}-nt-{n}.png');nm='عزير أحمد' if l=='ar' else 'Ozeer Ahmed'
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate("setInsets(34);A.guestIn()");pg.wait_for_timeout(2200)
    ok('greeting',pg.locator(V+'.gr9 b').inner_text() in('Marhaban','مرحبًا'));ok('4 unread',pg.locator('.bl9 i').inner_text()=='4');S('home')
    a=pg.locator('.gr9').bounding_box();c=pg.locator('.hl9').bounding_box();f=pg.locator('.t3').bounding_box();ok('order: greeting, headline, tabs',a['y']<c['y']<f['y'])
    T('.bl9',900);S('list');ok('list',pg.locator(V+'.nt9').count()==4);T('.nt9[data-v=n1]',1000);ok('opens hotel',pg.locator(V+'.rc9s').count()==1);pg.evaluate('goBack()');pg.wait_for_timeout(700);ok('marked read',pg.locator(V+'.nt9.un').count()==3);T('.nt9[data-v=n3]',1000);ok('opens cruises',pg.evaluate("S.mode")=='cruise' and pg.locator(V+'.t3').count()==1);ok('count drops',pg.locator('.bl9 i').inner_text()=='2')
    T('.bl9',900);T('[data-a=nall]');ok('all read',pg.locator(V+'.nt9.un').count()==0);pg.evaluate('goBack()');pg.wait_for_timeout(700);ok('badge gone',pg.locator(V+'.bl9 i').count()==0)
    pg.evaluate("TjUp('new',JSON.stringify({build:999,version:'9',notes:{}}))");T('.bl9',900);ok('design update listed',pg.locator(V+'.nt9').count()==5)
    pg.evaluate("A.tab('home')");pg.wait_for_timeout(600);tb=pg.locator('#tabs button[data-v]');ok('tabs, wishlist last',tb.count()==4 and tb.nth(3).get_attribute('data-v')=='saved');bx=pg.locator(V+'.gt9 button');ok('two icons top',bx.count()==2)
    tb.nth(3).tap();pg.wait_for_timeout(700);n0=pg.locator(V+'.hc9').count();ok('wishlist opens',n0==1 and pg.locator('#tabs.hide').count()==0);S('wish');T('.hc9 .ht',600);S('empty');ok('empty state',pg.locator(V+'.hc9').count()==0);T('[data-a=ngo]',700);ok('back to search',pg.locator(V+'.gr9').count()==1);T('.hi2 .ht',900);tb.nth(3).tap();pg.wait_for_timeout(700);ok('saved from home shows',pg.locator(V+'.hc9').count()==1)
    tb.nth(0).tap();pg.wait_for_timeout(700);T('.av9',800);ok('profile opens',pg.locator('#tabs.hide').count()==1);S('profile');T('[data-a=back]',700);ok('back works',pg.locator(V+'.gr9').count()==1)
    T('.av9',800);T('[data-a=langs]',600);pg.locator('#sheet [data-v='+('en' if l=='ar' else 'ar')+']').tap();pg.wait_for_timeout(1000);ok('language keeps profile open',pg.locator('#tabs.hide').count()==1);pg.evaluate('goBack()');pg.wait_for_timeout(600);ok('then home',pg.locator(V+'.gr9').count()==1)
print('errors',errs)
