"""Update screens, with a stand-in for the Android side."""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
from playwright.sync_api import sync_playwright
J='{"build":101,"version":"1.1","size":4008078,"notes":{"en":"New hotel cards and airport icons.","ar":"بطاقات فنادق جديدة وأيقونات للمطارات."}}'
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang in('en-GB','ar-SA'):
    l=lang[:2];pg=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,locale=lang).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(5000)
    pg.add_init_script("window.C=[];window.Native=new Proxy({},{get:(t,k)=>(...a)=>{C.push(k)}})")
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate('setInsets(34);A.guestIn()')
    ok=lambda n,c:print(l,'ok ' if c else 'FAIL',n);S=lambda n:(pg.wait_for_timeout(600),pg.screenshot(path=f'tests/shots/{l}-up-{n}.png'))
    pg.wait_for_timeout(3000);ok('ready then check',pg.evaluate("C.includes('ready')&&C.includes('check')"))
    pg.evaluate('j=>TjUp("new",j)',J);S('bar');ok('bar shown',pg.locator('#upbar').count()==1);pg.locator('[data-a=upSee]').tap();S('new')
    pg.locator('[data-a=upGo]').tap();pg.evaluate('TjUp("loading","12")');pg.wait_for_timeout(200);pg.evaluate('TjUp("loading","64")');S('loading');ok('install called',pg.evaluate("C.includes('install')"))
    pg.evaluate('TjUp("error",null)');S('error');ok('retry offered',pg.locator('#sheet [data-a=upd]').count()==1);pg.locator('#sheet [data-a=upd]').tap();pg.evaluate('j=>TjUp("latest",j)',J);S('latest')
    pg.evaluate('A.close()');pg.wait_for_timeout(500);pg.evaluate("A.tab('account')");S('profile');ok('row in profile',pg.locator('[data-a=upd]').count()==1)
print('errors',errs)
