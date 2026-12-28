import sys,os;os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path[:0]=['icons3d']
import re,os,shutil,json,base64,glob
P='node_modules/'
D=json.load(open('design.json'));V=D['version'];os.makedirs('www',exist_ok=True);os.makedirs('dist',exist_ok=True)
app=''.join(open(f'src/app{i}.js').read() for i in (1,2,3));data=open('src/base.js').read()+open('src/data3.js').read()+open('src/hotels2.js').read()+f'\nconst VER={json.dumps(V)};\n';app+=open('src/rooms.js').read()+open('src/refresh.js').read()+open('src/update.js').read()+open('src/theme.js').read()+open('src/taji.js').read()+open('src/trips.js').read()+open('src/push.js').read()+open('src/ask.js').read()+open('src/boot.js').read()
W={'regular':set(),'duotone':{'credit-card','bed','crown-simple','couch'},'fill':{'moon','heart','star','airplane','check-circle','map-pin','seal-check','seal-percent','building-office','airplane-tilt','suitcase-rolling','compass','ticket','user'},'bold':{'arrow-right','minus','plus','check'}}
names={os.path.basename(f)[:-4] for f in glob.glob(P+'@phosphor-icons/core/assets/regular/*.svg')}
W['regular']={t for t in re.findall(r"'([a-z]+(?:-[a-z]+)*)'",app+data) if t in names}
out={}
for w,ns in W.items():
  for n in ns: out[w+':'+n]=re.search(r'<svg[^>]*>(.*)</svg>',open(P+f'@phosphor-icons/core/assets/{w}/{n}{"" if w=="regular" else "-"+w}.svg').read(),re.S)[1]
for t in set(re.findall(r"(?:I|li|fd|emp)\('([a-z-]+)'",app)):
    if t not in names: print('missing icon',t)
svg=re.search(r'<svg[^>]*>(.*)</svg>',open('src/logo.svg').read(),re.S)[1].replace('\n','')
wh=svg.replace('#454597','#fff');part=lambda c:re.search(rf'<g class="{c}".*?</g>',wh)[0];sv=lambda b,s='':f'<svg viewBox="0 0 92 43" style="{s}" aria-hidden="true">{b}</svg>'
riy=open('src/riyal.svgpart').read()
b64=lambda f:base64.b64encode(open(f,'rb').read()).decode()
face=lambda f,r:f"@font-face{{font-family:Tj;font-weight:100 900;font-display:block;src:url(data:font/woff2;base64,{b64(f)}) format('woff2');unicode-range:{r}}}"
ff=face(glob.glob(P+'@fontsource-variable/schibsted-grotesk/files/*latin-wght-normal.woff2')[0],'U+0000-00FF,U+2000-206F,U+2212')+face('src/fonts/arabic.woff2','U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFC').replace('font-weight:100 900','font-weight:100 900;size-adjust:93%')
js=f"const ICONS={json.dumps(out)};const RIY='{riy}';const LOGO=`<svg viewBox=\"0 0 92 43\" role=\"img\" aria-label=\"Tjwaal\">{svg}</svg>`,LOGOW=`<svg class=\"logo\" viewBox=\"0 0 92 43\" role=\"img\" aria-label=\"Tjwaal\">{wh}</svg>`;const CITY={open('src/cities.json').read()};\n"+data+app
import sprites
i3css,i3n,fly,flyn=sprites.make()
from PIL import Image as _I;import io
def _u(f,w,q):
    im=_I.open(f).convert('RGBA');im=im.crop(im.getchannel('A').getbbox());im=im.resize((w,round(im.height*w/im.width)),_I.LANCZOS) if im.width>w else im;o=io.BytesIO();im.save(o,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
RIM={k:_u(f'icons3d/frames/room-{k}.png',820,82) for k in('std','twin','suite','std-water','std-garden','exec-water','exec-garden')};PLG={k:_u(f'src/pay/{k}.png',300,92) for k in('mada','applepay','visa','master')};print('rooms',sum(map(len,RIM.values()))//1024,'KB')
js='const TJ='+open('mascot/taji.json').read()+';\n'+f'const AVA={json.dumps(_u("icons3d/frames/avatar.png",260,86))},RIM={json.dumps(RIM)},PLG={json.dumps(PLG)};const I3N='+json.dumps(i3n)+f',FLY={json.dumps(fly)},FLYN={json.dumps(flyn)};'+js
extra=".oc{height:166px;border-radius:18px}.hi2{height:148px}.dc{height:190px;border-radius:18px}.rp2{height:132px}.sm2{height:130px;border-radius:12px;margin-bottom:10px}.th2{width:76px;height:76px;border-radius:14px;flex:none}"
html=f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no"><title>Tjwaal v{V}</title><style>{ff}{open('src/app.css').read()}{extra}{open('src/v4.css').read()}{i3css}</style></head><body><div id="app"><div id="scr"></div><nav id="tabs" class="hide"></nav><div id="dim"></div><div id="sheet" role="dialog" aria-modal="true"></div><div id="toast" role="status"></div><div id="splash"><div id="s1" class="h">{sv(part("lid"),"top:99.6%")}</div><div id="s2" class="h">{sv(part("base"),"top:0")}</div><div id="s3">{sv(part("trail")+part("plane")+part("word"))}</div></div></div><script>(()=>{{{js}}})()</script></body></html>'''
CORAL='brand' not in sys.argv
if CORAL:
    head,body=html.split('<style>',1);k=body.index('const LOGO=');k2=body.index('const CITY=');logo=body[k:k2]
    fig=face(glob.glob(P+'@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2')[0],'U+0000-00FF,U+2000-206F,U+2212')
    pre=body[:k].replace(ff.split('@font-face')[1],fig.split('@font-face')[1]);post_=body[k2:]
    i_=pre.index('<div id="splash">');pre=pre[:i_]+pre[i_:].replace('#00AFAA','#ffffff');import theme;html=head+'<style>'+theme.t(pre,True)+logo+theme.t(post_,False)
sys.path.insert(0,'tools');import themes;html=themes.make(html)
shutil.copytree('src/img','www/img',dirs_exist_ok=True);open('www/index.html','w').write(html);open('dist/app.check.js','w').write('(()=>{'+js+'})()');print(len(html)//1024,'KB',len(W['regular']),'icons')
P2=open('src/preview.html').read().replace('v0.2','v0.7').replace('<button id="k">White / black</button>','').replace("q('k').onclick=()=>f.contentWindow.A.ink();",'').replace('background:#0B0B0B;color:#fff;font:inherit','background:#2F3D8C;color:#fff;font:inherit')
im=json.dumps({f[:-4]:'data:image/jpeg;base64,'+b64('src/img/'+f) for f in os.listdir('src/img')})
P2=P2.replace('iPhone 393 by 852.','iOS 27 look on a 393 by 852 iPhone. Swipe a booking sideways for quick actions.').replace('<div class="is">','<div class="bz"></div><div class="is">').replace('.tm{position:absolute;top:31px;left:54px;font-weight:600;font-size:16.5px;z-index:2;mix-blend-mode:difference;color:#fff;','#sc{clip-path:inset(0 round 55px);background:none!important}iframe{border-radius:55px;clip-path:inset(0 0 1px round 55px)}.bz{position:absolute;inset:13px;border-radius:55px;box-shadow:0 0 0 13px #0B0B0B,0 0 0 15px #8a8a8a;z-index:4;pointer-events:none;will-change:transform}.tm{position:absolute;top:31px;left:54px;font-weight:600;font-size:16.5px;z-index:2;color:#151515;transition:color .3s;').replace('</p><button id="r">','</p><p style="margin:14px 0 6px;color:#222">Liquid Glass</p><input id="gl" type="range" min="0" max="100" value="50" aria-label="Liquid Glass, clear to tinted" style="width:100%;accent-color:#2F3D8C"><p style="display:flex;justify-content:space-between;font-size:12px"><span>Clear</span><span>Tinted</span></p><button id="r">').replace("f.onload=","window.sb=d=>{q('tm').style.color=d?'#fff':'#151515'};q(\"gl\").oninput=()=>f.contentWindow.G(q(\"gl\").value/100);f.addEventListener(\"load\",()=>f.contentWindow.G&&q(\"gl\").oninput());document.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>f.contentWindow.A.hv(b.dataset.h));f.onload=",1)
a=html.replace('<script>','<script>window.IOS=1;window.IMGS='+im+';</script><script>',1)
if CORAL:P2=P2.replace('v0.7','v'+V).replace('#2F3D8C','#222222')
open('dist/iphone-preview.html','w').write(P2.replace('%%APP%%',json.dumps(a).replace('</','<\\/')))
