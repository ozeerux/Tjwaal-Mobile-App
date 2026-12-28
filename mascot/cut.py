"""Cuts the twelve Taji poses out of sheet.jpg: python3 cut.py  (needs opencv-python, pymatting)"""
import cv2,numpy as np,os
from pymatting import estimate_alpha_cf,estimate_foreground_ml
BOX=dict(wave=(48,20,248,282),fly=(298,44,570,264),peek=(608,38,830,264),find=(918,24,1110,282),offer=(48,298,254,564),yay=(326,298,540,564),visa=(618,298,812,564),pack=(906,298,1108,564),none=(36,582,256,842),nap=(322,632,558,812),heart=(622,582,788,842),tip=(904,582,1110,842))
K=2
# white gaps enclosed by the drawing
HOLE=dict(fly=[(400,238),(410,234),(224,212),(220,205),(228,222)],find=[(92,262),(88,270),(98,256)],pack=[(236,446),(234,440)])
def cut(n):
    x,y,X,Y=BOX[n];im=cv2.imread('sheet.jpg')[y:Y,x:X];im=cv2.fastNlMeansDenoisingColored(im,None,2,3,5,11)
    v=im.astype(int);mn=v.min(2);sp=v.max(2)-mn;h,w=mn.shape;yy=np.arange(h)[:,None]
    low=yy>(h*.8 if n!='nap' else h*.66)
    light=(mn>=247)|((mn>=150)&(sp<=9)&low&(n!='peek'))|((mn>=222)&(sp<=9))
    ff=np.pad(light.astype(np.uint8),1,constant_values=1);m=np.zeros((h+4,w+4),np.uint8);cv2.floodFill(ff,m,(0,0),2);
    for sx,sy in HOLE.get(n,[]):
        if ff[sy//K+1,sx//K+1]==1:cv2.floodFill(ff,None,(sx//K+1,sy//K+1),2)
    bg=ff[1:-1,1:-1]==2
    fg=~bg;num,l,s,_=cv2.connectedComponentsWithStats(fg.astype(np.uint8));keep=1+np.argmax(s[1:,4])
    fg=l==keep if n!='peek' else np.isin(l,[i for i in range(1,num) if s[i][4]>300]);bg=~fg
    big=cv2.resize(im,None,fx=K,fy=K,interpolation=cv2.INTER_LANCZOS4);f8=cv2.resize(fg.astype(np.float32),None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC)>.5
    e=np.ones((3,3),np.uint8);tri=np.full(f8.shape,.5);tri[cv2.erode(f8.astype(np.uint8),e,iterations=2)>0]=1;tri[cv2.dilate(f8.astype(np.uint8),e,iterations=2)==0]=0
    I=big[:,:,::-1]/255.;a=estimate_alpha_cf(I,tri);F=estimate_foreground_ml(I,a);F=np.clip(F+.35*(F-cv2.GaussianBlur(F,(0,0),1.4)),0,1)
    o=(np.dstack([F,a])*255).round().astype(np.uint8);return cv2.cvtColor(o,cv2.COLOR_RGBA2BGRA)
if __name__=='__main__':
    os.makedirs('cut',exist_ok=True)
    for n in BOX:cv2.imwrite(f'cut/{n}.png',cut(n))
