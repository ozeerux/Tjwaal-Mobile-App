/* pull to refresh: the page stretches like a sheet, the 3D plane rolls in under your finger,
   then takes off left to right and the page edge ripples in its wake */
{const PI=new Image();PI.src=FLY;const [FW,FH,FN]=FLYN,TH=96,HOLD=128,PW=104,PHh=PW*FH/FW,ok=['home','offers','trips','account','saved','hotels','flights'];
const g=(x,m,s)=>Math.exp(-((x-m)**2)/(2*s*s)),e3=t=>1-(1-t)**3;
let d=null,P=null;
function open(s){const b=$('.body',s.el),cv=document.createElement('canvas');cv.className='ptr';cv.setAttribute('aria-hidden','true');s.el.append(cv);s.el.classList.add('pt');
 const full=s.n==='home',top=b.offsetTop,w=s.el.clientWidth,D=Math.min(3,devicePixelRatio||1),h=(full?top:0)+230;cv.style.top=(full?0:top)+'px';cv.width=w*D;cv.height=h*D;cv.style.height=h+'px';b.classList.add('ptrb');
 const c=cv.getContext('2d');c.scale(D,D);let bg=getComputedStyle(b).backgroundColor;if(/, 0\)/.test(bg)||bg==='transparent')bg=getComputedStyle(s.el).backgroundColor;b.style.backgroundColor=bg;
 P={s,b,cv,c,w,h,o:full?top:0,bg,pull:0,m:'drag',fx:w/2,tr:[],cl:[[.16,.3,.62],[.55,.62,1],[.9,.24,.8],[1.25,.7,.55]].map(q=>({x:q[0]*w,y:q[1],k:q[2]})),x:-60,y:0,r:0,f:4,v:0,buz:0,t:performance.now(),at:0,wob:0};requestAnimationFrame(loop)}
function cloud(c,x,y,k){c.fillStyle='#fff';c.globalAlpha=.55+.35*k;c.beginPath();for(const [a,b,r] of [[-19,3,8],[-7,-3,11],[7,-1,12],[19,4,7]]){c.moveTo(x+a*k+r*k,y+b*k);c.arc(x+a*k,y+b*k,r*k,0,7)}c.rect(x-19*k,y+3*k,38*k,8*k);c.fill();c.globalAlpha=1}
function draw(dt){const {c,w,h,o,pull,s}=P,H=o+pull;P.b.style.transform=pull>.2?`translate3d(0,${pull}px,0)`:'';c.clearRect(0,0,w,h);if(pull<.5)return;
 c.save();c.beginPath();c.rect(0,0,w,H);c.clip();const G=c.createLinearGradient(0,0,0,H);if(s.n==='home'){G.addColorStop(0,'rgba(146,194,240,.72)');G.addColorStop(.6,'rgba(170,208,244,.34)');G.addColorStop(1,'rgba(190,220,248,0)')}else{G.addColorStop(0,'#BBDAF7');G.addColorStop(1,'#E8F3FE')}c.globalAlpha=clamp(pull/40,0,1);c.fillStyle=G;c.fillRect(0,0,w,H);c.globalAlpha=1;
 const speed=P.m==='fly'?260*Math.sin(Math.PI*clamp(P.u,0,1))+40:16;for(const q of P.cl){q.x-=speed*q.k*dt;if(q.x<-50)q.x=w+50;cloud(c,q.x,o*.55+(pull+o*.3)*q.y,q.k)}
 /* contrails, one per engine */
 for(const p of P.tr)p.a+=dt;P.tr=P.tr.filter(p=>p.a<.95);c.lineCap='round';if(!S.th==='tjwaal')for(const off of[-6,9])for(let i=1;i<P.tr.length;i++){const a=P.tr[i-1],b=P.tr[i],l=1-b.a/.95;c.strokeStyle=`rgba(255,255,255,${l*.95})`;c.lineWidth=2.5+b.a*9;c.beginPath();c.moveTo(a.x,a.y+off+a.a*5);c.lineTo(b.x,b.y+off+b.a*5);c.stroke()}
 /* plane */
 if(S.th==='tjwaal'){c.save();c.translate(P.x,P.y);c.rotate(P.r*.6);tjcan(c,82,RM?0:performance.now());c.restore()}else if(PI.complete){c.save();c.translate(P.x,P.y);c.rotate(P.r);c.drawImage(PI,clamp(Math.round(P.f),0,FN-1)*FW,0,FW,FH,-PW/2,-PHh/2,PW,PHh);c.restore()}
 /* the page edge */
 if(s.n==='home'){c.restore();return}/* home has one continuous sky, so no edge */
 c.fillStyle=P.bg;c.beginPath();c.moveTo(0,H+1);const st=clamp(pull/TH,0,1.3);for(let x=0;x<=w;x+=4){let y;if(P.m==='drag')y=13*st*(1-g(x,P.fx,w*.3));else{const k=x-P.x,wk=clamp((P.x+40)/80,0,1)*P.wob;y=wk*(20*g(k,-34,k<-34?44:34)+(k<-34?8*Math.exp((k+34)/90)*(1-Math.exp((k+34)/26))*(1+Math.sin((k+34)/13)):0))+13*P.sag*(1-g(x,P.fx,w*.3))}c.lineTo(x,H-Math.max(0,y))}c.lineTo(w,H+1);c.fill();c.restore()}
function loop(t){if(!P)return;const dt=Math.min(.04,(t-P.t)/1000);P.t=t;const p=P;if(top()!==p.s||S.load)return kill();const mid=p.o*.75+p.pull*.5;
 if(p.m==='drag'){const q=clamp(p.pull/TH,0,1.4),x=mixn(-PW*.7,p.w*.25,e3(Math.min(1,q))),up=clamp((q-.85)/.4,0,1);p.x+=(x-p.x)*Math.min(1,dt*22);p.y=mid+9-up*6;p.r+=((-.17*up)-p.r)*Math.min(1,dt*14);p.f=4+Math.sin(t/420)*.7;if(p.pull>=TH&&!p.buz){p.buz=1;tick()}if(p.pull<TH-8)p.buz=0}
 else if(p.m==='fly'){p.at+=dt;p.u=p.at/1.75;const u=clamp(p.u,0,1);p.pull+=(HOLD-p.pull)*Math.min(1,dt*11);const k=u<.14?-12*Math.sin(u/.14*Math.PI/2):mixn(-12,p.w+PW*.8-p.x0,((u-.14)/.86)**1.75);const nx=p.x0+k,ny=mid+9-Math.sin(u*Math.PI*.62)*(p.o?24:13)+Math.sin(u*9)*3;p.r+=((-.2*Math.sin(Math.PI*Math.min(1,u*1.25)))-p.r)*Math.min(1,dt*10);p.x=nx;p.y=ny;p.f=4-3.6*Math.sin(u*Math.PI*2);p.sag=Math.max(0,1-u*6);p.wob=Math.min(1,u*5);if(u>.12)p.tr.push({x:nx-PW*.2,y:ny+4,a:0});if(p.u>=1.06){p.m='end';p.at=0;p.from=p.pull;swap()}}
 else{p.at+=dt;const u=p.m==='end'?Math.min(1,p.at/.62):Math.min(1,p.at/.38),b=p.m==='end'?1-(1-u)**3*Math.cos(u*4.2):e3(u);p.pull=Math.max(0,p.from*(1-b));p.wob=(p.wob||0)*.86;p.sag=(p.sag||0)*.8;if(p.m==='back'){p.x-=dt*500;p.r*=.8}if(u>=1)return kill()}
 draw(dt);requestAnimationFrame(loop)}
const mixn=(a,b,t)=>a+(b-a)*t;
function swap(){const p=P;refresh();const b=$('.body',p.s.el);b.classList.add('ptrb');b.style.backgroundColor=p.bg;b.style.transform=`translate3d(0,${p.pull}px,0)`;p.b=b;p.s.el.append(p.cv);$$('.hc,.fl,.card,.oc',b).slice(0,6).forEach((e,i)=>e.animate([{opacity:.2,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:RM?1:460,delay:RM?0:i*45,easing:EZ,fill:'backwards'}))}
function kill(){const p=P;P=null;if(!p)return;p.cv.remove();p.s.el.classList.remove('pt');p.b.style.transform='';p.b.style.backgroundColor='';p.b.classList.remove('ptrb')}
function go(){const p=P;if(RM){swap();p.m='back';p.from=p.pull;p.at=0;return}p.m='fly';p.at=0;p.x0=p.x;p.sag=1;p.wob=0;buzz()}
const down=(e,x,y)=>{d=null;if(P||S.load||busy||shO)return;const s=top(),b=s&&ok.includes(s.n)&&$('.body',s.el);if(!b||!s.el.contains(e.target)||e.target.closest('canvas,input,.rng')||b.scrollTop>0)return;d={x,y,b,on:0}};
const move=(e,x,y)=>{if(!d)return;const dx=x-d.x,dy=y-d.y;if(!d.on){if(Math.abs(dx)>10&&Math.abs(dx)>dy||dy<-4||d.b.scrollTop>0){d=null;return}if(dy<8)return;d.on=1;d.y=y;open(top())}if(e.cancelable)e.preventDefault();if(!P||P.m!=='drag')return;const q=Math.max(0,y-d.y);P.pull=190*(1-Math.exp(-q/210));P.fx+=(x-P.fx)*.35;d.s=1};
const up=()=>{const o=d;d=null;if(!o||!o.on||!P||P.m!=='drag')return;if(P.pull>=TH)go();else{P.m='back';P.sag=1;P.wob=0;P.from=P.pull;P.at=0}};
box.addEventListener('touchstart',e=>{if(e.touches.length===1)down(e,e.touches[0].clientX,e.touches[0].clientY);else up()},{passive:true});
box.addEventListener('touchmove',e=>move(e,e.touches[0].clientX,e.touches[0].clientY),{passive:false});
box.addEventListener('touchend',up);box.addEventListener('touchcancel',up);
/* mouse, for the browser preview */
box.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')down(e,e.clientX,e.clientY)});addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&d)move(e,e.clientX,e.clientY)});addEventListener('pointerup',e=>{if(e.pointerType==='mouse'){const m=d&&d.on;up();if(m){const k=c=>{c.stopPropagation();c.preventDefault()};addEventListener('click',k,true);setTimeout(()=>removeEventListener('click',k,true),60)}}});
window.PTR=()=>P&&{m:P.m,x:P.x,pull:P.pull}}
