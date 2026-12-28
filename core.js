/* Shared by every page: language, prices, Taji, header, search card, footer. Data is in assets/data.js */
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const RM=matchMedia('(prefers-reduced-motion: reduce)'),PAGE=document.body.dataset.page||'home',Q=new URLSearchParams(location.search);
const store={get(k,d=null){try{const v=localStorage.getItem('tj-'+k);return v===null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('tj-'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('tj-'+k)}catch{}}};
let ar=store.get('lang')==='ar';
const L=(e,a)=>ar?a:e,N=o=>ar?o.ar:o.en,C=()=>L(', ','، ');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const num=v=>Math.round(v).toLocaleString('en-US'),price=(v,t='span')=>`<${t} class="pr">${RIY}${num(v)}</${t}>`;
const I=(n,c='')=>`<svg class="ii ${c}" viewBox="0 0 256 256" aria-hidden="true">${IC[n]}</svg>`,GO=()=>I('arrow-right','fl');
/* Arabic counts: one, two, 3 to 10, 11 and up */
const pl=(n,one,many,a1,a2,a3,a11=a3)=>ar?n===1?a1:n===2?a2:`${n} ${n<11?a3:a11}`:`${n} ${n===1?one:many}`;
const nights=n=>pl(n,'night','nights','ليلة واحدة','ليلتان','ليالٍ','ليلة'),trav=n=>pl(n,'traveller','travellers','مسافر واحد','مسافران','مسافرين');
/* dates are plain yyyy-mm-dd in local time */
const pad=n=>String(n).padStart(2,'0'),isoD=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,D=s=>new Date(s+'T12:00'),iso=n=>{const d=new Date();d.setDate(d.getDate()+n);return isoD(d)},plus=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return isoD(d)};
const day=(s,o={weekday:'short',day:'numeric',month:'short'})=>new Intl.DateTimeFormat(ar?'ar-EG-u-nu-latn':'en-GB',o).format(D(s)),diff=(a,b)=>Math.round((D(b)-D(a))/864e5);
const qd=(k,n)=>/^\d{4}-\d\d-\d\d$/.test(Q.get(k)||'')&&!isNaN(D(Q.get(k)))&&Q.get(k)>=iso(0)?Q.get(k):iso(n),qk=(k,o,d)=>Object.hasOwn(o,Q.get(k)||'')?Q.get(k):d,qn=(k,d,m)=>Math.min(m,Math.max(1,parseInt(Q.get(k))||d));
const CITY={makkah:['Makkah','مكة المكرمة','makkah'],madinah:['Madinah','المدينة المنورة','madinah'],jeddah:['Jeddah','جدة','hiltonjed'],riyadh:['Riyadh','الرياض','voco'],dubai:['Dubai','دبي','atlantis'],doha:['Doha','الدوحة','raffles'],cairo:['Cairo','القاهرة','fairmont'],manama:['Manama','المنامة','ritzbh']};
const foto=n=>n.startsWith('http')?n:`assets/${n}.webp`;
/* a hotel photo that can't load falls back to a room photo in assets/ */
addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&/^http/.test(t.getAttribute('src'))&&!t.dataset.tile){t.src=`assets/in${1+t.src.length*7%8}.webp`}},true);
const cn=c=>CITY[c][ar?1:0],an=c=>AIR[c][ar?1:0],low=c=>Math.min(...HOTELS.filter(h=>h.city===c).map(h=>h.base)),hotel=i=>HOTELS.find(h=>h.id===i);
const url=(p,o={})=>p+'.html'+(Object.keys(o).length?'?'+new URLSearchParams(o):'');

/* Taji: layered picture, same rig as the app */
const pc=v=>(v*100).toFixed(2)+'%';
const eyes=t=>t.e.length?`<svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="${t.c}">${t.e.map(([a,b,x,y])=>`<ellipse cx="${a}" cy="${b}" rx="${x}" ry="${y}"/><path d="M${a-x*.8} ${b+y*.25}Q${a} ${b+y*.85} ${a+x*.8} ${b+y*.25}"/>`).join('')}</svg>`:'';
const taji=(n,h)=>{const t=TJ[n],im=(s,q)=>`<img src="${s}" alt="" draggable="false" ${q}>`,box=q=>`left:${pc(q.x)};top:${pc(q.y)};width:${pc(q.w)};height:${pc(q.h)}`;
 return `<span class="tj5 t-${n}" style="height:${h}px;width:${Math.round(h*t.r)}px" aria-hidden="true"><span class="tb9">${t.l.map(q=>im(q.s,`class="tw9 ${q.k} ${q.b?'bh':''}" style="${box(q)};transform-origin:${pc(q.o[0])} ${pc(q.o[1])}"`)).join('')}${t.h?`<span class="hd9" style="transform-origin:${pc(t.h.o[0])} ${pc(t.h.o[1])}">${im(t.h.s,`style="${box(t.h)}"`)}${eyes(t)}</span>`:''}${im(t.s,'class="tm0"')}${t.h?'':eyes(t)}</span>${n==='nap'?'<i>z</i><i>z</i><i>z</i>':''}</span>`};

/* messages and dialogs */
document.body.insertAdjacentHTML('beforeend','<div id="toast" role="status"></div><dialog id="dlg" data-lenis-prevent></dialog>');
let tt;const toast=m=>{const o=$('#toast');o.textContent=m;o.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>o.classList.remove('on'),3400)};
const dialog=(h,c='')=>{const d=$('#dlg');d.className=c;d.innerHTML=h;d.showModal();lenis?.stop()};$('#dlg').addEventListener('close',()=>lenis?.start());$('#dlg').onclick=e=>{if(e.target.id==='dlg')e.target.close()};

/* wishlist */
const fav=new Set(store.get('favs',[]));
const heart=h=>`<button class="ht" data-a="fav" data-v="${h.id}" aria-pressed="${fav.has(h.id)}" aria-label="${L('Save','حفظ')} ${N(h)}"><svg viewBox="0 0 24 24"><path d="M12 20.500S3.500 15.700 3.500 9.500A4.500 4.500 0 0 1 12 7.300a4.500 4.500 0 0 1 8.500 2.200C20.500 15.700 12 20.500 12 20.500z"/></svg></button>`;

/* header and footer */
const NAV=[['hotels','Hotels','الفنادق'],['flights','Flights','الطيران'],['packages','Packages','الباقات'],['cruises','Cruises','كروز'],['visa','Visa','التأشيرة'],['offers','Offers','العروض'],['help','Help','المساعدة']],SUB={hotel:'hotels',package:'packages'};
function header(){const u=store.get('user'),h=$('header'),op=h.classList.contains('op');h.innerHTML=`<div class="w"><a class="lo" href="index.html" aria-label="${L('Tjwaal home','تجوال، الرئيسية')}"><img src="assets/logo.svg" alt="Tjwaal" width="94" height="44"></a><nav aria-label="${L('Main','الرئيسية')}">${NAV.map(n=>`<a href="${n[0]}.html" ${(SUB[PAGE]||PAGE)===n[0]?'aria-current="page"':''}>${L(n[1],n[2])}</a>`).join('')}<a class="mo" href="trips.html">${L('My bookings','حجوزاتي')}</a><a class="mo" href="wishlist.html">${L('Wishlist','المفضلة')}</a></nav><div class="tl"><button class="lang" id="lang" lang="${ar?'en':'ar'}" data-a="lang">${ar?'English':'العربية'}</button><a class="ic hw" href="wishlist.html" aria-label="${L('Wishlist','المفضلة')}">${I('heart')}${fav.size?`<b>${fav.size}</b>`:''}</a><a class="ic hw" href="trips.html" aria-label="${L('My bookings','حجوزاتي')}">${I('ticket')}</a>${u?`<a class="av" href="account.html" aria-label="${L('Profile','حسابي')}"><img src="assets/avatar.webp" alt=""></a>`:`<a class="btn" href="signin.html">${L('Sign in','تسجيل الدخول')}</a>`}<button class="ic mn" data-a="menu" aria-expanded="${op}" aria-label="${L('Menu','القائمة')}">${I(op?'x':'list')}</button></div></div>`}
const footer=()=>{const u=store.get('user'),col=(h,l)=>`<div><h2>${h}</h2><ul>${l.map(([a,t])=>`<li><a href="${a}">${t}</a></li>`).join('')}</ul></div>`,p=n=>[n[0]+'.html',L(n[1],n[2])],w=L('Tjwaal','تجوال');
 $('footer').innerHTML=`<div class="w"><div class="fc0"><div class="fl1"><a href="index.html" aria-label="${L('Tjwaal home','تجوال، الرئيسية')}"><img src="assets/logo-white.svg" alt="" width="142" height="66"></a><p>${L('Hotels, flights and whole trips, in Arabic and English.','فنادق ورحلات طيران ورحلات كاملة، بالعربية والإنجليزية.')}</p></div>${col(L('Book','احجز'),NAV.slice(0,6).map(p))}${col(L('Your trips','رحلاتك'),[['trips.html',L('My bookings','حجوزاتي')],['wishlist.html',L('Wishlist','المفضلة')],u?['account.html',L('Profile','حسابي')]:['signin.html',L('Sign in','تسجيل الدخول')]])}${col(L('Help','المساعدة'),[['help.html',L('Common questions','أسئلة شائعة')],['tel:920033655','<bdi dir="ltr">9200 33655</bdi>'],['https://wa.me/966920033655','WhatsApp'],['mailto:info@tjwaal.com','info@tjwaal.com']])}${col(L('Company','الشركة'),[['https://tjwaal.com/en/about',L('About Tjwaal','عن تجوال')],['https://tjwaal.com/en/terms',L('Terms','الشروط')],['https://tjwaal.com/en/privacy',L('Privacy','الخصوصية')]])}</div>
 <div class="z"><span>${L('Design prototype. Prices, ratings, flights and availability are samples, and nothing is charged.','نموذج أولي للتصميم. الأسعار والتقييمات والرحلات والتوفر أمثلة، ولا يتم خصم أي مبلغ.')}</span><div class="pay">${[['mada','mada'],['visa','Visa'],['master','Mastercard'],['applepay','Apple Pay']].map(p=>`<span><img src="assets/p-${p[0]}.webp" alt="${p[1]}"></span>`).join('')}</div></div></div><div class="fname" aria-hidden="true"><span class="fn-txt">${ar?w:[...w].map(l=>`<i>${l}</i>`).join('')}</span></div>`;fitName()};
/* the big name fills the width and is cut by the bottom edge; letters near the pointer rise a little */
const fitName=()=>{const b=$('.fname'),t=$('.fn-txt');if(!t)return;t.style.fontSize='100px';const s=100*(b.clientWidth-Math.min(48,b.clientWidth*.05))/t.offsetWidth*(ar?.66:1);t.style.fontSize=s+'px';b.style.height=s*(ar?1.02:.66)+'px'};
addEventListener('resize',fitName);document.fonts?.ready.then(fitName);
$('footer').addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||RM.matches)return;$$('.fn-txt i').forEach(l=>{const r=l.getBoundingClientRect(),d=Math.hypot(e.clientX-(r.left+r.width/2),(e.clientY-(r.top+r.height*.4))*.8),f=Math.max(0,1-d/(r.height*.55));l.style.setProperty('--f',f.toFixed(3))})});
$('footer').addEventListener('pointerleave',()=>$$('.fn-txt i').forEach(l=>l.style.setProperty('--f',0)));

/* smooth scroll, same feel as ozeerux.github.io */
const lenis=window.Lenis&&!RM.matches?new Lenis({lerp:.085}):null;if(lenis){const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}
const glide=(e,offset=-84)=>{if(!e)return;lenis?lenis.scrollTo(e,{duration:1.6,offset}):e.scrollIntoView({behavior:'auto'})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),t=a&&a.hash.length>1&&$(a.hash);if(t){e.preventDefault();glide(t)}});
if(location.hash.length>1)addEventListener('load',()=>setTimeout(()=>glide($(location.hash)),300));

/* search card */
const rmQ=()=>{const g=qn('g',2,6);return Math.min(g,qn('rm',GR[g],4))},GR={1:1,2:1,3:1,4:2,5:2,6:2},ROOMS=n=>pl(n,'room','rooms','غرفة واحدة','غرفتان','غرف'),guests=(g,r=GR[g])=>pl(g,'guest','guests','ضيف واحد','ضيفان','ضيوف')+C()+ROOMS(r);
const opt=(o,v)=>o.map(([k,t])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${t}</option>`).join(''),range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const cityO=()=>Object.keys(CITY).map(c=>[c,cn(c)]),airO=()=>Object.keys(AIR).map(c=>[c,`${an(c)} (${c})`]),travO=n=>range(1,n).map(i=>[i,trav(i)]),nightO=a=>a.map(n=>[n,nights(n)]);
const REG=()=>[['all',L('Anywhere','أي وجهة')],['red',L('Red Sea','البحر الأحمر')],['gulf',L('Arabian Gulf','الخليج العربي')],['med',L('Mediterranean','البحر المتوسط')]];
/* flight search: kind of trip, and what has been typed so far */
const legQ=()=>{const l=(Q.get('legs')||'').split('_').map(x=>x.split('.')).filter(x=>Object.hasOwn(AIR,x[0])&&Object.hasOwn(AIR,x[1]||'')&&x[0]!==x[1]&&/^\d{4}-\d\d-\d\d$/.test(x[2]||'')&&!isNaN(D(x[2]))).slice(0,5).map(([f,t,d])=>({f,t,d:d<iso(0)?iso(0):d}));l.forEach((x,i)=>{if(i&&x.d<l[i-1].d)x.d=l[i-1].d});return l};
let FT=legQ().length?'multi':Q.has('from')&&!Q.get('r')?'one':'round';
const FS={from:qk('from',AIR,'RUH'),to:qk('to',AIR,'DXB'),d:qd('d',7),r:qd('r',11),n:qn('n',1,6),ml:legQ()};if(FS.r<FS.d)FS.r=plus(FS.d,4);if(FS.ml.length<2)FS.ml=[...FS.ml,...[{f:'RUH',t:'DXB',d:iso(7)},{f:'DXB',t:'DOH',d:iso(10)}].slice(FS.ml.length)];
const grabF=()=>{const g=i=>$('#'+i)?.value;if(!g('l-n'))return;FS.n=+g('l-n');if(g('l-from'))Object.assign(FS,{from:g('l-from'),to:g('l-to'),d:g('l-d'),r:g('l-r')||FS.r});if(g('m0-f'))FS.ml=FS.ml.map((l,i)=>({f:g(`m${i}-f`),t:g(`m${i}-t`),d:g(`m${i}-d`)}));if(FS.r<FS.d)FS.r=plus(FS.d,4)};
const reF=()=>{const f=$('form[data-find=flights]');f.innerHTML='';f.innerHTML=FORM.flights()};
document.addEventListener('change',e=>{const t=e.target;if(t.name==='trip'){grabF();FT=t.value;reF();$('[name=trip]:checked').focus();return}const m=/^m(\d)-([td])$/.exec(t.id);if(!m)return;let i=+m[1]+1;if(m[2]==='t'){const x=$(`#m${i}-f`);if(x)x.value=t.value}else for(let d=t.value;$(`#m${i}-d`);i++){const x=$(`#m${i}-d`);x.dataset.min=d;if(x.value<d)x.value=d;d=x.value}faces()});
const FORM={
 hotels:()=>{const i=qd('in',7),o=qd('out',10);return sel('h-city',L('Destination','الوجهة'),cityO(),qk('city',CITY,'doha'),'city')+dt('h-in',L('Check-in','الوصول'),i)+dt('h-out',L('Check-out','المغادرة'),o>i?o:plus(i,1),plus(i,1))+roomy(qn('g',2,6),rmQ())+`<button class="btn">${L('Search hotels','ابحث عن فنادق')}</button>`},
 flights:()=>{grabF();const r=(v,e,a)=>`<label><input type="radio" name="trip" value="${v}" ${FT===v?'checked':''}>${L(e,a)}</label>`,go=`<button class="btn">${L('Search flights','ابحث عن رحلات')}</button>`,from=(id,v,i)=>`<div class="fd dd fr">${ddb(id,'air',L('From','من'))}<select id="${id}" hidden>${opt(airO(),v)}</select><button type="button" class="sw" data-a="swap" data-v="${i}" aria-label="${L('Swap cities','تبديل المدينتين')}">${I('arrows-left-right')}</button></div>`,to=(id,v)=>sel(id,L('To','إلى'),airO(),v,'air'),n=step('l-n',L('Travellers','المسافرون'),FS.n);
  return `<div class="trip" role="radiogroup" aria-label="${L('Kind of trip','نوع الرحلة')}">${r('round','Round trip','ذهاب وعودة')}${r('one','One way','ذهاب فقط')}${r('multi','Multi city','وجهات متعددة')}</div>`+(FT==='multi'?`${FS.ml.map((l,i)=>`<div class="ml">${from(`m${i}-f`,l.f,i)}${to(`m${i}-t`,l.t)}${dt(`m${i}-d`,L(`Flight ${i+1}`,`الرحلة ${i+1}`),l.d,i?FS.ml[i-1].d:iso(0))}${FS.ml.length>2?`<button type="button" class="ic" data-a="legx" data-v="${i}" aria-label="${L(`Remove flight ${i+1}`,`حذف الرحلة ${i+1}`)}">${I('x')}</button>`:'<span></span>'}</div>`).join('')}<div class="mf">${FS.ml.length<5?`<button type="button" class="lk" data-a="legp">${I('plus')}${L('Add a flight','أضف رحلة')}</button>`:'<span></span>'}${n}${go}</div>`:`<div class="fg ${FT}">${from('l-from',FS.from,'')}${to('l-to',FS.to)}${dt('l-d',L('Leave','المغادرة'),FS.d)}${FT==='round'?dt('l-r',L('Return','العودة'),FS.r,FS.d):''}${n}${go}</div>`)},
 packages:()=>sel('p-city',L('Destination','الوجهة'),[['all',L('Anywhere','أي وجهة')],...PACKS.map(p=>[p.city,cn(p.city)])],qk('city',CITY,'all'),'city')+dt('p-d',L('Leave','المغادرة'),qd('d',14))+sel('p-l',L('Length','المدة'),[['all',L('Any length','أي مدة')],['s',L('Up to 3 nights','حتى 3 ليالٍ')],['l',L('4 nights or more','4 ليالٍ أو أكثر')]],Q.get('l')||'all')+step('p-n',L('People','الأشخاص'),qn('n',2,6))+`<button class="btn">${L('Search packages','ابحث عن باقات')}</button>`,
 cruises:()=>sel('c-r',L('Region','المنطقة'),REG(),Q.get('reg')||'all')+dt('c-d',L('Leave after','المغادرة بعد'),qd('d',14))+sel('c-l',L('Length','المدة'),[['all',L('Any length','أي مدة')],['s',L('Up to 5 nights','حتى 5 ليالٍ')],['l',L('7 nights','7 ليالٍ')]],Q.get('l')||'all')+step('c-n',L('Travellers','المسافرون'),qn('n',2,6))+`<button class="btn">${L('Search cruises','ابحث عن كروز')}</button>`,
 visa:()=>sel('v-c',L('Travelling to','السفر إلى'),VC.map(v=>[v[0],L(v[1],v[2])]),Q.get('to')||'uk')+sel('v-n',L('Nationality','الجنسية'),NATS.map((n,i)=>[i,L(...n)]),Q.get('nat')||0)+dt('v-d',L('Leave','المغادرة'),qd('d',45))+step('v-p',L('Travellers','المسافرون'),qn('n',1,6))+`<button class="btn">${L('See what you need','اعرف المتطلبات')}</button>`};
const val=i=>$('#'+i).value,SEARCH={hotels:()=>url('hotels',{city:val('h-city'),in:val('h-in'),out:val('h-out')>val('h-in')?val('h-out'):plus(val('h-in'),1),g:val('h-g'),rm:val('h-rm')}),
 flights:()=>{grabF();const same=()=>toast(L('Choose two different cities for each flight.','اختر مدينتين مختلفتين لكل رحلة.'));if(FT==='multi')return FS.ml.some(l=>l.f===l.t)?same():url('flights',{legs:FS.ml.map(l=>[l.f,l.t,l.d].join('.')).join('_'),n:FS.n});if(FS.from===FS.to)return same();return url('flights',{from:FS.from,to:FS.to,d:FS.d,...(FT==='round'?{r:FS.r<FS.d?plus(FS.d,4):FS.r}:{}),n:FS.n})},
 packages:()=>url('packages',{city:val('p-city'),d:val('p-d'),l:val('p-l'),n:val('p-n')}),cruises:()=>url('cruises',{reg:val('c-r'),d:val('c-d'),l:val('c-l'),n:val('c-n')}),visa:()=>url('visa',{to:val('v-c'),nat:val('v-n'),d:val('v-d'),n:val('v-p')})};
let ftab='hotels';const TABS=[['hotels','hotel','Hotels','الفنادق'],['flights','flight','Flights','الطيران'],['packages','package','Packages','الباقات'],['cruises','cruise','Cruises','كروز'],['visa','visa','Visa','التأشيرة']];
const fform=k=>`<form data-find="${k}" class="${k==='flights'?'fl0':''}">${FORM[k]()}</form>`,finder=()=>`<div class="tabs" role="tablist" aria-label="${L('Search','بحث')}" id="tabs">${TABS.map(t=>`<button role="tab" data-a="ftab" data-v="${t[0]}" aria-selected="${ftab===t[0]}"><img src="assets/i-${t[1]}.webp" alt=""><span>${L(t[2],t[3])}</span></button>`).join('')}</div>${fform(ftab)}`;
document.addEventListener('submit',e=>{const k=e.target.dataset.find;if(!k)return;e.preventDefault();const u=SEARCH[k]();if(u)location.href=u});

/* page life: PAGE_HTML draws, AFTER runs behind it. Buttons use data-a (action) and data-v (value) */
let draw=()=>{};
const editB=()=>`<button class="btn o s edb" data-a="edit">${I('magnifying-glass')}${L('Edit search','تعديل البحث')}</button>`;
const A={edit(v,b){b.closest('.sky').classList.add('ed');$('.find .ddb').focus()},lang(){ar=!ar;store.set('lang',ar?'ar':'en');all()},menu(){$('header').classList.toggle('op');header()},ftab(v){ftab=v;$('.find').innerHTML=finder();$(`#tabs [data-v=${v}]`).focus({preventScroll:true})},legp(){grabF();const l=FS.ml.at(-1);FS.ml.push({f:l.t,t:l.t==='RUH'?'JED':'RUH',d:plus(l.d,3)});reF()},legx(v){grabF();FS.ml.splice(+v,1);reF()},swap(v){const a=$(v?`#m${v}-f`:'#l-from'),b=$(v?`#m${v}-t`:'#l-to');[a.value,b.value]=[b.value,a.value];faces()},
 fav(v){fav.has(v)?fav.delete(v):fav.add(v);store.set('favs',[...fav]);$$(`.ht[data-v="${v}"]`).forEach(b=>b.setAttribute('aria-pressed',fav.has(v)));header();if(PAGE==='wishlist')draw()},close(){$('#dlg').close()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&b.tagName!=='FORM'&&A[b.dataset.a]){if(b.tagName==='A')e.preventDefault();A[b.dataset.a](b.dataset.v,b)}});
function all(){document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';header();footer();draw()}
const top0=()=>$('header').classList.toggle('on',scrollY>12);addEventListener('scroll',top0,{passive:true});top0();
