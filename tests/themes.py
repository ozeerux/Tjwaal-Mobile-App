"""Theme picker: switches live, is remembered, readable, logo or greeting on home."""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
from playwright.sync_api import sync_playwright
import re
errs=[]
def lum(c):
    v=[int(x)/255 for x in re.findall(r'\d+',c)[:3]];v=[x/12.92 if x<=.03928 else((x+.055)/1.055)**2.4 for x in v];return .2126*v[0]+.7152*v[1]+.0722*v[2]
def con(a,b):a,b=sorted((lum(a),lum(b)));return(b+.05)/(a+.05)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang,w in(('en-GB',390),('ar-SA',360)):
    l=lang[:2];pg=b.new_context(viewport={'width':w,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,locale=lang).new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.set_default_timeout(6000);ok=lambda n,v:print(l,'ok ' if v else 'FAIL',n);W=pg.wait_for_timeout;V='#scr>.scr:last-child ';U='file://'+os.path.abspath('www/index.html')
    st=lambda q,k:pg.evaluate("([q,k])=>getComputedStyle(document.querySelector(q))[k]",[V+q,k])
    pg.goto(U+'#nosplash');pg.evaluate("setInsets(34);A.guestIn()");W(900)
    ok('starts Coral with greeting',st('.cta','backgroundColor')=='rgb(224, 49, 79)' and pg.locator(V+'.gr9 p').is_visible() and pg.locator(V+'.lg9').is_hidden());ok('countdown strip gone',pg.locator(V+'.ntr').count()==0)
    pg.evaluate("A.tab('account')");W(700);pg.locator('[data-a=theme][data-v=tjwaal]').tap();W(1900);[(pg.locator(".th9 .btn").tap(),W(700)) for _ in "123"];ok('picked',pg.locator('[data-v=tjwaal]').get_attribute('aria-checked')=='true');pg.screenshot(path=f'tests/shots/{l}-th-pick.png')
    pg.evaluate('goBack()');W(700);bg=st('.cta','backgroundColor');ok(f'teal button, contrast {con(bg,"255 255 255"):.1f}',bg=='rgb(0, 130, 126)' and con(bg,'255 255 255')>=4.5);ok('logo instead of greeting',pg.locator(V+'.lg9').is_visible() and pg.locator(V+'.gr9 p').is_hidden());ok('badge stays red',st('.bl9 i','backgroundColor')=='rgb(224, 49, 79)');pg.screenshot(path=f'tests/shots/{l}-th-home.png')
    pg.goto('about:blank');pg.goto(U);W(700);ok('remembered, indigo splash',pg.evaluate("getComputedStyle(document.querySelector('#s1')).backgroundColor")=='rgb(47, 61, 140)');W(4000)
    pg.evaluate("A.tab('account')");W(700);pg.locator('[data-a=theme][data-v=coral]').tap();W(900);pg.evaluate('goBack()');W(600);ok('back to Coral',st('.cta','backgroundColor')=='rgb(224, 49, 79)' and pg.locator(V+'.gr9 p').is_visible())
    n=pg.evaluate("""()=>{const h=document.documentElement;h.dataset.theme='tjwaal';const r=[];for(const n of ['home','offers','trips','saved'])  {A.tab(n);for(const e of document.querySelectorAll('#scr>.scr:last-child *,#tabs *')){const s=getComputedStyle(e);for(const k of['color','backgroundColor','stroke'])if(s[k]==='rgb(224, 49, 79)'&&!e.closest('.bl9,.ht,[style]'))r.push(n+' '+e.className+' '+k)}}h.dataset.theme='coral';return r}""");ok('no coral left in the Tjwaal theme '+str(n[:3]),not n)
print('errors',errs)
