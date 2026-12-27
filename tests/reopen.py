"""Opens the design the way phones do: again and again, with data saved by earlier designs."""
import os,subprocess,tempfile,zipfile,io;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from playwright.sync_api import sync_playwright
new=os.path.abspath('www/index.html');errs=[];n=0
old={}
for c in('61bd7b7','4dd696e','bf1eaf1','f22b4f0','aea6cfd'):
    d=tempfile.mkdtemp();zipfile.ZipFile(io.BytesIO(subprocess.run(['git','show',c+':release/design.zip'],check=True,capture_output=True).stdout)).extractall(d);old[c]=d+'/index.html'
FILL="A.fav&&0;S.recent&&0;"
with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--allow-file-access-from-files'])
  for lang in('en-GB','ar-SA'):
    for first in[new,*old.values()]:
      for who in('guest','user'):
        pg=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,locale=lang).new_page();pg.on('pageerror',lambda e:errs.append((first[-30:],who,str(e))))
        pg.add_init_script("window.C=[];window.Native=new Proxy({},{get:(t,k)=>(...a)=>{C.push(k)}})")
        pg.goto('file://'+first+'#nosplash');pg.wait_for_timeout(500)
        pg.evaluate("A.guestIn()")
        if who=='user':pg.evaluate("localStorage.setItem([...Object.keys(localStorage)].find(k=>/guest/.test(k)).replace('guest','user'),JSON.stringify({f:'Ahmad',l:'Test',email:'a@example.com',phone:'500000000'}))")
        for again in range(3):
          pg.goto('about:blank');pg.goto('file://'+new+('#nosplash' if again else ''));pg.wait_for_timeout(700)
          good=pg.evaluate("!!window.S&&!!document.querySelector('.gr9')&&C.includes('ready')");n+=good
          if not good:print('FAIL',lang,first[-30:],who,again)
        pg.context.close()
print(n,'of 72 starts ok');print('errors',errs[:3])
