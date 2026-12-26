import re
M={'2F3D8C':'222222','1E2863':'000000','489F9E':'E0314F','2C827F':'222222','141A3C':'222222','0C1130':'111111','0B1030':'111111','5E6482':'6A6A6A','DFE2EE':'EBEBEB','E3F2F1':'FFF0F3','E6E8F4':'F2F2F2','EFF0F6':'F7F7F7','F5F6FA':'F7F7F7','F5F6FB':'F7F7F7','1D6361':'B3203F','174F4D':'7A1530','E2A21B':'222222','F8F9FD':'FFFFFF','8FD0CE':'FFB3C2','BDF0EE':'FFD5DD','3B4BA6':'4A4A4A','26327A':'262626','1A2258':'101010','4353AB':'5A5A5A','F2C14E':'FFFFFF','E3E7F8':'DDDDDD','DDE2F6':'DDDDDD','30375C':'222222','22284A':'222222','CBE6E6':'CFE5EE','F4F5FA':'F6F5F2','B9C0E4':'FFB3C2'}
for a in 'D5D9EA D9DDEC D0D5E8 CDD2E6 CBD0E4 D3D8EA E4E7F2'.split():M[a]='DDDDDD'
for a in 'C9CEE2 C4CAE0 A9B0CF B9C0DE'.split():M[a]='B8B8B8'
CSS="""
/* v0.8 theme */
.btn:not(.o):not(.sm.in),.cta{background:#E0314F;border-radius:14px}.btn.o{border-radius:14px;box-shadow:inset 0 0 0 1px #222;color:#222}.btn.sm{border-radius:12px}.cta b{border-radius:10px;color:#E0314F}.btn.rd{background:#222}
h1{letter-spacing:-.6px}h1,h2{font-weight:600}.lk{text-decoration:underline;text-underline-offset:3px}#tabs .on{color:#E0314F}#tabs u::after{background:none}.ios #tabs u::after{background:#2222221a}
.card,.tk7,.tr7,.hs .ph,.hi2,.ofc,.kt button{border-radius:20px}.hc:not(.hc9) .ph{border-radius:20px}.sco{background:none;padding:0;color:#222;font-weight:600}.fi input,.fi .sel{border-radius:12px;background:#fff;box-shadow:inset 0 0 0 1px #B0B0B0}.fi input:focus{box-shadow:inset 0 0 0 2px #222}.fi.er input,.fi.er .sel{box-shadow:inset 0 0 0 2px var(--r)}.grp,.grp .fi input:focus,.grp .fi.er input{border-radius:12px}.grp{box-shadow:inset 0 0 0 1px #B0B0B0}.grp .fi input{box-shadow:none}.grp .fi input:focus{box-shadow:inset 0 0 0 2px #222}.grp .fi.er input{box-shadow:inset 0 0 0 2px var(--r)}.qs input{border-radius:28px;box-shadow:0 0 0 1px #DDD,0 6px 18px -8px #0003}.w7 .pre .fd,.pre .fd{border-radius:12px!important;background:#fff;box-shadow:inset 0 0 0 1px #B0B0B0}
.dst{border:0!important;border-radius:32px;box-shadow:0 0 0 1px #E6E6E6,0 8px 22px -10px #0000003d;padding:9px 10px 9px 22px!important;margin:6px 0 8px}[dir=rtl] .dst{padding:9px 22px 9px 10px!important}.dti{background:#E0314F!important;color:#fff!important}.dti.ph{background:none!important}.dst .dti .i{color:#fff}
#s1,#s2{background:#E0314F!important}.stp7 .dn7 i{background:#222;color:#fff}.ck .ok{color:#222}
"""
def t(s,css):
    # leave embedded images and fonts alone
    parts=re.split(r'(data:[a-z/0-9]+;base64,[A-Za-z0-9+/=]+)',s)
    for i in range(0,len(parts),2):parts[i]=re.sub(r'#([0-9A-Fa-f]{6})(?=[0-9A-Fa-f]{2}\b|\b)',lambda m:'#'+M.get(m[1].upper(),m[1]),parts[i])
    s=''.join(parts)
    if css:s=s.replace('</style>',CSS+'</style>',1)
    else:s=s
    return s
