import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
import os
from playwright.sync_api import sync_playwright
errs=[];os.makedirs('out/s',exist_ok=True)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
  for lang,sz in(('en-GB',(390,844)),('ar-SA',(390,844)),('en-US',(360,724))):
    l=lang if lang=='en-US' else lang[:2];pg=b.new_context(viewport={'width':sz[0],'height':sz[1]},device_scale_factor=2,has_touch=True,is_mobile=True,timezone_id='Asia/Riyadh',locale=lang).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(6000)
    pg.goto('file://'+os.path.abspath('www/index.html')+'#nosplash');pg.evaluate('setInsets(34)');pg.fill('#id','500000000');pg.fill('#pw','secret1');pg.evaluate("A.login()");pg.wait_for_timeout(900)
    S=lambda n,w=700:(pg.wait_for_timeout(w),pg.screenshot(path=f'tests/shots/{l}-{n}.png'))
    T=lambda q,w=600:(pg.locator('#scr>.scr:last-child '+q+' >> visible=true').first.tap(),pg.wait_for_timeout(w))
    ok=lambda n,c:print(l,'ok ' if c else 'FAIL',n);ev=pg.evaluate
    ev("S.px={a:2,c:1,i:0};S.from='DMM';S.to='JED';A.svc('flight')") if 0 else ev("S.px={a:2,c:1,i:0};S.from='DMM';S.to='JED';S.mode='flight';A.findF()");pg.wait_for_timeout(2600);ev("A.pickF(5)");ev("A.takeF()");pg.wait_for_timeout(2900);ev("A.pickF(9)");ev("A.takeF()");pg.wait_for_timeout(900);T('[data-a=ckF]',800)
    S('t1');T('[data-a=svp][data-v="0"]',300);T('[data-a=svp][data-v="1"]',300);S('t2',300);T('[data-a=toPay]',800);ok('opens missing traveller',pg.locator('#pf').count()==1);T('[data-a=sample1]',300);T('[data-a=savePax]',700);ok('all in',pg.locator('.ct7.ok').count()==1);T('[data-a=conx]');S('t3',300);pg.fill('#ce','bad');T('[data-a=toPay]');ok('bad email blocked',pg.locator('.fi.er #ce').count()==1);pg.fill('#ce','ahmad.almasri@example.com');T('[data-a=toPay]',800);ok('payment',pg.locator('[data-a=confirm]').count()==1);S('p1')
    T('[data-a=go][data-v=addcard]',800);S('c1');T('[data-a=savecard]');S('c-err',400);ok('empty card blocked',pg.locator('.grp .er').count()==4)
    pg.locator('#cn').tap();pg.keyboard.type('5555555555554443');pg.wait_for_timeout(200);T('[data-a=savecard]',300);ok('typo caught',pg.locator('.fi.er #cn').count()==1);pg.fill('#cn','');pg.locator('#cn').tap();pg.keyboard.type('5555555555554444',delay=20);pg.wait_for_timeout(100);ok('jumps to expiry',ev('document.activeElement.id')=='cx');S('c2',600);pg.keyboard.type('1229',delay=20);pg.wait_for_timeout(900);ok('jumps to code',ev('document.activeElement.id')=='cv');S('c3',400);pg.keyboard.type('123',delay=30);pg.wait_for_timeout(800);ok('jumps to name',ev('document.activeElement.id')=='ch');pg.keyboard.type('Ahmad Al-Masri');S('c4',800);T('[data-a=savecard]',900);ok('card saved',ev('S.cards.length')==1);S('p2',300)
    T('[data-a=confirm]',2600);S('d1');ev("document.querySelector('#scr>.scr:last-child .body').scrollTop=900");S('d2',300);T('[data-a=cpref]',200);ok('copied',ev("document.querySelector('#cpr .i')!==null"));T('.up7',3300);ok('hotel upsell',pg.locator('.hc').count()>1)
    T('.hc',900);T('[data-a=selR]',800);T('[data-a=svp][data-v="0"]',300);T('[data-a=svp][data-v="1"]',300);S('ht');T('[data-a=toPay]',800);T('[data-a=confirm]',2600);S('hd');ok('hotel done',pg.locator('.tk7').count()==1);T('.up7',3300);ok('flight upsell',pg.locator('.fl').count()>9)
print('errors',errs)
