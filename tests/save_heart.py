"""Saving a hotel: heart burst, then clean up."""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang in('en-GB','ar-SA'):
    l=lang[:2];pg=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,locale=lang).new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    ok=lambda n,v:print(l,'ok ' if v else 'FAIL',n);S=lambda n:pg.screenshot(path=f'tests/shots/{l}-heart-{n}.png')
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate("setInsets(34);A.guestIn();A.city('makkah')");pg.wait_for_timeout(3000)
    h=pg.locator('.hc9 .ht').first;was=h.evaluate("e=>e.classList.contains('on')")
    if was:h.tap();pg.wait_for_timeout(200)
    S(0);h.tap();pg.wait_for_timeout(120);S(1);ok('burst',pg.locator('.hb').count()==1);pg.wait_for_timeout(170);S(2);pg.wait_for_timeout(1100);S(3);ok('cleaned up',pg.locator('.hb').count()==0);ok('saved',h.evaluate("e=>e.classList.contains('on')"));ok('stayed on list',pg.locator('.gt').count()==0)
    h.tap();pg.wait_for_timeout(100);ok('unsave has no burst',pg.locator('.hb').count()==0)
    pg.locator('.hc9 h3').first.tap();pg.wait_for_timeout(900);S('hotel')
print('errors',errs)
