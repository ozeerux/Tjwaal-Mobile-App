/* More hotels for each city. Names, districts and photos follow Tjwaal's own city pages (photos load from Tjwaal's image server);
   prices, ratings, facilities and terms are sample data. id|English|Arabic|district|district in Arabic|stars|lat,lng|facilities|photo */
const MORE={riyadh:`vivienda|Vivienda Hotel Villas|فيفيندا هوتل فيلاز|Diplomatic Quarter|الحي الدبلوماسي|5|24.684,46.622|pool,family,wifi,parking|e/0/2/4026017/006801352476c162edea7b988280028f48aec4aa.jpg
babsamhan|Bab Samhan, Diriyah|باب سمحان، الدرعية|Diriyah|الدرعية|5|24.734,46.575|pool,spa,wifi,restaurant|a/4/4/4179699/004e3639482461f64707ed6e7f37b10a2e2b6809.jpg
stregisruh|The St. Regis Riyadh|ذا سانت ريجيس الرياض|Al Hada|الهدا|5|24.667,46.632|pool,spa,gym,restaurant|6/4/b/851738/01e98e453b0cd0dd76287590a6c6f993b56b80c7.jpg
wriyadh|W Riyadh, KAFD|فندق دبليو الرياض، كافد|King Abdullah Financial District|مركز الملك عبدالله المالي|5|24.763,46.640|pool,spa,gym,restaurant|5/a/4/4025989/00555daf347e246cffc7f77687c73a542878d4c9.jpg
narspa|Narcissus Hotel & Spa|فندق وسبا نارسس|Al Olaya|حي العليا|5|24.701,46.678|pool,spa,wifi,restaurant|7/e/7/851422/02ee7e49e960dd3f7c3cf997ef67ea19dd5e0091.jpg
ritzruh|The Ritz-Carlton, Riyadh|ريتز كارلتون الرياض|Al Hada|الهدا|5|24.666,46.629|pool,spa,gym,family|6/0/3/851737/0004003b2090d783d2c41e6b80ba0b7ec70a490b.jpg
fraserruh|Fraser Suites Riyadh|أجنحة فريزر الرياض|Al Olaya|حي العليا|4|24.690,46.686|pool,family,gym,wifi|c/6/a/851216/0278e1171842688839351d7977af3d99ba88d034.jpg
fairmontruh|Fairmont Riyadh|فيرمونت الرياض|Qurtubah|قرطبة|5|24.810,46.725|pool,spa,gym,restaurant|c/b/6/851201/0d6f7551a0798790c0acd48c2444ddfd1c32a80e.jpg
jareed|Jareed Hotel Riyadh|فندق جريد الرياض|Hittin|حطين|5|24.763,46.603|pool,gym,wifi,parking|c/d/b/851294/005e52218f5a4d5b348bd053b5ecf3211adbaf4e.jpg
cprdc|Crowne Plaza Riyadh RDC|كراون بلازا الرياض آر دي سي|Digital City|المدينة الرقمية|5|24.741,46.640|pool,gym,restaurant,parking|b/a/9/851096/00a0990a48edd608b9ce1cb33be7bc17a351089d.jpg
fsruh|Four Seasons Hotel Riyadh|فورسيزونز الرياض|Kingdom Centre, Al Olaya|مركز المملكة، العليا|5|24.711,46.674|pool,spa,gym,restaurant|8/d/a/851215/36442338390692c3cccea06da8ea7bc2435dd4c0.jpg
hiltonruh|Hilton Riyadh Hotel & Residences|هيلتون الرياض|Granada|غرناطة|5|24.790,46.738|pool,spa,family,gym|3/3/1/851260/0739f94e2649c8efcddd390dc37fdb9f5c696425.jpg`,
dubai:`banyan|Banyan Tree Dubai|بانيان تري دبي|Bluewaters Island|جزيرة بلوواترز|5|25.079,55.121|pool,beach,spa,family|6/c/5/1035909/1a8cadc0204d80bea48c6433c25f0c58c266217c.jpg
bvlgari|Bvlgari Resort Dubai|منتجع بولغري دبي|Jumeirah Bay Island|جزيرة خليج جميرا|5|25.214,55.237|pool,beach,spa,restaurant|0/1/7/3992728/07a06555b8769dedcc97557d6a45d227fc55e3e7.jpg
grosvenor|Grosvenor House Dubai|جروفنر هاوس دبي|Dubai Marina|مرسى دبي|5|25.086,55.144|pool,spa,gym,restaurant|f/c/2/1036358/1084d6eb926c52c309932ac1933eaed5596d9c55.jpg
kempcentral|Kempinski Central Avenue|كمبينسكي سنترال أفينيو|Downtown Dubai|وسط مدينة دبي|5|25.196,55.281|pool,spa,gym,family|0/0/1/1036510/016f80df664b6acf70c4ef09935f8ffbcc164dbe.jpg
darmasyaf|Jumeirah Dar Al Masyaf|جميرا دار المصيف|Madinat Jumeirah|مدينة جميرا|5|25.132,55.184|pool,beach,spa,family|8/a/7/1036491/03ad342158cdb4799bb917fcd9a16e76ed26d6dd.jpg
addressbeach|Address Beach Resort|العنوان بيتش ريزورت|Jumeirah Beach Residence|جميرا بيتش ريزيدنس|5|25.081,55.134|pool,beach,spa,gym|5/7/2/1035710/0324c05e6b634b0cb6c232fb3c5a82bae0c91ae4.jpg
fsdubai|Four Seasons Jumeirah Beach|فورسيزونز شاطئ جميرا|Jumeirah coast|ساحل جميرا|5|25.202,55.240|pool,beach,spa,restaurant|9/b/a/1036291/168ec4474a79e2b30ddb4b7a7d29c657a8cb6566.jpg
oopalm|One&Only The Palm|وان آند أونلي ذا بالم|Palm Jumeirah|نخلة جميرا|5|25.108,55.110|pool,beach,spa,restaurant|3/1/8/1036748/038ca4f677f4271613ed83f9b037aadc57a96338.jpg
kempblvd|Kempinski The Boulevard|كمبينسكي ذا بوليفارد|Downtown Dubai|وسط مدينة دبي|5|25.191,55.277|pool,spa,gym,wifi|e/4/a/1036513/016ee0159adeeaee8009af0015ebb93fa16b215e.jpg
royalmeridien|Le Royal Méridien Beach Resort|لو رويال مريديان بيتش|Jumeirah Beach Residence|جميرا بيتش ريزيدنس|5|25.084,55.140|pool,beach,family,gym|a/9/1/1036556/06b913486b7491a31c13a3b66e36196aa5f6e850.jpg
burjalarab|Jumeirah Burj Al Arab|جميرا برج العرب|Umm Suqeim|أم سقيم|5|25.141,55.185|pool,beach,spa,restaurant|b/8/8/1035968/02a538577615dae1ca792c6f0298e140001d512c.jpg
kemppalm|Kempinski Palm Jumeirah|كمبينسكي نخلة جميرا|Palm Jumeirah|نخلة جميرا|5|25.113,55.108|pool,beach,family,spa|7/8/d/1036511/051ae95785424a1d37b74f5143e64a7f726e11e0.jpg
grandcosmo|Grand Cosmopolitan Hotel|فندق جراند كوزموبوليتان|Al Barsha|البرشاء|4|25.115,55.196|pool,gym,wifi,parking|f/5/a/1036327/0546a082eb65576dcdaf17ba86d958cefb362db2.jpg`,
jeddah:`rafflesjed|Raffles Jeddah|رافلز جدة|Al Shati|حي الشاطئ|5|21.602,39.108|pool,spa,gym,restaurant|9/8/0/3407648/0e87188c8033199844be6687a9af8d2d605dd4c8.jpg
shirvan|Shirvan Hotel City Yard|فندق شيرفان سيتي يارد|Al Rawdah|حي الروضة|4|21.566,39.156|pool,gym,wifi,parking|6/4/1/849603/0d55cb6a28bb8b96faf27981f3f99f779b9bed64.jpg
assila|Assila Hotel Jeddah|فندق أصيلة جدة|Tahlia Street|شارع التحلية|5|21.545,39.143|pool,spa,gym,restaurant|e/a/3/848982/0550fb07c31c5bdb25411cd7e5909af3660ff83a.jpg
waldorfjed|Waldorf Astoria Qasr Al Sharq|والدورف أستوريا قصر الشرق|Al Shati|حي الشاطئ|5|21.604,39.107|pool,spa,restaurant,wifi|0/c/2/849672/0407df5117b223271c3ac76520a66f773f6e3fde.jpg
narobhur|Narcissus Resort & Spa Obhur|منتجع وسبا نارسس أبحر|Obhur|أبحر|5|21.741,39.106|pool,beach,spa,family|6/5/7/849371/13e4dadb9448aa34a30b15e7593c0c162a57b1b0.jpg
marriottjed|Jeddah Marriott Madinah Road|ماريوت جدة طريق المدينة|Madinah Road|طريق المدينة|5|21.590,39.168|pool,gym,restaurant,parking|0/c/2/849220/19fe9e88b4b850e87e0e55d23b2868bfedf0ed09.jpg
almasar|Millennium Al Masar Hotel|ميلينيوم المسار|Al Hamra|حي الحمراء|4|21.524,39.160|gym,wifi,restaurant,parking|a/1/4/2004968/01cd98873aa6caf1de68d98fa43fec8432900b86.jpg
venuejed|The Venue Jeddah Corniche|ذا فينيو جدة كورنيش|Al Shati|حي الشاطئ|5|21.596,39.110|pool,spa,gym,wifi|2/a/8/849646/0b073522cfcba84d2fbb93de0bc0cd8823978400.jpg
editionjed|The Jeddah EDITION|ذا جدة إيديشن|Al Shati, by the marina|حي الشاطئ، قرب المارينا|5|21.630,39.106|pool,spa,gym,restaurant|1/6/8/2004996/0ee6f4c1229e16a1434a97e57e18531207a94613.jpg
rosewoodjed|Rosewood Jeddah|روزوود جدة|Al Shati|حي الشاطئ|5|21.599,39.109|pool,spa,gym,restaurant|f/c/e/849555/0cb25f9896882af2a090a007abb9b97486d234ec.jpg
radissonjed|Radisson Blu Al Salam|راديسون بلو السلام|Al Salamah|حي السلامة|5|21.589,39.151|pool,gym,wifi,restaurant|7/6/7/849502/078544cb1207be6dd6f2f2e5d29340a1f1c1af51.jpg
ritzjed|The Ritz-Carlton, Jeddah|ريتز كارلتون جدة|Al Hamra Corniche|كورنيش الحمراء|5|21.531,39.158|pool,spa,gym,family|5/c/0/849645/0001e6185ba250d58955243af4c321242b052c14.jpg`,
makkah:`ghufran|Al Ghufran Safwah Hotel|فندق الغفران الصفوة|Abraj Al Bait area|منطقة أبراج البيت|5|21.4193,39.8272|walk,wifi,restaurant,family|3/f/6/849765/02a58e28b7882c26a7e138460aaac202be5d055f.jpg
anjum|Anjum Hotel Makkah|فندق أنجم مكة|Al Shubaikah|الشبيكة|5|21.4236,39.8205|walk,wifi,restaurant,family|4/f/f/849861/01e0587e9ab8a1d5616b26bb47fe7af3afae3510.jpg
rafflesmak|Raffles Makkah Palace|رافلز قصر مكة|Abraj Al Bait|أبراج البيت|5|21.4190,39.8257|walk,spa,wifi,restaurant|8/e/2/850238/043215f019c255db683c522651c95d62ba2147dd.jpg
dartawhid|InterContinental Dar Al Tawhid|إنتركونتيننتال دار التوحيد|Ibrahim Al Khalil Street|شارع إبراهيم الخليل|5|21.4203,39.8238|walk,wifi,restaurant,family|9/9/2/850016/01e9d8284f1e3fbd2072558e8a366f59d6ef62c1.jpg
hiltonsuites|Hilton Suites Jabal Omar|أجنحة هيلتون جبل عمر|Jabal Omar|جبل عمر|5|21.4200,39.8218|walk,family,wifi,gym|a/f/f/850006/011ac1851d196479c1a753c6d64a6234d4c509c0.jpg
swissmak|Swissôtel Makkah|سويس أوتيل مكة|Abraj Al Bait|أبراج البيت|5|21.4182,39.8255|walk,wifi,restaurant,gym|e/a/9/850339/00701307bf942ec42a58c4eecd65aa5702a78afc.jpg
makkahhotel|Makkah Hotel|فندق مكة|Ibrahim Al Khalil Street|شارع إبراهيم الخليل|5|21.4196,39.8240|walk,wifi,restaurant,family|9/6/9/850084/00f8d66892f14e6c77311938ef94b1e90a9162bd.jpg
safwah1|Al Safwah Hotel Tower 1|فندق الصفوة البرج الأول|Abraj Al Bait area|منطقة أبراج البيت|4|21.4188,39.8276|walk,wifi,restaurant,family|f/3/2/4013598/080c810bb1f45debabfac821de597f29b83e0c89.jpg
clocktower|Makkah Clock Royal Tower|برج الساعة الملكي مكة|Abraj Al Bait|أبراج البيت|5|21.4185,39.8264|walk,family,gym,restaurant|1/9/5/849974/0b92992e19cb96677f75085c3cd27cba4bad8e4d.jpg
hajar|Mövenpick Hajar Tower|موفنبيك برج هاجر|Abraj Al Bait|أبراج البيت|5|21.4180,39.8270|walk,wifi,restaurant,family|9/7/c/850141/051966480410031dd8802a15c41b49a51e5ae625.jpg
marwa|Al Marwa Rayhaan by Rotana|المروة ريحان من روتانا|Abraj Al Bait|أبراج البيت|5|21.4187,39.8252|walk,wifi,restaurant,gym|d/8/d/849779/0260886ce9f455ce2f88d3c417ce22def22284e2.jpg`,
madinah:`taqwa|Dar Al Taqwa Hotel|فندق دار التقوى|Northern central area|المنطقة المركزية الشمالية|5|24.4716,39.6110|walk,wifi,restaurant,family|c/4/c/2634435/3330f27318e70554e5b8ea2815e0b77370bb6f63.jpg
shahd|Sofitel Shahd Al Madinah|سوفيتيل شهد المدينة|Northern central area|المنطقة المركزية الشمالية|5|24.4722,39.6128|walk,wifi,restaurant,gym|3/4/6/850697/0370a8e2b911c916e29f0ccc37f2c7114b6a3139.jpg
madenrawda|Maden Al Rawda|مادن الروضة|Northern central area|المنطقة المركزية الشمالية|4|24.4738,39.6104|walk,wifi,family|e/d/e/850437/03ec24431572e551c6603dd30f60aad8386f2b77.jpg
emaarroyal|Emaar Royal Hotel|فندق إعمار رويال|Northern central area|المنطقة المركزية الشمالية|5|24.4734,39.6120|walk,wifi,restaurant,family|3/1/0/850534/0066816186a996807fa8721a7fa664a002d6be60.jpg
darhijra|InterContinental Dar Al Hijra|إنتركونتيننتال دار الهجرة|Northern central area|المنطقة المركزية الشمالية|5|24.4727,39.6093|walk,wifi,restaurant|9/e/e/850573/01721839c63a7c82193b0af72f3a91ad78f4b3fc.jpg
hiltonmed|Madinah Hilton|هيلتون المدينة|Northern central area|المنطقة المركزية الشمالية|5|24.4712,39.6100|walk,wifi,restaurant,family|6/a/4/850595/1214719bc264d14103f3743154b6f7d8a97af38f.jpg
maden|Maden Hotel|فندق مادن|Northern central area|المنطقة المركزية الشمالية|5|24.4742,39.6114|walk,wifi,restaurant|e/3/9/850593/01520e961262e8096da0032935195fd1e0fdc5a0.jpg
pullmanmed|Pullman Zamzam Madina|بولمان زمزم المدينة|Southern central area|المنطقة المركزية الجنوبية|5|24.4650,39.6112|walk,wifi,restaurant,family|f/7/4/850659/059102161fa6846a5d0ced0ade8cd94640c45d75.jpg
munakareem|Al Muna Kareem Hotel|فندق المنى كريم|Northern central area|المنطقة المركزية الشمالية|4|24.4730,39.6136|walk,wifi,family|0/f/f/2678049/5ae730bb3e01d66f326e68e599e8402fe017467c.png
millairport|Millennium Madinah Airport|ميلينيوم مطار المدينة|Airport Road|طريق المطار|4|24.5440,39.7010|gym,wifi,restaurant,parking|1/f/6/850625/0c01f70b46b86f02a7a7d2c0663111ea612f8d61.jpg
aqeeq|Millennium Al Aqeeq Hotel|ميلينيوم العقيق|Northern central area|المنطقة المركزية الشمالية|5|24.4719,39.6084|walk,wifi,restaurant|e/4/d/850389/0b530d4ef60cefed68dd9d36edf8c83d9b50b0e6.jpg
elaftaiba|Elaf Taiba Hotel|فندق إيلاف طيبة|Northern central area|المنطقة المركزية الشمالية|4|24.4708,39.6078|walk,wifi,restaurant,family|e/4/8/850533/049ab06b5217580fe82e93b80baf0658278c8378.jpg
mektan|Emaar Al Mektan Hotel|فندق إعمار المكتان|Western central area|المنطقة المركزية الغربية|4|24.4680,39.6062|walk,wifi,family|c/7/a/4210198/13c72e008ba02693185ef3b8f24df8936435fc5f.jpg`,
doha:`fspearl|Four Seasons at The Pearl|فورسيزونز اللؤلؤة|The Pearl|جزيرة اللؤلؤة|5|25.374,51.552|pool,beach,spa,family|0/d/8/1879137/13d4dab9a5cb2785f785dc299695d51e6d94cfef.jpg
ned|The Ned Doha|ذا نيد الدوحة|Doha Corniche|كورنيش الدوحة|5|25.305,51.513|pool,spa,gym,restaurant|a/d/1/1879149/077fc26e414f34689f9d7d319f6363804ce78af2.jpg
wdoha|W Doha|فندق دبليو الدوحة|West Bay|الخليج الغربي|5|25.328,51.530|pool,beach,spa,gym|4/d/d/818694/03b7c2c6b7cdad558dd4d7e1a5552783a6525272.jpg
parkhyattdoh|Park Hyatt Doha|بارك حياة الدوحة|Msheireb Downtown|مشيرب قلب الدوحة|5|25.287,51.526|pool,spa,gym,restaurant|f/3/9/818613/066d49288c433e793c01669ea7e139cfc53e3dae.jpg
alwadi|Alwadi Hotel Doha|فندق الوادي الدوحة|Msheireb Downtown|مشيرب قلب الدوحة|5|25.285,51.529|pool,gym,restaurant,wifi|f/0/4/818485/08d8de556486d2947f9018d68665b40a774cc16b.jpg
marsaarabia|The St. Regis Marsa Arabia|سانت ريجيس مرسى عربية|The Pearl|جزيرة اللؤلؤة|5|25.366,51.548|pool,beach,spa,family|6/0/f/818681/07c838a8c30566a66cedc5ffe0bd06495ee7e439.jpg
stregisdoh|The St. Regis Doha|سانت ريجيس الدوحة|West Bay coast|ساحل الخليج الغربي|5|25.350,51.530|pool,beach,spa,restaurant|a/8/a/818680/0063b6080e51dde10a699319d35356405a57cff7.jpg
icdoha|InterContinental Doha Beach|إنتركونتيننتال الدوحة بيتش|West Bay coast|ساحل الخليج الغربي|5|25.349,51.527|pool,beach,spa,family|c/e/e/818565/022b3442f4097bc2f10665b0c5eb92b1d2d13cc8.jpg
plazadoha|The Plaza Doha|ذا بلازا الدوحة|Umm Ghuwailina|أم غويلينا|5|25.279,51.546|pool,spa,gym,wifi|d/a/3/818677/08a5480edd82dc02dc4656a9a3273eb1856fedd3.jpg
agora|Agora Doha|أغورا الدوحة|Place Vendôme, Lusail|بلاس فاندوم، لوسيل|5|25.411,51.516|pool,gym,wifi,restaurant|9/9/5/1653616/0edd4beb4e92f3a3c948c320b7fb7861e203aade.jpg
warwick|Warwick Doha|وارويك الدوحة|Al Sadd|السد|5|25.283,51.497|pool,gym,wifi,parking|a/b/8/818697/0657a33d4051d6ffd478e40b2a428c146d889ea3.jpg
hiltonpearl|Hilton Doha The Pearl|هيلتون الدوحة اللؤلؤة|The Pearl|جزيرة اللؤلؤة|5|25.377,51.545|pool,beach,family,gym|3/0/5/818555/040347c8d08a6fb914efce8a4f6074aa13d34bc0.jpg
kempdoha|Kempinski Residences Doha|كمبينسكي ريزيدنسز الدوحة|West Bay|الخليج الغربي|5|25.323,51.526|pool,family,gym,wifi|a/5/2/818572/00c3ddd2d604bd7cd5af05a14f1c6c6fdc07c927.jpg`,
cairo:`arkan|Crowne Plaza West Cairo Arkan|كراون بلازا غرب القاهرة أركان|Sheikh Zayed|الشيخ زايد|5|30.021,31.003|pool,gym,wifi,restaurant|2/8/f/267602/05bee5a3b428e6dc600a26fe38701b8fbb055ae0.jpg
stregiscai|The St. Regis Cairo|سانت ريجيس القاهرة|Nile Corniche|كورنيش النيل|5|30.063,31.229|pool,spa,gym,restaurant|4/2/d/267909/012482e780d30dc6cc49a39d22110cc356401d09.jpg
pyramidsgolf|Hilton Pyramids Golf|هيلتون بيراميدز جولف|Dreamland, 6th of October|دريم لاند، 6 أكتوبر|5|29.966,31.045|pool,family,gym,parking|1/c/4/1377077/059a8249e4b685610dc78c66c2712e1291088a6b.jpg
hyattwest|Hyatt Regency Cairo West|حياة ريجنسي القاهرة ويست|Alexandria Desert Road|طريق الإسكندرية الصحراوي|5|30.070,31.018|pool,spa,gym,restaurant|d/e/a/2853459/03ed5fb7778cc93b9977e83a7563a55b4c1ed533.jpeg
swissinn|Swiss Inn Pyramids Golf Resort|سويس إن بيراميدز جولف|Dreamland, 6th of October|دريم لاند، 6 أكتوبر|4|29.963,31.050|pool,family,wifi,parking|f/9/8/267891/0f54d36ba1c2e3af4e1d79d65cdb818ad78fc7be.jpg
mediacity|Mövenpick Cairo Media City|موفنبيك القاهرة مدينة الإنتاج|6th of October|السادس من أكتوبر|5|29.968,31.012|pool,family,gym,restaurant|0/d/0/1376879/0450092ba488b4dd077061f0da29c17c0ee147f2.jpg
waldorfcai|Waldorf Astoria Heliopolis|والدورف أستوريا هليوبوليس|Heliopolis|مصر الجديدة|5|30.104,31.363|pool,spa,gym,restaurant|8/5/5/267944/079f840544bdd0c1a95f8478c50e77daa3a7820f.jpg
triumph|Triumph Luxury Hotel|فندق تريومف لاكشري|New Cairo|القاهرة الجديدة|5|30.018,31.430|pool,spa,gym,wifi|3/3/2/267926/1763b289b4ddff502c1fc2ab0e6d9a4ec4686b1d.jpg
meridiencai|Le Méridien Cairo Airport|لو مريديان مطار القاهرة|Cairo Airport|مطار القاهرة|5|30.120,31.406|pool,gym,restaurant,parking|3/2/a/267717/026f3b7b8b1b19274931d7503138c9e39395d1d8.jpg
nileplaza|Four Seasons Nile Plaza|فورسيزونز نايل بلازا|Garden City, on the Nile|جاردن سيتي، على النيل|5|30.036,31.229|pool,spa,gym,restaurant|4/f/c/267628/00c6311ee3e89a8de4ec26cc81fef40ceea002b7.jpg
citystars|InterContinental Citystars|إنتركونتيننتال سيتي ستارز|Nasr City|مدينة نصر|5|30.073,31.345|pool,spa,family,gym|3/1/6/267695/05435b71ca158410f87e7be41255d315bb0e9d68.jpg
menahouse|Marriott Mena House|ماريوت مينا هاوس|Beside the Giza Pyramids|بجوار أهرامات الجيزة|5|29.985,31.133|pool,family,spa,restaurant|9/c/9/267734/02838a8105ba8fc3f346e577b9f8b747ee1d658a.jpg
nileritz|The Nile Ritz-Carlton|النيل ريتز كارلتون|Tahrir Square|ميدان التحرير|5|30.046,31.232|pool,spa,gym,restaurant|b/3/3/267903/2197b98b2ce30f8737690375b1b3a93ee14af5e1.jpg`,
manama:`onyx|Onyx Rotana|أونيكس روتانا|Bahrain Bay|خليج البحرين|5|26.246,50.578|pool,gym,wifi,restaurant|f/a/a/1952848/01c52bd4b17e3ce9f8bbdf1a43783607e9c4645d.jpg
fsbahrain|Four Seasons Bahrain Bay|فورسيزونز خليج البحرين|Bahrain Bay|خليج البحرين|5|26.249,50.583|pool,beach,spa,family|1/2/f/61366/18e5d327b24683f3406bd80f454c1881c0c1c486.jpg
sheratonbh|Sheraton Bahrain Hotel|شيراتون البحرين|Palace Avenue|شارع القصر|5|26.239,50.581|pool,gym,wifi,restaurant|0/2/c/4192715/0af5c2b7c4ab54e761ad835fa270a63cc77a2e94.jpg
areen|Raffles Al Areen Palace|رافلز قصر العرين|Al Areen|العرين|5|26.012,50.516|pool,spa,family,restaurant|6/7/2/61327/0735cbf07e1eaa00afd4774c11ceddc6c2c9feed.jpg
merchant|The Merchant House|ذا ميرشانت هاوس|Bab Al Bahrain|باب البحرين|5|26.233,50.576|pool,gym,wifi,restaurant|7/8/d/61474/01324371f88970bae38e73cf564302536690ad6f.jpg
conradbh|Conrad Bahrain Financial Harbour|كونراد مرفأ البحرين المالي|Financial Harbour|مرفأ البحرين المالي|5|26.241,50.574|pool,spa,gym,restaurant|7/b/2/1281783/08f65732662b88b93d965f9db1a0be1b18b2384a.jpg
fraserseef|Fraser Suites Seef|أجنحة فريزر السيف|Seef|السيف|5|26.236,50.539|pool,family,gym,wifi|9/2/f/61368/18abc347b457057de3cd7f42a84b18f504a510ea.jpg
fraserdip|Fraser Suites Diplomatic Area|أجنحة فريزر المنطقة الدبلوماسية|Diplomatic Area|المنطقة الدبلوماسية|5|26.240,50.590|pool,family,gym,wifi|9/7/8/61367/0b1b52e9e5062dfebdd3f9b08adcde1649d922f7.jpg
downrotana|Downtown Rotana|داون تاون روتانا|Bab Al Bahrain|باب البحرين|5|26.234,50.573|pool,gym,wifi,restaurant|4/f/7/61357/07c0dffc011d8fbbb61ac42e8a85bd7a7773d8ad.jpg
majestic|Majestic Arjaan by Rotana|ماجستيك أرجان من روتانا|Busaiteen, Muharraq|البسيتين، المحرق|4|26.271,50.606|pool,family,gym,parking|d/6/4/61401/0b1a3ead2794d48a0551dce78fda2b24f0c205d0.jpg
wyndhambh|Wyndham Grand Manama|ويندهام جراند المنامة|Bahrain Bay|خليج البحرين|5|26.244,50.580|pool,spa,gym,restaurant|5/0/4/61484/077e479292db1a10af32d3582ae7862435c2ec64.jpg
icbahrain|InterContinental Bahrain|إنتركونتيننتال البحرين|Bab Al Bahrain|باب البحرين|5|26.236,50.579|pool,spa,gym,restaurant|8/6/7/61390/0498b09e606e0fe6d1cec23f08c7e36164d4a241.jpg
marassi|Address Beach Resort Bahrain|العنوان بيتش ريزورت البحرين|Marassi Al Bahrain|مراسي البحرين|5|26.311,50.630|pool,beach,spa,family|7/8/1/61325/11563fbc30ea20feec4cfbccc7c0c69e97732dc8.jpg`};
const FROM={riyadh:560,dubai:760,jeddah:540,makkah:620,madinah:460,doha:680,cairo:430,manama:510};
for(const c in MORE)MORE[c].split('\n').forEach((l,i)=>{const[id,en,ar,aen,aar,st,ll,am,im]=l.split('|');let h=7;for(const x of id)h=(h*31+x.charCodeAt())>>>0;const a=h%100/100,b=(h>>>8)%100/100,s=+st,base=Math.round(FROM[c]*(s===5?1+a*1.5+(am.includes('beach')?.5:0)+(am.includes('spa')?.2:0):.62+a*.25)/5)*5+[0,4,9][h%3];
 POS[id]=ll.split(',').map(Number);HOTELS.push({id,city:c,en,ar,aen,aar,stars:s,score:+(s===5?8.5+b*.8:7.9+b*.7).toFixed(1),base,was:Math.round(base*(1.1+a*.08)/5)*5,free:h%4?1:0,bf:h%2,imgs:['https://irix.tjwaal.com/reseller/images/hotel/original/'+im],am:am.split(','),meals:h%2?['ro','bb','hb']:['ro','bb']})});
