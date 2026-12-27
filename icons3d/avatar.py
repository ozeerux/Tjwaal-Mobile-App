"""Signed-in user's avatar: python3 avatar.py <px> <samples>"""
import bpy,sys,os,math
import blender_icons as B
from blender_icons import sph,cyl,lathe,tube,mat,R,box
def person():
    sk=mat('skin','E8B48C',.55);hr=mat('hair','2A1C18',.6);sh=mat('shirt','E0314F',.7);wh=mat('wh','FFFFFF',.7);ey=mat('eye','1C1414',.25,coat=.5)
    sph(.92,(0,.05,-.62),sh,sc=(1.12,.72,.95));cyl(.24,.5,(0,.03,.3),sk);lathe([(0,.36),(.1,.31),(.13,.29)],wh,(0,.02,.2))
    sph(.56,(0,0,.92),sk,sc=(.93,.94,1.06))
    for s in(-1,1):
        sph(.12,(s*.53,.04,.88),sk,sc=(.6,.8,1.1));sph(.052,(s*.19,-.5,.96),ey,sc=(1,.6,1.2));b=box((.17,.05,.04),(s*.19,-.505,1.12),hr,.018);b.rotation_euler=(0,R(-s*3),0)
    sph(.07,(0,-.55,.84),sk,sc=(.8,.8,.95));tube([(-.12,-.505,.68),(-.05,-.53,.645),(.05,-.53,.645),(.12,-.505,.68)],.02,mat('mouth','8E3B3B',.6))
    sph(.6,(0,.12,1.12),hr,sc=(.97,.93,.86))
    for x,z,r in((-.34,1.4,.2),(-.12,1.5,.23),(.12,1.52,.23),(.34,1.42,.2)):sph(r,(x,-.24,z),hr,sc=(1.1,1,.75))
if __name__=='__main__':
    px,sm=int(sys.argv[1]),int(sys.argv[2]);s=B.scene(px,sm,2.15,.6);person();c=s.camera
    v=B.Vector((.28,-1,.1)).normalized();c.location=B.Vector((0,0,.72))+v*20;c.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler()
    a=bpy.data.lights.new('k','AREA');a.size=4;a.energy=420;q=bpy.data.objects.new('k',a);bpy.context.collection.objects.link(q);q.location=(-2,-5,3);q.rotation_euler=(B.Vector((0,0,.8))-q.location).to_track_quat('-Z','Y').to_euler()
    for o in bpy.data.objects:
        if o.is_shadow_catcher:o.hide_render=True
    s.render.filepath=os.path.abspath('frames/avatar.png');bpy.ops.render.render(write_still=True)
