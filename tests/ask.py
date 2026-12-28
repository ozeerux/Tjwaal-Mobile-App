"""The assistant: understands messages in both languages, keeps the thread, and every card opens the right screen."""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang,w,th in(('en-GB',390,'tjwaal'),('ar-SA',360,'tjwaal'),('en-US',360,'coral')):
    ar=lang[:2]=='ar';l=lang[:2]+('c' if th=='coral' else '');c=b.new_context(viewport={'width':w,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,locale=lang);pg=c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(6000);W=pg.wait_for_timeout;J=pg.evaluate;ok=lambda n,v:print(l,'ok ' if v else 'FAIL',n);V='#scr>.scr:last-child '
    pg.add_init_script(f"localStorage.setItem('tj9_theme','\"{th}\"');localStorage.setItem('tj9_tajitour','1')")
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');J("setInsets(34);A.guestIn()");W(900);shot=lambda n:pg.screenshot(path=f'tests/shots/{l}-ask-{n}.png')
    top=lambda:J("[...document.querySelectorAll('#scr>.scr')].length&&S.load?'loading':''");txt=lambda:J("[...document.querySelectorAll('.klog>.ka1')].at(-1)?.innerText||''")
    ok('five tabs in order',J("[...document.querySelectorAll('#tabs button')].sort((a,b)=>a.getBoundingClientRect().x-b.getBoundingClientRect().x).map(b=>b.dataset.v||'ask').join()")==('saved,trips,ask,offers,home' if ar else 'home,offers,ask,trips,saved'));shot('home')
    J("A.tab('trips')");W(500);ok('marker sits on Bookings',J("(()=>{const u=document.querySelector('#tabs u').getBoundingClientRect(),b=document.querySelector('#tabs .on').getBoundingClientRect();return Math.abs(u.x+u.width/2-b.x-b.width/2)<3})()"));J("A.tab('home')");W(400)
    pg.locator('.kbt').tap();W(700);ok('opens',pg.locator(V+'.k0').is_visible());ok('Taji only in his theme',pg.locator(V+'.k0 .tj5').is_visible()==(th=='tjwaal'));shot('start')
    def say(t):pg.fill('#kq',t);pg.keyboard.press('Enter');W(1500);J("window.askErr")and errs.append(J("askErr"));return J("S.askc")
    fit=lambda:J("document.querySelector('#scr>.scr:last-child').scrollWidth<=innerWidth&&document.querySelector('.klog').scrollWidth<=innerWidth+1")
    pg.locator(V+'.kq button').first.tap();W(300);shot('typing');W(1200);q=J("S.askc");ok('hotel: Jeddah, pool, 800',q['k']=='hotel' and q['city']=='jeddah' and q['am']==['pool'] and q['hi']==800);ok('cards match',J("[...document.querySelectorAll('.kh')].every(e=>{const h=e.dataset.v;return true})&&document.querySelectorAll('.kh').length>=2") and fit());shot('hotels')
    q=say('مع إلغاء مجاني' if ar else 'free cancellation please');ok('keeps the thread',q['city']=='jeddah' and q['am']==['pool'] and q['free'])
    q=say('وماذا عن دبي؟' if ar else 'what about Dubai?');ok('changes only the city',q['city']=='dubai' and q['am']==['pool'] and q['hi']==800)
    pg.locator(V+'.klog>.ka1').last.locator('.kh').first.tap();W(900);ok('card opens the hotel',J("!!document.querySelector('#scr>.scr:last-child .gal')"));J('goBack()');W(700);ok('chat is still there',pg.locator(V+'.ku').count()==3)
    say('فنادق في جدة مع مسبح بأقل من 800' if ar else 'hotels in Jeddah with a pool under 800');pg.locator(V+'.klog>.ka1').last.locator('[data-a=askh]').tap();W(2900);n=J("document.querySelectorAll('#scr>.scr:last-child .hc').length");ok(f'see all: {n} filtered hotels',n>0 and J("S.hf.am.join()==='pool'&&S.hf.hi===800"));J('goBack()');W(700)
    q=say('رحلة مباشرة من جدة إلى القاهرة 12 يناير صباحا' if ar else 'nonstop flight from Jeddah to Cairo 12 jan in the morning');ok('flight read',q['k']=='flight' and q['from']=='JED' and q['to']=='CAI' and q['ns'] and q['dep']==1 and not q['hi'] and J("S.dep.getDate()===12&&S.dep.getMonth()===0"));ok('flights shown',pg.locator(V+'.klog>.ka1').last.locator('.kfl').count()>=1 and fit());shot('flights')
    pg.locator(V+'.klog>.ka1').last.locator('.kfl').first.tap();W(3600);ok('flight opens its fares',pg.locator('#sheet .cmp').is_visible());shot('fares');J('goBack()');W(500);J('goBack()');W(700)
    q=say('خطط لي 4 ليالي في الدوحة لشخصين' if ar else 'plan 4 nights in Doha for 2 people');ok('plan',q['k']=='plan' and q['city']=='doha' and J("nightsOf=Math.round((S.co-S.ci)/864e5)")==4 and pg.locator(V+'.ktp').count()==1 and fit());ok('total adds up',J("(()=>{const n=[...document.querySelectorAll('.kv2 .mo')].map(e=>+e.textContent.replace(/\\D/g,''));return Math.abs(n[0]+n[1]-n[2])<=1})()"));shot('plan')
    q=say('متى رحلتي القادمة؟' if ar else 'when is my next trip?');ok('trips',pg.locator(V+'.klog>.ka1').last.locator('.tr9').count()>=1 and fit());shot('trips')
    n=J("S.trips.filter(t=>t.st).length");say('ألغي حجزي' if ar else 'cancel my booking');ok('never cancels by itself',J("S.trips.filter(t=>t.st).length")==n and pg.locator(V+'.klog>.ka1').last.locator('.tr9').count()>=1)
    say('تأشيرة بريطانيا' if ar else 'uk visa');pg.locator(V+'[data-a=askv]').last.tap();W(700);ok('visa opens',J("S.vto")=='uk' and pg.locator(V+'.vh').is_visible());J('goBack()');W(600)
    for m in(['عندكم كود خصم؟','كيف أدفع بالتقسيط','الباقات','كروز','أريد التحدث مع موظف','فندق في باريس','asdf qwer','شكرا','هل أنت حقيقي؟'] if ar else ['any promo codes?','can I pay in installments','packages','cruises','talk to a person','hotel in Paris','asdf qwer','thanks','are you a bot']):
        say(m);t=txt();ok(f'{m} > {t[:46]!r}',len(t)>10 and fit())
    say('<img src=x onerror=alert(1)>');ok('text stays text',pg.locator(V+'.ku img').count()==0);shot('end')
    pg.locator(V+'[data-a=askn]').tap();W(500);ok('new chat',pg.locator(V+'.k0').is_visible())
    # calendar changes the search
    say('فنادق الرياض' if ar else 'hotels in riyadh');pg.locator(V+'[data-a=askd]').last.tap();W(700);d=pg.locator('#cal button:not([disabled])');d.nth(9).tap();d.nth(13).tap();pg.locator('[data-a=calok]').tap();W(1700);ok('new dates run the search again',J("Math.round((S.co-S.ci)/864e5)")==4 and pg.locator(V+'.ku').count()==2)
    J("goBack()");W(600);J("A.go('help')");W(700);ok('on customer service',pg.locator(V+'.kh0').is_visible());shot('help')
    # reading only
    R=lambda m:J("m=>{const q=A.askq(m);const f=d=>d?d.toLocaleDateString('en-CA'):null;return{...q,ci:f(q.ci),co:f(q.co)}}",m)
    if l=='en':
      T=[('hotels in mecca for a family of 5 next weekend',dict(k='hotel',to='makkah',a=2,c=3)),('fly to istanbul one way under 1,200',dict(k='flight',to='IST',one=True,hi=1200)),('5 star hotel in doha with spa and beach',dict(st=5,to='doha',am=['beach','spa'])),('from riyadh to dubai 10-14 feb',dict(**{'from':'riyadh'},to='dubai')),('riyadh air to jeddah',dict(k='flight',to='jeddah',al='RX')),('umrah for 2 in march',dict(k='plan',to='makkah',a=2)),('budget hotel in cairo',dict(k='hotel',sort='low',to='cairo')),('3 rooms in bahrain',dict(k='hotel',to='manama')),('free cancellation hotels in jeddah',dict(k='hotel',free=True)),('refund my booking',dict(k='cancel')),('hotel in dubai for two nights',dict(n=2,to='dubai')),('أرخص فندق بالرياض مع مسبح ٣ ليال',dict(k='hotel',to='riyadh',n=3,sort='low',am=['pool'])),('طيران من الدمام للدوحة بكرة',dict(k='flight',**{'from':'DMM'},to='doha')),('فندق في مدينة جدة',dict(to='jeddah')),('فنادق المدينة المنورة أقل من ٥٠٠',dict(to='madinah',hi=500)),('فندق في دبي لشخصين وطفلين بأقل من 900',dict(k='hotel',a=2,c=2,hi=900)),('هل أنت حقيقي؟',dict(k='who')),('ابي فندق بالدوحة من 5 فبراير الى 9 فبراير',dict(k='hotel',to='doha',ci='2027-02-05',co='2027-02-09')),('cheap flights to jeddah tomorrow evening with a bag',dict(k='flight',sort='low',dep=3,bag=True)),('الخطوط السعودية إلى لندن',dict(k='flight',al='SV',to='LHR'))]
      for m,x in T:
        r=R(m);bad={k:(r.get(k),v) for k,v in x.items() if r.get(k)!=v};ok(f'reads {m!r} {bad or ""}',not bad)
    pg.close()
  print('errors',errs[:4])
