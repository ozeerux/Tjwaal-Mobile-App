"""Books a hotel, a flight, a package, a cruise and a visa, on desktop and phone, in English and Arabic"""
import sys,subprocess,time
from playwright.sync_api import sync_playwright
import os,tempfile;S=tempfile.mkdtemp()+'/';print('screenshots in',S)
srv=subprocess.Popen(['python3','-m','http.server','8140','-d',os.path.dirname(os.path.abspath(__file__))],stdout=-3,stderr=-3);time.sleep(1);U='http://localhost:8140/'
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  for tag,w,h,a in(('d',1360,900,0),('m',390,844,0),('a',1360,900,1),('n',390,844,1)):
    c=b.new_context(viewport={'width':w,'height':h});pg=c.new_page();pg.on('pageerror',lambda e:'localStorage' in str(e) or print(tag,pg.url,'ERR',e));pg.on('response',lambda r:r.status>=400 and print('404',r.url));pg.set_default_timeout(5000)
    c.add_init_script(f"localStorage.getItem('tj-lang')||localStorage.setItem('tj-lang','\"{'ar' if a else 'en'}\"')")
    def pick(i,v):pg.locator(f'.ddb[data-dd={i}]').click();pg.locator('#pop li').nth(pg.evaluate("([i,v])=>[...document.getElementById(i).options].findIndex(o=>o.value===v)",[i,v])).click()
    def shot(n,full=1):
        pg.wait_for_timeout(500);o=pg.evaluate("document.documentElement.scrollWidth-innerWidth");o and print(tag,n,'OVERFLOW',o);pg.screenshot(path=f'{S}{tag}-{n}.png',full_page=bool(full))
    pg.goto(U+'index.html');shot('home',0);pick('h-city','jeddah');pg.locator('.find form .btn').click();pg.wait_for_timeout(900);shot('hload',0);pg.wait_for_selector('.hr1');shot('hotels')
    pg.locator('.hr1 h3 a').first.click();pg.wait_for_selector('.rm');pg.locator('.hh .ht').click();shot('hotel');pg.locator('.op .btn').nth(1).click();pg.wait_for_selector('#co');shot('checkout')
    pg.locator('#pb').click();shot('errors');[pg.fill('#'+k,v) for k,v in dict(fn='Sara',ln='Khan',em='sara@example.com',ph='0500000000').items()]
    pg.fill('#cd','almjed');pg.locator('[data-a=code]').click();pg.locator('#pb').click();pg.wait_for_url('**/confirmed*');pg.wait_for_timeout(1000);shot('done')
    pg.goto(U+'flights.html');shot('fblank');pick('l-from','JED');pg.locator('.ddb[data-dd=l-n]').click();pg.locator('[data-q="0,1"]').click();pg.locator('#pop [data-p=ok]').click();pg.locator('.find form .btn').click();pg.wait_for_timeout(1300);shot('fload',0);pg.wait_for_selector('.fc');pg.locator('[data-a=finfo]').first.click();shot('fback',0);pg.locator('#dlg footer .btn').click();pg.locator('[data-a=fopen]').first.click();shot('flights');pg.locator('[data-a=fare]').nth(2).click();pg.wait_for_selector('.rvw');shot('review');pg.locator('.rvb .btn').click();pg.wait_for_selector('#co');pg.fill('#t2','Omar Khan');shot('fcheck');pg.locator('#pb').click();pg.wait_for_url('**/confirmed*');pg.wait_for_timeout(900);shot('fdone')
    for n in 'trips wishlist packages package cruises visa offers help signin'.split():pg.goto(U+n+'.html');shot(n)
    pg.fill('#sn','Sara Khan');pg.fill('#se','sara@example.com');pg.locator('#sf .btn').click();pg.fill('#sc','1234');pg.locator('#sf .btn').click();pg.wait_for_url('**/account*');shot('account')
    for u,sel in(('flights.html?legs=RUH.DXB.2027-02-04_DXB.DOH.2027-02-08_DOH.RUH.2027-02-12&n=1','[data-a=fopen]'),('package.html?id=p1','[data-a=pk]'),('cruises.html','[data-a=cr]'),('visa.html?to=jp','[data-a=vs]')):
        pg.goto(U+u);pg.locator(sel).first.click();'legs=' in u and (shot('multi'),pg.locator('[data-a=fare]').first.click(),pg.locator('.rvb .btn').click());pg.wait_for_selector('#co');pg.fill('#t2','Omar Khan') if pg.locator('#t2').count() else 0;pg.locator('#pb').click();pg.wait_for_url('**/confirmed*');pg.wait_for_timeout(300)
    shot('vdone');pg.goto(U+'trips.html');pg.locator('[data-a=cancel]').first.click();pg.locator('[data-a=xcl]').click();shot('trips2');print(tag,'done',pg.locator('.hr1').count(),'bookings')
finally:srv.kill()
