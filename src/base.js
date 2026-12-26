const CITIES={
 makkah:{en:'Makkah',ar:'مكة المكرمة',cen:'Saudi Arabia',car:'السعودية',img:'makkah',tags:['umrah'],nen:'Stay within walking distance of the Haram',nar:'إقامة على مسافة مشي من الحرم'},
 madinah:{en:'Madinah',ar:'المدينة المنورة',cen:'Saudi Arabia',car:'السعودية',img:'madinah',tags:['umrah'],nen:'Quiet stays near the Prophet’s Mosque',nar:'إقامة هادئة قرب المسجد النبوي'},
 jeddah:{en:'Jeddah',ar:'جدة',cen:'Saudi Arabia',car:'السعودية',img:'hiltonjed',tags:['sea','city'],nen:'Corniche mornings, Obhur weekends',nar:'صباحات الكورنيش وعطلات أبحر'},
 riyadh:{en:'Riyadh',ar:'الرياض',cen:'Saudi Arabia',car:'السعودية',img:'voco',tags:['city'],nen:'Business weeks and season nights',nar:'أيام العمل وليالي الموسم'},
 dubai:{en:'Dubai',ar:'دبي',cen:'United Arab Emirates',car:'الإمارات',img:'atlantis',tags:['sea','city'],nen:'Palm beaches and Downtown towers',nar:'شواطئ النخلة وأبراج وسط المدينة'},
 doha:{en:'Doha',ar:'الدوحة',cen:'Qatar',car:'قطر',img:'raffles',tags:['sea','city'],nen:'Lusail marina and the old souq',nar:'مرسى لوسيل والسوق القديم'},
 cairo:{en:'Cairo',ar:'القاهرة',cen:'Egypt',car:'مصر',img:'fairmont',tags:['city'],nen:'Nile views at the end of the day',nar:'إطلالات النيل آخر النهار'},
 manama:{en:'Manama',ar:'المنامة',cen:'Bahrain',car:'البحرين',img:'ritzbh',tags:['sea'],nen:'A short drive over the causeway',nar:'رحلة قصيرة عبر الجسر'}
};
// Prices, scores and savings are sample data for the prototype.
const mkH=(id,city,en,ar,aen,aar,stars,score,base,was,free,bf,img,extra,am,map)=>({id,city,en,ar,aen,aar,stars,score,base,was,free,bf,imgs:[img,...extra],am,map});
const HOTELS=[
 mkH('conradmak','makkah','Conrad Jabal Omar Makkah','كونراد جبل عمر مكة المكرمة','5 min walk to the Haram','5 دقائق مشيًا إلى الحرم',5,9.0,1290,1480,1,1,'conradmak',['roommak','makkah'],['walk','wifi','restaurant','family'],[62,38]),
 mkH('swissotel','makkah','Swissôtel Al Maqam Makkah','سويس أوتيل المقام مكة','Beside the Haram courtyard','بجوار ساحة الحرم',5,8.8,1120,1310,1,0,'makkah',['roommak'],['walk','wifi','restaurant','gym'],[45,56]),
 mkH('hyatt','makkah','Jabal Omar Hyatt Regency','جبل عمر حياة ريجنسي مكة','7 min walk to the Haram','7 دقائق مشيًا إلى الحرم',5,8.6,940,1075,0,1,'hyatt',['roommak'],['walk','wifi','restaurant','parking'],[70,66]),
 mkH('intercon','madinah','InterContinental Dar Al Iman','إنتركونتيننتال دار الإيمان','Near the Prophet’s Mosque','قرب المسجد النبوي',5,9.1,860,990,1,1,'madinah',['millennium'],['walk','wifi','restaurant','family'],[52,40]),
 mkH('millennium','madinah','Millennium Taiba Hotel','فندق ميلينيوم طيبة','Mosque-view rooms','غرف مطلة على المسجد',5,8.5,690,780,1,0,'millennium',['madinah'],['walk','wifi','restaurant'],[38,62]),
 mkH('shangri','jeddah','Shangri-La Jeddah','شانغريلا جدة','Corniche Road','طريق الكورنيش',5,9.2,1561,1790,1,1,'shangri',['seajed','roomjed'],['pool','spa','gym','wifi','restaurant'],[34,34]),
 mkH('hiltonjed','jeddah','Jeddah Hilton','هيلتون جدة','North Corniche','الكورنيش الشمالي',5,8.7,780,905,1,0,'hiltonjed',['roomjed'],['pool','beach','gym','wifi','restaurant'],[50,60]),
 mkH('rixos','jeddah','Rixos Obhur Jeddah','ريكسوس أبحر جدة','Obhur, on the lagoon','أبحر، على البحيرة',5,9.0,2140,2450,0,1,'rixos',['seajed'],['pool','beach','spa','family','wifi'],[66,28]),
 mkH('voco','riyadh','voco Riyadh by IHG','فوكو الرياض من IHG','King Fahd Road','طريق الملك فهد',5,8.6,640,745,1,1,'voco',['roomriy'],['pool','gym','wifi','restaurant'],[42,36]),
 mkH('narcissus','riyadh','Narcissus The Royal Hotel','فندق نارسس ذا رويال','Al Olaya','حي العليا',5,8.9,980,1125,1,0,'narcissus',['roomriy'],['pool','spa','wifi','restaurant'],[60,58]),
 mkH('sofitel','riyadh','Sofitel Riyadh Hotel','فندق سوفيتيل الرياض','Ar Rahmaniyah','حي الرحمانية',5,9.3,1340,1520,1,1,'sofitel',['roomriy'],['pool','spa','gym','wifi','restaurant'],[28,66]),
 mkH('rosh','riyadh','Rosh Olaya Hotel','فندق روش العليا','Al Olaya','حي العليا',5,8.2,520,610,0,1,'rosh',['roomriy'],['pool','gym','wifi'],[72,42]),
 mkH('atlantis','dubai','Atlantis, The Palm','أتلانتس النخلة','Palm Jumeirah','نخلة جميرا',5,9.0,1890,2160,1,1,'atlantis',['roomdxb'],['pool','beach','spa','family','wifi'],[26,40]),
 mkH('conraddxb','dubai','Conrad Dubai','كونراد دبي','Sheikh Zayed Road','شارع الشيخ زايد',5,8.8,870,995,1,0,'conraddxb',['roomdxb'],['pool','spa','gym','wifi'],[58,60]),
 mkH('raffles','doha','Raffles Doha','رافلز الدوحة','Lusail Marina','مرسى لوسيل',5,9.4,2280,2590,1,1,'raffles',['doha'],['pool','spa','beach','wifi','restaurant'],[40,30]),
 mkH('fourseasons','doha','Four Seasons Hotel Doha','فور سيزونز الدوحة','West Bay','الخليج الغربي',5,9.2,1470,1660,1,0,'fourseasons',['doha'],['pool','beach','spa','wifi','restaurant'],[62,58]),
 mkH('fairmont','cairo','Fairmont Nile City','فيرمونت نايل سيتي','On the Nile Corniche','على كورنيش النيل',5,8.9,720,830,1,1,'fairmont',['roomdxb'],['pool','spa','gym','wifi','restaurant'],[50,46]),
 mkH('ritzbh','manama','The Ritz-Carlton, Bahrain','الريتز كارلتون البحرين','Seef, private beach','السيف، شاطئ خاص',5,9.1,1180,1350,1,1,'ritzbh',['seajed'],['pool','beach','spa','family','wifi'],[48,48])
];
const AM={pool:['swimming-pool','Pool','مسبح'],spa:['flower-lotus','Spa','سبا'],gym:['barbell','Gym','نادي رياضي'],wifi:['wifi-high','Free Wi-Fi','واي فاي مجاني'],restaurant:['fork-knife','Restaurant','مطعم'],family:['baby','Family rooms','غرف عائلية'],beach:['umbrella','Beach','شاطئ'],walk:['person-simple-walk','Walkable','قريب مشيًا'],parking:['car','Parking','مواقف']};
const AIR={RUH:['Riyadh','الرياض','King Khalid International','مطار الملك خالد الدولي'],JED:['Jeddah','جدة','King Abdulaziz International','مطار الملك عبدالعزيز الدولي'],MED:['Madinah','المدينة المنورة','Prince Mohammad bin Abdulaziz','مطار الأمير محمد بن عبدالعزيز'],DMM:['Dammam','الدمام','King Fahd International','مطار الملك فهد الدولي'],DXB:['Dubai','دبي','Dubai International','مطار دبي الدولي'],DOH:['Doha','الدوحة','Hamad International','مطار حمد الدولي'],CAI:['Cairo','القاهرة','Cairo International','مطار القاهرة الدولي'],IST:['Istanbul','إسطنبول','Istanbul Airport','مطار إسطنبول'],LHR:['London','لندن','Heathrow','مطار هيثرو']};
const CARR={SV:['Saudia','السعودية','#1D6B45'],XY:['flynas','طيران ناس','#0E8F83'],F3:['flyadeal','طيران أديل','#5B2A86'],RX:['Riyadh Air','طيران الرياض','#43328F'],EK:['Emirates','طيران الإمارات','#B3202C']};
const FL=[['F3','05:20',115,369,0],['XY','07:05',115,389,0],['SV','08:30',110,465,1],['F3','10:45',115,412,0],['RX','12:15',110,498,1],['SV','14:00',110,479,1],['XY','16:55',115,402,0],['F3','19:35',115,436,0],['SV','22:10',110,451,1]];
const SERV={
 cars:{ic:'car',en:'Cars',ar:'السيارات',ten:'Rent a car',tar:'استأجر سيارة',sen:'Pick up at the airport or have it delivered to your hotel.',sar:'استلم من المطار أو نوصلها إلى فندقك.',cta:['Request this car','اطلب هذه السيارة'],
  items:[['Compact','صغيرة','4 seats, automatic','4 مقاعد، أوتوماتيك',129,'/day','/يوم'],['Family SUV','عائلية SUV','7 seats, unlimited km','7 مقاعد، كيلومترات مفتوحة',279,'/day','/يوم'],['Luxury sedan','سيدان فاخرة','5 seats, driver optional','5 مقاعد، سائق اختياري',520,'/day','/يوم']]},
 cruise:{ic:'boat',en:'Cruises',ar:'الرحلات البحرية',ten:'Cruises',tar:'رحلات بحرية',sen:'All-inclusive sailings from Jeddah and Dubai.',sar:'رحلات شاملة من جدة ودبي.',cta:['Request a cabin','اطلب مقصورة'],
  items:[['Red Sea, 3 nights','البحر الأحمر، 3 ليالٍ','From Jeddah, returns Sunday','من جدة، العودة الأحد',1890,'/person','/للشخص'],['Red Sea and Egypt, 5 nights','البحر الأحمر ومصر، 5 ليالٍ','Jeddah to Sharm El Sheikh','من جدة إلى شرم الشيخ',3150,'/person','/للشخص'],['Arabian Gulf, 7 nights','الخليج العربي، 7 ليالٍ','Dubai, Doha and Bahrain','دبي والدوحة والبحرين',3990,'/person','/للشخص']]},
 visa:{ic:'identification-card',en:'Visas',ar:'التأشيرات',ten:'Visa services',tar:'خدمات التأشيرات',sen:'We check your documents and book the appointment.',sar:'نراجع مستنداتك ونحجز الموعد.',cta:['Start application','ابدأ الطلب'],
  items:[['Schengen','شنغن','About 15 working days','حوالي 15 يوم عمل',620,'',''],['United Kingdom','المملكة المتحدة','About 20 working days','حوالي 20 يوم عمل',880,'',''],['United States','الولايات المتحدة','Interview required','تتطلب مقابلة',950,'','']]},
 plan:{ic:'suitcase-rolling',en:'Plan a trip',ar:'صمّم رحلتك',ten:'Plan a trip',tar:'صمّم رحلتك',sen:'Pick a style. A Tjwaal advisor builds the itinerary with you.',sar:'اختر الأسلوب، ومستشار تجوال يبني معك البرنامج.',cta:['Ask an advisor','تحدث مع مستشار'],
  items:[['Family week','أسبوع عائلي','Hotel, flights and transfers','فندق وطيران وتنقلات',2900,'/person','/للشخص'],['Honeymoon','شهر عسل','Private stays and experiences','إقامات خاصة وتجارب',5400,'/person','/للشخص'],['Umrah with parents','عمرة مع الوالدين','Close hotel, wheelchair support','فندق قريب وخدمة كراسي متحركة',1750,'/person','/للشخص']]}
};
const OFFERS=[
 {k:'hotel',city:'makkah',img:'conradmak',en:'Umrah stays near the Haram',ar:'إقامات العمرة قرب الحرم',pen:'Up to 13% off',par:'خصم يصل إلى 13%',den:'Stay 2 nights or more',dar:'عند الإقامة ليلتين أو أكثر'},
 {k:'hotel',city:'jeddah',img:'seajed',en:'A sea-view weekend in Jeddah',ar:'عطلة بإطلالة بحرية في جدة',pen:'Up to 14% off',par:'خصم يصل إلى 14%',den:'Thursday to Saturday',dar:'من الخميس إلى السبت'},
 {k:'hotel',city:'manama',img:'ritzbh',en:'Bahrain beach break',ar:'استراحة شاطئية في البحرين',pen:'Up to 12% off',par:'خصم يصل إلى 12%',den:'Free cancellation included',dar:'مع إلغاء مجاني'},
 {k:'flight',city:'dubai',img:'atlantis',en:'Riyadh to Dubai, both ways',ar:'الرياض إلى دبي ذهابًا وعودة',pen:'Morning flights',par:'رحلات صباحية',den:'Prices for your dates in search',dar:'الأسعار حسب تواريخك في البحث'},
 {k:'hotel',city:'doha',img:'doha',en:'Doha skyline nights',ar:'ليالي أفق الدوحة',pen:'Up to 11% off',par:'خصم يصل إلى 11%',den:'Late checkout until 3 pm',dar:'مغادرة متأخرة حتى 3 مساءً'}
];
const FAQ=[['Do prices include taxes and fees?','هل تشمل الأسعار الضرائب والرسوم؟','Yes. The total you see on every hotel is the total you pay.','نعم. المجموع الظاهر لكل فندق هو ما ستدفعه.'],['Do I need a promo code?','هل أحتاج إلى كود خصم؟','No. Lower prices show up directly in search.','لا. الأسعار المخفضة تظهر مباشرة في البحث.'],['Can I cancel or change a booking?','هل يمكنني إلغاء الحجز أو تعديله؟','It depends on the rate you pick. The cancellation date is shown before you pay.','يعتمد على السعر الذي تختاره. يظهر موعد الإلغاء قبل الدفع.'],['Can I pay in instalments?','هل يمكنني الدفع بالتقسيط؟','Yes, with Tamara when it is available for your booking.','نعم، عبر تمارا عند توفرها لحجزك.']];
