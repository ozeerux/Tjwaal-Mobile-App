import glob,base64,io,os
from PIL import Image
from post import post
def make():
    css='';n={}
    for k in('hotel','flight','package','cruise','visa'):
        fs=sorted(f for f in glob.glob(f'icons3d/frames/{k}*.png') if f[-6:-4].isdigit());ims=[post(f) for f in fs];bb=None
        for im in ims:
            q=im.point(lambda v:v).getchannel('A').point(lambda v:255 if v>150 else 0).getbbox();bb=q if bb is None else(min(bb[0],q[0]),min(bb[1],q[1]),max(bb[2],q[2]),max(bb[3],q[3]))
        cx=(bb[0]+bb[2])/2;cy=(bb[1]+bb[3])/2;h=max(bb[2]-bb[0],bb[3]-bb[1])/2*1.05;Z=252
        ims=[im.crop([round(cx-h),round(cy-h),round(cx+h),round(cy+h)]).resize((Z,Z),Image.LANCZOS) for im in ims]
        sh=Image.new('RGBA',(Z*len(ims),Z));[sh.paste(im,(i*Z,0)) for i,im in enumerate(ims)]
        def b(im,q):
            o=io.BytesIO();im.save(o,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()
        a=b(sh,80);c=b(ims[-1] if k=='hotel' else ims[0],88);css+=f'.i3[data-k={k}]{{background-image:url({a})}}.il-{k}{{background-image:url({c})}}';n[k]=len(ims);print(k,len(ims),len(a)//1024,'KB')
    # plane for pull to refresh: 9 banking frames, nose to the right
    from PIL import ImageEnhance
    ims=[Image.open(f).convert('RGBA') for f in sorted(glob.glob('icons3d/frames/fly0*.png'))];bs=[i.getchannel('A').getbbox() for i in ims]
    bb=(min(b[0] for b in bs)-4,min(b[1] for b in bs)-4,max(b[2] for b in bs)+4,max(b[3] for b in bs)+4);W=300;H=round(W*(bb[3]-bb[1])/(bb[2]-bb[0]));sh=Image.new('RGBA',(W*len(ims),H))
    for i,im in enumerate(ims):
        a=im.getchannel('A');im=ImageEnhance.Brightness(im.convert('RGB')).enhance(1.27);im.putalpha(a);sh.paste(im.crop(bb).resize((W,H),Image.LANCZOS),(i*W,0))
    return css,n,b(sh,84),[W,H,len(ims)]
