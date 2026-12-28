/* two notifications after signing in. The Android app shows real system notifications; anywhere else they drop in from the top */
const PUSH=()=>{const h=hotel('raffles');return[
 {t:L('18% off Jeddah stays','خصم 18% على إقامات جدة'),d:L('Sea-view hotels are on offer. Use code ALMJED.','عروض على فنادق بإطلالة بحرية. استخدم الرمز ALMJED.'),im:'hiltonjed',a:'offer',v:'0',ms:2200},
 {t:L('Price drop in Doha','انخفاض السعر في الدوحة'),d:L(`${h.en} is now ${num(nightly(h,S.ci))} ${S.cur} a night.`,`${h.ar} الآن بسعر ${num(nightly(h,S.ci))} ${S.cur} لليلة.`),im:h.imgs[0],a:'hotel',v:'raffles',ms:7500}]};
let ptm=[];
const banner=n=>{$$('.pb9').forEach(e=>e.remove());const b=document.createElement('button');b.className='pb9';b.innerHTML=`${ph(n.im,'','nti')}<span class="g"><b class="bl clip">${n.t}</b><span class="m s bl">${n.d}</span></span><span class="oT">${taji('offer',62)}</span>`;b.setAttribute('role','alert');$('#app').append(b);buzz();
 const out=()=>{if(b.o)return;b.o=1;b.animate([{transform:'none',opacity:1},{transform:'translateY(-130%)',opacity:0}],{duration:RM?1:280,easing:EZ,fill:'forwards'}).onfinish=()=>b.remove()};let y=null;
 b.animate([{transform:'translateY(-130%)',opacity:0},{transform:'none',opacity:1}],{duration:RM?1:460,easing:EZ});b.onpointerdown=e=>y=e.clientY;b.onpointerup=e=>{if(y!==null&&y-e.clientY>14){b.sw=1;out()}y=null};b.onclick=e=>{e.stopPropagation();if(b.sw)return;out();openPush(n.a+','+n.v)};setTimeout(out,4600)};
const dropIn=()=>{ptm.forEach(clearTimeout);ptm=PUSH().map(n=>setTimeout(()=>S.user&&banner(n),n.ms))};
/* the phone calls this when notifications are switched off for the app */
window.TjPush=s=>{if(s==='denied')dropIn()};
window.openPush=x=>{const[a,v]=String(x).split(',');if(!/^(offer|hotel)$/.test(a))return;if(shO)close();setTab('home');A[a](v)};
function pushes(){ptm.forEach(clearTimeout);if(window.Native&&Native.push)Native.push(JSON.stringify(PUSH().map(n=>({t:n.t,d:n.d,im:n.im,go:n.a+','+n.v,ms:n.ms}))),L('Offers and price drops','العروض وانخفاض الأسعار'));else dropIn()}
