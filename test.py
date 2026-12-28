"""Clicks through the landing page in English and Arabic: python3 web/test.py"""
import os
from playwright.sync_api import sync_playwright
U='file://'+os.path.dirname(os.path.abspath(__file__))+'/index.html';errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
  for w,rm in((1440,0),(390,0),(360,1)):
    c=b.new_context(viewport={'width':w,'height':860},reduced_motion='reduce' if rm else 'no-preference');pg=c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));W=pg.wait_for_timeout;J=pg.evaluate;ok=lambda n,v:print(w,'ok ' if v else 'FAIL',n)
    pg.goto(U);W(500)
    for ar in(0,1):
      if ar:pg.click('#lang');W(300)
      ok('no sideways scroll',J("document.documentElement.scrollWidth<=innerWidth"))
      pg.locator('.stop').nth(3).click();W(3200);ok('hero picks Cairo',pg.input_value('#h-city')=='cairo' and pg.locator('.stop').nth(3).get_attribute('aria-pressed')=='true')
      pg.select_option('#h-city','makkah');pg.locator('#f-hotel .btn').click();W(500);ok('Taji searches',rm or pg.locator('#wait .t-fly').count()==1);W(1800);ok('3 Makkah hotels',pg.locator('.ho').count()==3)
      ok('results in view',J("(r=>r.top<innerHeight&&r.bottom>0)(document.querySelector('#cards').getBoundingClientRect())"))
      h=pg.locator('.ht').first;x=h.get_attribute('aria-pressed');h.click();ok('heart toggles',h.get_attribute('aria-pressed')!=x)
      for t in 'flight package cruise visa hotel'.split():
        pg.locator(f'#tabs [data-t={t}]').click();ok(t+' form',pg.locator('form:visible').get_attribute('id')=='f-'+t)
      pg.locator('#rail button').nth(1).click();W(2400);ok('deal opens Doha',pg.locator('.ho').count()==2)
      pg.locator('#pl button').nth(3).click();W(2400);ok('place opens Jeddah',pg.locator('.ho').count()==3)
      pg.locator('#pose button').nth(3).click();ok('Taji celebrates',pg.locator('#perch .t-yay').count()==1)
      ok('all words switch',J("[...document.querySelectorAll('[data-ar]')].every(e=>/[\\u0600-\\u06ff]/.test(e.textContent)===%s)"%('true' if ar else 'false')))
    pg.reload();W(400);ok('remembers Arabic',J("document.documentElement.dir")=='rtl')
  print('errors',errs)
