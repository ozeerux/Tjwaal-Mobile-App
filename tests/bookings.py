"""My bookings: order, groups, filters, actions, cancel, book again."""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang,w in(('en-GB',390),('ar-SA',360)):
    pg=b.new_context(viewport={'width':w,'height':844},has_touch=True,is_mobile=True,locale=lang).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(6000);ok=lambda n,v:print(lang,'ok ' if v else 'FAIL',n);W=pg.wait_for_timeout;V='#scr>.scr:last-child ';C=lambda q:pg.locator(V+q).count()
    pg.add_init_script("window.C=[];window.Native=new Proxy({},{get:(t,k)=>(...a)=>{C.push([k,...a])}})")
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate("setInsets(34);A.guestIn()");W(900)
    pg.evaluate("S.trips.push({k:'hotel',ref:'TJPAST1',st:1,id:'hyatt',a:Date.now()-864e5*30,b:Date.now()-864e5*27,sum:2000,n:'A'});A.tab('trips')");W(800)
    ok('one next trip, flight first on the same day',C('.th5')==1 and 'TJF9Q55' in pg.locator(V+'.th5').inner_text());ok('status pill top right on every booking',pg.evaluate("[...document.querySelectorAll('#scr>.scr:last-child .th5,#scr>.scr:last-child .tr9:not([hidden] *)')].every(e=>{const p=e.querySelector('.ts5').getBoundingClientRect(),c=e.getBoundingClientRect();return p.top-c.top<20&&(document.dir==='rtl'?p.left-c.left:c.right-p.right)<20})"));ok('later, past',C('.tb5 .tr9.up')==2 and C('.tr9.past')==1);ok('cancelled folded',pg.locator(V+'.tz5').is_hidden())
    pg.locator(V+'[data-a=tcan]').tap();W(500);ok('unfolds',pg.locator(V+'.tz5').is_visible());pg.locator(V+'[data-a=tcan]').tap();W(300);ok('folds',pg.locator(V+'.tz5').is_hidden())
    pg.locator(V+'[data-a=tref]').tap();pg.locator(V+'[data-a=tdir]').tap();W(300);c=pg.evaluate('C');ok('code copied, maps opened',['copy','TJF9Q55'] in c and any(x[0]=='open' and 'google.com/maps' in x[1] for x in c))
    for k in('hotel','flight','package'):pg.locator(V+f'[data-a=bt][data-v={k}]').tap();W(400);ok(k+' filter',C('.th5')==1)
    pg.locator(V+'[data-a=bt][data-v=hotel]').tap();W(400);pg.locator(V+'.tr9.past [data-a=tagain]').tap();W(1000);ok('book again opens hotel',C('.rc9s')==1);pg.evaluate('goBack()');W(600)
    pg.locator(V+'.tp5').tap();W(900);ok('details open',C('.tq5')==1);pg.locator(V+'[data-a=cancel]').tap();W(600);pg.locator('#sheet [data-a=cancel2]').tap();W(900);ok('cancelled in place',C('.th5.off')==1 and C('[data-a=cancel]')==0 and C('[data-a=tagain]')==1);pg.evaluate('goBack()');W(700);ok('list updated',C('.te5')==1 and pg.locator(V+'.tz5').is_hidden());pg.evaluate("S.trips=S.trips.filter(t=>t.ref!=='TJPAST1');refreshTrips=0;A.bt('flight');A.bt('hotel')");W(500);ok('opens by itself when only cancelled are left',pg.locator(V+'.tz5').is_visible())
    pg.locator(V+'[data-a=tcan]').tap();W(300);ok('toggle works when it starts open',pg.locator(V+'.tz5').is_hidden());pg.evaluate("A.myb('flight')");W(700);ok('profile shortcut filters',pg.locator(V+'.tc5 .on').get_attribute('data-v')=='flight');ok('no sideways overflow',pg.evaluate('document.documentElement.scrollWidth')<=w)
print('errors',errs)
