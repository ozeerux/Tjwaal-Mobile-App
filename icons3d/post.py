import sys,glob,numpy as np
from PIL import Image
def post(p):   # the ground shadow is dropped
    a=np.asarray(Image.open(p).convert('RGBA')).astype(np.float32);h,w=a.shape[:2];rgb=a[...,:3].max(2);al=a[...,3]/255
    y,x=np.mgrid[0:h,0:w];d=np.hypot((x-w/2)/(w/2),(y-h/2)/(h/2));fade=np.clip((.99-d)/.3,0,1);sh=(rgb<14)&(al<.97)
    al=np.where(sh,0,al);o=a.copy();o[...,3]=al*255
    o[...,:3]=np.where(sh[...,None],np.array([20,26,60]),o[...,:3]);return Image.fromarray(o.clip(0,255).astype('uint8'))
