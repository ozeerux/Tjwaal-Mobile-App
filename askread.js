/* Reads a message in English or Arabic and returns what was asked: k (hotel, flight, plan, trips...), to, from, ci, co, n, hi, am...
   Same code as src/ask.js in the mobile app. It is rules, not a live AI: in production a language model on a server returns these fields. */
const askRead=(()=>{const today=D(iso(0)),add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x},S={cur:'SAR'},CUR={SAR:[1]};
/* --- reading a message --- */
const askNorm=s=>{s=' '+s.toLowerCase().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ئ/g,'ي').replace(/ؤ/g,'و').replace(/(\d)[,٬](\d{3})/g,'$1$2').replace(/(\d)\s*[-–]\s*(\d)/g,'$1 to $2').replace(/['’]/g,'').replace(/(\d)(st|nd|rd|th)\b/g,'$1').replace(/\b(\d+(?:\.\d+)?)k\b/g,(_,n)=>n*1e3).replace(/[^\p{L}\p{N}. ]/gu,' ').replace(/\.(?!\d)/g,' ')+' ';
 [['one','1'],['two','2'],['three','3'],['four','4'],['five','5'],['six','6'],['seven','7'],['eight','8'],['nine','9'],['ten','10'],['a couple of','2'],['ليلتين','2 ليالي'],['ليلتان','2 ليالي'],['يومين','2 ايام'],['ل?شخصين','2 اشخاص'],['ل?ضيفين','2 اشخاص'],['ل?مسافرين اثنين','2 اشخاص'],['و?طفلين','2 اطفال'],['لليلتين','2 ليالي'],['اسبوعين','14 يوم']].forEach(([a,b])=>s=s.replace(new RegExp(`(?<=\\s)${a}(?=\\s)`,'g'),b));
 return s.replace(/ 1 way /g,' oneway ').replace(/ one way /g,' oneway ').replace(/(?<=\s)(ثلاث|اربع|خمس|ست|سبع|ثمان|تسع|عشر)ه?(?=\s)/g,m=>({ثلاث:3,اربع:4,خمس:5,ست:6,سبع:7,ثمان:8,تسع:9,عشر:10})[m.replace(/ه$/,'')]).replace(/\s+/g,' ')};
const has=(s,r)=>new RegExp(`(?<=\\s)(?:${r})(?=\\s)`).test(s),AP='(?:و|ف)?(?:بال|لل|ال|ب|ل)?';
/* places: city key or airport, with the words people use */
const ASKP={makkah:'makkah|mecca|makka|haram|'+AP+'(?:مكه|حرم)',madinah:'madinah|medina|madina|(?:و)?(?:المدينه|بالمدينه|للمدينه)(?: المنوره)?',jeddah:'jeddah|jedda|jiddah|'+AP+'جده',riyadh:'riyadh|riyad|'+AP+'رياض',dubai:'dubai|dxb|'+AP+'دبي',doha:'doha|qatar|'+AP+'(?:دوحه|قطر)',cairo:'cairo|egypt|'+AP+'(?:قاهره|مصر)',manama:'manama|bahrain|'+AP+'(?:منامه|بحرين)',DMM:'dammam|khobar|'+AP+'(?:دمام|خبر)',IST:'istanbul|'+AP+'(?:اسطنبول|استنبول)',LHR:'london|'+AP+'لندن'},
 ASKX='paris|abu dhabi|kuwait|muscat|salalah|abha|alula|taif|tabuk|sharm(?: el sheikh)?|antalya|trabzon|tokyo|bangkok|phuket|bali|maldives|amman|beirut|new york|rome|milan|vienna|geneva|zurich|madrid|barcelona|singapore|kuala lumpur|karachi|lahore|islamabad|peshawar|mumbai|delhi|'+AP+'(?:باريس|ابوظبي|ابو ظبي|كويت|مسقط|صلاله|ابها|علا|طايف|تبوك|شرم الشيخ|انطاليا|طرابزون|طوكيو|بانكوك|بوكيت|بالي|مالديف|عمان|بيروت|نيويورك|روما|ميلانو|فيينا|جنيف|كراتشي|لاهور|سنغافوره|كوالالمبور)',
 ASKA={pool:'pool|swimming|swim|'+AP+'(?:مسبح|مسابح)',beach:'beach|sea|seaside|sea view|'+AP+'(?:شاطي|بحر)',spa:'spa|'+AP+'سبا',gym:'gym|fitness|'+AP+'(?:جيم|نادي)',family:'family rooms?|kids|children|'+AP+'(?:عايله|عايلي|عايليه|عوايل|اطفال)',parking:'parking|'+AP+'(?:موقف|مواقف)',walk:'walk|walking|walkable|near the haram|close to the haram|near haram|قريب من الحرم|قرب الحرم|مشي|مشيا',wifi:'wifi|wi fi|'+AP+'(?:واي فاي|نت)',restaurant:'restaurants?|'+AP+'مطعم'},
 MON=['jan(?:uary)?|يناير','feb(?:ruary)?|فبراير','mar(?:ch)?|مارس','apr(?:il)?|ابريل','may|مايو','june?|يونيو','july?|يوليو','aug(?:ust)?|اغسطس','sep(?:t|tember)?|سبتمبر','oct(?:ober)?|اكتوبر','nov(?:ember)?|نوفمبر','dec(?:ember)?|ديسمبر'],
 WDY=['sunday|الاحد','monday|الاثنين|الاتنين','tuesday|tue|الثلاثاء','wednesday|wed|الاربعاء','thursday|thu|الخميس','friday|fri|الجمعه','saturday|السبت'],
 ASKC={SV:'saudia|السعوديه|الخطوط السعوديه',XY:'flynas|ناس|طيران ناس',F3:'flyadeal|اديل|طيران اديل',RX:'riyadh air|طيران الرياض',EK:'emirates|طيران الامارات|الامارات',QR:'qatar airways|القطريه',GF:'gulf air|طيران الخليج'};
function askDates(s){const o={},wd=k=>{const i=WDY.findIndex(w=>has(s,w));return i<0?null:add(today,((i-today.getDay()+7)%7||7)+(has(s,'next '+WDY[i].split('|')[0])&&(i-today.getDay()+7)%7<3?7:0))},yr=(m,d)=>{let x=new Date(today.getFullYear(),m,d,12);return x<today?new Date(today.getFullYear()+1,m,d,12):x};let m;
 const T='(?:to|till|until|and|الي|حتي|و)';
 MON.forEach((M,i)=>{if(o.ci)return;if(m=s.match(new RegExp(` (\\d{1,2}) ${T} (\\d{1,2}) (?:of )?(?:${M}) `))||(m=s.match(new RegExp(` (?:${M}) (\\d{1,2}) ${T} (\\d{1,2}) `)))){o.ci=yr(i,+m[1]);o.co=new Date(o.ci);o.co.setDate(+m[2]);if(+m[2]<=+m[1])delete o.co}});
 if(!o.ci){const hit=[];MON.forEach((M,i)=>{for(const x of s.matchAll(new RegExp(` (\\d{1,2}) (?:of )?(?:${M})(?= )| (?:${M}) (\\d{1,2})(?= )`,'g')))hit.push([x.index,yr(i,+(x[1]||x[2]))])});hit.sort((a,b)=>a[0]-b[0]);if(hit[0]){o.ci=hit[0][1];if(hit[1]&&hit[1][1]>o.ci)o.co=hit[1][1]}}
 if(!o.ci)MON.forEach((M,i)=>{if(!o.ci&&has(s,`(?:in|next|during|early|late|mid|في|شهر) (?:${M})`)){const f=yr(i,28);let x=new Date(f.getFullYear(),i,3,12);if(x<today)x=add(today,3);o.ci=add(x,(4-x.getDay()+7)%7);o.month=1}});
 if(!o.ci){if(has(s,'(?:day )?after tomorrow|بعد (?:غد|بكره|بكرا)'))o.ci=add(today,2);else if(has(s,'tomorrow|غدا|بكره|بكرا'))o.ci=add(today,1);else if(has(s,'today|tonight|اليوم|الليله'))o.ci=today;
  else if(m=s.match(/ (?:in|after|بعد) (\d{1,2}) (?:days?|ايام|يوم) /))o.ci=add(today,+m[1]);else if(m=s.match(/ (?:in|after|بعد) (\d{1,2}|a) (?:weeks?|اسابيع|اسبوع) /))o.ci=add(today,7*(+m[1]||1));
  else if(has(s,'weekends?|نهايه الاسبوع|الويكند|ويكند')){const k=(4-today.getDay()+7)%7;o.ci=add(today,k+(has(s,'next weekend|الويكند الجاي|نهايه الاسبوع (?:القادم|الجاي)')?7:0));o.co=add(o.ci,2)}
  else if(has(s,'next week|الاسبوع (?:القادم|الجاي|المقبل)'))o.ci=add(today,(7-today.getDay())%7||7);else{const x=wd();if(x)o.ci=x}}
 if(m=s.match(/ (\d{1,2}) (?:nights?|ليالي|ليال|ليله) /))o.n=+m[1];else if(m=s.match(/ for (?:a|1) week | (?:لمده )?اسبوع كامل | لمده اسبوع /))o.n=7;else if(has(s,'(?:for |just )?(?:a|1) night|ليله واحده|ليله'))o.n=1;else if((m=s.match(/ (\d{1,2}) (?:days?|ايام|يوم) /))&&!has(s,'(?:in|after|بعد) \\d+ (?:days?|ايام|يوم)'))o.n=Math.max(1,+m[1]-1);
 if(o.n>21)o.n=21;return o}
function askRead(t){const s=askNorm(t),q={s,am:[]},pl=[];let m;
 for(const k in ASKP)for(const x of s.matchAll(new RegExp(`(?<=\\s)(?:${ASKP[k]})(?=\\s)`,'g'))){if(k==='riyadh'&&/ air /.test(s.slice(x.index+x[0].length,x.index+x[0].length+5)))continue;if(/^و?طيران $/.test(s.slice(Math.max(0,x.index-6),x.index)))continue;const b=s.slice(0,x.index).trim().split(' ').at(-1);pl.push({k,i:x.index,f:/^(from|leaving|من)$/.test(b),t:/^(to|الي|visit)$/.test(b)||/^و?(ل|لل)/.test(x[0])})}
 pl.sort((a,b)=>a.i-b.i);const seen=[...new Map(pl.map(p=>[p.k,p])).values()],fr=seen.find(p=>p.f)||(seen.length>1&&seen.some(p=>p.t)?seen.find(p=>!p.t):null);
 if(seen.length>1){q.from=(fr||seen[0]).k;q.to=(seen.find(p=>p.k!==q.from&&p.t)||seen.find(p=>p.k!==q.from)).k}else if(seen[0])seen[0].f?q.from=seen[0].k:q.to=seen[0].k;
 if(!seen.length&&(m=s.match(new RegExp(`(?<=\\s)(${ASKX})(?=\\s)`))))q.x=m[1];
 Object.assign(q,askDates(s));
 for(const k in ASKA)if(has(s,ASKA[k]))q.am.push(k);
 const cu=v=>Math.round(v/CUR[S.cur][0]);
 if(m=s.match(/ (?:under|below|less than|max(?:imum)?|up to|within|cheaper than|no more than|budget(?: of| is)?|ب?اقل من|تحت|بحدود|حدود|ميزانيه|ميزانيتي|لا يتجاوز|حد اقصي|حتي) (?:sar |sr |ريال )?(\d{2,6})(?= )(?! (?:nights?|ليال))/)||(m=s.match(/ (\d{3,6}) (?:sar|sr|riyals?|ريال) /)))q.hi=cu(+m[1]);
 if(m=s.match(/ (?:over|above|more than|at least|اكثر من|فوق) (?:sar |sr )?(\d{2,6}) /)){q.lo=cu(+m[1]);if(cu(+m[1])===q.hi)delete q.hi}
 if(m=s.match(/ (\d) (?:adults?|بالغين|بالغ|كبار) /))q.a=+m[1];if(m=s.match(/ (\d) (?:kids?|child(?:ren)?|اطفال|طفل) /))q.c=+m[1];
 if(m=s.match(/ (?:family of|عايله من) (\d) /)){q.a=2;q.c=Math.max(0,+m[1]-2);if(!q.c)q.a=+m[1]}else if(!q.a&&(m=s.match(/ (\d) (?:people|persons?|guests?|travell?ers?|of us|passengers?|pax|اشخاص|شخص|ضيوف|مسافرين) /)||s.match(/ (?:for|ل) (\d) (?!nights?|days?|weeks?|ليال|ايام|يوم)/)))q.a=+m[1];else if(!q.a&&has(s,'couple|my wife|my husband|honeymoon|زوجتي|زوجي|زوجين|شهر عسل'))q.a=2;else if(!q.a&&has(s,'solo|alone|just me|لوحدي|لحالي'))q.a=1;
 if(q.a===0)delete q.a;if(m=s.match(/ ([345]) ?(?:stars?|نجوم) /))q.st=+m[1];
 q.free=has(s,'free cancel(?:l?ation)?|refundable|cancel free|الغاء مجاني');q.bb=has(s,'breakfast|'+AP+'(?:فطور|افطار)');
 q.sort=has(s,'cheap(?:er|est)?|lowest(?: price)?|low price|budget|affordable|'+AP+'(?:ارخص|رخيص|رخيصه|اوفر|اقل سعر)')?'low':has(s,'best|top rated|highest rated|luxury|nicest|'+AP+'(?:افضل|احسن|فخم|فاخر|اعلي تقييم)')?'score':has(s,'fastest|shortest|quickest|اسرع')?'short':'';
 q.ns=has(s,'non ?stop|direct|'+AP+'(?:مباشر|مباشره)|بدون توقف');q.dep=has(s,'morning|early|'+AP+'(?:صباح|صباحا|صباحيه)')?1:has(s,'afternoon|'+AP+'(?:ظهر|عصر)')?2:has(s,'evening|at night|night flight|late|'+AP+'(?:مساء|مسايا|مسايي|مساييه)')?3:0;
 q.one=has(s,'oneway|single ticket|ذهاب فقط');q.rt=has(s,'round ?trip|return|both ways|and back|ذهاب وعوده|ذهاب و عوده');q.bag=has(s,'(?:with )?(?:a )?(?:bags?|luggage|baggage)|'+AP+'(?:حقيبه|شنطه|امتعه)');
 for(const c in ASKC)if(has(s,ASKC[c]))q.al=c;
 const my=has(s,'my|mine|حجزي|حجوزاتي|رحلتي|رحلاتي|فندقي');
 q.k=has(s,'cancel|refund|الغي|الغاء|اللغي|استرداد|استرجاع')&&!q.free?'cancel'
  :my&&has(s,'bookings?|trips?|reservations?|flights?|hotels?|next|حجزي|حجوزاتي|رحلتي|رحلاتي|فندقي')&&!has(s,'plan|خطط')?'trips'
  :has(s,'next trip|booking code|رحله قادمه')?'trips'
  :has(s,'human|agent|(?:a|real) person|someone|call you|call us|phone number|contact|whatsapp|support|customer service|complaint|'+AP+'(?:موظف|دعم|واتساب|شكوي)|اتصل|تواصل|خدمه العملاء')?'human'
  :has(s,'visas?|'+AP+'(?:تاشيره|تاشيرات|فيزا)')?'visa':has(s,'cruises?|sail(?:ing)?|'+AP+'(?:كروز|بحريه|سفينه)')?'cruise':has(s,'packages?|'+AP+'(?:باقه|باقات)')?'packs'
  :has(s,'offers?|deals?|promo(?: codes?)?|codes?|discounts?|coupons?|'+AP+'(?:عرض|عروض|خصم|خصومات|كوبون|كود)')?'offers'
  :has(s,'pay|payment|instal?lments?|tamara|mada|apple pay|'+AP+'(?:تقسيط|دفع|تمارا|مدي)|ادفع')?'pay':has(s,'tax(?:es)?|vat|fees|'+AP+'(?:ضريبه|رسوم)')?'tax'
  :has(s,'plan|itinerary|holiday|vacation|getaway|honeymoon|umrah|trip|'+AP+'(?:خطط|برنامج|اجازه|عمره|سفره|شهر عسل)|خطط لي|رتب لي')&&!has(s,'flights?|fly|hotels?|طيران|فندق|فنادق')?'plan'
  :has(s,'flights?|fly|flying|plane|tickets?|airlines?|'+AP+'(?:طيران|طياره|رحله|رحلات|تذكره|تذاكر)|اطير')||q.al||q.ns||q.one?'flight'
  :has(s,'hotels?|stays?|rooms?|resorts?|accommodation|somewhere to stay|'+AP+'(?:فندق|فنادق|منتجع|سكن|اقامه|غرفه|غرف)')?'hotel':has(s,'wishlist|saved|'+AP+'(?:مفضله|محفوظه)')?'saved':'';
 if(!q.k&&has(s,'hi|hello|hey|salam|marhaban|good (?:morning|evening)|السلام عليكم|سلام|مرحبا|اهلا|هلا'))q.k='hi';if(!q.k&&has(s,'thanks?|thank you|great|perfect|شكرا|مشكور|يعطيك العافيه'))q.k='ty';if(!q.k&&has(s,'who are you|what can you do|help|are you (?:real|human|ai|a bot)|من انت|هل انت(?: [^ ]+)?|انت (?:روبوت|حقيقي|انسان)|وش تسوي|ماذا تفعل|مساعده'))q.k='who';
 if(q.k==='plan'&&!q.to&&has(s,'umrah|'+AP+'عمره'))q.to='makkah';return q}
return t=>{const q=askRead(t);if(q.ci)q.ci=isoD(q.ci);if(q.co)q.co=isoD(q.co);return q}})();
