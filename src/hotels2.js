/* Sample hotels so every city has at least 8 results. The names are invented and the rooms are stock crops: replace with real inventory.
   city | English | Arabic | Arabic address | score | stars | price | first photo | amenities | free cancellation */
const MOREH=`makkah|Safa Terrace Hotel|فندق شرفة الصفا|شارع أجياد|8.4|4|640|in3|walk,wifi,restaurant|1
makkah|Marwa Courtyard Suites|أجنحة فناء المروة|شارع إبراهيم الخليل|8.1|4|520|in7|walk,wifi,family|1
makkah|Ajyad Garden Stay|نُزل حديقة أجياد|حي أجياد|7.9|3|380|in5|walk,wifi|0
makkah|Kudai Heights Hotel|فندق مرتفعات كدي|حي كدي|8.0|3|340|in1|wifi,parking,family|1
makkah|Aziziyah Palm Hotel|فندق نخيل العزيزية|حي العزيزية|8.3|4|410|in4|wifi,restaurant,gym|0
madinah|Quba Palms Hotel|فندق نخيل قباء|حي قباء|8.2|4|430|in5|wifi,restaurant,parking|1
madinah|Anbariyah House|بيت العنبرية|حي العنبرية|8.0|3|360|in1|walk,wifi|0
madinah|Salam Arcade Suites|أجنحة رواق السلام|المنطقة المركزية|8.6|5|610|in7|walk,wifi,family|1
madinah|Uhud View Hotel|فندق إطلالة أحد|حي سيد الشهداء|7.8|3|290|in3|wifi,parking|1
madinah|Rawasi Central Hotel|فندق الرواسي المركزي|شارع الملك فيصل|8.3|4|480|in6|walk,wifi,restaurant|0
madinah|Aqiq Garden Hotel|فندق حديقة العقيق|حي العقيق|8.1|4|395|in4|wifi,gym,restaurant|1
jeddah|Corniche Pearl Hotel|فندق لؤلؤة الكورنيش|طريق الكورنيش|8.5|5|690|in8|pool,beach,wifi|1
jeddah|Balad Heritage House|بيت البلد التراثي|جدة التاريخية|8.8|4|560|in1|wifi,restaurant|0
jeddah|Rawdah Boulevard Suites|أجنحة جادة الروضة|حي الروضة|8.2|4|450|in3|gym,wifi,family|1
jeddah|Obhur Courtyard Stay|نُزل فناء أبحر|أبحر الجنوبية|8.0|4|510|in4|pool,beach,wifi|1
jeddah|Tahlia Square Hotel|فندق ساحة التحلية|شارع التحلية|7.9|3|350|in5|wifi,parking|0
riyadh|Olaya Skyline Suites|أجنحة أفق العليا|حي العليا|8.4|4|580|in6|gym,wifi,family|1
riyadh|Diriyah Clay House|البيت الطيني بالدرعية|حي الدرعية|8.7|4|760|in1|wifi,restaurant,parking|1
riyadh|Malqa Garden Hotel|فندق حديقة الملقا|حي الملقا|8.1|4|430|in3|pool,gym,wifi|0
riyadh|Hittin Avenue Hotel|فندق جادة حطين|حي حطين|8.3|5|620|in7|pool,spa,wifi|1
dubai|Creek Lantern Hotel|فندق فانوس الخور|ديرة، خور دبي|8.2|4|420|in5|wifi,restaurant|1
dubai|Marina Sail Suites|أجنحة شراع المارينا|دبي مارينا|8.6|5|780|in2|pool,gym,wifi|1
dubai|Jumeirah Dunes Hotel|فندق كثبان جميرا|شارع شاطئ جميرا|8.5|5|910|in8|pool,beach,spa,wifi|1
dubai|Bay Loft Hotel|فندق لوفت الخليج|الخليج التجاري|8.3|4|540|in6|pool,gym,wifi|0
dubai|Seef Courtyard Stay|نُزل فناء السيف|السيف، بر دبي|8.1|4|390|in1|wifi,restaurant|1
dubai|Barsha Park Hotel|فندق حديقة البرشاء|البرشاء 1|7.9|3|310|in3|wifi,parking,family|0
doha|Souq Lantern House|بيت فانوس السوق|سوق واقف|8.9|5|820|in1|spa,wifi,restaurant|1
doha|Pearl Harbour Suites|أجنحة مرسى اللؤلؤة|جزيرة اللؤلؤة|8.6|5|940|in8|pool,beach,wifi|1
doha|Corniche Dhow Hotel|فندق محمل الكورنيش|شارع الكورنيش|8.3|4|610|in4|pool,gym,wifi|0
doha|Msheireb Court Hotel|فندق ساحة مشيرب|مشيرب قلب الدوحة|8.5|4|680|in6|gym,wifi,restaurant|1
doha|Lusail Bay Stay|نُزل خليج لوسيل|لوسيل|8.2|4|560|in5|pool,wifi,family|1
doha|Sadd Garden Hotel|فندق حديقة السد|حي السد|7.8|3|340|in3|wifi,parking|0
cairo|Nile Lantern Hotel|فندق فانوس النيل|جاردن سيتي|8.6|5|540|in6|pool,spa,wifi|1
cairo|Zamalek Island House|بيت جزيرة الزمالك|الزمالك|8.7|4|460|in1|wifi,restaurant|1
cairo|Pyramid Road Suites|أجنحة طريق الأهرام|شارع الهرم|8.1|4|330|in3|pool,wifi,family|0
cairo|Maadi Garden Stay|نُزل حديقة المعادي|المعادي|8.2|3|270|in5|wifi,parking|1
cairo|Khan Courtyard Hotel|فندق فناء الخان|حي الحسين|8.0|3|240|in7|walk,wifi|0
cairo|Heliopolis Avenue Hotel|فندق جادة هليوبوليس|مصر الجديدة|8.3|4|380|in4|gym,wifi,restaurant|1
cairo|Giza Palm Hotel|فندق نخيل الجيزة|الجيزة|7.9|4|310|in8|pool,wifi|1
manama|Pearl Diver Hotel|فندق غواص اللؤلؤ|المنامة|8.4|4|480|in4|pool,gym,wifi|1
manama|Juffair Bay Suites|أجنحة خليج الجفير|الجفير|8.2|4|390|in3|pool,wifi,family|0
manama|Adliya Art House|بيت العدلية للفنون|العدلية|8.6|4|450|in1|wifi,restaurant|1
manama|Seef Avenue Hotel|فندق جادة السيف|ضاحية السيف|8.3|5|620|in6|pool,spa,gym,wifi|1
manama|Amwaj Shore Stay|نُزل شاطئ أمواج|جزر أمواج|8.5|5|740|in5|pool,beach,wifi|1
manama|Bab Courtyard Hotel|فندق فناء الباب|باب البحرين|8.0|3|280|in7|walk,wifi|0
manama|Muharraq Heritage House|بيت المحرق التراثي|المحرق|8.7|4|430|in2|wifi,restaurant|1`;
const CEN={cairo:[30.052,31.235],manama:[26.232,50.56],doha:[25.322,51.53],dubai:[25.2,55.25]},IN9=['in1','in3','in4','in5','in6','in7'];
MOREH.split('\n').forEach((l,i)=>{const[c,en,ar,ad,sc,st,b,im,am,fr]=l.split('|'),r=HOTELS.filter(h=>h.city===c),id='x'+i,k=r.length,P=r.map(h=>POS[h.id]).filter(Boolean),
 q=CEN[c]||[P.reduce((t,p)=>t+p[0],0)/P.length,P.reduce((t,p)=>t+p[1],0)/P.length],a=k*2.4,s=c==='makkah'||c==='madinah'?.0042:c==='dubai'||c==='jeddah'?.03:.018;
 HOTELS.push({id,city:c,en,ar,stars:+st,score:+sc,base:+b,was:Math.round(b*(1.1+(i%5)*.03)),free:+fr,bf:i%2,am:am.split(','),imgs:[im,...IN9.filter(x=>x!==im).slice(i%4,i%4+2)],map:[30+i*13%45,30+i*17%40],x:1});POS[id]=[q[0]+Math.sin(a)*s*(1+k*.12),q[1]+Math.cos(a)*s*(1+k*.12)];ADR[id]=ad;const h=HOTELS.at(-1);h.ad=ad;h.aen=h.aar=`<bdi lang="ar" dir="rtl">${ad}</bdi>`});
HOTELS.forEach(h=>h.meals=['ro','bb','hb']);
