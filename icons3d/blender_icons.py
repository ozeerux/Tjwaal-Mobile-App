import bpy,sys,math,random
from mathutils import Vector,Matrix
R=math.radians
def lin(h): 
    c=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
MT={}
def mat(n,h,rough=.42,metal=0,coat=0,emit=0,noise=0):
    if n in MT:return MT[n]
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(h);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.12
    if emit:b.inputs['Emission Color'].default_value=lin(h);b.inputs['Emission Strength'].default_value=emit
    if noise:
        t=m.node_tree;x=t.nodes.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=noise;u=t.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=.35;u.inputs['Distance'].default_value=.03;t.links.new(x.outputs[0],u.inputs['Height']);t.links.new(u.outputs[0],b.inputs['Normal'])
    MT[n]=m;return m
ROOT=None
def fin(o,m,bev=0,par=None,smooth=True,seg=4):
    o.data.materials.append(m)
    if bev:
        d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=seg;d.limit_method='ANGLE';d.angle_limit=R(40)
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
        if bev:
            w=o.modifiers.new('w','WEIGHTED_NORMAL');w.keep_sharp=False
    o.parent=par or ROOT;return o
def mesh(v,f,m,**k):
    me=bpy.data.meshes.new('m');me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new('o',me);bpy.context.collection.objects.link(o);return fin(o,m,**k)
def box(s,l,m,bev=.03,rot=(0,0,0),**k):
    x,y,z=[a/2 for a in s];v=[(a,b,c) for a in(-x,x) for b in(-y,y) for c in(-z,z)];o=mesh(v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,bev=bev,**k);o.location=l;o.rotation_euler=[R(a) for a in rot];return o
def lathe(p,m,l=(0,0,0),rot=(0,0,0),n=48,bev=0,sc=(1,1,1),**k):
    v=[];f=[]
    for z,r in p:
        for i in range(n):a=2*math.pi*i/n;v.append((r*math.cos(a),r*math.sin(a),z))
    for j in range(len(p)-1):
        for i in range(n):q=(i+1)%n;f.append((j*n+i,j*n+q,(j+1)*n+q,(j+1)*n+i))
    f.append(tuple(reversed(range(n))));f.append(tuple(range((len(p)-1)*n,len(p)*n)));o=mesh(v,f,m,bev=bev,**k);o.location=l;o.rotation_euler=[R(a) for a in rot];o.scale=sc;return o
def cyl(r,h,l,m,rot=(0,0,0),bev=.02,**k):return lathe([(-h/2,r),(h/2,r)],m,l,rot,bev=bev,**k)
def sph(r,l,m,sc=(1,1,1),**k):return lathe([(-r*math.cos(math.pi*i/20),max(.001,r*math.sin(math.pi*i/20))) for i in range(21)],m,l,sc=sc,**k)
def tube(pts,r,m,**k):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;s=c.splines.new('NURBS');s.points.add(len(pts)-1);s.use_endpoint_u=True;s.order_u=3
    for a,b in zip(s.points,pts):a.co=(*b,1)
    s.resolution_u=12;c.use_fill_caps=True;o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);c.materials.append(m);o.parent=k.get('par') or ROOT;return o
def empty(l=(0,0,0),par=None):
    e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);e.location=l;e.parent=par or ROOT;return e
def scene(px,samples,ortho,tz):
    global ROOT;MT.clear();bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.samples=samples;c.use_denoising=True;c.use_adaptive_sampling=True;c.max_bounces=6;s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=px;s.view_settings.view_transform='Standard';s.render.threads_mode='AUTO'
    s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.93,.95,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.55
    ROOT=None;ROOT=empty()
    d=bpy.data.cameras.new('c');d.type='ORTHO';d.ortho_scale=ortho;o=bpy.data.objects.new('c',d);bpy.context.collection.objects.link(o);v=Vector((1,-1.12,.86)).normalized();o.location=Vector((0,0,tz))+v*20;o.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler();s.camera=o
    for l,sz,e in(((-3.5,-5.5,10),6,560),((7,-3,4),5,90),((-2,6,6),4,90)):
        a=bpy.data.lights.new('l','AREA');a.size=sz;a.energy=e;q=bpy.data.objects.new('l',a);bpy.context.collection.objects.link(q);q.location=l;q.rotation_euler=(Vector((0,0,1))-Vector(l)).to_track_quat('-Z','Y').to_euler()
    bpy.ops.mesh.primitive_plane_add(size=30);p=bpy.context.object;p.is_shadow_catcher=True;return s
def palm(x,y,h,sc,lean):
    tr=mat('trunk','A97C50',.8);lf=mat('leaf','3E9A67',.5);n=9
    for i in range(n):t=i/n;cyl((.085-.03*t)*sc,h/n*1.12,(x+lean*t*t,y,h*(t+.5/n)),tr,bev=.012)
    top=Vector((x+lean,y,h))
    for i in range(8):
        a=2*math.pi*i/8+.3;L=.62*sc;v=[];f=[];K=8
        for j in range(K+1):
            t=j/K;d=L*t;z=.2*sc*math.sin(t*2.1)-.42*sc*t*t;w=.11*sc*math.sin(math.pi*min(1,t*.86+.12));c=Vector((math.cos(a)*d,math.sin(a)*d,z));sd=Vector((-math.sin(a),math.cos(a),0));v+=[c-sd*w+Vector((0,0,-.05*sc)),c,c+sd*w+Vector((0,0,-.05*sc))]
        for j in range(K):b=j*3;f+=[(b,b+1,b+4,b+3),(b+1,b+2,b+5,b+4)]
        o=mesh([tuple(top+q) for q in v],f,lf);s=o.modifiers.new('s','SOLIDIFY');s.thickness=.022*sc
    sph(.09*sc,tuple(top),tr)
def hotel(t=1):
    wall=mat('wall','EFE3D0',.6);trim=mat('trim','FFFDF8',.45);ind=mat('ind','2F3D8C',.35,coat=.4);teal=mat('teal','489F9E',.35,coat=.3);G=[mat('g%d'%i,('FFC46B','8FA5CC')[t*4-i<.35],.5,emit=(.72 if t*4-i>=.35 else 0))  for i in range(4)];dk=mat('dk','3A4470',.15,coat=.6);st=mat('stone','E3E5EE',.7);gr=mat('grass','6FB07F',.85,noise=30);wa=mat('water','3FB6C4',.05,coat=1)
    box((3.5,3.3,.2),(0,0,.1),st,.09);box((3.24,3.04,.06),(0,0,.22),gr,.03);box((1.1,1.2,.05),(-.1,-1.05,.255),trim,.02)
    W,D,H=2.05,1.7,2.75;cy=.3;box((W,D,H),(-.1,cy,.25+H/2),wall,.06);box((W+.16,D+.16,.12),(-.1,cy,1.02),trim,.04)
    zt=.25+H;box((W+.2,D+.2,.16),(-.1,cy,zt),trim,.05)
    for a,b,c,d in((-.1,cy-D/2-.02,W+.2,.12),(-.1,cy+D/2+.02,W+.2,.12),(-.1-W/2-.02,cy,.12,D-.08),(-.1+W/2+.02,cy,.12,D-.08)):box((c,d,.2),(a,b,zt+.13),trim,.04)
    box((1.0,1.05,.04),(-.45,cy,zt+.1),wa,.02);box((1.14,1.19,.03),(-.45,cy,zt+.09),trim,.01)
    cyl(.025,.75,(.5,cy+.1,zt+.45),trim);lathe([(0,.5),(.06,.46),(.24,.02)],ind,(.5,cy+.1,zt+.7),n=10,smooth=False);sph(.035,(.5,cy+.1,zt+.96),trim);box((.24,.62,.07),(.5,cy-.18,zt+.15),teal,.03)
    for r in range(3):
        z=1.42+r*.56
        for i in range(3):
            x=-.1+(i-1)*.62;box((.42,.08,.4),(x,cy-D/2-.005,z),trim,.02);box((.32,.05,.31),(x,cy-D/2-.035,z),G[r+1],.01);box((.48,.2,.05),(x,cy-D/2-.09,z-.22),trim,.015);box((.46,.03,.1),(x,cy-D/2-.175,z-.15),teal if (i+r)%2 else ind,.01)
        for i in range(2):
            y=cy+(i-.5)*.74;box((.08,.44,.4),(-.1+W/2+.005,y,z),trim,.02);box((.05,.34,.31),(-.1+W/2+.035,y,z),G[r+1],.01)
    f=cy-D/2;box((.62,.08,.66),(-.1,f-.01,.6),trim,.02);box((.25,.06,.56),(-.24,f-.05,.57),dk,.01);box((.25,.06,.56),(.04,f-.05,.57),dk,.01)
    for i in range(6):box((.17,.5,.045),(-.1+(i-2.5)*.17,f-.24,1.0),ind if i%2==0 else trim,.012,rot=(22,0,0))
    for x in(-.85,.65):box((.36,.08,.42),(x,f-.005,.62),trim,.02);box((.27,.05,.33),(x,f-.035,.62),G[0],.01)
    for y in(-.05,.65):box((.08,.44,.42),(-.1+W/2+.005,y,.62),trim,.02);box((.05,.34,.33),(-.1+W/2+.035,y,.62),G[0],.01)
    bu=mat('bush','4C9A66',.9,noise=22)
    for x,y,r in((-.95,-.95,.2),(-1.25,-.8,.24),(.8,-.9,.2),(1.28,.35,.2),(1.3,.72,.24)):sph(r,(x,y,.22+r*.7),bu)
    palm(1.2,-.95,1.45,1.05,.12);palm(-1.4,-1.2,1.05,.85,-.1)
SEC=[(0,0),(.03,.3),(.12,.46),(.3,.5),(.6,.34),(1,.03),(.6,-.3),(.3,-.42),(.12,-.38),(.03,-.24)]
def wing(a,ca,ta,b,cb,tb,m,up=(0,0,1),par=None,cap=None):
    up=Vector(up);v=[];f=[];n=len(SEC);S=[(0,0,1),(1,0,1),(1.03,.12,.55)]
    a,b=Vector(a),Vector(b)
    for s,q,k in S:
        p=a.lerp(b,s);c=ca+(cb-ca)*min(s,1);t=(ta+(tb-ta)*min(s,1))*k
        for x,z in SEC:v.append(tuple(p+Vector((-x*c-(q*c*.6*(1-x)),0,0))+up*z*t))
    for j in range(len(S)-1):
        for i in range(n):q=(i+1)%n;f.append((j*n+i,j*n+q,(j+1)*n+q,(j+1)*n+i))
    f.append(tuple(range(n)));f.append(tuple(reversed(range((len(S)-1)*n,len(S)*n))));return mesh(v,f,m,par=par)
def plane(t=1,roll=0,lift=0,pitch=0,yaw=-28,clouds=True):
    wh=mat('wh','FBFBFE',.25,coat=.7);ind=mat('ind','2F3D8C',.28,coat=.7);teal=mat('teal','489F9E',.28,coat=.7);dk=mat('dk','1C2450',.1,coat=1);gy=mat('gy','C9CEDF',.35,metal=.3);cl=mat('cl','FFFFFF',.95)
    P=empty((0.05,0,1.75+lift));P.rotation_euler=(R(roll),R(-17-pitch),R(yaw));L=[(-1.9,.03),(-1.8,.1),(-1.5,.2),(-1.05,.33),(-.55,.4),(0,.415),(.9,.415),(1.25,.39),(1.5,.33),(1.7,.23),(1.82,.12),(1.86,.02)]
    b=lathe(L,wh,rot=(0,90,0),n=64,par=P);b.modifiers.new('s','SUBSURF').render_levels=2
    # belly
    q=lathe([(z,r*1.006) for z,r in L[2:-2]],ind,rot=(0,90,0),n=64,par=P)
    import bmesh;bm=bmesh.new();bm.from_mesh(q.data);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(.17,0,0),plane_no=(-1,0,0),clear_outer=True);bm.to_mesh(q.data);bm.free()
    for s in(-1,1):
        for i in range(9):
            sph(.052,(1.0-i*.215,s*.402,.1),dk,sc=(.8,.35,1.15),par=P)
        wing((.55,s*.3,-.12),1.15,.2,(-.42,s*2.05,.16),.42,.07,wh,par=P);wing((-.36,s*1.93,.14),.46,.085,(-.52,s*2.1,.5),.24,.05,teal,par=P,up=(0,-s*.9,.4))
        wing((-1.35,s*.12,.08),.62,.1,(-1.85,s*.85,.2),.3,.05,ind,par=P)
        lathe([(-.42,.1),(-.3,.16),(.1,.215),(.28,.21),(.33,.19)],teal,(.42,s*.98,-.24),(0,90,0),par=P);lathe([(.3,.17),(.345,.165)],dk,(.42,s*.98,-.24),(0,90,0),par=P);lathe([(.3,.07),(.38,.01)],gy,(.42,s*.98,-.24),(0,90,0),par=P);box((.4,.05,.2),(.3,s*.98,-.05),wh,.02,par=P)
    wing((-1.1,0,.2),.85,.14,(-1.82,0,1.12),.42,.07,ind,up=(0,1,0),par=P);wing((-1.52,0,.7),.62,.125,(-1.67,0,.9),.53,.11,teal,up=(0,1.1,0),par=P)
    # cockpit
    for y,sx in((-.13,1),(.13,1)):sph(.12,(1.52,y,.22),dk,sc=(.95,.85,.5),par=P)
    if not clouds:
        for o in bpy.data.objects:
            if o.is_shadow_catcher:o.hide_render=True
        return
    for x,y,z,s in((-.82,-.95,.3,.84),(1.2,.35,.22,.7)):
        mb=bpy.data.metaballs.new('cl');mb.resolution=mb.render_resolution=.05;mb.threshold=.55;o=bpy.data.objects.new('cl',mb);bpy.context.collection.objects.link(o);mb.materials.append(cl);d=Vector((.746,.666,0))
        for a,c,r in((-.62,.02,.42),(-.25,.2,.56),(.2,.3,.62),(.6,.08,.48),(.95,-.02,.34),(-.95,-.04,.3),(0,-.02,.5),(.4,-.02,.46)):
            e=mb.elements.new();e.co=(d.x*a*s,d.y*a*s,(z+c*s));e.radius=r*s
        o.location=(x,y,.15)
def case(t=1,hop=0,hat=0):
    ind=mat('ind','2F3D8C',.32,coat=.6);dk=mat('dk','1C2450',.4);lea=mat('lea','C58A55',.55,noise=60);gold=mat('gold','E9C46A',.25,metal=.9);teal=mat('teal','489F9E',.45,coat=.2);wh=mat('wh','FBFBFE',.4);st=mat('straw','EBD3A0',.85,noise=45);gy=mat('gy','AEB5CC',.3,metal=.7)
    P=empty((-.12,.1,hop));P.rotation_euler=(0,0,R(6));W,D,H=2.0,.95,2.3;z=.28+H/2
    box((W,D/2-.02,H),(0,-D/4,z),ind,.17,par=P,seg=8);box((W,D/2-.02,H),(0,D/4,z),ind,.17,par=P,seg=8);box((W-.06,.06,H-.06),(0,0,z),gy,.03,par=P)
    for i in range(5):box((.13,.07,H-.5),(-.68+i*.34,-D/2,z),ind,.03,par=P)
    for i in range(3):box((.07,.12,H-.5),(W/2,-.0+(i-1)*.0+(-.24 if i==0 else .24 if i==2 else 0),z),ind if i!=1 else gy,.03,par=P)
    for x in(-.5,.5):box((.17,D+.13,H+.05),(x,0,z),lea,.06,par=P);box((.27,.06,.24),(x,-D/2-.075,z+.35),gold,.03,par=P);box((.15,.07,.12),(x,-D/2-.085,z+.35),lea,.01,par=P)
    for x in(-.8,.8):
        for y in(-.3,.3):cyl(.13,.1,(x,y,.13),dk,(0,90,0),par=P);box((.2,.16,.14),(x,y,.25),gy,.03,par=P)
    for x in(-.3,.3):cyl(.045,.62,(x,.12,z+H/2+.27),gy,par=P)
    box((.8,.16,.15),(0,.12,z+H/2+.6),dk,.06,par=P)
    # tag
    T=empty((W/2+.02,-.36,z+H/2-.3),P);tube([(0,0,.22),(.07,-.04,.1),(.06,-.02,-.02)],.018,lea,par=T);box((.05,.32,.5),(.08,-.02,-.3),teal,.04,rot=(0,-5,0),par=T);box((.03,.2,.2),(.105,-.02,-.3),wh,.02,rot=(0,-5,0),par=T)
    # hat on the corner
    A=empty((-.72,-.12,z+H/2+.1+hat),P);A.rotation_euler=(R(12),R(-20),0);n=[(0,.78),(.03,.8),(.06,.77),(.07,.45),(.16,.42),(.36,.37),(.43,.28),(.45,.02)];h=lathe(n,st,n=64,par=A);h.modifiers.new('s','SUBSURF').render_levels=2;lathe([(.075,.455),(.2,.425)],ind,n=64,par=A)
    # passport
    p=empty((.78,-.98,.0));p.rotation_euler=(R(-15),0,R(4));p.scale=(.86,.86,.86);box((.82,.1,1.12),(0,0,.57),teal,.04,par=p);box((.76,.07,1.05),(.02,.0,.57),wh,.01,par=p);lathe([(-.012,.19),(.012,.19)],gold,(0,-.055,.68),(90,0,0),par=p);lathe([(-.016,.15),(.016,.15)],teal,(0,-.055,.68),(90,0,0),par=p);sph(.08,(0,-.06,.68),gold,sc=(1,.3,1),par=p);box((.42,.02,.05),(0,-.055,.32),gold,.01,par=p)
def ship(t=1,roll=0,bob=0,pitch=0):
    wh=mat('wh','F4F5FB',.35,coat=.4);ind=mat('ind','2F3D8C',.3,coat=.6);teal=mat('teal','489F9E',.32,coat=.5);dk=mat('dk','1C2450',.15,coat=.8);wa=mat('sea','4FB8C6',.08,coat=1,noise=3.2);fo=mat('foam','FFFFFF',.9);wd=mat('deck','D9B98C',.7);gl=mat('gl','FFC46B',.4,emit=.5);om=mat('om','E8894A',.45)
    lathe([(0,2.12),(.1,2.2),(.3,2.2),(.4,2.12)],wa,n=96,bev=.03)
    P=empty((0,0,.56+bob));P.rotation_euler=(R(roll),R(pitch),R(12))
    X=[-1.75,-1.7,-1.4,-.9,-.2,.5,1.0,1.4,1.7,1.9];Wd=[.36,.46,.53,.55,.55,.53,.44,.29,.12,.012];Z=[(-.25,.72),(0,.86),(.2,.94),(.32,.97),(.42,1.0),(.62,1.04)];MM=[ind,ind,wh,teal,wh]
    def pt(i,k,sd):
        z,f=Z[k];b=(i/(len(X)-1))**4;return(X[i]+b*(k/5-.4)*.55,sd*Wd[i]*f*(1 if i<6 else .55+.45*k/5),z+.18*b*(k/5))
    for k in range(5):
        v=[];f=[];n=len(X)
        for sd in(1,-1):
            for i in range(n):v+=[pt(i,k,sd),pt(i,k+1,sd)]
        for s0 in(0,1):
            for i in range(n-1):
                a=s0*2*n+i*2;q=(a,a+2,a+3,a+1);f.append(q if s0==0 else tuple(reversed(q)))
        f.append((0,1,2*n+1,2*n));f.append((2*n-2,4*n-2,4*n-1,2*n-1));mesh(v,f,MM[k],par=P)
    n=len(X);v=[pt(i,5,1) for i in range(n)]+[pt(i,5,-1) for i in reversed(range(n))];v=[(a,b*.97,c-.03) for a,b,c in v];mesh(v,[tuple(range(len(v)))],wd,par=P,smooth=False)
    for sd in(1,-1):
        for i in range(9):sph(.045,(-1.35+i*.27,sd*.53,.24),dk,sc=(1,.35,1),par=P)
    L=[(2.35,.92,.26,-.32,wh),(2.05,.84,.24,-.36,wh),(1.7,.76,.22,-.42,wh)];z=.6
    for j,(l,w,h,x,m) in enumerate(L):
        box((l,w,h),(x,0,z+h/2),m,.07,par=P);box((l+.1,w+.1,.045),(x,0,z+h),wh if j else teal,.02,par=P)
        c=int(l/.2)
        for sd in(1,-1):
            for i in range(c):box((.11,.03,.1),(x-l/2+.16+i*(l-.3)/(c-1),sd*w/2,z+h*.52),gl if (i*7+j*3)%5<3 else dk,.01,par=P)
        box((.03,w-.16,.1),(x+l/2,0,z+h*.52),dk,.01,par=P);z+=h
    box((.5,.7,.2),(.12,0,z+.1),wh,.05,par=P);box((.03,.6,.1),(.375,0,z+.12),dk,.01,par=P);box((.6,.42,.03),(-.75,0,z+.03),wa,.01,par=P);box((.68,.5,.03),(-.75,0,z+.02),wh,.01,par=P)
    for x in(-.25,-1.12):
        lathe([(0,.17),(.42,.14)],ind,(x,0,z),(0,-10,0),par=P,sc=(1.25,.8,1));lathe([(.24,.156),(.33,.15)],teal,(x-.0,0,z),(0,-10,0),par=P,sc=(1.27,.83,1))
    cyl(.018,.45,(.2,0,z+.4),wh,par=P);sph(.05,(.2,0,z+.64),teal,par=P)
    for sd in(1,-1):
        for i in range(4):sph(.11,(-1.05+i*.42,sd*.52,.76),om,sc=(1.35,.6,.6),par=P)
    ca,sa=math.cos(R(12)),math.sin(R(12))
    for i in range(46):
        t0=i/45;x=1.62-3.45*t0;y=.13+.5*min(1,t0*2.4)**.7;r=.085-.04*t0
        for sd in(1,-1):sph(r,(ca*x-sa*y*sd,sa*x+ca*y*sd,.4),fo,sc=(1.5,.8,.3))
def visa(t=1,st=0):
    ROOT.location=(-.2,-.14,0)
    ind=mat('ind','2F3D8C',.42,coat=.3,noise=90);teal=mat('teal','489F9E',.42,coat=.3);wh=mat('wh','FAFBFF',.55);gold=mat('gold','E9C46A',.25,metal=.9);wd=mat('wd','C58A55',.4,coat=.6);dk=mat('dk','1C2450',.4);lv=mat('lv','C9D1EE',.5)
    # ticket standing behind
    A=empty((.62,.62,.05));A.rotation_euler=(R(-10),R(12),R(8));box((1.7,.07,2.35),(0,0,1.25),teal,.09,par=A);box((1.42,.05,1.0),(0,-.03,1.72),wh,.04,par=A)
    for i,w in enumerate((1.3,.95,1.1)):box((w,.03,.1),(-.7+w/2,-.045,.92-i*.24),wh,.012,par=A)
    q=empty((0,-.075,1.72),A);q.rotation_euler=(0,R(-38),0)
    lathe([(-.42,.02),(-.36,.055),(.3,.07),(.42,.02)],ind,(0,0,0),(0,90,0),par=q,sc=(1,.5,1))
    for sd in(1,-1):
        mesh([(.12,-.03,sd*.04),(-.1,-.03,sd*.04),(-.22,-.03,sd*.42),(-.12,-.03,sd*.42),(.12,.02,sd*.04),(-.1,.02,sd*.04),(-.22,.02,sd*.42),(-.12,.02,sd*.42)],[(0,1,2,3),(7,6,5,4),(0,3,7,4),(1,5,6,2),(2,6,7,3),(0,4,5,1)],ind,par=q,smooth=False);mesh([(-.3,-.03,sd*.03),(-.38,-.03,sd*.03),(-.43,-.03,sd*.17),(-.38,-.03,sd*.17),(-.3,.02,sd*.03),(-.38,.02,sd*.03),(-.43,.02,sd*.17),(-.38,.02,sd*.17)],[(0,1,2,3),(7,6,5,4),(0,3,7,4),(1,5,6,2),(2,6,7,3),(0,4,5,1)],ind,par=q,smooth=False)
    # passport
    P=empty((-.55,-.1,.03));P.rotation_euler=(R(-11),0,R(-5));box((1.62,.09,2.25),(.03,.06,1.15),wh,.03,par=P);box((1.7,.06,2.35),(0,0,1.18),ind,.08,par=P);box((1.7,.06,2.35),(0,.13,1.18),ind,.08,par=P);box((.09,.19,2.33),(-.82,.065,1.18),ind,.04,par=P)
    c=1.45
    def ring(rx,rz,l,rot):
        o=tube([(rx*math.cos(a*math.pi/12),0,rz*math.sin(a*math.pi/12)) for a in range(25)],.021,gold,par=P);o.location=l
    for rx,rz in((.42,.42),(.2,.42),(.003,.42)):ring(rx,rz,(0,-.045,c),0)
    for z,w in((0,.42),(.2,.37),(-.2,.37)):tube([(-w,-.045,c+z),(0,-.045,c+z),(w,-.045,c+z)],.019,gold,par=P)
    for i,w in enumerate((.95,.6)):box((w,.03,.085),(0,-.035,.62-i*.2),gold,.012,par=P)
    # paper and stamp
    box((1.35,1.0,.05),(.95,-.98,.03),wh,.03,rot=(0,0,-6));o=tube([(.24*math.cos(a*math.pi/12),.24*math.sin(a*math.pi/12),0) for a in range(25)],.02,teal);o.location=(.72,-1.0,.06);box((.3,.07,.02),(.72,-1.0,.06),teal,.005,rot=(0,0,18))
    S=empty((1.24,-.92,.06+st));box((.52,.4,.13),(0,0,.09),dk,.03,par=S);box((.56,.44,.12),(0,0,.2),wd,.05,par=S);lathe([(.24,.1),(.34,.075),(.5,.07),(.62,.12),(.72,.16),(.82,.145),(.88,.07),(.89,.01)],wd,n=40,par=S)
def fly(roll=0):plane(roll=roll,pitch=-11,yaw=8,clouds=False)   # nose to the right, for pull to refresh
OB={'fly':(fly,4.9,1.8),'hotel':(hotel,5.3,1.75),'flight':(plane,4.75,1.42),'package':(case,4.85,1.55),'cruise':(ship,5.0,.95),'visa':(visa,4.5,1.15)}
def ease(u):return u*u*(3-2*u)
def frames(k):
    if k=='hotel':return[dict(t=i/9) for i in range(10)]
    if k=='fly':return[dict(roll=x) for x in(-26,-19,-12,-6,0,6,12,19,26)]
    if k=='flight':return[dict(roll=-20*math.sin(2*math.pi*u)*(1-.35*u),lift=.34*math.sin(math.pi*u),pitch=9*math.sin(math.pi*u)) for u in[i/13 for i in range(14)]]
    if k=='cruise':return[dict(roll=5*math.sin(2*math.pi*u),pitch=-3.5*math.sin(2*math.pi*u+.6)+3.5*math.sin(.6),bob=.07*math.sin(math.pi*2*u)) for u in[i/10 for i in range(10)]]
    if k=='visa':return[dict(st=x) for x in(.0,.3,.52,.6,.5,.24,0,.07,.03,0)]
    return[dict(hop=.16*max(0,math.sin(math.pi*min(1,u*1.7))),hat=.42*max(0,math.sin(math.pi*min(1,max(0,(u-.12)/.8))))) for u in[i/13 for i in range(14)]]
if __name__=='__main__':
    px,sm=int(sys.argv[1]),int(sys.argv[2])
    for k in sys.argv[3].split(','):
        f,o,z=OB[k];F=frames(k)
        if len(sys.argv)>4:F=[(int(q),F[int(q)]) for q in sys.argv[4].split(',')]
        else:F=list(enumerate(F))
        for i,a in F:
            s=scene(px,sm,o,z);f(**a);s.render.filepath=f'frames/{k}{i:02d}.png';bpy.ops.render.render(write_still=True)
