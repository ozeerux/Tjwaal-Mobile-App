"""Home sections: deal banners, featured hotels by city, top destinations."""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang,w in(('en-GB',390),('ar-SA',360)):
    l=lang[:2];pg=b.new_context(viewport={'width':w,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,locale=lang).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(6000)
    ok=lambda n,v:print(l,'ok ' if v else 'FAIL',n);W=pg.wait_for_timeout;V='#scr>.scr:last-child '
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate('setInsets(34);A.guestIn()');W(1500)
    ok('8 banners, all loaded',pg.evaluate("(e=>e.length===8&&e.every(i=>i.naturalWidth>800))([...document.querySelectorAll('.dl5 img')])"))
    for c in('riyadh','makkah','jeddah','madinah','dubai','doha','manama','cairo'):
        if c!='riyadh':pg.locator(f'[data-a=fcity][data-v={c}]').tap();W(500)
        n=pg.locator('#fc5 .fc5').count();ok(f'{c}: {n} hotels, photos load, rating out of 5',n==6 and pg.evaluate("[...document.querySelectorAll('#fc5 img')].every(i=>i.complete&&i.naturalWidth>0)&&[...document.querySelectorAll('#fc5 .st5')].every(e=>+e.textContent<=5&&+e.textContent>3)"))
    pg.locator('#fc5 .ht').first.tap();W(500);ok('heart saves, stays on home',pg.evaluate('S.fav.length')>=1 and pg.locator(V+'.gr9').count()==1)
    pg.locator('#fc5 .fc5 h3').first.tap();W(900);ok('hotel opens',pg.locator(V+'.rc9s').count()==1);pg.evaluate('goBack()');W(600);ok('city kept on return',pg.locator('.ft5 .on').get_attribute('data-v')=='cairo')
    ok('8 destinations',pg.locator('.ds5').count()==8)
    for q in('.ds5[data-v=doha]','.dl5[data-v=bahrain]','[data-a=fcall]'):pg.locator(q).tap();W(2600);ok(q+' opens hotels',pg.locator(V+'.hc9').count()>0);pg.evaluate('goBack()');W(600)
    pg.locator('.dl5[data-v=london]').tap();W(400);ok('no dead end',pg.locator(V+'.gr9').count()==1);ok('no sideways overflow',pg.evaluate('document.documentElement.scrollWidth')<=w)
print('errors',errs)
