"""Writes app/: the same design as a full-screen web app for iPhone, served by GitHub Pages."""
import json,os,shutil
def make(v):
    os.makedirs('app',exist_ok=True);shutil.copytree('www/img','app/img',dirs_exist_ok=True)
    from PIL import Image
    f=Image.open('android/res/drawable-nodpi/icf.png').convert('RGBA');f=f.crop((72,72,360,360)).resize((180,180),Image.LANCZOS);b=Image.new('RGB',(180,180),'#E0314F');b.paste(f,(0,0),f);b.save('app/icon.png')
    json.dump({'name':'Tjwaal','short_name':'Tjwaal','display':'standalone','start_url':'./','background_color':'#ffffff','theme_color':'#ffffff','icons':[{'src':'icon.png','sizes':'180x180','type':'image/png'}]},open('app/manifest.json','w'))
    head='<meta name="robots" content="noindex"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Tjwaal"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="theme-color" content="#ffffff"><link rel="apple-touch-icon" href="icon.png"><link rel="manifest" href="manifest.json">'
    js="""<script>
/* a computer gets the same page in a phone-sized frame */
if(screen.width>700&&innerWidth>700&&top===self&&!/framed/.test(location.search)){document.documentElement.innerHTML='<body style="margin:0;height:100vh;display:grid;place-items:center;background:#f2f2f2"><iframe src="?framed" title="Tjwaal" style="width:402px;height:min(860px,94vh);border:0;border-radius:44px;box-shadow:0 0 0 10px #111,0 30px 60px -30px #0007"></iframe></body>';throw 0}
window.IOS=1;
window.WebUp={build:%d,
 tip:/iPhone|iPod/.test(navigator.userAgent)&&!navigator.standalone,
 fit(){const s=document.documentElement.style;s.setProperty('--st','env(safe-area-inset-top,0px)');s.setProperty('--sb','max(0px,calc(env(safe-area-inset-bottom,0px) - 16px))')},
 ready(){},
 check(){fetch('../release/version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(v=>{this.next=v.build;delete v.size;TjUp(v.build>this.build?'new':'latest',JSON.stringify(v))}).catch(()=>TjUp('error',null))},
 install(){TjUp('loading','100');location.replace('?b='+this.next)}};
</script>"""%v['build']
    h=open('www/index.html').read();assert h.count('<style>')>=1 and 'user-scalable=no' in h
    h=h.replace('user-scalable=no','maximum-scale=1,user-scalable=no',1).replace('<title>Tjwaal v'+v['version']+'</title>','<title>Tjwaal</title>'+head+js,1);assert 'WebUp={' in h
    open('app/index.html','w').write(h)
    open('index.html','w').write('<!DOCTYPE html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Tjwaal</title><meta http-equiv="refresh" content="0;url=app/"><a href="app/">Open Tjwaal</a>\n');open('.nojekyll','w').close()
