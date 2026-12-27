/* start: runs after every other file, so a returning user's home has all it needs */
/* public web link: no password form, so it can't be mistaken for a real sign-in page */
if(window.WebUp){R.login=()=>`<div class="body" style="background:#fff;padding:max(24px,var(--st)) 24px;display:flex;flex-direction:column;justify-content:center"><h1>${L('Design prototype','نموذج تصميم')}</h1><p class="m" style="margin:8px 0 24px">${L('Choose how to look around. Nothing here is real.','اختر طريقة التجربة. لا شيء هنا حقيقي.')}</p><button class="btn" data-a="webIn">${L('Use the sample account','استخدم الحساب التجريبي')}</button><button class="btn o" style="margin-top:10px" data-a="guestIn">${L('Continue as guest','المتابعة كضيف')}</button></div>`;
A.webIn=()=>enter({f:L('Ozeer','عزير'),l:L('Ahmed','أحمد'),e:'ozeer.ahmed@example.com',p:'56 883 7836'});if(!S.user&&!S.guest){S.guest=true;mem.set('guest',true)}}
setLang(S.lang);glass();if(window.IOS){G(.5);window.WebUp?WebUp.fit():setInsets(56,18)}push(S.user||S.guest?'home':'login',{},'none');
if(/nosplash/.test(location.hash))$('#splash').remove();else splash();Object.assign(window,{A,S});
if(upOn())UX.ready();
