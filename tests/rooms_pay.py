"""Room options, room details, payment marks, hotel counts and the filter skeleton."""
import os,time;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang,sz in(('en-GB',(390,844)),('ar-SA',(390,844)),('en-US',(360,724))):
    l=lang if lang=='en-US' else lang[:2];pg=b.new_context(viewport={'width':sz[0],'height':sz[1]},device_scale_factor=2,has_touch=True,is_mobile=True,locale=lang).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(6000)
    ok=lambda n,v:print(l,'ok ' if v else 'FAIL',n);W=pg.wait_for_timeout;S=lambda n:pg.screenshot(path=f'tests/shots/{l}-rm-{n}.png');T=lambda q,ms=700:(pg.locator(q).first.tap(),W(ms));num=lambda s:int(''.join(c for c in s if c.isdigit() and c.isascii()) or 0);V='#scr>.scr:last-child '
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate('setInsets(34)');pg.fill('#id','500000000');pg.fill('#pw','secret1');pg.evaluate('A.login()');W(1000)
    for c in('madinah','jeddah','riyadh','dubai','doha','cairo','manama','makkah'):
        pg.evaluate(f"A.city('{c}')");W(2400);n=pg.locator(V+'.hc9').count();im=pg.evaluate("[...document.querySelectorAll('#scr>.scr:last-child .hc9')].map(e=>e.querySelector('img').src)");ok(f'{c} {n} hotels, different first photos',n>=8 and len(set(im))==n)
        if c!='makkah':pg.evaluate("goBack()");W(500)
    ok('no cancellation tag',pg.locator(V+'.fc9').count()==0);S('list')
    t=time.time();pg.locator(V+'[data-a=hq][data-v=free]').tap();W(250);ok('skeleton shows',pg.locator(V+'.skh').count()==4 and pg.locator(V+'.hc9').count()==0);S('sk');pg.locator(V+'.hc9').first.wait_for();d=time.time()-t;ok(f'results after {d:.1f}s',1.9<d<3);T(V+'[data-a=hq][data-v=free]',2500)
    T(V+'[data-a=hfo]');T('[data-a=hst]',300);T('[data-a=okS]',300);ok('sheet filter skeleton',pg.locator(V+'.skh').count()==4);W(2300);pg.evaluate("A.hclr()");W(2400);T(V+'[data-a=hview][data-v=map]',900);S('map');T(V+'[data-a=hview][data-v=grid]',900);ok('grid shows the same hotels',pg.locator(V+'.gc5').count()>=8);S('grid');T(V+'[data-a=hq][data-v="5"]',250);ok('grid skeleton',pg.locator(V+'.gd5 .skh').count()==6);W(2300);T(V+'[data-a=hq][data-v="5"]',2500);T(V+'[data-a=hview][data-v=list]',700);ok('back to list',pg.locator(V+'.hc9').count()>=8)
    pg.evaluate("A.hotel('hyatt')");W(900);pg.locator(V+'.rc9s').scroll_into_view_if_needed();pg.evaluate("document.querySelector('#scr>.scr:last-child .rmh').scrollIntoView();document.querySelector('#scr>.scr:last-child .body').scrollTop-=140");W(400);S('1')
    foot=lambda:num(pg.locator(V+'.foot .pz').inner_text());ok('five rooms, two standard views',pg.locator(V+'.vw9').count()==5 and len(set(pg.locator(V+'.vw9').nth(i).inner_text() for i in(0,1)))==2);ok('old price on all options and the bar',pg.locator(V+'.opt9 .old').count()==3 and pg.locator(V+'.foot .old').count()==1);ok('3 options, standard',pg.locator(V+'.rc9.on .opt9').count()==3);b0=foot()
    T(V+'.opt9[data-v="0,hb"]');ok('dinner costs more',foot()>b0);ok('row price is total',num(pg.locator(V+'.opt9.on .opp').inner_text())==foot());S('2')
    T(V+'[data-a=rsel][data-v="3"]',1000);b2=foot();ok('executive opens alone',pg.locator(V+'.rcb').count()==1);S('3');T(V+'[data-a=rfree]');ok('refund adds to price',foot()>b2);S('4')
    T(V+'.rc9.on .rdl',1000);S('d1');ok('details open',pg.locator('#sheet.on .r3d img').count()==1);pg.evaluate("document.querySelector('#sheet .bd').scrollTop=9999");W(300);S('d2');ok('old price in details',pg.locator('#sheet .ft .old').count()==1);T('#sheet .opt9[data-v="3,bb"]',600);pr=num(pg.locator('#sheet .ft .pz').inner_text());T('[data-a=rtake]',800);ok('sheet choice carries over',foot()==pr and pg.locator('#sheet.on').count()==0)
    T(V+'[data-a=rdet][data-v="4"] >> nth=0',1000);S('d3');pg.evaluate('A.close()');W(500);T(V+'[data-a=rdet][data-v="1"] >> nth=0',1000);S('d4');pg.evaluate('A.close()');W(500)
    f=foot();T(V+'[data-a=selR]',900);S('pax');ok('old price in checkout',pg.locator(V+'.foot .old').count()==1);T('[data-a=svp][data-v="0"]',300);T('[data-a=svp][data-v="1"]',300);T('[data-a=toPay]',900);ok('checkout total matches',str(f) in pg.locator(V).inner_text().replace(',','').replace('٬',''))
    pg.evaluate("S.cards=[{b:'mada',n:'1234',h:'Ahmad Al-Masri',e:'12/29'},{b:'VISA',n:'1111',h:'Ahmad Al-Masri',e:'10/28'},{b:'MC',n:'4444',h:'Ahmad Al-Masri',e:'12/29'}];S.card=0;window.IOS=1;goBack()");W(500);T('[data-a=toPay]',900);S('pay');ok('payment marks',pg.locator(V+'.pl9 img').count()==4)
    T('[data-a=go][data-v=addcard]',900);pg.locator('#cn').tap();pg.keyboard.type('4111111111111111');W(400);S('card');ok('mark on card',pg.locator('#cb1 img').count()==1)
    w=pg.evaluate("document.documentElement.scrollWidth");ok('no sideways overflow',w<=sz[0])
print('errors',errs)
