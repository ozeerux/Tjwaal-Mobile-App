"""Profile icon before and after sign-in, and the two notifications after it."""
import os,json;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang in('en-GB','ar-SA'):
   for native in(0,1):
    l=lang[:2]+('-n' if native else '');pg=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,locale=lang).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(6000)
    if native:pg.add_init_script("window.C=[];window.Native=new Proxy({},{get:(t,k)=>(...a)=>{C.push([k,...a])}})")
    ok=lambda n,v:print(l,'ok ' if v else 'FAIL',n);W=pg.wait_for_timeout;V='#scr>.scr:last-child ';S=lambda n:pg.screenshot(path=f'tests/shots/{l}-si-{n}.png')
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate('setInsets(34);A.guestIn()');W(3000);S('guest')
    ok('guest: icon, no name, no notifications',pg.locator(V+'.av9 svg').count()==1 and pg.locator(V+'.av9 img').count()==0 and 'Ozeer' not in pg.locator(V+'.gr9').inner_text() and pg.locator('.pb9').count()==0)
    pg.evaluate('A.toLogin()');W(700);pg.locator('[data-a=by]').last.tap() if pg.locator('[data-a=by]').count() else pg.locator('.seg button').nth(1).tap();W(400);pg.fill('#id','anyone@mail.com');pg.fill('#pw','whatever9');pg.evaluate('A.login()');W(1000)
    ok('signed in: avatar and name',pg.locator(V+'.av9 img').count()==1 and pg.locator(V+'.gr9 b').inner_text()!='')
    if native:
        c=[x for x in pg.evaluate('C') if x[0]=='push'];a=json.loads(c[0][1]);ok('phone gets two notifications',len(c)==1 and len(a)==2 and all(os.path.isfile('src/img/'+x['im']+'.jpg') and x['t'] and x['d'] and '<' not in x['d'] for x in a));ok('no banner as well',pg.locator('.pb9').count()==0)
        for x,q in zip(a,('#cpy','.rc9s')):pg.evaluate('g=>openPush(g)',x['go']);W(1000);ok('tap opens '+x['go'],pg.locator(V+q).count()==1)
        pg.evaluate("TjPush('denied')");W(2700);ok('banner when switched off',pg.locator('.pb9').count()==1)
    else:
        W(1900);S('push1');ok('first drops in',pg.locator('.pb9').count()==1);W(5300);S('push2');ok('second drops in',pg.locator('.pb9').count()==1);pg.locator('.pb9').tap();W(1200);ok('tap opens the hotel',pg.locator(V+'.rc9s').count()==1 and pg.locator('.pb9').count()==0)
        pg.evaluate("goBack()");W(600);pg.evaluate("A.tab('account')");W(700);S('prof');pg.evaluate('location.reload()');W(4000);ok('no repeat on reopening',pg.locator('.pb9').count()==0 and pg.locator(V+'.av9 img').count()==1)
print('errors',errs)
