// v0.3 sample data: prices, scores, schedules, codes and bookings are placeholders.
HOTELS.forEach(h=>{if(['voco','rosh'].includes(h.id))h.stars=4;if(h.id==='hyatt'||h.id==='millennium')h.meals=['ro','bb','hb'];else h.meals=h.bf?['ro','bb','hb']:['ro','bb']});
const POS={conradmak:[21.4193,39.8221],swissotel:[21.4186,39.8262],hyatt:[21.4213,39.8205],intercon:[24.4712,39.6086],millennium:[24.4698,39.6142],shangri:[21.6229,39.1082],hiltonjed:[21.6046,39.1088],rixos:[21.752,39.082],voco:[24.6668,46.6925],narcissus:[24.694,46.683],sofitel:[24.7052,46.6544],rosh:[24.716,46.671],atlantis:[25.1304,55.1171],conraddxb:[25.2262,55.2834],raffles:[25.3901,51.5318],fourseasons:[25.3244,51.5391],fairmont:[30.072,31.2277],ritzbh:[26.2345,50.527]};
AIR.BAH=['Manama','المنامة','Bahrain International','مطار البحرين الدولي'];
const APT={RUH:[24.957,46.699],JED:[21.68,39.157],MED:[24.553,39.705],DMM:[26.471,49.798],DXB:[25.253,55.365],DOH:[25.273,51.608],CAI:[30.122,31.406],IST:[41.26,28.742],LHR:[51.47,-.454],BAH:[26.27,50.63]};
const SAU=['RUH','JED','MED','DMM'];
Object.assign(CARR,{QR:['Qatar Airways','الخطوط القطرية','#6B1238'],GF:['Gulf Air','طيران الخليج','#A07A2C'],MS:['EgyptAir','مصر للطيران','#1F3E7C'],TK:['Turkish Airlines','الخطوط التركية','#C01C2B'],BA:['British Airways','الخطوط البريطانية','#21366F']});
const HUB={EK:'DXB',QR:'DOH',GF:'BAH',MS:'CAI',TK:'IST',BA:'LHR'};
const CABIN=[['Economy','السياحية',1],['Premium economy','السياحية الممتازة',1.6],['Business','رجال الأعمال',2.8],['First','الأولى',4.4]];
const FARES3=[
 {en:'Basic',ar:'أساسية',add:0,r:['7 kg','—','no','no','no']},
 {en:'Semi-flex',ar:'شبه مرنة',add:95,r:['7 kg','23 kg','fee','no','yes']},
 {en:'Flex',ar:'مرنة',add:210,r:['10 kg','30 kg','yes','yes','yes']}];
const FROWS=[['Cabin bag','حقيبة المقصورة'],['Checked bag','حقيبة الشحن'],['Changes','التعديل'],['Refund','الاسترداد'],['Seat choice','اختيار المقعد']];
const PROMO=[
 {img:'seajed',city:'jeddah',code:'ALMJED',pc:18,en:'Live the Jeddah experience',ar:'عش تجربة جدة',den:'18% off sea-view stays',dar:'خصم 18% على الإقامات البحرية',k:'hotel'},
 {img:'conradmak',city:'makkah',code:'UMRAH13',pc:13,en:'Umrah stays near the Haram',ar:'إقامات العمرة قرب الحرم',den:'13% off, two nights or more',dar:'خصم 13% عند الإقامة ليلتين أو أكثر',k:'hotel'},
 {img:'atlantis',city:'dubai',code:'FLYDXB',pc:10,en:'Riyadh to Dubai, both ways',ar:'الرياض إلى دبي ذهابًا وعودة',den:'10% off return flights',dar:'خصم 10% على رحلات الذهاب والعودة',k:'flight'},
 {img:'ritzbh',city:'manama',code:'BAHRAIN12',pc:12,en:'Bahrain beach weekend',ar:'عطلة شاطئية في البحرين',den:'12% off with free cancellation',dar:'خصم 12% مع إلغاء مجاني',k:'hotel'},
 {img:'doha',city:'doha',code:'DOHA15',pc:15,en:'Doha family package',ar:'باقة الدوحة العائلية',den:'15% off packages of 3 nights',dar:'خصم 15% على باقات 3 ليالٍ',k:'package'}];
const TERMS=[['The discount applies once you enter the code at payment.','يُطبّق الخصم عند إدخال الرمز في صفحة الدفع.'],['One use per customer, for signed-in accounts.','مرة واحدة لكل عميل، للحسابات المسجلة.'],['The most you can save is SAR 1,000 per booking.','الحد الأقصى للخصم 1000 ريال لكل حجز.'],['Taxes and add-ons are not discounted.','لا يشمل الخصم الضرائب والإضافات.'],['It can’t be combined with another code.','لا يمكن دمجه مع رمز آخر.']];
const PACKS=[
 {id:'p1',city:'dubai',h:'atlantis',n:4,p:3890,en:'Dubai with the kids',ar:'دبي مع الأطفال'},
 {id:'p2',city:'makkah',h:'swissotel',n:3,p:2450,en:'Umrah with parents',ar:'عمرة مع الوالدين'},
 {id:'p3',city:'doha',h:'fourseasons',n:3,p:2990,en:'Doha long weekend',ar:'عطلة طويلة في الدوحة'},
 {id:'p4',city:'cairo',h:'fairmont',n:5,p:2780,en:'Cairo and the Nile',ar:'القاهرة والنيل'},
 {id:'p5',city:'manama',h:'ritzbh',n:2,p:1690,en:'Bahrain by the beach',ar:'البحرين على الشاطئ'},
 {id:'p6',city:'jeddah',h:'shangri',n:3,p:2340,en:'Jeddah Corniche break',ar:'استراحة كورنيش جدة'}];
const DAYS3=[['Arrive and settle in','الوصول والاستقرار','Airport pickup, check-in and a free evening.','استقبال من المطار وتسجيل الوصول وأمسية حرة.'],['See the city','جولة في المدينة','Half-day tour with a guide, lunch included.','جولة نصف يوم مع مرشد تشمل الغداء.'],['Your own day','يوم حر','Breakfast, then the day is yours.','إفطار ثم اليوم لك.'],['Head home','العودة','Late checkout and airport drop-off.','مغادرة متأخرة وتوصيل إلى المطار.']];
const NATS=[['Saudi','سعودي'],['Emirati','إماراتي'],['Kuwaiti','كويتي'],['Bahraini','بحريني'],['Qatari','قطري'],['Omani','عماني'],['Egyptian','مصري'],['Jordanian','أردني'],['Pakistani','باكستاني'],['Indian','هندي'],['British','بريطاني'],['Turkish','تركي']];
const LEGAL={about:['About Tjwaal','عن تجوال',['Tjwaal is a Saudi travel platform for hotels, flights, packages, cruises and visas. It is licensed by the Ministry of Tourism under number 73103243.','تجوال منصة سفر سعودية للفنادق والطيران والباقات والرحلات البحرية والتأشيرات، مرخّصة من وزارة السياحة برقم 73103243.'],'https://tjwaal.com/en/about'],terms:['Terms and conditions','الشروط والأحكام',['The full terms are on the Tjwaal website. This prototype links to them so there is only one version to keep up to date.','الشروط الكاملة موجودة في موقع تجوال. يرتبط هذا النموذج بها حتى تبقى نسخة واحدة محدثة.'],'https://tjwaal.com/en/terms'],privacy:['Privacy policy','سياسة الخصوصية',['The full privacy policy is on the Tjwaal website. This prototype keeps everything you type on this phone only.','سياسة الخصوصية الكاملة موجودة في موقع تجوال. يحفظ هذا النموذج ما تكتبه على هذا الهاتف فقط.'],'https://tjwaal.com/en/privacy']};

const ADR={"conradmak": "مشروع جبل عمر، مقابل باب الملك فهد", "swissotel": "أبراج البيت، شارع أجياد", "hyatt": "جبل عمر، شارع إبراهيم الخليل", "intercon": "حي بضاعة، المنطقة المركزية", "millennium": "المنطقة المركزية", "shangri": "برج أصيلة، طريق الكورنيش، حي الشاطئ", "hiltonjed": "طريق الكورنيش، حي الشاطئ", "rixos": "شارع عبدالله الفيصل، أبحر الشمالية", "voco": "طريق الملك فهد، حي النموذجية", "narcissus": "شارع العليا مع شارع التحلية", "sofitel": "6218 طريق العروبة", "rosh": "شارع العليا، حي العليا", "atlantis": "طريق الهلال، نخلة جميرا", "conraddxb": "شارع الشيخ زايد", "raffles": "أبراج كتارا، لوسيل", "fourseasons": "الكورنيش، الخليج الغربي", "fairmont": "كورنيش النيل، بولاق", "ritzbh": "ضاحية السيف"};HOTELS.forEach(h=>{h.ad=ADR[h.id];h.aen=h.aar=`<bdi lang="ar" dir="rtl">${h.ad}</bdi>`});
