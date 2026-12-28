/* Our own pickers in place of the browser's: lists, calendar, steppers. Each keeps its value in a hidden field, so forms read them as usual.
   Desktop opens a panel under the field, phones open a sheet from the bottom. */
const ddb=(id,kind,label,extra='')=>`<button type="button" class="ddb" data-dd="${id}" data-kind="${kind}" aria-haspopup="dialog" aria-expanded="false" ${extra}><span>${label}</span><b></b></button>`;
const sel=(id,l,o,v,kind='list')=>`<div class="fd dd">${ddb(id,kind,l)}<select id="${id}" hidden>${opt(o,v)}</select></div>`;
const dt=(id,l,v,m=iso(0))=>`<div class="fd dd">${ddb(id,'date',l)}<input type="hidden" id="${id}" value="${v}" data-min="${m}"></div>`;
const step=(id,l,v,max=6)=>`<div class="fd dd">${ddb(id,'step',l,`data-max="${max}"`)}<input type="hidden" id="${id}" value="${v}"></div>`;
const roomy=(g,r)=>`<div class="fd dd">${ddb('h-g','rooms',L('Guests and rooms','الضيوف والغرف'))}<input type="hidden" id="h-g" value="${g}"><input type="hidden" id="h-rm" value="${r}"></div>`;
const sorter=(id,l,o,v)=>`<div class="dd srt">${ddb(id,'list',l)}<select id="${id}" hidden>${opt(o,v)}</select></div>`;
/* what each field shows */
function faces(root=document){$$('.ddb',root).forEach(b=>{const e=$('#'+b.dataset.dd);if(!e)return;const k=b.dataset.kind,v=e.value;b.lastElementChild.innerHTML=k==='date'?(v?day(v):`<i>${L('One way','ذهاب فقط')}</i>`):k==='step'?trav(+v):k==='rooms'?guests(+v,+$('#h-rm').value):k==='air'?`${an(v)} <i dir="ltr">${v}</i>`:e.selectedOptions[0]?.textContent||''})}

const pop=document.createElement('div');pop.id='pop';pop.hidden=true;pop.setAttribute('role','dialog');document.body.append(pop);
const shade=document.createElement('div');shade.id='shade';shade.hidden=true;document.body.append(shade);
const phone=()=>innerWidth<=700;let own=null,redo=null;
function place(){if(!own)return;if(!own.isConnected)return shut();if(phone()){pop.style.cssText='';return}
 const b=(own.closest('.fd')||own).getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,g=8,rt=document.documentElement.dir==='rtl',W=document.documentElement.clientWidth;
 const below=innerHeight-b.bottom,up=below<h+g&&b.top>h+g+70;let x=rt?b.right-w:b.left;x=Math.max(12,Math.min(x,W-w-12));pop.style.left=x+scrollX+'px';pop.style.top=(up?b.top-h-g:b.bottom+g)+scrollY+'px';pop.classList.toggle('up',up)}
function shut(back){if(!own)return;own.setAttribute('aria-expanded','false');own.closest('.fd,.srt')?.classList.remove('open');if(back)own.focus({preventScroll:true});own=redo=null;pop.hidden=shade.hidden=true;pop.innerHTML='';document.body.classList.remove('held')}
function open(b){const same=own===b;shut();if(same)return;own=b;b.setAttribute('aria-expanded','true');b.closest('.fd,.srt')?.classList.add('open');pop.className='k-'+b.dataset.kind;pop.setAttribute('aria-label',b.firstElementChild.textContent);pop.hidden=false;
 if(phone()){shade.hidden=false;document.body.classList.add('held')}
 ({date:calendar,step:stepper,rooms:stepper}[b.dataset.kind]||menu)(b);place();
 if(!phone()){const r=pop.getBoundingClientRect();if(r.bottom>innerHeight-8)scrollBy({top:Math.min(r.bottom-innerHeight+20,b.getBoundingClientRect().top-90),behavior:RM.matches?'auto':'smooth'})}}
const head=(t)=>`<div class="ph1"><b>${t}</b><button type="button" class="ic" data-p="x" aria-label="${L('Close','إغلاق')}">${I('x')}</button></div>`,label=()=>own.firstElementChild.textContent;
const changed=e=>{faces();e.dispatchEvent(new Event('change',{bubbles:true}))};

/* lists: cities have a photo and price, airports a code, both can be searched */
function menu(b){const e=$('#'+b.dataset.dd),k=b.dataset.kind,find=k!=='list',rows=[...e.options].map(o=>({v:o.value,t:o.textContent})),
 view=r=>k==='city'?(CITY[r.v]?`<img src="assets/${CITY[r.v][2]}.webp" alt=""><span><b>${cn(r.v)}</b><small>${L('from','من')} ${price(low(r.v))} ${L('a night','لليلة')}</small></span>`:`<span class="rd">${I('globe')}</span><span><b>${r.t}</b><small>${L('See everything','عرض الكل')}</small></span>`)
  :k==='air'?`<span class="rd">${I('airplane-tilt')}</span><span><b>${an(r.v)}</b><small>${AIR[r.v][ar?3:2]}</small></span><em dir="ltr">${r.v}</em>`:`<span><b>${r.t}</b></span>`,
 key=r=>(k==='air'?AIR[r.v].join(' ')+' '+r.v:k==='city'&&CITY[r.v]?CITY[r.v].join(' '):r.t).toLowerCase();
 pop.innerHTML=head(label())+(find?`<label class="fs">${I('magnifying-glass')}<input id="pq" role="combobox" aria-expanded="true" aria-controls="pl0" autocomplete="off" spellcheck="false" aria-label="${L('Search','بحث')}" placeholder="${k==='air'?L('City or airport code','المدينة أو رمز المطار'):L('Search a city','ابحث عن مدينة')}"></label>`:'')+`<ul id="pl0" role="listbox" tabindex="${find?-1:0}" aria-label="${label()}"></ul>`;
 const ul=$('#pl0'),q=$('#pq'),f=q||ul;let on,vis,typed='',tt0;
 const mark=n=>{on=n;$$('li',ul).forEach((x,i)=>x.classList.toggle('at',i===n));const x=ul.children[n];if(x?.id){f.setAttribute('aria-activedescendant',x.id);const a=x.offsetTop,z=a+x.offsetHeight;if(a<ul.scrollTop)ul.scrollTop=a-6;else if(z>ul.scrollTop+ul.clientHeight)ul.scrollTop=z-ul.clientHeight+6}};
 const fill=s=>{vis=rows.filter(r=>!s||key(r).includes(s));ul.innerHTML=vis.length?vis.map((r,i)=>`<li role="option" id="po${i}" data-i="${i}" aria-selected="${r.v===e.value}">${view(r)}${r.v===e.value?I('check','ck'):''}</li>`).join(''):`<li class="no">${L('No match. Try another spelling.','لا نتائج. جرّب كتابة أخرى.')}</li>`;mark(Math.max(0,s?0:vis.findIndex(r=>r.v===e.value)))};
 const take=i=>{if(!vis[i])return;const v=vis[i].v,dif=v!==e.value;e.value=v;shut(true);dif?changed(e):faces()};
 fill('');ul.onclick=x=>{const l=x.target.closest('[data-i]');if(l)take(+l.dataset.i)};ul.onpointermove=x=>{const l=x.target.closest('[data-i]');if(l&&+l.dataset.i!==on&&x.pointerType==='mouse'){on=+l.dataset.i;$$('li',ul).forEach((y,i)=>y.classList.toggle('at',i===on))}};
 if(q)q.oninput=()=>{fill(q.value.trim().toLowerCase());place()};
 f.onkeydown=x=>{const n=vis.length;if(x.key==='ArrowDown')mark((on+1)%n);else if(x.key==='ArrowUp')mark((on-1+n)%n);else if(x.key==='Home'&&!q)mark(0);else if(x.key==='End'&&!q)mark(n-1);else if(x.key==='Enter'||x.key===' '&&!q)take(on);else{if(!q&&x.key.length===1){typed+=x.key.toLowerCase();clearTimeout(tt0);tt0=setTimeout(()=>typed='',600);const i=vis.findIndex(r=>key(r).startsWith(typed));if(i>=0)mark(i)}return}x.preventDefault()};
 if(!phone()||!q)f.focus({preventScroll:true});else pop.focus()}

/* guests, rooms, travellers */
function stepper(b){const k=b.dataset.kind,g=$('#'+b.dataset.dd),r=$('#h-rm'),rows=k==='rooms'?[[L('Guests','الضيوف'),L('Adults and children','الكبار والأطفال'),g,6],[L('Rooms','الغرف'),L('Up to 4 guests in each','حتى 4 ضيوف في الغرفة'),r,4]]:[[label(),L('Adults and children','الكبار والأطفال'),g,+b.dataset.max]];
 pop.innerHTML=head(label())+rows.map((x,i)=>`<div class="st0"><span><b>${x[0]}</b><small>${x[1]}</small></span><span class="qt"><button type="button" data-q="${i},-1" aria-label="${L('Fewer','أقل')}, ${x[0]}">${I('minus')}</button><output aria-live="polite"></output><button type="button" data-q="${i},1" aria-label="${L('More','أكثر')}, ${x[0]}">${I('plus')}</button></span></div>`).join('')+`<div class="pf"><span></span><button type="button" class="btn s" data-p="ok">${L('Done','تم')}</button></div>`;
 const top=i=>i&&k==='rooms'?Math.min(4,+g.value):rows[i][3],least=i=>i&&k==='rooms'?Math.ceil(g.value/4):1,show=()=>{rows.forEach((x,i)=>{const w=$$('.st0',pop)[i];$('output',w).textContent=x[2].value;$$('button',w)[0].disabled=+x[2].value<=least(i);$$('button',w)[1].disabled=+x[2].value>=top(i)});faces()};
 pop.onclick=e=>{const q=e.target.closest('[data-q]');if(!q)return;const[i,d]=q.dataset.q.split(',').map(Number),x=rows[i][2];x.value=Math.max(1,Math.min(top(i),+x.value+d));if(k==='rooms'){if(+r.value>+g.value)r.value=g.value;if(!i&&d>0&&g.value/r.value>4)r.value=+r.value+1}show();if(q.disabled)$$('button',q.parentNode).find(y=>!y.disabled)?.focus()};
 show();$$('.qt button:not(:disabled)',pop)[0].focus({preventScroll:true})}

/* calendar: stays and return trips pick two dates, the rest pick one */
const PAIR={'h-in':['h-in','h-out',1],'h-out':['h-in','h-out',1],'l-d':['l-d','l-r',0],'l-r':['l-d','l-r',0]};
const m1=s=>s.slice(0,8)+'01',addM=(s,n)=>{const d=D(m1(s));d.setMonth(d.getMonth()+n);return isoD(d)};
function calendar(b){const id=b.dataset.dd,pr=PAIR[id]&&$('#'+PAIR[id][1])?PAIR[id]:null,A0=$('#'+(pr?pr[0]:id)),B0=pr&&$('#'+pr[1]),gap=pr?pr[2]:0,min=iso(0),max=iso(360),oneway=pr&&!gap;
 let a=A0.value,z=B0?B0.value:'',turn=pr&&id===pr[1]?1:0,mon=m1(turn&&z?z:a),cur=turn&&z?z:a,hov='';const two=()=>pr&&innerWidth>760;if(two()&&mon>m1(a))mon=m1(a);
 const wd=Array.from({length:7},(_,i)=>new Intl.DateTimeFormat(ar?'ar-EG':'en-GB',{weekday:ar?'narrow':'short'}).format(D('2027-01-0'+(3+i))));
 const month=s=>{const f=D(s).getDay(),n=new Date(D(s).getFullYear(),D(s).getMonth()+1,0).getDate();return `<div class="mo0"><h3>${day(s,{month:'long',year:'numeric'})}</h3><div class="wk" aria-hidden="true">${wd.map(w=>`<span>${w}</span>`).join('')}</div><div class="ds">${range(1,n).map(i=>{const d=s.slice(0,8)+pad(i),off=d<min||d>max||turn&&(gap?d<=a:d<a);return `<button type="button" data-d="${d}" ${i===1?`style="grid-column-start:${f+1}"`:''} ${off?'aria-disabled="true"':''} tabindex="${d===cur?0:-1}" aria-label="${day(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}" aria-pressed="${d===a||d===z}">${i}</button>`}).join('')}</div></div>`};
 const paint=()=>{const e=turn&&hov&&hov>a?hov:z;$$('[data-d]',pop).forEach(x=>{const d=x.dataset.d;x.className=(d===a?'s ':'')+(B0&&d===e&&e>a?'e ':'')+(B0&&e>a&&d>a&&d<e?'in ':'')+(d===a&&B0&&e>a?'r ':'')+(d===min?'td':'')})};
 const draw0=foc=>{const n=diff(a,z||a);pop.innerHTML=head(pr?gap?L('Your stay','مدة الإقامة'):L('Your dates','تواريخ السفر'):label())+(pr?`<div class="tn">${[[0,a],[1,z]].map(([i,v])=>`<button type="button" data-turn="${i}" aria-pressed="${turn===i}"><small>${gap?i?L('Check-out','المغادرة'):L('Check-in','الوصول'):i?L('Return','العودة'):L('Leave','المغادرة')}</small><b>${v?day(v):i&&oneway?L('One way','ذهاب فقط'):L('Choose a date','اختر تاريخًا')}</b></button>`).join('')}</div>`:'')+`<div class="ms"><button type="button" class="nv p" data-m="-1" ${mon<=m1(min)?'disabled':''} aria-label="${L('Previous month','الشهر السابق')}">${I('arrow-left','fl')}</button><button type="button" class="nv n" data-m="1" ${addM(mon,two()?1:0)>=m1(max)?'disabled':''} aria-label="${L('Next month','الشهر التالي')}">${I('arrow-right','fl')}</button>${month(mon)}${two()?month(addM(mon,1)):''}</div><div class="pf"><span>${pr&&z?gap?nights(n):n?pl(n,'day','days','يوم واحد','يومان','أيام','يومًا'):L('Same day','نفس اليوم'):''}</span>${oneway?`<button type="button" class="btn o s" data-p="one">${L('One way','ذهاب فقط')}</button>`:''}<button type="button" class="btn s" data-p="ok">${L('Done','تم')}</button></div>`;paint();if(foc)$(`[data-d="${cur}"]`,pop)?.focus({preventScroll:true})};
 const save=()=>{A0.value=a;if(B0){if(gap&&(!z||z<=a))z=plus(a,3);B0.value=z}faces()};redo=save;
 const hit=d=>{cur=d;if(!pr){a=d;save();draw0(1);setTimeout(()=>own===b&&shut(true),140);return}if(!turn){a=d;if(z&&(gap?z<=a:z<a))z=gap?'':a;if(gap)z='';turn=1;hov='';A0.value=a;faces();draw0(1);return}z=d;hov='';save();draw0(1);setTimeout(()=>own===b&&shut(true),320)};
 const go=(d,k)=>{d=d<min?min:d>max?max:d;cur=d;const last=two()?addM(mon,1):mon;if(m1(d)<mon)mon=m1(d);else if(m1(d)>last)mon=two()?addM(m1(d),-1):m1(d);draw0(1);place()};
 pop.onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.d){t.getAttribute('aria-disabled')||hit(t.dataset.d)}else if(t.dataset.m){mon=addM(mon,+t.dataset.m);cur=mon<min?min:mon;draw0();$(`[data-m="${t.dataset.m}"]`,pop).focus({preventScroll:true});place()}else if(t.dataset.turn){turn=+t.dataset.turn;draw0();$(`[data-turn="${turn}"]`,pop).focus({preventScroll:true})}else if(t.dataset.p==='one'){z='';save();shut(true)}};
 pop.onpointerover=e=>{if(!turn||e.pointerType!=='mouse')return;const d=e.target.closest('[data-d]');hov=d&&!d.getAttribute('aria-disabled')?d.dataset.d:'';paint()};
 pop.onkeydown=e=>{if(!e.target.dataset?.d)return;const s=ar?-1:1,k={ArrowRight:s,ArrowLeft:-s,ArrowDown:7,ArrowUp:-7}[e.key];if(k)go(plus(cur,k));else if(e.key==='PageDown'||e.key==='PageUp'){const x=addM(cur,e.key==='PageDown'?1:-1);go(x)}else if(e.key==='Home')go(plus(cur,-D(cur).getDay()));else if(e.key==='End')go(plus(cur,6-D(cur).getDay()));else return;e.preventDefault()};
 draw0(1)}

document.addEventListener('click',e=>{const b=e.target.closest('.ddb');if(b)return open(b);if(!own)return;const p=e.target.closest('[data-p]');if(p&&pop.contains(p)&&p.dataset.p!=='one'){redo&&p.dataset.p==='ok'&&redo();return shut(true)}if(e.target===shade||e.target.isConnected&&!pop.contains(e.target)){redo&&redo();shut()}});
document.addEventListener('keydown',e=>{if(!own)return;if(e.key==='Escape'){e.preventDefault();redo&&redo();shut(true)}else if(e.key==='Tab'){const f=$$('button:not(:disabled):not([tabindex="-1"]),input,[tabindex="0"]',pop),i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
addEventListener('resize',()=>{if(own&&!(phone()&&document.activeElement?.id==='pq'))place()});addEventListener('scroll',()=>own&&!phone()&&place(),{passive:true});
/* fill in fields whenever a page draws them */
const newFields=new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.nodeType===1&&(n.matches('.ddb')||n.querySelector('.ddb')))))faces()});newFields.observe(document.body,{childList:true,subtree:true});
