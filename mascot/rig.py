"""Splits the cut poses into layers and writes taji.json for the app: python3 rig.py (after cut.py)
Every pose: size, layers (image, box in %, pivot in %, behind), eyes for blinking. Edit WING to change a hinge."""
import cv2,numpy as np,json,base64
WING=dict(
 wave=[('r',[(268,292),(300,262),(330,240),(400,240),(400,385),(272,385),(266,345)],(270,318),1)],
 fly=[('r',[(362,268),(386,259),(396,247),(418,239),(442,240),(441,212),(456,200),(544,150),(544,350),(338,350),(347,316),(362,298)],(372,285),1),('l',[(0,80),(90,80),(170,170),(232,226),(248,262),(222,290),(204,306),(180,315),(130,317),(60,300),(0,270)],(244,264),0)],
 yay=[('r',[(300,262),(345,212),(362,150),(428,150),(428,375),(302,378),(297,340),(298,290)],(296,308),1),('l',[(0,140),(65,140),(118,226),(120,262),(166,290),(166,330),(148,356),(140,378),(0,378)],(170,308),1)],
 visa=[('r',[(268,292),(310,300),(318,250),(388,250),(388,390),(258,390),(262,340)],(268,320),1)],
 none=[('l',[(0,255),(62,255),(125,290),(168,292),(172,330),(156,384),(0,384)],(172,312),1)],
 tip=[('l',[(0,215),(40,215),(100,262),(150,290),(148,388),(0,388)],(152,316),1)])
EYE=dict(wave=[(197,190,17,18),(255,190,9,16)],fly=[(320,187,16,18),(380,187,10,16)],peek=[(176,262,20,22),(268,262,20,22)],find=[(158,195,17,18)],offer=[(187,193,17,18),(245,194,9,16)],visa=[(193,192,18,17),(256,192,9,16)],none=[(206,202,17,17),(263,187,9,16)],tip=[(216,194,18,17),(155,193,9,16)])
# heads turn at the neck: outline, pivot, and the height below which teal counts as scarf (which stays with the body, in front)
W1=[(0,0),(400,0),(400,215),(345,246),(268,236),(262,288),(142,288),(128,238),(110,216),(0,216)]
HEAD=dict(wave=(W1,(200,272),222),visa=(W1,(200,272),222),
 offer=([(0,0),(412,0),(412,215),(335,247),(262,240),(260,288),(145,288),(130,240),(110,220),(0,220)],(200,274),222),
 none=([(0,0),(440,0),(440,225),(355,247),(280,245),(275,292),(165,292),(150,245),(130,225),(0,225)],(218,278),228),
 pack=([(60,0),(404,0),(404,210),(300,217),(285,240),(270,288),(150,288),(140,240),(85,254),(60,242)],(212,274),222),
 tip=([(60,0),(412,0),(412,205),(290,217),(275,238),(268,288),(155,288),(142,238),(78,251),(60,237)],(208,274),222),
 yay=([(85,0),(350,0),(350,212),(285,246),(282,292),(175,292),(160,245),(140,216),(85,216)],(224,272),212),
 fly=([(200,0),(410,0),(410,190),(462,226),(447,243),(400,263),(385,259),(372,264),(366,312),(272,312),(262,222),(245,200),(200,196)],(316,272),205),
 heart=([(0,0),(332,0),(332,290),(300,290),(268,252),(252,275),(145,275),(135,235),(110,216),(0,216)],(198,262),222),
 peek=([(40,0),(410,0),(410,322),(312,342),(312,384),(135,384),(135,342),(40,322)],(222,378),9999))
def b64(p):
    ok,b=cv2.imencode('.webp',p,[cv2.IMWRITE_WEBP_QUALITY,84]);return 'data:image/webp;base64,'+base64.b64encode(b).decode(),len(b)
def crop(p):
    y,x=np.where(p[:,:,3]>4);return x.min(),y.min(),x.max()+1,y.max()+1
out={};tot=0
for n in 'wave fly peek find offer yay visa pack none nap heart tip'.split():
    p=cv2.imread(f'cut/{n}.png',-1);H,W=p.shape[:2];X0,Y0,X1,Y1=crop(p);w,h=X1-X0,Y1-Y0;body=p.copy();L=[]
    for k,poly,(px,py),behind in WING.get(n,[]):
        m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.array(poly)],255)
        d=cv2.distanceTransform(255-m,cv2.DIST_L2,5);din=cv2.distanceTransform(m,cv2.DIST_L2,5);r=np.hypot(np.arange(W)[None]-px,np.arange(H)[:,None]-py)
        wing=p.copy();wing[:,:,3]=(p[:,:,3]*np.clip(1-(d-np.where(r<46,16,1.5))/3,0,1)).astype(np.uint8)
        # the body keeps a soft patch round the hinge, so no gap opens when the wing lifts
        keep=np.clip(1-(din-(2 if behind else 20))/7,0,1)*(1 if behind else np.clip(1-(r-62)/16,0,1));keep[m==0]=1
        body[:,:,3]=(body[:,:,3]*keep).astype(np.uint8)
        x0,y0,x1,y1=crop(wing);u,s=b64(wing[y0:y1,x0:x1]);tot+=s
        L.append(dict(k=k,b=behind,s=u,x=(x0-X0)/w,y=(y0-Y0)/h,w=(x1-x0)/w,h=(y1-y0)/h,o=[(px-x0)/(x1-x0),(py-y0)/(y1-y0)]))
    q,lab,st,_=cv2.connectedComponentsWithStats((body[:,:,3]>60).astype(np.uint8))
    if n!='peek':near=cv2.dilate((lab==1+np.argmax(st[1:,4])).astype(np.uint8),np.ones((5,5)));body[:,:,3]*=near
    hd=0
    if n in HEAD:
        poly,(px,py),band=HEAD[n];m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.array(poly)],1)
        hsv=cv2.cvtColor(p[:,:,:3],cv2.COLOR_BGR2HSV);teal=((hsv[:,:,0]>72)&(hsv[:,:,0]<100)&(hsv[:,:,1]>85)&(p[:,:,3]>90)).astype(np.uint8);teal[:band]=0
        teal=cv2.morphologyEx(teal,cv2.MORPH_CLOSE,np.ones((9,9)));sc=cv2.dilate(teal,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
        below=np.cumsum(sc,0)>0  # everything under the top edge of the scarf stays with the body
        if band<999:below&=(np.abs(np.arange(W)-px)<75)[None]|(sc>0)
        else:below[:]=0
        hm=((m>0)&~below).astype(np.uint8);_,lab,st,_=cv2.connectedComponentsWithStats(hm*(p[:,:,3]>40).astype(np.uint8));hm=cv2.dilate((lab==1+np.argmax(st[1:,4])).astype(np.uint8),np.ones((3,3)))&hm
        a=cv2.GaussianBlur(hm.astype(np.float32),(3,3),0);ext=((cv2.dilate(hm,np.ones((61,1)))>0)&(np.abs(np.arange(W)-px)<44)[None]&(np.arange(H)>py-45)[:,None]&(hm==0)&(p[:,:,3]>200)).astype(np.uint8) if band<999 else hm*0
        head=p.copy();head[:,:,:3]=cv2.inpaint(p[:,:,:3],cv2.dilate(((m>0)&(hm==0)|(ext>0)).astype(np.uint8),np.ones((3,3))),4,cv2.INPAINT_TELEA) if band<999 else p[:,:,:3]
        head[:,:,3]=np.maximum(p[:,:,3]*a,ext*255).astype(np.uint8);body[:,:,3]=(body[:,:,3]*(1-a)).astype(np.uint8)
        _,lab,st,_=cv2.connectedComponentsWithStats((body[:,:,3]>12).astype(np.uint8));big=np.isin(lab,[i for i in range(1,len(st)) if st[i,4]>(900 if n!='peek' else 200)]);body[:,:,3]*=big.astype(np.uint8)
        x0,y0,x1,y1=crop(head);u,q=b64(head[y0:y1,x0:x1]);tot+=q
        hd=dict(s=u,x=round((x0-X0)/w,4),y=round((y0-Y0)/h,4),w=round((x1-x0)/w,4),h=round((y1-y0)/h,4),o=[round((px-X0)/w,4),round((py-Y0)/h,4)])
    skin=[]
    for x,y,a,b in EYE.get(n,[])[:1]:
        P=p[int(y+b):int(y+b+16),int(x-a):int(x+a*.5),:3].reshape(-1,3);P=P[P[:,2]>205];skin='#%02x%02x%02x'%tuple(int(v*.97) for v in np.median(P,0)[::-1])
    u,s=b64(body[Y0:Y1,X0:X1]);tot+=s
    out[n]=dict(r=round(w/h,4),s=u,l=[{a:(round(b,4) if isinstance(b,float) else [round(float(q),4) for q in b] if isinstance(b,list) else b) for a,b in q.items()} for q in L],e=[[round((x-X0)/w*100,1),round((y-Y0)/h*100,1),round(a/w*100,1),round(b/h*100,1)] for x,y,a,b in EYE.get(n,[])],c=skin or 0,h=hd)
json.dump(out,open('taji.json','w'),separators=(',',':'));print(tot//1024,'KB')
