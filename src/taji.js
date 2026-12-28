/* ---------- Taji, the mascot: only in the Tjwaal theme. Art and rig in mascot/ ---------- */
const pc=v=>(v*100).toFixed(2)+'%',TH=()=>S.th==='tjwaal';
const eyes=t=>`${t.e.length?`<svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="${t.c}">${t.e.map(([a,b,x,y])=>`<ellipse cx="${a}" cy="${b}" rx="${x}" ry="${y}"/><path d="M${a-x*.8} ${b+y*.25}Q${a} ${b+y*.85} ${a+x*.8} ${b+y*.25}"/>`).join('')}</svg>`:''}`;
const taji=(n,h,c='')=>{const t=TJ[n],im=(s,q)=>`<img src="${s}" alt="" draggable="false" ${q||''}>`;
 return `<span class="tj5 t-${n} ${c}" style="height:${h}px;width:${Math.round(h*t.r)}px" aria-hidden="true"><span class="tb9">${t.l.map(q=>im(q.s,`class="tw9 ${q.k} ${q.b?'bh':''}" style="left:${pc(q.x)};top:${pc(q.y)};width:${pc(q.w)};height:${pc(q.h)};transform-origin:${pc(q.o[0])} ${pc(q.o[1])}"`)).join('')}${t.h?`<span class="hd9" style="transform-origin:${pc(t.h.o[0])} ${pc(t.h.o[1])}">${im(t.h.s,`style="left:${pc(t.h.x)};top:${pc(t.h.y)};width:${pc(t.h.w)};height:${pc(t.h.h)}"`)}${eyes(t)}</span>`:''}${im(t.s,'class="tm0"')}${t.h?'':eyes(t)}</span>${n==='nap'?'<i>z</i><i>z</i><i>z</i>':''}</span>`};
/* Taji in the Tjwaal theme, the usual picture in Coral */
const tj=(n,h,other='',c='')=>`<span class="oT">${taji(n,h,c)}</span>${other?`<span class="oC">${other}</span>`:''}`;
/* he flies the route on the search screens */
const tjfly=()=>`<span class="oT"><span class="tjf">${taji('fly',78)}</span></span>`;
function tjat(el,a){const f=$('.tjf',el);if(!f||!TH())return;if(!f.k){const q=$('.p0',el).closest('svg'),s=q.getBoundingClientRect(),e=el.getBoundingClientRect();f.k=q.clientWidth/320;f.x=s.left-e.left;f.y=s.top-e.top}f.style.transform=`translate(${f.x+(rtl()?320-a.x:a.x)*f.k}px,${f.y+a.y*f.k}px)`}
const tjsay=()=>TH()?L('Taji is checking ','تاجي يراجع '):L('Checking ','نراجع ');
/* a coloured card with Taji at the end */
const tcard=(n,h,p,a='')=>`<span class="oT"><div class="tc9" ${a}><span class="g"><h2>${h}</h2><p class="m">${p}</p></span>${taji(n,112)}</div></span>`;
/* welcome tour: three short steps, once */
const TOUR=()=>[['wave',L('Hi, I’m Taji','أهلًا، أنا تاجي'),L('I’m your travel companion in Tjwaal.','أنا رفيق سفرك في تجوال.')],['fly',L('I fly while you search','أطير أثناء بحثك'),L('I check hotels and airlines for you.','أراجع الفنادق وشركات الطيران ثم أحضر لك القائمة.')],['offer',L('I bring you the deals','أحضر لك العروض'),L('Look for me when there’s an offer or a price drop.','ستجدني عند وجود عرض أو انخفاض في السعر.')]];
let tui=0;const tstep=()=>{const t=TOUR(),q=t[tui];return `<div class="th9 tu9"><div class="tup">${taji(q[0],tui===1?150:176)}</div><h2>${q[1]}</h2><p class="m">${q[2]}</p><div class="tud" role="img" aria-label="${tui+1} / 3">${t.map((_,i)=>`<i class="${i===tui?'on':''}"></i>`).join('')}</div><button class="btn" data-a="tjnext">${tui<2?L('Next','التالي'):L('Start exploring','ابدأ الاستكشاف')}</button></div>`};
function tjhi(){if(mem.get('tajitour')||!TH()||shO)return;mem.set('tajitour',1);tui=0;sheet('',tstep())}
A.tjnext=()=>{tick();if(++tui>2){close();return}const o=$('.tu9'),d=rtl()?-1:1;o.outerHTML=tstep();const n=$('.tu9');RM||['.tup','h2','p'].forEach((q,k)=>$(q,n).animate([{opacity:0,transform:`translateX(${d*46}px)`},{opacity:1,transform:'none'}],{duration:420,delay:k*50,easing:EZ,fill:'backwards'}));$('.btn',n).focus({preventScroll:true})};
/* opening screen: he flies in under the logo and leaves with the plane */
{const sp0=splash;splash=function(){sp0();if(!TH()||RM)return;const e=document.createElement('div'),d=rtl()?-1:1,X=innerWidth;e.className='tsp';e.innerHTML=taji('fly',118);$('#splash').append(e);
 e.animate([{transform:`translate(${-d*X*.8}px,70px) scale(.7)`},{transform:'none'}],{duration:1500,delay:250,easing:'cubic-bezier(.2,.7,.25,1)',fill:'both'}).onfinish=()=>e.isConnected&&e.animate([{transform:'none'},{transform:`translate(${d*X*.95}px,${-innerHeight*.3}px) scale(1.15)`}],{duration:620,delay:560,easing:'cubic-bezier(.5,0,.8,.5)',fill:'forwards'})}}
/* pull to refresh: Taji drawn on the canvas, wings turning at the shoulder */
const TI={};if(TJ.fly){const t=TJ.fly,g=s=>{const i=new Image();i.src=s;return i};TI.b=g(t.s);TI.h=g(t.h.s);TI.l=t.l.map(q=>({...q,i:g(q.s)}))}
function tjcan(c,h,t){const T=TJ.fly,w=h*T.r,x=-w/2,y=-h/2,a=Math.sin(t/75),dr=q=>{if(!q.i.complete)return;const W=q.w*w,H=q.h*h,ox=q.o[0]*W,oy=q.o[1]*H;c.save();c.translate(x+q.x*w+ox,y+q.y*h+oy);c.rotate((q.k==='l'?a*24:-8-a*12)*Math.PI/180);c.drawImage(q.i,-ox,-oy,W,H);c.restore()};TI.l.filter(q=>q.b).forEach(dr);if(TI.h.complete){const q=T.h,ox=x+q.o[0]*w,oy=y+q.o[1]*h;c.save();c.translate(ox,oy);c.rotate(Math.sin(t/420)*.1);c.drawImage(TI.h,x+q.x*w-ox,y+q.y*h-oy,q.w*w,q.h*h);c.restore()}TI.b.complete&&c.drawImage(TI.b,x,y,w,h);TI.l.filter(q=>!q.b).forEach(dr)}
addEventListener('offline',()=>{if(TH()&&!shO)sheet('',`<div class="th9">${taji('nap',128)}<h2>${L('You’re offline','أنت غير متصل بالإنترنت')}</h2><p class="m">${L('Taji is resting until the connection is back. Your bookings are still here.','تاجي يرتاح حتى يعود الاتصال. حجوزاتك محفوظة هنا.')}</p><button class="btn" data-a="close">${L('Got it','حسنًا')}</button></div>`)});
/* anyone who already uses the Tjwaal theme meets him on home */
if(TH())setTimeout(()=>{top()&&top().n==='home'&&tjhi()},6500);
