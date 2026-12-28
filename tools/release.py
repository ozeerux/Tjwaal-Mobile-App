"""Build the design and publish it for phones: writes release/version.json and release/design.zip.
Phones that have the app read those two files from the main branch."""
import glob,hashlib,json,os,subprocess,sys,zipfile
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src=['build.py','theme.py','tools/themes.py','design.json','mascot/taji.json','package.json','package-lock.json']+sorted(glob.glob('src/**/*',recursive=True))+sorted(glob.glob('icons3d/*.py'))+sorted(glob.glob('icons3d/frames/*'))
h=hashlib.sha256()
for f in src:
    if os.path.isfile(f) and 'blender' not in f: h.update(f.encode()+b'\0'+open(f,'rb').read())
h=h.hexdigest();os.makedirs('release',exist_ok=True)
try: old=json.load(open('release/version.json'))
except FileNotFoundError: old={'build':99}
subprocess.run([sys.executable,'build.py'],check=True);subprocess.run(['node','--check','dist/app.check.js'],check=True)
if old.get('source')==h:
    v=old;print('No design change, still build',v['build'])
else:
    with zipfile.ZipFile('release/design.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for f in ['index.html']+['img/'+x for x in sorted(os.listdir('www/img'))]:
            i=zipfile.ZipInfo(f,(2026,1,1,0,0,0));i.compress_type=zipfile.ZIP_DEFLATED;z.writestr(i,open('www/'+f,'rb').read())
    b=open('release/design.zip','rb').read();d=json.load(open('design.json'))
    v={'build':old['build']+1,'version':d['version'],'app':1,'size':len(b),'sha256':hashlib.sha256(b).hexdigest(),'source':h,'notes':d['notes']}
    open('release/version.json','w').write(json.dumps(v,ensure_ascii=False,indent=2)+'\n');print('Released build',v['build'],'version',v['version'],len(b)//1024,'KB')
open('www/version.json','w').write(json.dumps(v,ensure_ascii=False))
sys.path.insert(0,'tools');import web;web.make(v)
