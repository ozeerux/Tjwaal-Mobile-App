{
$$('[data-tj]').forEach(e=>{const s=matchMedia('(max-width:700px)').matches;e.innerHTML=taji(e.dataset.tj,e.dataset.h*(s?.72:1))});

/* hero: he flies the route between four cities */
const STOP=[['jeddah',80,330],['dubai',262,164],['doha',428,286],['cairo',620,120]],arc=$('#arc'),LEN=arc.getTotalLength(),stage=$('#stage'),fly=$('#fly');
const near=(x,y)=>{let b=0,m=1e9;for(let i=0;i<=200;i++){const p=arc.getPointAtLength(LEN*i/200),d=(p.x-x)**2+(p.y-y)**2;if(d<m){m=d;b=i/200}}return b};
STOP.forEach(s=>{s[3]=near(s[1],s[2]);const p=arc.getPointAtLength(LEN*s[3]);s[1]=p.x;s[2]=p.y});
let pos=0,cur=0,raf=0,face=1,auto=true;
const put=()=>{const p=arc.getPointAtLength(LEN*pos),W=stage.clientWidth,H=stage.clientHeight,h=Math.max(96,Math.min(200,W*.285));if(!fly.firstChild||fly.h!==h){fly.h=h;fly.innerHTML='<span>'+taji('fly',Math.round(h))+'</span>'}fly.style.transform=`translate(${p.x/700*W}px,${p.y/430*H-h*.74}px) scaleX(${face})`;$('#done').style.strokeDasharray=`${pos} 1`};
const stops=()=>$('#stops').innerHTML=STOP.map(([c,x,y],i)=>`<button class="stop" data-i="${i}" aria-pressed="${i===cur}" style="left:${x/7}%;top:${y/4.3}%"><i style="background-image:url(assets/${CITY[c][2]}.webp)"></i><span dir="auto">${cn(c)}<small dir="auto">${L('from','من')} ${price(low(c))}</small></span></button>`).join('');
function goto(i){cancelAnimationFrame(raf);const a=pos,b=STOP[i][3],T=700+Math.abs(b-a)*2600;let t0;face=b<a?-1:1;$$('.stop').forEach(e=>e.setAttribute('aria-pressed',false));cur=i;
 const end=()=>{pos=b;put();$$('.stop').forEach((e,k)=>e.setAttribute('aria-pressed',k===i))};if(RM.matches)return end();
 const f=t=>{t0??=t;const k=Math.min(1,(t-t0)/T),z=k<.5?2*k*k:1-(-2*k+2)**2/2;pos=a+(b-a)*z;put();k<1?raf=requestAnimationFrame(f):end()};raf=requestAnimationFrame(f)}
let vis=true;const seen=new IntersectionObserver(e=>vis=e[0].isIntersecting);seen.observe(stage);let dir=1;
setInterval(()=>{if(!auto||!vis||document.hidden||RM.matches)return;if(cur+dir>3||cur+dir<0)dir=-dir;goto(cur+dir)},4200);
$('#stops').onclick=e=>{const b=e.target.closest('.stop');if(!b)return;auto=false;goto(+b.dataset.i);if(ftab!=='hotels')A.ftab('hotels');$('#h-city').value=STOP[b.dataset.i][0];faces()};
const size=new ResizeObserver(put);size.observe(stage);

/* deals */
const DEALS=[['dubai',30,'Dubai','دبي','dubai'],['doha',40,'Doha','الدوحة','doha'],['bahrain',35,'Bahrain','البحرين','manama'],['cairo',20,'Cairo','القاهرة','cairo'],['istanbul',40,'Istanbul','إسطنبول'],['london',25,'London','لندن'],['sharm',20,'Sharm El Sheikh','شرم الشيخ'],['egypt',20,'Egypt','مصر','cairo']];
const deals=()=>$('#rail').innerHTML=DEALS.map((d,i)=>`<button data-i="${i}"><img src="assets/deal${d[0]}.webp" alt="${L(`Up to ${d[1]}% off ${d[2]} hotels`,`خصم حتى ${d[1]}% على فنادق ${d[3]}`)}" ${i>2?'loading="lazy"':''}></button>`).join('');
$('#rail').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=DEALS[b.dataset.i];d[4]?location.href=url('hotels',{city:d[4]}):toast(L(`${d[2]} hotels aren’t in this prototype yet.`,`فنادق ${d[3]} غير متوفرة في هذا النموذج بعد.`))};
/* Taji looks over the deal card under the pointer (or with keyboard focus), and only there */
{const pk=$('.pk'),rail=$('#rail');let on=null,t;const show=b=>{if(b===on)return;const had=on;on=b;pk.classList.remove('on');clearTimeout(t);if(b)t=setTimeout(()=>{const r=b.getBoundingClientRect(),w=pk.offsetWidth,x=r.left+r.width*(ar?.24:.76)-w/2;pk.style.left=Math.max(8,Math.min(innerWidth-w-8,x))+'px';pk.classList.add('on')},had?170:40)};
rail.addEventListener('pointerover',e=>e.pointerType==='mouse'&&show(e.target.closest('button')));rail.addEventListener('pointerleave',()=>show(null));rail.addEventListener('focusin',e=>e.target.matches(':focus-visible')&&show(e.target.closest('button')));rail.addEventListener('focusout',()=>show(null));rail.addEventListener('scroll',()=>show(null),{passive:true})}
$('.ar').onclick=e=>{const b=e.target.closest('button');if(b)$('#rail').scrollBy({left:b.dataset.d*520*(ar?-1:1),behavior:RM.matches?'auto':'smooth'})};

/* featured stays */
let city='all';const TOP=['raffles','sofitel','atlantis','shangri','fairmont','conradmak','fourseasons','ritzbh'];
const chips=()=>$('#chips').innerHTML=['all',...Object.keys(CITY)].map(c=>`<button data-c="${c}" aria-pressed="${c===city}">${c==='all'?L('Featured','مميزة'):cn(c)}</button>`).join('');
const cards=()=>{const r=city==='all'?TOP.map(hotel):HOTELS.filter(h=>h.city===city).sort((a,b)=>b.score-a.score);$('#sth').textContent=city==='all'?L('Featured hotels','فنادق مميزة'):L(`Hotels in ${cn(city)}`,`فنادق ${cn(city)}`);$('#stp').textContent=L('Priced per night. Tap a heart to keep one for later.','السعر لليلة الواحدة. اضغط القلب لحفظ فندق لوقت لاحق.');
 $('#cards').innerHTML=r.map(h=>`<article class="ho"><a href="${url('hotel',{id:h.id})}"><div class="im"><img src="${foto(h.imgs[0])}" alt="" loading="lazy"></div><h3>${N(h)}</h3><div class="r"><p>${ar?h.aar:h.aen}</p><p><span aria-hidden="true">★</span> ${(h.score/2).toFixed(1)}</p></div><p class="pz" style="color:inherit">${price(h.was,'s')} ${price(h.base)} <small>${L('a night','لليلة')}</small></p></a>${heart(h)}</article>`).join('')};
$('#chips').onclick=e=>{const b=e.target.closest('button');if(b){city=b.dataset.c;chips();cards()}};

/* destinations */
const places=()=>$('#pl').innerHTML=[['makkah',1],['dubai'],['doha'],['jeddah'],['cairo'],['madinah',1]].map(([c,b])=>`<button data-c="${c}" class="${b?'b':''}"><img src="assets/${CITY[c][2]}.webp" alt="" loading="lazy"><span><b>${cn(c)}</b><small>${L('from','من')} ${price(low(c))} ${L('a night','لليلة')}</small></span></button>`).join('');
$('#pl').onclick=e=>{const b=e.target.closest('button');if(b)location.href=url('hotels',{city:b.dataset.c})};

/* meet Taji */
const POSE=[['wave','Say hello','يرحّب'],['fly','Fly','يطير'],['offer','Bring a deal','يحضر عرضًا'],['yay','Celebrate','يحتفل'],['nap','Rest','يرتاح']];let po='wave';
const pose=()=>{$('#pose').innerHTML=POSE.map(p=>`<button data-p="${p[0]}" aria-pressed="${p[0]===po}">${L(p[1],p[2])}</button>`).join('');const k=innerWidth<760?.66:1;$('#perch').innerHTML=taji(po,Math.round(({nap:250,fly:330}[po]||390)*k))};
$('#pose').onclick=e=>{const b=e.target.closest('button');if(b){po=b.dataset.p;pose();$(`#pose [data-p=${po}]`).focus({preventScroll:true})}};

const TX=$$('[data-ar]').map(e=>[e,e.textContent,e.dataset.ar]);
$$('[data-soon]').forEach(b=>b.onclick=()=>toast(L('The store link goes here at launch.','سيضاف رابط المتجر هنا عند الإطلاق.')));
draw=()=>{TX.forEach(([e,a,b])=>e.textContent=ar?b:a);$$('b[data-p]').forEach(e=>e.innerHTML=RIY+num(+e.dataset.p));$$('[data-s]').forEach(e=>e.src=`assets/s-${ar?'ar':'en'}-${e.dataset.s}.webp`);$('.find').innerHTML=finder();stops();deals();chips();cards();places();pose();put()};
pos=STOP[1][3];cur=1;all();
}
