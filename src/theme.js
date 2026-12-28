/* ---------- brand themes: the colours live in tools/themes.py ---------- */
const TH5=[['coral','Coral','مرجاني',['#E0314F','#FFE4E8','#222222']],['tjwaal','Tjwaal','تجوال',['#00827E','#D5F0EE','rgb(47 61 140)']]];
S.th=mem.get('theme','coral')==='tjwaal'?'tjwaal':'coral';
const setTh=()=>{document.documentElement.dataset.theme=S.th};setTh();
const thm5=()=>`<div class="card tm9"><h3>${L('Theme','المظهر')}</h3><div role="radiogroup" aria-label="${L('Theme','المظهر')}">${TH5.map(([k,e,a,c])=>`<button role="radio" aria-checked="${S.th===k}" class="${S.th===k?'on':''}" data-a="theme" data-v="${k}"><span class="mk5" style="--a:${c[0]};--b:${c[1]};--d5:${c[2]}" aria-hidden="true"><i></i><i></i><i></i><u></u></span><span class="row sp"><b>${L(e,a)}</b><em>${I('check','bold')}</em></span></button>`).join('')}</div></div>`;
A.theme=k=>{if(S.th===k)return;tick();const go=()=>{S.th=k;mem.set('theme',k);setTh();$$('.tm9 [data-v]').forEach(b=>{const o=b.dataset.v===k;b.classList.toggle('on',o);b.setAttribute('aria-checked',o)})};document.startViewTransition&&!RM?document.startViewTransition(go):go();if(k==='tjwaal')setTimeout(tjhi,900)};
