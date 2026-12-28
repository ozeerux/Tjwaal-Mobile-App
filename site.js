{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const RM=matchMedia('(prefers-reduced-motion: reduce)');
let ar=false;const L=(e,a)=>ar?a:e,N=o=>ar?o.ar:o.en;
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const price=(v,t='span')=>`<${t} class="pr">${RIY}${v.toLocaleString('en-US')}</${t}>`;
const CITY={makkah:['Makkah','مكة المكرمة','makkah'],madinah:['Madinah','المدينة المنورة','madinah'],jeddah:['Jeddah','جدة','hiltonjed'],riyadh:['Riyadh','الرياض','voco'],dubai:['Dubai','دبي','atlantis'],doha:['Doha','الدوحة','raffles'],cairo:['Cairo','القاهرة','fairmont'],manama:['Manama','المنامة','ritzbh']};
const cn=c=>CITY[c][ar?1:0],low=c=>Math.min(...HOTELS.filter(h=>h.city===c).map(h=>h.base));

/* Taji: layered picture, same rig as the app */
const pc=v=>(v*100).toFixed(2)+'%';
const eyes=t=>t.e.length?`<svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="${t.c}">${t.e.map(([a,b,x,y])=>`<ellipse cx="${a}" cy="${b}" rx="${x}" ry="${y}"/><path d="M${a-x*.8} ${b+y*.25}Q${a} ${b+y*.85} ${a+x*.8} ${b+y*.25}"/>`).join('')}</svg>`:'';
const taji=(n,h)=>{const t=TJ[n],im=(s,q)=>`<img src="${s}" alt="" draggable="false" ${q}>`,box=q=>`left:${pc(q.x)};top:${pc(q.y)};width:${pc(q.w)};height:${pc(q.h)}`;
 return `<span class="tj5 t-${n}" style="height:${h}px;width:${Math.round(h*t.r)}px" aria-hidden="true"><span class="tb9">${t.l.map(q=>im(q.s,`class="tw9 ${q.k} ${q.b?'bh':''}" style="${box(q)};transform-origin:${pc(q.o[0])} ${pc(q.o[1])}"`)).join('')}${t.h?`<span class="hd9" style="transform-origin:${pc(t.h.o[0])} ${pc(t.h.o[1])}">${im(t.h.s,`style="${box(t.h)}"`)}${eyes(t)}</span>`:''}${im(t.s,'class="tm0"')}${t.h?'':eyes(t)}</span>${n==='nap'?'<i>z</i><i>z</i><i>z</i>':''}</span>`};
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
$('#stops').onclick=e=>{const b=e.target.closest('.stop');if(!b)return;auto=false;goto(+b.dataset.i);tab('hotel');$('#h-city').value=STOP[b.dataset.i][0]};
const size=new ResizeObserver(put);size.observe(stage);

/* search */
const iso=n=>{const d=new Date();d.setDate(d.getDate()+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
$$('input[type=date]').forEach(e=>{e.min=iso(0);e.value=iso(e.id==='h-out'?10:7)});
$('#h-in').onchange=e=>{const o=$('#h-out'),d=new Date(e.target.value+'T12:00');if(isNaN(d))return;d.setDate(d.getDate()+1);const m=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;o.min=m;if(o.value<m)o.value=m};
const cities=()=>$$('.cities').forEach(s=>{const v=s.value||s.dataset.v||'doha';s.innerHTML=Object.keys(CITY).map(c=>`<option value="${c}">${cn(c)}</option>`).join('');s.value=v});
function tab(t){$$('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));$$('form').forEach(f=>f.hidden=f.id!=='f-'+t)}
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){tab(b.dataset.t);b.scrollIntoView({block:'nearest',inline:'center'})}};
let tt;const toast=m=>{const o=$('#toast');o.textContent=m;o.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>o.classList.remove('on'),3600)};
const to=q=>$(q).scrollIntoView({behavior:RM.matches?'auto':'smooth'});
addEventListener('submit',e=>{e.preventDefault();const k=e.target.id.slice(2);
 if(k==='hotel'){city=$('#h-city').value;chips();to('#stays');wait();return}
 if(k==='flight'){if($('#l-from').value===$('#l-to').value)return toast(L('Choose two different cities.','اختر مدينتين مختلفتين.'));to('#app');return toast(L(`${cn($('#l-from').value)} to ${cn($('#l-to').value)}: flight results are in the app for now.`,`من ${cn($('#l-from').value)} إلى ${cn($('#l-to').value)}: نتائج الرحلات في التطبيق حاليًا.`))}
 to('#app');toast(L('These results are in the app for now.','هذه النتائج في التطبيق حاليًا.'))});
$('#tr').onclick=e=>{const b=e.target.closest('.go');if(b){tab(b.dataset.t);$('.find').scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'center'})}};
$$('[data-soon]').forEach(b=>b.onclick=()=>toast(L('The store link goes here at launch.','سيضاف رابط المتجر هنا عند الإطلاق.')));

/* deals */
const DEALS=[['dubai',30,'Dubai','دبي','dubai'],['doha',40,'Doha','الدوحة','doha'],['bahrain',35,'Bahrain','البحرين','manama'],['cairo',20,'Cairo','القاهرة','cairo'],['istanbul',40,'Istanbul','إسطنبول'],['london',25,'London','لندن'],['sharm',20,'Sharm El Sheikh','شرم الشيخ'],['egypt',20,'Egypt','مصر','cairo']];
const deals=()=>$('#rail').innerHTML=DEALS.map((d,i)=>`<button data-i="${i}"><img src="assets/deal${d[0]}.webp" alt="${L(`Up to ${d[1]}% off ${d[2]} hotels`,`خصم حتى ${d[1]}% على فنادق ${d[3]}`)}" ${i>2?'loading="lazy"':''}></button>`).join('');
$('#rail').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=DEALS[b.dataset.i];d[4]?pick(d[4]):toast(L(`${d[2]} hotels aren’t in this prototype yet.`,`فنادق ${d[3]} غير متوفرة في هذا النموذج بعد.`))};
$('.ar').onclick=e=>{const b=e.target.closest('button');if(b)$('#rail').scrollBy({left:b.dataset.d*520*(ar?-1:1),behavior:RM.matches?'auto':'smooth'})};

/* stays */
let city='all';const fav=new Set((store.get('tj-fav')||'').split(',').filter(Boolean)),TOP=['raffles','sofitel','atlantis','shangri','fairmont','conradmak','fourseasons','ritzbh'];
const chips=()=>$('#chips').innerHTML=['all',...Object.keys(CITY)].map(c=>`<button data-c="${c}" aria-pressed="${c===city}">${c==='all'?L('Featured','مميزة'):cn(c)}</button>`).join('');
const list=()=>city==='all'?TOP.map(i=>HOTELS.find(h=>h.id===i)):HOTELS.filter(h=>h.city===city).sort((a,b)=>b.score-a.score);
function cards(){const r=list();$('#sth').textContent=city==='all'?L('Featured hotels','فنادق مميزة'):L(`Hotels in ${cn(city)}`,`فنادق ${cn(city)}`);
 $('#stp').textContent=city==='all'?L('Priced per night. Tap a heart to keep one for later.','السعر لليلة الواحدة. اضغط القلب لحفظ فندق لوقت لاحق.'):ar?(r.length===1?'فندق واحد':r.length===2?'فندقان':`${r.length} فنادق`)+'، الأعلى تقييمًا أولًا.':`${r.length} hotel${r.length>1?'s':''}, highest rated first.`;
 $('#cards').innerHTML=r.map(h=>`<article class="ho"><div class="im"><img src="assets/${h.img}.webp" alt="" loading="lazy"></div><button class="ht" data-f="${h.id}" aria-pressed="${fav.has(h.id)}" aria-label="${L('Save','حفظ')} ${N(h)}"><svg viewBox="0 0 24 24"><path d="M12 20.500S3.500 15.700 3.500 9.500A4.500 4.500 0 0 1 12 7.300a4.500 4.500 0 0 1 8.500 2.200C20.500 15.700 12 20.500 12 20.500z"/></svg></button><h3>${N(h)}</h3><div class="r"><p>${ar?h.aar:h.aen}</p><p><span aria-hidden="true">★</span> ${(h.score/2).toFixed(1)}</p></div><p class="pz" style="color:inherit">${price(h.was,'s')} ${price(h.base)} <small>${L('a night','لليلة')}</small></p></article>`).join('')}
let wt;function wait(){clearTimeout(wt);if(RM.matches)return cards();$('#sth').textContent=L(`Hotels in ${cn(city)}`,`فنادق ${cn(city)}`);$('#stp').textContent=L('Taji is checking the hotels','تاجي يراجع الفنادق');$('#cards').innerHTML=`<div id="wait"><span>${taji('fly',130)}</span></div>`;wt=setTimeout(cards,1450)}
function pick(c){city=c;$('#h-city').value=c;chips();to('#stays');wait()}
$('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;clearTimeout(wt);city=b.dataset.c;chips();cards()};
$('#cards').onclick=e=>{const b=e.target.closest('.ht');if(!b)return;const f=b.dataset.f,o=!fav.has(f);o?fav.add(f):fav.delete(f);b.setAttribute('aria-pressed',o);store.set('tj-fav',[...fav].join(','))};

/* destinations */
const places=()=>$('#pl').innerHTML=[['makkah',1],['dubai'],['doha'],['jeddah'],['cairo'],['madinah',1]].map(([c,b])=>`<button data-c="${c}" class="${b?'b':''}"><img src="assets/${CITY[c][2]}.webp" alt="" loading="lazy"><span><b>${cn(c)}</b><small>${L('from','من')} ${price(low(c))} ${L('a night','لليلة')}</small></span></button>`).join('');
$('#pl').onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.c)};

/* meet Taji */
const POSE=[['wave','Say hello','يرحّب'],['fly','Fly','يطير'],['offer','Bring a deal','يحضر عرضًا'],['yay','Celebrate','يحتفل'],['nap','Rest','يرتاح']];let po='wave';
const pose=()=>{$('#pose').innerHTML=POSE.map(p=>`<button data-p="${p[0]}" aria-pressed="${p[0]===po}">${L(p[1],p[2])}</button>`).join('');const k=innerWidth<760?.66:1;$('#perch').innerHTML=taji(po,Math.round(({nap:250,fly:330}[po]||390)*k))};
$('#pose').onclick=e=>{const b=e.target.closest('button');if(b){po=b.dataset.p;pose();$(`#pose [data-p=${po}]`).focus({preventScroll:true})}};

/* language */
const TX=$$('[data-ar]').map(e=>[e,e.textContent,e.dataset.ar]);
function lang(v){ar=v;document.documentElement.lang=v?'ar':'en';document.documentElement.dir=v?'rtl':'ltr';TX.forEach(([e,a,b])=>e.textContent=v?b:a);const b=$('#lang');b.textContent=v?'English':'العربية';b.lang=v?'en':'ar';
 $$('[data-p]:not(button)').forEach(e=>e.innerHTML=RIY+(+e.dataset.p).toLocaleString('en-US'));$$('[data-s]').forEach(e=>e.src=`assets/s-${v?'ar':'en'}-${e.dataset.s}.webp`);cities();stops();deals();clearTimeout(wt);chips();cards();places();pose();put()}
$('#lang').onclick=()=>{lang(!ar);store.set('tj-lang',ar?'ar':'en')};
tab('hotel');lang(store.get('tj-lang')==='ar');pos=STOP[1][3];cur=1;stops();put();
const head=()=>$('header').classList.toggle('on',scrollY>12);addEventListener('scroll',head,{passive:true});head();
}
