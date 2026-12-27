"""Turns the accent colours of the built page into variables, so themes can switch at run time."""
import re
# variable: (hex values in the page, coral, tjwaal)
V={'ac':(['E0314F'],'#E0314F','#00827E'),'acd':(['A8142F','B3203F'],'#A8142F','#00635F'),'acx':(['7A1530'],'#7A1530','#0B4744'),
 'ac0':(['FFF7F8'],'#FFF7F8','#F3FBFA'),'ac1':(['FFF0F2','FFF0F3'],'#FFF0F2','#E4F5F3'),'ac2':(['FFE4E8','FFD5DD'],'#FFE4E8','#D5F0EE'),'ac3':(['F4C3CB','FFB3C2'],'#FFB3C2','#8FD0CE')}
EXTRA="""
html[data-theme=tjwaal]{--i:#2F3D8C;--i9:#1E2863;--c:#2F3D8C;--ink:#2F3D8C;--g:#2F3D8C}
html[data-theme=tjwaal] :is(#s1,#s2){background:#2F3D8C!important}
/* alerts and hearts stay red in every theme */
.bl9 i{background:#E0314F}.hb u{border-color:#E0314F}.hb s,.ht.on{color:#E0314F}
"""
def split(s):return re.split(r'(data:[a-z/0-9+-]+;base64,[A-Za-z0-9+/=]+)',s)
def sub(s,css):
    p=split(s)
    for i in range(0,len(p),2):
        for k,(hx,_,_) in V.items():p[i]=re.sub('#(?:'+'|'.join(hx)+r')(?![0-9A-Fa-f])',f'var(--{k})',p[i],flags=re.I)
        # dark surfaces and outlines follow the theme, dark text does not
        if css:p[i]=re.sub(r'((?:background(?:-color)?|box-shadow|border(?:-[a-z]+)*):[^;{}]*)',lambda m:re.sub(r'#222(?:222)?(?![0-9A-Fa-f])','var(--i)',m[1]),p[i])
    return ''.join(p)
def make(html):
    i=html.index('</style>');k=html.index('<script>',i);c,mid,js=html[:i],html[i:k],html[k:]
    a=js.index('const TH5=');b=js.index('\n',a);js=sub(js[:a],0)+js[a:b]+sub(js[b:],0)
    root=lambda n:''.join(f'--{x}:{v[n]};' for x,v in V.items())
    return sub(c,1)+':root{'+root(1)+'}html[data-theme=tjwaal]{'+root(2)+'}'+EXTRA+sub(mid,1)+js
