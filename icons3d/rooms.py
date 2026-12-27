"""3D room models for the hotel page: python3 rooms.py <px> <samples>"""
import bpy,sys,math
import blender_icons as B
from blender_icons import box,cyl,sph,lathe,tube,mat,R
VIEW='city'
def shell(w=3.6,d=3.2,h=2.1,wall='F3E4DC',floor='D9B48A'):
    fl=mat('floor',floor,.5);wl=mat('wall',wall,.8);tr=mat('trim','FFFFFF',.5);base=mat('base','FFFFFF',.6)
    box((w+.24,d+.24,.16),(-.0,.0,.08),base,.06)
    n=7
    for i in range(n):box((w/n-.012,d,.05),(-w/2+w/n*(i+.5),0,.18),fl,.006)
    box((w+.12,.12,h),(-.0,d/2+.06,.16+h/2),wl,.03);box((.12,d+.12,h),(-w/2-.06,0,.16+h/2),wl,.03)
    box((w,.03,.1),(0,d/2-.01,.25),tr,.01);box((.03,d,.1),(-w/2+.01,0,.25),tr,.01)
def window(y,w,z=1.35,h=1.05,x=-1.8,big=False):
    tr=mat('trim','FFFFFF',.5);sky=mat('sky','A9DCF2',.4,emit=.55);sun=mat('bld','7FA9C9',.6,emit=.25);cu=mat('curt','489F9E',.8)
    box((.1,w+.12,h+.12),(x+.02,y,z),tr,.02);box((.06,w,h),(x+.055,y,z),sky,.005)
    if VIEW=='water':
        box((.02,w,h*.46),(x+.09,y,z-h*.27),mat('sea','2F86B8',.25,emit=.3),.003);sph(.12,(x+.085,y+w*.27,z+h*.26),mat('sunw','FFE08A',.5,emit=1),sc=(.2,1,1))
        for o,b in((-.3,-.1),(.05,-.24),(.3,-.36)):box((.02,w*.2,.022),(x+.102,y+w*o,z+h*b),mat('foam','D9F1FB',.5,emit=.4),.003)
        for o,k in((-.2,1),(.24,.7)):
            wt=mat('sail','FFFFFF',.6,emit=.35);box((.025,.2*k,.05*k),(x+.105,y+w*o,z-h*.06),mat('hull','B4532F',.6),.008)
            for t in range(6):box((.02,.15*k*(1-t/6),.045*k),(x+.105,y+w*o,z+(.02+.045*t)*k),wt,.002)
    elif VIEW=='garden':
        box((.02,w,h*.3),(x+.09,y,z-h*.35),mat('lawn','7CC48A',.7,emit=.2),.003);sph(.1,(x+.085,y-w*.28,z+h*.3),mat('sunw','FFE08A',.5,emit=1),sc=(.2,1,1))
        for o,k in((-.33,.9),(-.08,1.2),(.2,.85),(.38,1.1)):
            box((.02,.035,.2*k),(x+.1,y+w*o,z-h*.2),mat('trunk','8A5A34',.7),.003);sph(.15*k,(x+.1,y+w*o,z-h*.2+.2*k),mat('tree','3E9A67',.7,emit=.12),sc=(.16,1,1.15))
    else:
     for i,(o,q) in enumerate(((-.36,.42),(-.18,.62),(.02,.36),(.2,.74),(.38,.5))):box((.02,w*.15,h*q),(x+.09,y+w*o,z-h/2+h*q/2),sun,.004)
    box((.04,.03,h),(x+.1,y,z),tr,.004)
    for s in(-1,1):
        for k in range(3):cyl(.05,h+.34,(x+.13,y+s*(w/2+.1+k*.07),z-.02),cu,bev=.01)
    cyl(.018,w+.75,(x+.13,y,z+h/2+.17),mat('gold','E9C46A',.25,metal=.9),rot=(90,0,0))
def bed(x,w,y1=1.55,l=2.0,cover='ind'):
    wd=mat('wood','A9744A',.45,coat=.2);wh=mat('wh','FFFFFF',.7);ind=mat('ind','2F3D8C',.75);teal=mat('teal','489F9E',.75);c=ind if cover=='ind' else teal;o=teal if cover=='ind' else ind
    box((w+.16,.13,1.02),(x,y1-.02,.72),mat('head','2F3D8C',.8),.06,seg=6)
    box((w+.06,l,.2),(x,y1-.06-l/2,.36),wd,.04);box((w,l-.06,.26),(x,y1-.07-l/2,.58),wh,.1,seg=6)
    box((w+.07,l*.56,.13),(x,y1-.07-l*.71,.69),c,.06,seg=6);box((w+.075,.24,.15),(x,y1-.07-l*.42,.7),wh,.06,seg=6)
    n=2 if w>1.1 else 1
    for i in range(n):
        px=x+(i-(n-1)/2)*w*.48;p=box((w/n*.84,.36,.17),(px,y1-.3,.8),wh,.08,seg=6);p.rotation_euler=(R(20),0,0)
        q=box((w/n*.46,.25,.14),(px,y1-.52,.8),o,.06,seg=6);q.rotation_euler=(R(26),0,0)
def night(x,y=1.33):
    wd=mat('wood','A9744A',.45,coat=.2);g=mat('gold','E9C46A',.25,metal=.9);sh=mat('shade','FFE3A8',.6,emit=.8)
    box((.38,.38,.4),(x,y,.41),wd,.03);box((.3,.02,.12),(x,y-.2,.46),g,.005);cyl(.09,.03,(x,y,.63),g);cyl(.016,.2,(x,y,.73),g);lathe([(0,.15),(.2,.1)],sh,(x,y,.82))
def rug(x,y,a,b,c='FFFFFF'):box((a,b,.03),(x,y,.22),mat('rug'+c,c,.95,noise=50),.012)
def art(x,z=1.6,c=('489F9E','E9C46A')):
    box((.62,.05,.46),(x,1.57,z),mat('trim','FFFFFF',.5),.015);box((.52,.03,.36),(x,1.54,z),mat('a1',c[0],.7),.005);sph(.09,(x+.09,1.525,z+.03),mat('a2',c[1],.7),sc=(1,.15,1))
def plant(x,y,s=1):
    lathe([(0,.11*s),(.24*s,.15*s)],mat('pot','FFFFFF',.5),(x,y,.2));lf=mat('leaf','3E9A67',.6)
    for i in range(9):
        a=i*.7;t=.12+.05*(i%3);sph(.12*s,(x+math.cos(a)*t*s,y+math.sin(a)*t*s,.2+(.38+.09*(i%4))*s),lf,sc=(.7,.7,1.35))
def chair(x,y,rot,c='489F9E'):
    m=mat('ch'+c,c,.8);P=B.empty((x,y,.2));P.rotation_euler=(0,0,R(rot));box((.46,.46,.14),(0,0,.27),m,.06,par=P,seg=6);box((.46,.12,.44),(0,.2,.48),m,.06,par=P,seg=6)
    for a in(-.17,.17):
        for b in(-.17,.17):cyl(.022,.22,(a,b,.11),mat('gold','E9C46A',.25,metal=.9),par=P)
def light():
    for l,e,sz in(((4,-5,5),420,5),((2.5,-3,7),260,4)):
        a=bpy.data.lights.new('f','AREA');a.size=sz;a.energy=e;q=bpy.data.objects.new('f',a);bpy.context.collection.objects.link(q);q.location=l;q.rotation_euler=(B.Vector((0,.4,.8))-B.Vector(l)).to_track_quat('-Z','Y').to_euler()
def standard():
    shell(3.4);window(-.35,1.1,x=-1.7);rug(.15,-.45,2.1,1.5,'F7EFE8');bed(.2,1.55);night(-.92);night(1.32);art(.2,1.72);chair(-1.15,-.95,125)
def twin():
    shell(3.4);window(-.45,1.1,x=-1.7);rug(.1,-.5,2.6,1.2,'F7EFE8');bed(-.68,.92,cover='teal');bed(.92,.92,cover='teal');night(.12);art(.12,1.6,('2F3D8C','E9C46A'))
def executive():
    shell(3.9,3.2,2.2,wall='E6E4F0',floor='B98B5E');window(-.2,1.7,1.45,1.2,x=-1.95);rug(.45,-.4,2.3,1.7,'D8DCF0');bed(.62,1.8,l=2.05);night(-.55);night(1.77);art(.62,1.85,('2F3D8C','FFC46B'))
    wd=mat('wood','A9744A',.45,coat=.2);box((.56,1.25,.05),(-1.5,-.35,.84),wd,.02)
    for y in(-.9,.2):box((.46,.05,.62),(-1.5,y,.52),wd,.01)
    dk=mat('dk','1C2450',.3,coat=.6);box((.03,.52,.34),(-1.66,-.35,1.07),dk,.01);box((.14,.16,.02),(-1.62,-.35,.875),dk,.005);chair(-.98,-.4,-90,'2F3D8C')
def suite():
    shell(4.7,3.2,2.25,wall='F1E3D3',floor='B98B5E');window(-.35,1.5,1.45,1.2,x=-2.35);rug(1.05,-.35,2.2,1.7,'F7EFE8');bed(1.15,1.75);night(.02);night(2.1);art(1.15,1.88)
    box((.1,1.5,1.25),(-.42,.83,.82),mat('part','D9C2A3',.7),.03)
    s=mat('sofa','489F9E',.85);pi=mat('pil','E9C46A',.8);box((1.35,.62,.3),(-1.4,1.16,.4),s,.08,seg=6);box((1.35,.18,.62),(-1.4,1.42,.62),s,.08,seg=6)
    for x in(-2.02,-.78):box((.18,.62,.46),(x,1.16,.5),s,.07,seg=6)
    for x,c in((-1.72,pi),(-1.08,mat('wh','FFFFFF',.7))):q=box((.3,.12,.3),(x,1.2,.68),c,.05,seg=6);q.rotation_euler=(R(-18),0,0)
    rug(-1.35,.1,1.5,1.2,'FFFFFF');cyl(.36,.05,(-1.3,.15,.52),mat('wood','A9744A',.45,coat=.2));cyl(.05,.3,(-1.3,.15,.36),mat('gold','E9C46A',.25,metal=.9));sph(.09,(-1.22,.1,.62),mat('leaf','3E9A67',.6));plant(-2.05,-1.2,1.05)
if __name__=='__main__':
    px,sm=int(sys.argv[1]),int(sys.argv[2])
    J=[('std',standard,4.95,1.0,'city'),('twin',twin,4.95,1.0,'city'),('exec',executive,5.3,1.02,'city'),('suite',suite,5.75,1.0,'city'),('std-water',standard,4.95,1.0,'water'),('std-garden',standard,4.95,1.0,'garden'),('exec-water',executive,5.3,1.02,'water'),('exec-garden',executive,5.3,1.02,'garden')]
    for k,f,o,z,VIEW in J:
        if len(sys.argv)>3 and k not in sys.argv[3].split(','):continue
        s=B.scene(px,sm,o*1.12,z+.12);light();s.render.resolution_y=int(px*.84);f()
        for q in bpy.data.objects:
            if q.is_shadow_catcher:q.hide_render=True
        s.render.filepath=f'//' and __import__('os').path.abspath(f'frames/room-{k}.png');bpy.ops.render.render(write_still=True)
