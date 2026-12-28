"""Taji the mascot: in the Tjwaal theme only, in the right places, moving, and never on results, rooms or payment."""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang,w,rm in(('en-GB',390,'no-preference'),('ar-SA',360,'no-preference'),('en-US',360,'reduce')):
    l=lang[:2]+('r' if rm=='reduce' else '');c=b.new_context(viewport={'width':w,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,locale=lang,reduced_motion=rm);pg=c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(6000);W=pg.wait_for_timeout;ok=lambda n,v:print(l,'ok ' if v else 'FAIL',n);J=pg.evaluate
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');J("setInsets(34);A.guestIn()");W(900)
    # poses that can be seen on the top screen (or sheet), and whether anything sticks out sideways
    see=lambda q='#scr>.scr:last-child':J("q=>[...document.querySelectorAll(q+' .tj5')].filter(e=>e.getClientRects().length).map(e=>e.className.match(/t-(\\w+)/)[1])",q)
    fit=lambda:J("[...document.querySelectorAll('#scr>.scr:last-child .tj5')].filter(e=>e.getClientRects().length&&!e.closest('.tjf')).every(e=>{const r=e.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1})&&document.querySelector('#scr>.scr:last-child').scrollWidth<=innerWidth")
    shot=lambda n:pg.screenshot(path=f'tests/shots/{l}-tj-{n}.png')
    # Coral: never
    n=0
    for k in('offers','trips','saved','home'):J("k=>A.tab(k)",k);W(450);n+=len(see())
    J("A.go('help')");W(500);n+=len(see());J('goBack()');W(500);J("A.city('doha')");W(300);n+=len(see());ok('Coral keeps the moon',J("getComputedStyle(document.querySelector('.ld .pln')).display")!='none');W(2600);J('goBack()');W(500)
    ok('Coral has no Taji',n==0)
    # pick Tjwaal: hello once
    J("A.tab('account')");W(600);pg.locator('[data-a=theme][data-v=tjwaal]').tap();W(1900);ok('says hello','wave' in see('#sh') or pg.locator('.th9').is_visible());shot('hi');pg.locator('.th9 .btn').tap();W(900);ok('tour 2',pg.locator('.th9 .t-fly').is_visible());shot('hi2');pg.locator('.th9 .btn').tap();W(900);shot('hi3');pg.locator('.th9 .btn').tap();W(700);ok('tour closes',pg.locator('.th9:visible').count()==0)
    ok('waves on the guest profile',see()==['wave'] and fit());J("document.querySelector('#scr>.scr:last-child .body').scrollTop=0");W(200);shot('account')
    J("A.theme('coral')");W(400);J("A.theme('tjwaal')");W(1700);ok('hello only once',pg.locator('.th9:visible').count()==0);J('goBack()');W(600)
    for k,want in(('offers','offer'),('trips','pack'),('saved','heart')):
        if k=='saved':J("S.fav=[]")
        J("k=>A.tab(k)",k);W(900);s=see();ok(f'{k}: {s}',s==[want] and fit() if k=='offers' else fit() and len(s)<=1);shot(k)
    J("A.tab('home')");W(700);J("document.querySelector('.pk9').scrollIntoView({block:'center'})");W(1200);ok('clear of the profile button',J("document.querySelector('.hw9 .tj5').getBoundingClientRect().top-document.querySelector('#scr>.scr:last-child .av9').getBoundingClientRect().bottom")>=0);ok('home',see()==['wave','peek','tip'] and fit());shot('home');J("document.querySelector('#scr>.scr:last-child .body').scrollTop=0");W(300);shot('top')
    for k,want in(('help','tip'),('visa','visa'),('login','wave'),('notifs','offer'),('packs','pack'),('cruises','wave')):
        J("k=>A.go(k)",k);W(900);ok(k,see()==[want] and fit());shot(k);J('goBack()');W(600)
    # hotel loader: he flies the whole way, in reading direction
    r=J("""()=>new Promise(d=>{A.city('doha');const s=[],t=setInterval(()=>{const e=document.querySelector('.ld .tjf');if(e){const q=e.getBoundingClientRect(),z=e.closest('.ld').querySelector('.p0').closest('svg').getBoundingClientRect();z.width&&s.push([q.x-z.x])}else if(s.length){clearInterval(t);d(s)}},30)})""")
    dx=r[-1][0]-r[1][0];ok(f'hotel search: flies {dx:.0f}px',rm=='reduce' or (dx<-200 if l=='ar' else dx>200));W(900);ok('no Taji in hotel results',see()==[]);shot('results')
    J("A.hotel('raffles')");W(900);ok('no Taji on a hotel page',see()==[]);J('goBack()');W(500);J('goBack()');W(600)
    # flight loader, no match, no Taji on flights
    J("S.px={a:2,c:1,i:0};S.from='DMM';S.to='JED';S.trip='one';S.mode='flight';A.findF()");W(900);ok('flight search',rm=='reduce' or see()==['fly']);shot('load');W(2400);ok('no Taji in flight results',see()==[])
    J('goBack()');W(600);J("A.city('makkah')");W(600);shot('loadh');W(2500);J("S.hf.stars.push(9);A.hq('bb')");W(900);ok('filters: flies past',see()==['fly']);shot('filter');W(2300);s=see();ok(f'nothing matches: {s}',s==['none'] and fit());shot('none');J("A.hclr()");W(2800);J('goBack()');W(600)
    # book a hotel: none while choosing and paying, then he celebrates
    J("A.go('login')");W(700);pg.fill('#scr>.scr:last-child #id','500000000');pg.fill('#scr>.scr:last-child #pw','secret1');J("A.login()");W(1200)
    T=lambda q,t=800:(pg.locator('#scr>.scr:last-child '+q+' >> visible=true').first.tap(),W(t))
    W(1500);shot('push');W(1500);J("A.city('doha')");W(3000);T('.hc',900);T('[data-a=selR]',900);n=len(see())
    for v in '01':T(f'[data-a=svp][data-v="{v}"]',300)
    T('[data-a=toPay]',900);n+=len(see());ok('none in rooms, travellers or payment',n==0);T('[data-a=go][data-v=addcard]',900)
    for q,v in(('cn','5555555555554444'),('cx','1229'),('cv','123'),('ch','Test Card')):pg.locator('#'+q).tap();pg.keyboard.type(v,delay=20);W(300)
    T('[data-a=savecard]',1000);T('[data-a=confirm]',2600)
    W(700);ok('celebrates the booking',see()==['yay'] and fit());shot('done');J("A.tab('trips')");W(900);ok('on the next trip',see()==['peek'] and fit());shot('next');J("A.tab('account')");W(800);ok('signed in',see()==['wave'] and fit());shot('me');J("A.logout()");W(800);shot('out');J("A.close()");W(500);J('goBack()');W(500);J("A.tab('home')");W(700)
    ok('art is decorative',J("[...document.querySelectorAll('.tj5 img')].every(e=>e.alt===''&&e.closest('[aria-hidden=true]'))"))
    if rm=='reduce':ok('still with reduced motion',J("A.tab('offers');[...document.querySelectorAll('.tj5 *')].every(e=>getComputedStyle(e).animationName==='none')"))
    J("S.trips=[];A.tab('trips')");W(900);ok('no trips',see()==['pack'] and fit());shot('notrips')
    pg.goto('about:blank');pg.goto('file://'+os.path.abspath('www/index.html'));W(1700);ok('opening screen',rm=='reduce' or pg.locator('.tsp .t-fly').count()==1);shot('splash');W(3500);ok('opens home',pg.locator('.tsp').count()==0 and pg.locator('#scr>.scr:last-child .gr9').count()==1)
    B=lambda:J("PTR()?PTR().m:''")
    pg.mouse.move(w/2,200);pg.mouse.down();pg.mouse.move(w/2,260);pg.mouse.move(w/2,420,steps=8);W(400);pg.mouse.up();W(rm=='reduce' and 50 or 650);shot('pull');W(2600)
    c.set_offline(True);J("dispatchEvent(new Event('offline'))");W(900);ok('rests when offline',pg.locator('.th9 .t-nap').is_visible());shot('offline')
print('errors',errs)
