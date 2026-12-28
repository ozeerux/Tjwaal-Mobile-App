/* ---------- Taji, the mascot: only in the Tjwaal theme. Art and rig in mascot/ ---------- */
const pc=v=>(v*100).toFixed(2)+'%',TH=()=>S.th==='tjwaal';
const taji=(n,h,c='')=>{const t=TJ[n],im=(s,q)=>`<img src="${s}" alt="" draggable="false" ${q||''}>`;
 return `<span class="tj5 t-${n} ${c}" style="height:${h}px;width:${Math.round(h*t.r)}px" aria-hidden="true"><span class="tb9">${t.l.map(q=>im(q.s,`class="tw9 ${q.k} ${q.b?'bh':''}" style="left:${pc(q.x)};top:${pc(q.y)};width:${pc(q.w)};height:${pc(q.h)};transform-origin:${pc(q.o[0])} ${pc(q.o[1])}"`)).join('')}${im(t.s,'class="tm0"')}${t.e.length?`<svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="${t.c}">${t.e.map(([a,b,x,y])=>`<ellipse cx="${a}" cy="${b}" rx="${x}" ry="${y}"/><path d="M${a-x*.8} ${b+y*.25}Q${a} ${b+y*.85} ${a+x*.8} ${b+y*.25}"/>`).join('')}</svg>`:''}</span>${n==='nap'?'<i>z</i><i>z</i><i>z</i>':''}</span>`};
/* Taji in the Tjwaal theme, the usual picture in Coral */
const tj=(n,h,other='',c='')=>`<span class="oT">${taji(n,h,c)}</span>${other?`<span class="oC">${other}</span>`:''}`;
/* he flies the route on the search screens */
const tjfly=()=>`<span class="oT"><span class="tjf">${taji('fly',78)}</span></span>`;
function tjat(el,a){const f=$('.tjf',el);if(!f||!TH())return;if(!f.k){const q=$('.p0',el).closest('svg'),s=q.getBoundingClientRect(),e=el.getBoundingClientRect();f.k=q.clientWidth/320;f.x=s.left-e.left;f.y=s.top-e.top}f.style.transform=`translate(${f.x+(rtl()?320-a.x:a.x)*f.k}px,${f.y+a.y*f.k}px)`}
const tjsay=()=>TH()?L('Taji is checking ','تاجي يراجع '):L('Checking ','نراجع ');
/* hello, once */
function tjhi(){if(mem.get('taji')||!TH()||shO)return;mem.set('taji',1);sheet('',`<div class="th9">${taji('wave',176)}<h2>${L('Hi, I’m Taji','أهلًا، أنا تاجي')}</h2><p class="m">${L('I’ll fly along while you search, celebrate when you book, and help when something’s missing.','سأطير معك أثناء البحث، وأحتفل معك عند الحجز، وأساعدك إن احتجت شيئًا.')}</p><button class="btn" data-a="close">${L('Nice to meet you','سعيد بلقائك')}</button></div>`)}
addEventListener('offline',()=>{if(TH()&&!shO)sheet('',`<div class="th9">${taji('nap',128)}<h2>${L('You’re offline','أنت غير متصل بالإنترنت')}</h2><p class="m">${L('Taji is resting until the connection is back. Your bookings are still here.','تاجي يرتاح حتى يعود الاتصال. حجوزاتك محفوظة هنا.')}</p><button class="btn" data-a="close">${L('Got it','حسنًا')}</button></div>`)});
/* anyone who already uses the Tjwaal theme meets him on home */
if(TH())setTimeout(()=>{top()&&top().n==='home'&&tjhi()},6500);
