"""The iPhone web app in app/. Needs a server at the repo root: python3 -m http.server 8123"""
import os,json;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from playwright.sync_api import sync_playwright
U='http://localhost:8123/';errs=[];v=json.load(open('release/version.json'))
ok=lambda n,c:print('ok ' if c else 'FAIL',n)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'))
  d=dict(p.devices['iPhone 14 Pro']);d.pop('default_browser_type',None);c=b.new_context(**d);pg=c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));bad=[];pg.on('response',lambda r:r.status>=400 and bad.append(r.url))
  pg.goto(U);pg.wait_for_timeout(1500);ok('root opens app',pg.url.endswith('/app/'));pg.wait_for_timeout(3500);ok('opens on home',pg.locator('.gr9').count()==1);pg.wait_for_timeout(900);pg.screenshot(path='tests/shots/web-tip.png')
  ok('add to home screen tip',pg.locator('#upbar.tip').count()==1);pg.locator('[data-a=tipX]').tap();pg.wait_for_timeout(300);ok('no update offered when current',pg.locator('#upbar').count()==0)
  n=dict(v,build=v['build']+1,version='9.9');pg.route('**/version.json*',lambda r:r.fulfill(json=n))
  pg.evaluate("Date.now=(o=>()=>o()+6e4)(Date.now);document.dispatchEvent(new Event('visibilitychange'))");pg.wait_for_timeout(1500);ok('coming back finds a new design',pg.locator('#upbar').count()==1);pg.locator('[data-a=upSee]').tap();pg.wait_for_timeout(700);pg.screenshot(path='tests/shots/web-new.png')
  pg.locator('[data-a=upGo]').tap();pg.wait_for_function('window.S',timeout=20000);ok('update reloads',f"b={n['build']}" in pg.url);ok('stays signed in as guest',pg.evaluate('S.guest')==True or pg.evaluate('!!S.guest'))
  pg.evaluate('A.toLogin()');pg.wait_for_timeout(700);ok('no password box',pg.locator('input').count()==0);pg.screenshot(path='tests/shots/web-in.png');pg.locator('[data-a=webIn]').tap();pg.wait_for_timeout(900);ok('sample account works',pg.locator('.gr9').count()==1)
  ok('nothing missing',not bad);print(bad)
  w=b.new_page(viewport={'width':1300,'height':900});w.goto(U+'app/');w.wait_for_timeout(5000);w.screenshot(path='tests/shots/web-desk.png');ok('framed on a computer',w.locator('iframe').count()==1)
print('errors',errs)
