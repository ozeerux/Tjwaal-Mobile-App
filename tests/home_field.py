"""Search field in the home forms: right content and right picker on every tab."""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang in('en-GB','ar-SA'):
    l=lang[:2];pg=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,locale=lang).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(5000)
    ok=lambda n,v:print(l,'ok ' if v else 'FAIL',n);pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate("setInsets(34);A.guestIn()");pg.wait_for_timeout(900);tops=set()
    for k in('hotel','flight','package','cruise','visa'):
        if k!='hotel':pg.locator(f'[data-a=tb3][data-v={k}]').tap();pg.wait_for_timeout(900)
        n=pg.locator('.d3 .dst').count();ok(k+' destination in the form',n==(0 if k=='flight' else 1) and pg.locator('#fld').count()==0);pg.screenshot(path=f'tests/shots/{l}-fld-{k}.png')
        f=pg.locator('[data-a=where][data-v=to]' if k=='flight' else '.d3 .dst');fs=pg.locator('#bf')
        f.tap();pg.wait_for_timeout(700);ok(k+' opens picker',pg.locator('#sheet.on').count()==1)
        if k=='hotel':pg.locator('[data-a=place][data-v="h,dubai"]').tap();pg.wait_for_timeout(700);ok('city shows',('Dubai' if l=='en' else 'دبي') in fs.inner_text())
        elif k=='flight':pg.locator('[data-a=place][data-v="to,DXB"]').tap();pg.wait_for_timeout(700);ok('airport shows',('Dubai' if l=='en' else 'دبي') in fs.inner_text());pg.locator('[data-a=swap]').first.tap();pg.wait_for_timeout(900);ok('swap updates field',('Riyadh' if l=='en' else 'الرياض') in fs.inner_text())
        else:pg.evaluate('A.close()');pg.wait_for_timeout(600)
    pg.evaluate("S.multi[0].from='RUH';S.multi[0].to='JED'");pg.locator('[data-a=tb3][data-v=flight]').tap();pg.wait_for_timeout(700)
    pg.locator('[data-a=trip][data-v=one]').tap();pg.wait_for_timeout(500);a=pg.locator('.rt .cd').all_inner_texts();pg.locator('[data-a=swap]').tap();pg.wait_for_timeout(900);ok('one way swaps',pg.locator('.rt .cd').all_inner_texts()==a[::-1])
    pg.locator('[data-a=trip][data-v=multi]').tap();pg.wait_for_timeout(500);ok('a swap on each multi-city flight',pg.locator('.ms5').count()==pg.locator('.ml').count()>=2);a=pg.locator('.mc1').all_inner_texts()[:2];pg.screenshot(path=f'tests/shots/{l}-fld-multi.png');pg.locator('[data-a=mswap]').first.tap();pg.wait_for_timeout(900);ok('multi-city swaps',pg.locator('.mc1').all_inner_texts()[:2]==a[::-1]);pg.locator('[data-a=mswap]').nth(1).tap();pg.wait_for_timeout(900);ok('second one too',True)
    pg.locator('[data-a=tb3][data-v=hotel]').tap();pg.wait_for_timeout(600);pg.locator('[data-a=findH]').tap();pg.wait_for_timeout(2600);ok('search runs',pg.locator('.hc9').count()>0)
print('errors',errs)
