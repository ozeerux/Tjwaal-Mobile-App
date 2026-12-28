"""Copies the logo, fonts, photos, 3D icons, Taji and app screens from the app into web/assets: python3 web/sync.py"""
import os,re,json,glob,shutil,io,subprocess
from PIL import Image,ImageFilter,ImageChops
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));O='web/assets/'
shutil.copy(glob.glob('node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2')[0],O+'figtree.woff2');shutil.copy('src/fonts/arabic.woff2',O+'arabic.woff2')
s=open('src/logo.svg').read();open(O+'logo.svg','w').write(s);open(O+'logo-white.svg','w').write(re.sub(r'#(454597|00AFAA)','#fff',s,flags=re.I))
def webp(f,o,w,q=84,crop=0):
    im=Image.open(f).convert('RGBA')
    if crop:
        # drop the faint baked shadow, which shows as a box on colour
        if o=='i-cruise':im.putalpha(im.getchannel('A').point(lambda a:0 if a<96 else min(255,round((a-96)*255/110))))
        elif o[:2]=='i-':
            # on white: keep the shadow near the object, fade it before the picture's edge
            A=im.getchannel('A');hard=A.point(lambda a:0 if a<150 else a);near=hard.filter(ImageFilter.GaussianBlur(im.width/22)).point(lambda a:min(255,a*2))
            im.putalpha(ImageChops.lighter(hard,ImageChops.multiply(A,near)))
        im=im.crop(im.getchannel('A').getbbox())
    if im.width>w:im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+o+'.webp',quality=q,method=6)
for f in glob.glob('src/img/*.jpg'):
    n=os.path.basename(f)[:-4]
    if not re.match(r'in\d|room',n):webp(f,n,994,82)
for k,f in dict(hotel='hotel',flight='flight',package='package',cruise='cruise00',visa='visa00').items():webp(f'icons3d/frames/{f}.png','i-'+k,320,86,1)
for k in('mada','applepay','visa','master'):webp(f'src/pay/{k}.png','p-'+k,200,90,1)
for l in('en','ar'):
    for n in('top','load','next'):
        f=f'tests/shots/{l}-tj-{n}.png'
        if os.path.exists(f):webp(f,f's-{l}-{n}',640,84)
keep='wave fly peek offer yay visa pack nap tip'.split();T=json.load(open('mascot/taji.json'))
# hotels and prices are the app's own sample data
H=[]
src=open('src/base.js').read();a=src.index('const HOTELS=[');b=src.index('\n];',a)
js="const mkH=(id,city,en,ar,aen,aar,stars,score,base,was,f,g,img)=>({id,city,en,ar,aen,aar,stars,score,base,was,img});"+src[a:b+3]+"console.log(JSON.stringify(HOTELS))"
H=json.loads(subprocess.run(['node','-e',js],capture_output=True,text=True,check=True).stdout)
c=open('src/v4.css').read();c=c[c.index('/* Taji the mascot'):];c=re.sub(r'\.oT,\.oC\{.*?\n','\n',c,count=1)
rules=[l for l in c.split('\n') if re.search(r'\.tj5|\.hd9|@keyframes tj|\.t-|\.tw9|\.tb9',l) and '.tjf' not in l and '.pk9' not in l and '.hw9' not in l and '.pt9' not in l and '.pb9' not in l and '.emp' not in l]
open(O+'taji.css','w').write('/* from the app, by sync.py */\n'+'\n'.join(rules)+'\n')
open(O+'data.js','w').write('/* from the app, by sync.py */\nconst TJ='+json.dumps({k:T[k] for k in keep},separators=(',',':'))+';\nconst HOTELS='+json.dumps(H,ensure_ascii=False)+';\nconst RIY='+json.dumps(open('src/riyal.svgpart').read())+';\n')
print(sum(os.path.getsize(f) for f in glob.glob(O+'*'))//1024,'KB',len(H),'hotels')
