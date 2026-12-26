import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
import os
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
  for lang in('en-GB','ar-SA'):
    l=lang[:2];pg=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,timezone_id='Asia/Riyadh',locale=lang).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(6000)
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate('setInsets(34)');pg.fill('#id','500000000');pg.fill('#pw','secret1');pg.evaluate("A.login()");pg.wait_for_timeout(900)
    S=lambda n,w=700:(pg.wait_for_timeout(w),pg.screenshot(path=f'tests/shots/{l}-{n}.png'))
    T=lambda q,w=600:(pg.locator('#scr>.scr:last-child '+q+' >> visible=true').first.tap(),pg.wait_for_timeout(w))
    H=lambda q,w=600:(pg.locator('#sheet '+q).first.tap(),pg.wait_for_timeout(w))
    ok=lambda n,c:print(l,'ok ' if c else 'FAIL',n);bk=lambda:(pg.evaluate('goBack()'),pg.wait_for_timeout(600))
    S('d');T('[data-a=tb3][data-v=flight]',260);S('d-flying',0);S('d-flight',1200);T('[data-a=where][data-v=fr]',900);S('air');ok('airport icons',pg.locator('.ap9 .lm').count()==10);pg.locator('.ap9.on').tap();pg.wait_for_timeout(700);T('[data-a=findF]',3200);ok('flights',pg.locator('.fl').count()>9);T('[data-a=editF]',700);ok('edit returns to D',pg.locator('.t3 .on[data-v=flight]').count()==1)
    T('[data-a=tb3][data-v=package]',1200);S('d-package');T('[data-a=tb3][data-v=cruise]',1300);S('d-cruise');T('[data-a=creg]');H('[data-v=red]',900);ok('region',pg.evaluate('S.creg')=='red');T('[data-a=cmo]');H('[data-v="3"]',900);T('[data-a=crp]');H('[data-v="1"]',200);H('[data-a=okS]');T('[data-a=findC]',800);S('cruises');ok('cruise list',pg.locator('.ports').count()==2);T('[data-a=req]');H('[data-a=reqok]');S('req');ok('request',pg.locator('#sheet .emp').count()==1);H('[data-a=close] >> nth=1');bk()
    T('[data-a=tb3][data-v=visa]',1300);S('d-visa');T('[data-a=vto]');H('[data-v=jp]',900);T('[data-a=vnat]');H('[data-a=vnok] >> nth=2');T('[data-a=findV]',800);S('visa');ok('visa page',pg.locator('.vh').count()==1);bk()
    T('[data-a=tb3][data-v=hotel]',1300);T('[data-a=where]');H('[data-a=place]');T('[data-a=findH]',3200);ok('hotels',pg.locator('.hc').count()>1);bk()
    ev=pg.evaluate;ev("document.querySelector('#scr>.scr:last-child .body').scrollTop=700");S('px0',400);ev("[...document.querySelectorAll('#scr>.scr:last-child .hs')].forEach(e=>e.scrollLeft=(document.dir==='rtl'?-1:1)*150)");m=[]
    for q in range(8):m.append(round(ev("document.querySelector('#scr>.scr:last-child .hi2 img')._px"),1));pg.wait_for_timeout(50)
    print(l,'parallax eases',m);S('px1',500)
    ev("goBack();document.querySelector('#scr>.scr:last-child .body').scrollTop=0;A.city('makkah')");pg.wait_for_timeout(3000);ok('cards',pg.locator('.hc9').count()>1);S('hotels',200);ev("document.querySelector('.cg')&&(document.querySelector('.cg').scrollLeft=(document.dir==='rtl'?-1:1)*400)");S('hotels-swipe',700);T('.mp9',900);S('map');T('.mp9',600);T('[data-a=hq]',500);S('hotels-f');T('[data-a=hq]',400);ev("A.hso()");S('sort');ev("A.close();A.hotel('conradmak')");S('hotel',900);ev("document.querySelector('.gal').scrollLeft=(document.dir==='rtl'?-1:1)*170");S('gal',500);ev("goBack()");pg.wait_for_timeout(500);ev("goBack()");pg.wait_for_timeout(500);ev("A.where('h')");S('where',800);ev("A.close()");ev("A.cal('h')");S('cal',700);ev("A.close()");ev("A.tab('trips')");S('trips',800);ev("A.tab('account')");S('acct',800)
print('errors',errs)
