// More farming methods (1 Dec 2026): natural and organic farming, machines and solar, animals and
// bees, harvest and storage, weather and climate, orchards and trees, plus more water, soil and
// income practices. Same rules as techniques.js: support amounts appear only where an official or
// reported source was found (listed in SOURCES at the end); otherwise the farmer is sent to the
// official office or portal. No pesticide names or doses; disease questions go to the KVK.

const yt = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const MORE_CATEGORIES = {
  organic: { en: "Natural & organic", hi: "प्राकृतिक व जैविक", icon: "leaf" },
  energy: { en: "Machines & solar", hi: "मशीन और सोलर", icon: "solar" },
  animals: { en: "Animals & bees", hi: "पशु और मधुमक्खी", icon: "cow" },
  harvest: { en: "Harvest & storage", hi: "कटाई और भंडारण", icon: "silo" },
  climate: { en: "Weather & climate", hi: "मौसम और जलवायु", icon: "cloud-sun" },
  trees: { en: "Orchards & trees", hi: "बाग और पेड़", icon: "trees" },
};

const ALL_FIELD = ["wheat", "paddy", "basmati", "mustard", "gram", "barley", "maize", "cotton", "bajra", "moong", "guar", "sugarcane"];

export const MORE_TECHNIQUES = [
  /* ---------------- natural and organic ---------------- */
  {
    id: "naturalfarm", cat: "organic", crops: ALL_FIELD,
    en: "Natural farming", hi: "प्राकृतिक खेती",
    what: { en: "Farm without bought chemical fertiliser and sprays: feed the soil with cow dung and urine preparations (jeevamrit), cover it with crop residue, and keep roots in the ground all year.", hi: "बाज़ार की रासायनिक खाद और दवाओं के बिना खेती: गोबर और गोमूत्र से बने घोल (जीवामृत) से मिट्टी को खिलाएं, फसल अवशेष से ढकें, और साल भर ज़मीन में जड़ें रखें।" },
    benefits: { en: ["Lower spending on fertiliser and sprays", "Soil life and organic carbon build up over the years", "State support per acre for farmers who adopt it"], hi: ["खाद और दवा पर खर्च कम", "सालों में मिट्टी का जीवन और जैविक कार्बन बढ़ता है", "अपनाने वाले किसानों को प्रति एकड़ राज्य सहायता"] },
    steps: { en: ["Start on a small part of the farm, not all of it in the first year", "Register on the state natural farming portal through the agriculture department", "Learn jeevamrit and beejamrit making at your KVK or a demonstration farm", "Keep the soil covered with residue or a cover crop", "Expect yields to settle over two or three seasons; keep records"], hi: ["पहले साल पूरे खेत में नहीं, एक छोटे हिस्से से शुरू करें", "कृषि विभाग के प्राकृतिक खेती पोर्टल पर पंजीकरण करें", "जीवामृत और बीजामृत बनाना KVK या प्रदर्शन फार्म पर सीखें", "मिट्टी को अवशेष या ढकने वाली फसल से ढका रखें", "उपज दो-तीन मौसम में स्थिर होती है; हिसाब रखें"] },
    subsidy: { en: "Haryana has announced ₹10,000 per acre per year for five years for farmers adopting natural or organic farming. Confirm the current terms with the agriculture department.", hi: "हरियाणा ने प्राकृतिक या जैविक खेती अपनाने वाले किसानों को पाँच साल तक ₹10,000 प्रति एकड़ सालाना देने की घोषणा की है। आज की शर्तें कृषि विभाग से पक्की करें।" },
    video: yt("प्राकृतिक खेती जीवामृत बनाने की विधि हरियाणा"), link: "https://agriharyana.gov.in",
  },
  {
    id: "vermicompost", cat: "organic", crops: ["potato", "onion_rabi", "sugarcane", "wheat", "paddy", "cotton"],
    en: "Vermicompost from farm waste", hi: "खेत के कचरे से केंचुआ खाद",
    what: { en: "Earthworms turn cow dung, crop waste and kitchen waste into rich compost in a shaded bed or pit.", hi: "केंचुए गोबर, फसल के कचरे और रसोई के कचरे को छायादार क्यारी या गड्ढे में बढ़िया खाद में बदल देते हैं।" },
    benefits: { en: ["Turns waste into fertiliser at almost no cost", "Improves soil structure and water holding", "Extra income by selling compost and worms"], hi: ["लगभग बिना खर्च कचरे से खाद", "मिट्टी की बनावट और पानी रोकने की ताकत बढ़ती है", "खाद और केंचुए बेचकर अतिरिक्त आय"] },
    steps: { en: ["Make a bed in shade, raised so water does not stand", "Fill with half-decomposed dung and chopped crop waste", "Add earthworms (red wigglers) from a KVK or a known farmer", "Keep moist, not wet; cover with jute bags", "Harvest the dark, crumbly compost in about two to three months"], hi: ["छाया में ऊँची क्यारी बनाएं ताकि पानी न रुके", "आधा सड़ा गोबर और कटा फसल कचरा भरें", "KVK या जाने-पहचाने किसान से केंचुए (लाल केंचुए) डालें", "नमी रखें, गीला न करें; टाट की बोरियों से ढकें", "लगभग दो-तीन महीने में गहरी, भुरभुरी खाद निकालें"] },
    video: yt("केंचुआ खाद वर्मी कम्पोस्ट कैसे बनाएं"), link: "https://www.hau.ac.in",
  },
  {
    id: "compost", cat: "organic", crops: ALL_FIELD,
    en: "Well-made farmyard manure and compost pit", hi: "अच्छी गोबर खाद और कम्पोस्ट गड्ढा",
    what: { en: "Store dung and waste in a covered pit in layers, so it rots fully and keeps its nutrients, instead of an open heap.", hi: "गोबर और कचरे को खुले ढेर की जगह ढके गड्ढे में परतों में रखें, ताकि वह पूरा सड़े और उसके पोषक तत्व बचे रहें।" },
    benefits: { en: ["Keeps nutrients that an open heap loses to sun and rain", "Kills most weed seeds", "Less chemical fertiliser needed"], hi: ["खुले ढेर में धूप-बारिश से जो पोषक तत्व बह जाते हैं, वे बचते हैं", "ज़्यादातर खरपतवार के बीज मर जाते हैं", "रासायनिक खाद कम लगती है"] },
    steps: { en: ["Dig a pit on high ground in shade", "Add layers of dung, crop waste and a little soil", "Keep moist and cover with soil or a sheet", "Turn once or twice; use when dark and without smell"], hi: ["ऊँची, छायादार जगह पर गड्ढा खोदें", "गोबर, फसल कचरा और थोड़ी मिट्टी की परतें डालें", "नमी रखें और मिट्टी या चादर से ढकें", "एक-दो बार पलटें; गहरी और बिना बदबू वाली हो जाए तब डालें"] },
    video: yt("गोबर खाद कम्पोस्ट गड्ढा नाडेप विधि"), link: "https://www.hau.ac.in",
  },
  {
    id: "biofert", cat: "organic", crops: ["gram", "moong", "moong_summer", "guar", "wheat", "mustard", "paddy", "maize"],
    en: "Biofertilisers for seed and soil", hi: "बीज और मिट्टी के लिए जैव उर्वरक",
    what: { en: "Helpful bacteria (Rhizobium for pulses, Azotobacter and PSB for others) coated on seed fix nitrogen and free up phosphorus.", hi: "बीज पर लगाए गए लाभकारी जीवाणु (दालों के लिए राइज़ोबियम, बाकी के लिए एज़ोटोबैक्टर और PSB) नाइट्रोजन जोड़ते हैं और फॉस्फोरस उपलब्ध कराते हैं।" },
    benefits: { en: ["Cheap packets, often supplied by HAU and KVKs", "Less urea and DAP needed", "Better root growth"], hi: ["सस्ते पैकेट, अक्सर HAU और KVK से मिलते हैं", "यूरिया और DAP कम लगता है", "जड़ों की बढ़वार अच्छी"] },
    steps: { en: ["Buy the packet for your crop from HAU, a KVK or the agriculture office", "Mix with a little jaggery water and coat the seed in shade", "Dry the seed in shade and sow the same day", "Treat with any seed fungicide first, then the biofertiliser, as the KVK advises"], hi: ["अपनी फसल का पैकेट HAU, KVK या कृषि दफ़्तर से लें", "थोड़े गुड़ के पानी में मिलाकर छाया में बीज पर लगाएं", "बीज को छाया में सुखाकर उसी दिन बोएं", "KVK की सलाह से पहले बीज उपचार, फिर जैव उर्वरक"] },
    video: yt("राइजोबियम जैव उर्वरक बीज उपचार"), link: "https://www.hau.ac.in",
  },
  {
    id: "trichoderma", cat: "organic", crops: ["gram", "potato", "cotton", "wheat", "mustard", "onion_rabi"],
    en: "Trichoderma and other bio-control", hi: "ट्राइकोडर्मा और दूसरे जैविक बचाव",
    what: { en: "A helpful fungus mixed with compost or put on seed protects roots from soil-borne rots and wilts.", hi: "खाद में मिलाया या बीज पर लगाया गया एक लाभकारी फफूंद जड़ों को मिट्टी से फैलने वाली सड़न और उखेड़ा से बचाता है।" },
    benefits: { en: ["Prevents root rot and wilt before they start", "Safe for the farmer, animals and soil life", "Works well with compost"], hi: ["जड़ सड़न और उखेड़ा को शुरू होने से पहले रोकता है", "किसान, पशु और मिट्टी के जीवों के लिए सुरक्षित", "खाद के साथ अच्छा काम करता है"] },
    steps: { en: ["Get it from HAU, a KVK or a registered dealer", "Mix into well-rotted compost and keep it in shade for some days before spreading", "Ask the KVK for the amount for your crop and field"], hi: ["HAU, KVK या पंजीकृत दुकान से लें", "सड़ी खाद में मिलाकर कुछ दिन छाया में रखें, फिर खेत में डालें", "अपनी फसल और खेत के लिए मात्रा KVK से पूछें"] },
    video: yt("ट्राइकोडर्मा का प्रयोग गोबर खाद में"), link: "https://www.hau.ac.in",
  },

  /* ---------------- more water ---------------- */
  {
    id: "criticalirr", cat: "water", crops: ["wheat", "mustard", "gram", "barley", "maize"],
    en: "Irrigate at the critical stages", hi: "ज़रूरी अवस्थाओं पर सिंचाई",
    what: { en: "When water is short, give it at the stages where the crop loses most without it (for wheat, crown-root initiation about three weeks after sowing, then flowering and grain filling).", hi: "पानी कम हो तो उन अवस्थाओं पर दें जहाँ इसके बिना सबसे ज़्यादा नुकसान होता है (गेहूं में बुवाई के लगभग तीन हफ़्ते बाद ताज जड़ निकलने पर, फिर फूल और दाना भरने पर)।" },
    benefits: { en: ["More grain from the same water", "Saves pumping hours and diesel or power", "Fewer lodging and disease problems from over-watering"], hi: ["उसी पानी से ज़्यादा दाना", "पंप के घंटे और डीज़ल या बिजली की बचत", "ज़्यादा पानी से फसल गिरने और रोग की समस्या कम"] },
    steps: { en: ["Note your sowing date in the field diary", "Plan irrigations by crop stage, not by habit", "Check the 10-day weather: skip an irrigation if good rain is coming", "Ask the KVK for the stage list of your crop"], hi: ["खेत डायरी में बुवाई की तारीख लिखें", "आदत से नहीं, फसल की अवस्था के हिसाब से सिंचाई तय करें", "10 दिन का मौसम देखें: अच्छी बारिश आने वाली हो तो एक सिंचाई छोड़ दें", "अपनी फसल की अवस्थाओं की सूची KVK से लें"] },
    video: yt("गेहूं में सिंचाई का सही समय क्राउन रूट"), link: "https://www.hau.ac.in",
  },
  {
    id: "farmpond", cat: "water", crops: ALL_FIELD,
    en: "Farm pond and rainwater harvesting", hi: "खेत तालाब और बारिश का पानी बचाना",
    what: { en: "Catch monsoon run-off in a lined farm pond or recharge it into the ground through a recharge pit or an old borewell.", hi: "बरसात का बहता पानी पक्के खेत तालाब में रोकें, या रिचार्ज गड्ढे या पुराने बोरवेल से ज़मीन में उतारें।" },
    benefits: { en: ["Water for a life-saving irrigation in a dry spell", "Raises the local water table over time", "A pond can also hold fish"], hi: ["सूखे के दौर में जान बचाने वाली एक सिंचाई का पानी", "समय के साथ आसपास का जल स्तर बढ़ता है", "तालाब में मछली भी पाली जा सकती है"] },
    steps: { en: ["Pick the lowest corner of the farm where water collects", "Ask the agriculture or soil conservation office about the design and any support", "Filter run-off through a silt trap before it enters a recharge pit", "Never let dirty water into a borewell"], hi: ["खेत का सबसे नीचा कोना चुनें जहाँ पानी इकट्ठा होता है", "डिज़ाइन और किसी सहायता के बारे में कृषि या भूमि संरक्षण दफ़्तर से पूछें", "रिचार्ज गड्ढे में जाने से पहले पानी को गाद रोकने वाले गड्ढे से छानें", "गंदा पानी कभी बोरवेल में न जाने दें"] },
    video: yt("खेत तालाब वर्षा जल संचयन रिचार्ज बोरवेल"), link: "https://agriharyana.gov.in",
  },
  {
    id: "mulch", cat: "water", crops: ["potato", "onion_rabi", "sugarcane", "cotton", "maize"],
    en: "Mulching", hi: "मल्चिंग (ज़मीन ढकना)",
    what: { en: "Cover the soil between plants with straw, residue or plastic mulch sheet so the sun and wind take less water.", hi: "पौधों के बीच की ज़मीन को पराली, अवशेष या प्लास्टिक मल्च शीट से ढकें ताकि धूप और हवा कम पानी उड़ाएं।" },
    benefits: { en: ["Keeps soil moist longer", "Fewer weeds", "Straw mulch adds organic matter as it rots"], hi: ["मिट्टी ज़्यादा देर तक नम रहती है", "खरपतवार कम", "पराली की मल्च सड़कर जैविक पदार्थ बढ़ाती है"] },
    steps: { en: ["Use your own paddy or wheat straw where possible", "Spread a thin even layer after the crop is up", "Plastic mulch suits vegetables with drip; remove and dispose of it after the season"], hi: ["जहाँ हो सके अपनी धान या गेहूं की पराली लें", "फसल उगने के बाद पतली बराबर परत बिछाएं", "प्लास्टिक मल्च ड्रिप वाली सब्ज़ियों के लिए ठीक है; मौसम के बाद हटाकर ठीक से निपटाएं"] },
    video: yt("मल्चिंग खेती में पराली मल्च प्लास्टिक मल्च"), link: "https://hortharyana.gov.in",
  },

  /* ---------------- more soil ---------------- */
  {
    id: "intercrop", cat: "soil", crops: ["sugarcane", "mustard", "gram", "wheat", "cotton", "moong"],
    en: "Intercropping", hi: "अंतरवर्ती खेती (साथ में दो फसलें)",
    what: { en: "Grow two crops together in rows, such as mustard with gram, or onion or moong in autumn sugarcane, so one gives income while the other grows.", hi: "दो फसलें कतारों में साथ उगाएं, जैसे चने के साथ सरसों, या शरद गन्ने में प्याज या मूंग, ताकि एक बढ़े और दूसरी से कमाई हो।" },
    benefits: { en: ["More income from the same land", "Less risk: if one crop fails the other may not", "Pulses add nitrogen for the partner crop"], hi: ["उसी ज़मीन से ज़्यादा आमदनी", "जोखिम कम: एक फसल बिगड़े तो दूसरी बच सकती है", "दालें साथी फसल के लिए नाइट्रोजन देती हैं"] },
    steps: { en: ["Pick partners that grow at different heights and speeds", "Follow the row ratio the KVK or HAU recommends", "Plan harvest so one crop does not damage the other"], hi: ["अलग ऊँचाई और रफ़्तार से बढ़ने वाली फसलें चुनें", "KVK या HAU के बताए कतार अनुपात से बोएं", "कटाई ऐसे तय करें कि एक फसल दूसरी को नुकसान न पहुँचाए"] },
    video: yt("गन्ने में अंतरवर्ती खेती सरसों चना अंतरफसल"), link: "https://www.hau.ac.in",
  },
  {
    id: "pulserotation", cat: "soil", crops: ["gram", "moong", "moong_summer", "guar", "wheat", "paddy"],
    en: "Put a pulse in the rotation", hi: "फसल चक्र में दाल लाएं",
    what: { en: "Grow gram, moong, guar or another pulse in place of a cereal once every year or two to break the wheat–paddy cycle.", hi: "हर एक-दो साल में एक बार अनाज की जगह चना, मूंग, ग्वार या दूसरी दाल लगाएं, ताकि गेहूं–धान का चक्र टूटे।" },
    benefits: { en: ["Adds nitrogen for the next crop", "Breaks pest, disease and weed cycles", "Pulses have MSP and support for diversification"], hi: ["अगली फसल के लिए नाइट्रोजन मिलती है", "कीट, रोग और खरपतवार का चक्र टूटता है", "दालों पर MSP और विविधीकरण की सहायता है"] },
    steps: { en: ["See What to grow in this app for pulses that suit your water", "Register the crop on Meri Fasal Mera Byora for any support", "Treat seed with Rhizobium before sowing"], hi: ["अपने पानी के हिसाब से ठीक दालें इस ऐप के 'क्या बोएं' में देखें", "किसी भी सहायता के लिए फसल 'मेरी फसल मेरा ब्योरा' पर दर्ज करें", "बोने से पहले बीज को राइज़ोबियम से उपचारित करें"] },
    video: yt("फसल चक्र में दलहन चना मूंग फायदा"), link: "https://fasal.haryana.gov.in",
  },
  {
    id: "soilsample", cat: "soil", crops: ALL_FIELD,
    en: "Take a soil sample the right way", hi: "मिट्टी का नमूना सही तरीके से लें",
    what: { en: "A soil test is only as good as the sample: mix soil from many spots of one field, at the right depth, after harvest.", hi: "मिट्टी की जांच उतनी ही सही होती है जितना नमूना: कटाई के बाद, सही गहराई से, एक खेत की कई जगहों की मिट्टी मिलाएं।" },
    benefits: { en: ["A report that really describes your field", "Fertiliser matched to the soil, not guessed", "Free or cheap at government labs"], hi: ["ऐसी रिपोर्ट जो सच में आपके खेत को बताए", "अंदाज़े से नहीं, मिट्टी के हिसाब से खाद", "सरकारी लैब में मुफ़्त या सस्ती"] },
    steps: { en: ["Take soil from 8 to 10 spots in a zig-zag across the field", "Dig a V-shaped hole about 15 cm (6 inches) deep and take a slice from its side", "Avoid bunds, manure heaps, tree shade and wet spots", "Mix, take about half a kilo, dry in shade, label with your name and field"], hi: ["खेत में टेढ़ी-मेढ़ी लाइन में 8 से 10 जगह से मिट्टी लें", "लगभग 15 से.मी. (6 इंच) गहरा V आकार का गड्ढा खोदकर उसके किनारे से परत लें", "मेड़, खाद के ढेर, पेड़ की छाया और गीली जगह से बचें", "मिलाकर लगभग आधा किलो लें, छाया में सुखाएं, नाम और खेत लिखें"] },
    video: yt("मिट्टी का नमूना कैसे लें सही तरीका"), link: "https://soilhealth.dac.gov.in",
  },

  /* ---------------- residue ---------------- */
  {
    id: "baling", cat: "residue", crops: ["paddy", "basmati"],
    en: "Straw baling and selling", hi: "पराली की गांठें बनाकर बेचना",
    what: { en: "A baler packs loose paddy straw into bales that go to biomass plants, cardboard mills, cattle feed or mushroom growers.", hi: "बेलर मशीन धान की पराली को गांठों में बांधती है, जो बायोमास प्लांट, गत्ता मिल, पशु चारे या मशरूम उत्पादकों को जाती हैं।" },
    benefits: { en: ["The field is clear for wheat sowing without burning", "Straw can earn money instead of costing it", "No fine or case for burning"], hi: ["बिना जलाए गेहूं बोने के लिए खेत साफ़", "पराली पर खर्च की जगह कमाई हो सकती है", "जलाने का जुर्माना या केस नहीं"] },
    steps: { en: ["Book a baler early through a custom hiring centre", "Cut paddy low with a combine fitted with a straw system", "Ask the agriculture office which buyers collect bales in your block"], hi: ["कस्टम हायरिंग सेंटर से बेलर पहले बुक करें", "पराली प्रबंधन वाली कंबाइन से धान नीचे से कटवाएं", "कृषि दफ़्तर से पूछें कि आपके ब्लॉक में गांठें कौन खरीदता है"] },
    subsidy: { en: "Crop residue machines: 50% of the cost for an individual farmer, and 80% of the project cost for custom hiring centres set up by FPOs, cooperatives, panchayats or rural entrepreneurs (central scheme with Haryana).", hi: "पराली प्रबंधन मशीनें: अकेले किसान को कीमत का 50%, और FPO, सहकारी समिति, पंचायत या ग्रामीण उद्यमी के कस्टम हायरिंग सेंटर को परियोजना लागत का 80% (केंद्र की योजना, हरियाणा के साथ)।" },
    video: yt("पराली बेलर गांठ बनाना धान अवशेष प्रबंधन"), link: "https://agriharyana.gov.in",
  },
  {
    id: "decomposer", cat: "residue", crops: ["paddy", "basmati"],
    en: "Bio-decomposer for straw in the field", hi: "खेत में पराली गलाने का बायो-डीकंपोज़र",
    what: { en: "A microbial spray (such as the PUSA decomposer) speeds up rotting of straw left in the field, so it feeds the soil.", hi: "जीवाणुओं वाला घोल (जैसे पूसा डीकंपोज़र) खेत में छोड़ी पराली को जल्दी गलाता है, ताकि वह मिट्टी का भोजन बने।" },
    benefits: { en: ["Straw becomes organic matter instead of smoke", "Low cost", "Works with mulchers and zero-till drills"], hi: ["पराली धुएं की जगह जैविक पदार्थ बनती है", "कम खर्च", "मल्चर और ज़ीरो-टिल ड्रिल के साथ काम करता है"] },
    steps: { en: ["Get the decomposer from the agriculture department, KVK or IARI channels", "Prepare the solution as the packet says and spray on the cut straw", "Mix straw into moist soil; allow time before sowing as advised"], hi: ["डीकंपोज़र कृषि विभाग, KVK या IARI से लें", "पैकेट पर लिखे तरीके से घोल बनाकर कटी पराली पर छिड़कें", "पराली को नम मिट्टी में मिलाएं; सलाह के अनुसार बुवाई से पहले समय दें"] },
    video: yt("पूसा डीकंपोजर पराली गलाने का तरीका"), link: "https://agriharyana.gov.in",
  },

  /* ---------------- machines and solar ---------------- */
  {
    id: "solarpump", cat: "energy", crops: ALL_FIELD,
    en: "Solar water pump (PM-KUSUM)", hi: "सोलर पंप (पीएम-कुसुम)",
    what: { en: "An off-grid solar pump of 3 to 10 HP runs on sunlight, so daytime irrigation needs no diesel and no wait for grid power.", hi: "3 से 10 HP का ऑफ-ग्रिड सोलर पंप धूप से चलता है, इसलिए दिन में सिंचाई के लिए न डीज़ल चाहिए, न बिजली का इंतज़ार।" },
    benefits: { en: ["No diesel cost for irrigation", "Water in the daytime, on your own schedule", "Pairs well with drip and sprinkler"], hi: ["सिंचाई पर डीज़ल का खर्च नहीं", "दिन में, अपने समय पर पानी", "ड्रिप और फव्वारे के साथ अच्छा चलता है"] },
    steps: { en: ["Watch for the application window announced by HAREDA (applications go through the SARAL Haryana portal)", "Keep land records and family ID ready", "Match the pump size to your water level and area", "Use the district service centre for repairs"], hi: ["HAREDA की ओर से आवेदन की तारीखों पर नज़र रखें (आवेदन सरल हरियाणा पोर्टल से होते हैं)", "ज़मीन के कागज़ और परिवार पहचान पत्र तैयार रखें", "पंप का आकार अपने पानी के स्तर और रकबे से मिलाएं", "मरम्मत के लिए ज़िले का सर्विस सेंटर"] },
    subsidy: { en: "Haryana (HAREDA): 75% subsidy on off-grid solar pumps of 3 to 7.5 HP (30% central under PM-KUSUM, 45% state); the farmer pays 25%. 10 HP pumps have a different share.", hi: "हरियाणा (HAREDA): 3 से 7.5 HP के ऑफ-ग्रिड सोलर पंप पर 75% अनुदान (पीएम-कुसुम में 30% केंद्र, 45% राज्य); किसान 25% देता है। 10 HP पंप पर हिस्सा अलग है।" },
    video: yt("पीएम कुसुम सोलर पंप हरियाणा आवेदन"), link: "https://hareda.gov.in",
  },
  {
    id: "chc", cat: "energy", crops: ALL_FIELD,
    en: "Hire machines, don't buy them", hi: "मशीन खरीदें नहीं, किराये पर लें",
    what: { en: "Custom Hiring Centres rent out seed drills, happy seeders, balers, laser levellers and sprayers by the acre or hour.", hi: "कस्टम हायरिंग सेंटर सीड ड्रिल, हैप्पी सीडर, बेलर, लेज़र लेवलर और स्प्रेयर एकड़ या घंटे के हिसाब से किराये पर देते हैं।" },
    benefits: { en: ["Modern machines without a big loan", "Work done on time in the short sowing window", "Group or FPO can set up its own centre with support"], hi: ["बड़े कर्ज़ के बिना आधुनिक मशीनें", "बुवाई के छोटे समय में काम वक्त पर", "समूह या FPO मदद से अपना सेंटर बना सकते हैं"] },
    steps: { en: ["Ask the block agriculture office for the CHCs near you", "Book early before the season rush", "Agree the rate per acre and who pays for the tractor and driver"], hi: ["ब्लॉक कृषि दफ़्तर से अपने पास के CHC पूछें", "मौसम की भीड़ से पहले बुक करें", "प्रति एकड़ रेट और ट्रैक्टर-ड्राइवर का खर्च कौन देगा, पहले तय करें"] },
    subsidy: { en: "For crop residue machines, custom hiring centres of FPOs, cooperatives, panchayats and rural entrepreneurs get 80% of the project cost.", hi: "पराली प्रबंधन मशीनों के लिए FPO, सहकारी समिति, पंचायत और ग्रामीण उद्यमियों के कस्टम हायरिंग सेंटर को परियोजना लागत का 80% मिलता है।" },
    video: yt("कस्टम हायरिंग सेंटर किराये पर कृषि मशीन"), link: "https://agrimachinery.nic.in",
  },
  {
    id: "sprayersafety", cat: "energy", crops: ALL_FIELD,
    en: "Safe and correct spraying", hi: "सुरक्षित और सही छिड़काव",
    what: { en: "The right nozzle, a calibrated sprayer, calm weather and protective clothing put the spray on the crop, not on you or the air.", hi: "सही नोज़ल, जांचा हुआ स्प्रेयर, शांत मौसम और बचाव के कपड़े दवा को फसल पर डालते हैं, आप पर या हवा में नहीं।" },
    benefits: { en: ["Protects your health and your family's", "Less chemical wasted", "Better results from every spray"], hi: ["आपकी और परिवार की सेहत की रक्षा", "दवा कम बर्बाद", "हर छिड़काव का बेहतर असर"] },
    steps: { en: ["Spray only what the KVK advises, at the label dose; read the label", "Wear gloves, mask and full clothes; never eat or smoke while spraying", "Do not spray in wind or before rain (see the Weather page)", "Wash the sprayer away from wells and ponds; keep empty bottles away from children"], hi: ["सिर्फ़ KVK की सलाह वाली दवा, लेबल की मात्रा पर; लेबल पढ़ें", "दस्ताने, मास्क और पूरे कपड़े पहनें; छिड़काव के समय न खाएं, न धूम्रपान करें", "हवा में या बारिश से पहले न छिड़कें (मौसम पन्ना देखें)", "स्प्रेयर कुएं और तालाब से दूर धोएं; खाली बोतलें बच्चों से दूर रखें"] },
    video: yt("कीटनाशक छिड़काव सावधानियां किसान सुरक्षा"), link: "https://ppqs.gov.in",
  },

  /* ---------------- animals and bees ---------------- */
  {
    id: "ifs", cat: "animals", crops: ALL_FIELD,
    en: "Integrated farming system", hi: "एकीकृत कृषि प्रणाली",
    what: { en: "Join crops, dairy, a kitchen garden and perhaps fish, poultry or bees on one farm, so the waste of one feeds another.", hi: "फसल, डेयरी, घर की बगिया और चाहें तो मछली, मुर्गी या मधुमक्खी को एक खेत में जोड़ें, ताकि एक का कचरा दूसरे का भोजन बने।" },
    benefits: { en: ["Income every month, not only at harvest", "Dung and residue recycled into manure and feed", "Less risk from one bad crop"], hi: ["सिर्फ़ कटाई पर नहीं, हर महीने आमदनी", "गोबर और अवशेष खाद और चारे में बदलते हैं", "एक फसल बिगड़ने का जोखिम कम"] },
    steps: { en: ["Start with what you already have, usually crops and one or two animals", "Add one unit at a time: fodder, compost, then fish or bees", "See the HAU or KVK integrated farming demonstration in your district"], hi: ["जो पहले से है उससे शुरू करें, अक्सर फसल और एक-दो पशु", "एक बार में एक इकाई जोड़ें: चारा, खाद, फिर मछली या मधुमक्खी", "अपने ज़िले में HAU या KVK का एकीकृत खेती प्रदर्शन देखें"] },
    video: yt("एकीकृत कृषि प्रणाली मॉडल हरियाणा"), link: "https://www.hau.ac.in",
  },
  {
    id: "fodder", cat: "animals", crops: ["maize", "bajra", "guar", "barley"],
    en: "Green fodder all year", hi: "साल भर हरा चारा",
    what: { en: "Plan berseem and oats in winter and maize, sorghum or bajra in summer, and make silage, so animals never go without green fodder.", hi: "सर्दी में बरसीम और जई, गर्मी में मक्का, ज्वार या बाजरा की योजना बनाएं, और साइलेज बनाएं, ताकि पशुओं को हरे चारे की कमी न हो।" },
    benefits: { en: ["More milk at lower feed cost", "Healthier animals", "Silage carries surplus fodder into lean months"], hi: ["कम चारा खर्च में ज़्यादा दूध", "पशु ज़्यादा स्वस्थ", "साइलेज से बचा चारा कमी के महीनों तक चलता है"] },
    steps: { en: ["Keep a small piece of land for fodder through the year", "Sow in batches two or three weeks apart", "Chop and store surplus green fodder as silage in a pit or bag", "Ask the veterinary hospital about mineral mixture for your animals"], hi: ["साल भर चारे के लिए ज़मीन का छोटा हिस्सा रखें", "दो-तीन हफ़्ते के अंतर पर टुकड़ों में बोएं", "बचे हरे चारे को काटकर गड्ढे या बैग में साइलेज बनाएं", "अपने पशुओं के लिए खनिज मिश्रण पशु अस्पताल से पूछें"] },
    video: yt("साल भर हरा चारा बरसीम साइलेज बनाना"), link: "https://pashudhanharyana.gov.in",
  },
  {
    id: "dairy", cat: "animals", crops: [],
    en: "Better dairy care", hi: "डेयरी पशुओं की बेहतर देखभाल",
    what: { en: "Clean water, a dry shed, timely vaccination, deworming and artificial insemination with good semen raise milk and cut losses.", hi: "साफ़ पानी, सूखा बाड़ा, समय पर टीकाकरण, पेट के कीड़ों की दवा और अच्छे वीर्य से कृत्रिम गर्भाधान दूध बढ़ाते हैं और नुकसान घटाते हैं।" },
    benefits: { en: ["More milk from the same animals", "Fewer deaths and less disease", "Better calves for the future"], hi: ["उन्हीं पशुओं से ज़्यादा दूध", "मौत और बीमारी कम", "आगे के लिए बेहतर बछड़े"] },
    steps: { en: ["Follow the vaccination calendar of the government veterinary hospital", "Give unlimited clean drinking water", "Keep the shed dry and airy; shade and water in heat waves", "Use artificial insemination from the veterinary hospital"], hi: ["सरकारी पशु अस्पताल का टीकाकरण कैलेंडर अपनाएं", "भरपूर साफ़ पीने का पानी दें", "बाड़ा सूखा और हवादार रखें; लू में छाया और पानी", "पशु अस्पताल से कृत्रिम गर्भाधान कराएं"] },
    video: yt("डेयरी पशु देखभाल टीकाकरण गर्मी में"), link: "https://pashudhanharyana.gov.in",
  },
  {
    id: "beekeeping", cat: "animals", crops: ["mustard", "sugarcane"],
    en: "Beekeeping", hi: "मधुमक्खी पालन",
    what: { en: "Bee boxes near mustard, fruit and sunflower give honey and wax and pollinate the crop around them.", hi: "सरसों, फल और सूरजमुखी के पास रखे मधुमक्खी के बक्से शहद और मोम देते हैं और आसपास की फसल का परागण करते हैं।" },
    benefits: { en: ["Honey income from little land", "Better seed set in mustard and fruit", "Training and support from the state"], hi: ["कम ज़मीन से शहद की आमदनी", "सरसों और फलों में दाना बेहतर बनता है", "राज्य से प्रशिक्षण और सहायता"] },
    steps: { en: ["Train first at the Integrated Beekeeping Development Centre, Ramnagar (Kurukshetra), or your KVK", "Register as a beekeeper; ask the horticulture office about boxes and colonies", "Agree with nearby farmers to spray only in the evening when bees are home"], hi: ["पहले एकीकृत मधुमक्खी विकास केंद्र, रामनगर (कुरुक्षेत्र) या अपने KVK में प्रशिक्षण लें", "मधुमक्खी पालक के रूप में पंजीकरण करें; बक्सों और कॉलोनियों के बारे में बागवानी दफ़्तर से पूछें", "आसपास के किसानों से तय करें कि छिड़काव शाम को ही हो जब मधुमक्खियां घर पर हों"] },
    subsidy: { en: "Haryana raised the subsidy on bee boxes and bee colonies to 85%, and beekeeping is covered by the Mukhyamantri Bagwani Bima Yojana.", hi: "हरियाणा ने मधुमक्खी के बक्सों और कॉलोनियों पर अनुदान बढ़ाकर 85% किया है, और मधुमक्खी पालन मुख्यमंत्री बागवानी बीमा योजना में शामिल है।" },
    video: yt("मधुमक्खी पालन कैसे शुरू करें हरियाणा"), link: "https://hortharyana.gov.in",
  },
  {
    id: "fish", cat: "animals", crops: [],
    en: "Fish farming on salty or waterlogged land", hi: "खारी या जलभराव वाली ज़मीन पर मछली पालन",
    what: { en: "Land where crops fail because of salty groundwater or standing water can earn from fish or shrimp ponds.", hi: "जिस ज़मीन पर खारे पानी या जलभराव से फसल नहीं होती, वहाँ मछली या झींगा तालाब से कमाई हो सकती है।" },
    benefits: { en: ["Income from land that grows nothing", "Pond water can be used for crops nearby", "Support through the fisheries department"], hi: ["जिस ज़मीन पर कुछ नहीं उगता उससे आमदनी", "तालाब का पानी पास की फसल में काम आता है", "मत्स्य विभाग से सहायता"] },
    steps: { en: ["Get the water tested for salt before deciding", "Visit the district fisheries office for training and schemes", "Start small; learn feeding and water care before expanding"], hi: ["फ़ैसले से पहले पानी के खारेपन की जांच कराएं", "प्रशिक्षण और योजनाओं के लिए ज़िला मत्स्य कार्यालय जाएं", "छोटे से शुरू करें; बढ़ाने से पहले दाना और पानी की देखभाल सीखें"] },
    video: yt("खारे पानी में झींगा मछली पालन हरियाणा"), link: "https://fisheries.haryana.gov.in",
  },
  {
    id: "mushroom", cat: "animals", crops: ["wheat", "paddy"],
    en: "Mushroom growing from straw", hi: "पराली-भूसे से मशरूम",
    what: { en: "Button and oyster mushrooms grow indoors on composted wheat straw or paddy straw in the cool months.", hi: "बटन और ढींगरी (ऑयस्टर) मशरूम सर्दी के महीनों में कमरे के अंदर गेहूं के भूसे या धान की पराली पर उगती है।" },
    benefits: { en: ["High income from a small room", "Uses straw that would otherwise be burnt", "Work for the family in the off-season"], hi: ["छोटे कमरे से अच्छी आमदनी", "जो पराली जलती, वह काम आती है", "खाली मौसम में परिवार को काम"] },
    steps: { en: ["Train at HAU or your KVK first", "Start with oyster mushroom; it is easier than button", "Keep the room clean, dark and humid", "Find buyers (hotels, markets) before the first crop"], hi: ["पहले HAU या KVK से प्रशिक्षण लें", "ढींगरी से शुरू करें; यह बटन से आसान है", "कमरा साफ़, अंधेरा और नम रखें", "पहली फसल से पहले खरीदार (होटल, बाज़ार) ढूंढें"] },
    video: yt("मशरूम की खेती कैसे करें ढींगरी बटन"), link: "https://hortharyana.gov.in",
  },

  /* ---------------- harvest and storage ---------------- */
  {
    id: "harvestright", cat: "harvest", crops: ["wheat", "paddy", "basmati", "mustard", "gram", "bajra", "maize"],
    en: "Harvest at the right time and dry well", hi: "सही समय पर कटाई और अच्छी सुखाई",
    what: { en: "Harvest when grain is hard and the crop has turned colour, and dry the grain well before selling or storing, so you avoid deductions and rot.", hi: "दाना सख़्त हो और फसल का रंग बदल जाए तब काटें, और बेचने या रखने से पहले दाना अच्छे से सुखाएं, ताकि कटौती और सड़न से बचें।" },
    benefits: { en: ["Fewer deductions at the mandi for moisture", "No mould in storage", "Less shattering loss in the field"], hi: ["मंडी में नमी के कारण कटौती कम", "भंडार में फफूंद नहीं", "खेत में दाने झड़ने का नुकसान कम"] },
    steps: { en: ["Watch the field reading in this app for a ripening crop", "Check the weather: avoid cutting just before rain", "Dry on a clean floor or tarpaulin, not on the road", "Clean the grain before taking it to the mandi"], hi: ["पकती फसल के लिए इस ऐप में खेत की रिपोर्ट देखें", "मौसम देखें: बारिश से ठीक पहले न काटें", "सड़क पर नहीं, साफ़ फर्श या तिरपाल पर सुखाएं", "मंडी ले जाने से पहले दाना साफ़ करें"] },
    video: yt("गेहूं कटाई सही समय दाने की नमी"), link: "https://www.hau.ac.in",
  },
  {
    id: "storage", cat: "harvest", crops: ["wheat", "gram", "mustard", "moong", "bajra", "maize"],
    en: "Safe storage at home", hi: "घर पर सुरक्षित भंडारण",
    what: { en: "Dry, clean grain in metal bins or airtight bags keeps without insects for months, so you can sell when the price is better.", hi: "सूखा, साफ़ दाना धातु की टंकी या हवा-बंद बोरियों में महीनों तक बिना कीड़ों के रहता है, ताकि आप अच्छे भाव पर बेच सकें।" },
    benefits: { en: ["Sell later, not at the harvest price dip", "Less loss to insects and rats", "Seed for next season stays good"], hi: ["कटाई के गिरे भाव पर नहीं, बाद में बेचें", "कीड़ों और चूहों से नुकसान कम", "अगले मौसम का बीज अच्छा रहता है"] },
    steps: { en: ["Store only well-dried, cleaned grain", "Clean and sun-dry bins and bags first", "Keep bins off the floor and away from walls", "For long storage, ask the KVK about safe fumigation by a trained person"], hi: ["सिर्फ़ अच्छा सूखा, साफ़ दाना रखें", "पहले टंकी और बोरियों को साफ़ कर धूप में सुखाएं", "टंकी को फर्श और दीवार से दूर रखें", "लंबे भंडारण के लिए प्रशिक्षित व्यक्ति से सुरक्षित धूमन के बारे में KVK से पूछें"] },
    video: yt("अनाज भंडारण कीड़ों से बचाव धातु की टंकी"), link: "https://www.hau.ac.in",
  },
  {
    id: "grading", cat: "harvest", crops: ["potato", "onion_rabi", "mustard", "basmati", "gram"],
    en: "Grading and packing for a better price", hi: "छंटाई और पैकिंग से बेहतर भाव",
    what: { en: "Sorting produce by size and quality, and packing it cleanly, lets you sell the best part at a higher price.", hi: "उपज को आकार और गुणवत्ता से छांटना और साफ़ पैक करना, अच्छे हिस्से को ऊँचे भाव पर बेचने देता है।" },
    benefits: { en: ["Higher price for the top grade", "Buyers trust a consistent lot", "Lower grades can go to processing"], hi: ["अच्छे ग्रेड का ऊँचा भाव", "एक जैसे माल पर खरीदार भरोसा करते हैं", "निचले ग्रेड प्रोसेसिंग में जा सकते हैं"] },
    steps: { en: ["Sort by size and remove damaged pieces", "Pack in clean, uniform bags or crates", "Ask your FPO or mandi about grading facilities"], hi: ["आकार से छांटें और खराब हिस्से हटाएं", "साफ़, एक जैसी बोरियों या क्रेट में पैक करें", "छंटाई की सुविधा के बारे में FPO या मंडी से पूछें"] },
    video: yt("सब्जी फल ग्रेडिंग पैकिंग अच्छा भाव"), link: "https://hsamb.org.in",
  },
  {
    id: "valueadd", cat: "harvest", crops: ["mustard", "sugarcane", "gram", "moong", "bajra"],
    en: "Value addition: process before you sell", hi: "मूल्य संवर्धन: बेचने से पहले प्रोसेस करें",
    what: { en: "Pressing mustard oil, making jaggery, splitting dal or milling flour in a group can earn more than selling raw produce.", hi: "समूह में सरसों का तेल निकालना, गुड़ बनाना, दाल दलना या आटा पीसना कच्ची उपज बेचने से ज़्यादा कमा सकता है।" },
    benefits: { en: ["More money stays with the farmer", "Work in the village", "Products can be sold under your own name"], hi: ["ज़्यादा पैसा किसान के पास रहता है", "गाँव में ही काम", "अपने नाम से उत्पाद बेच सकते हैं"] },
    steps: { en: ["Start through an FPO or self-help group rather than alone", "Learn food safety rules and get an FSSAI registration", "Ask the KVK and agriculture department about food processing schemes"], hi: ["अकेले की जगह FPO या स्वयं सहायता समूह से शुरू करें", "खाद्य सुरक्षा के नियम सीखें और FSSAI पंजीकरण लें", "खाद्य प्रसंस्करण योजनाओं के बारे में KVK और कृषि विभाग से पूछें"] },
    video: yt("किसान मूल्य संवर्धन सरसों तेल गुड़ प्रोसेसिंग"), link: "https://www.mofpi.gov.in",
  },

  /* ---------------- weather and climate ---------------- */
  {
    id: "agromet", cat: "climate", crops: ALL_FIELD,
    en: "Use weather advisories", hi: "मौसम सलाह का उपयोग",
    what: { en: "IMD and HAU publish district farm-weather advice twice a week; lightning and storm warnings come on government apps.", hi: "IMD और HAU हफ़्ते में दो बार ज़िले की खेती-मौसम सलाह जारी करते हैं; बिजली और तूफ़ान की चेतावनी सरकारी ऐप पर आती है।" },
    benefits: { en: ["Avoid spraying or irrigating before rain", "Protect crops before frost and heat", "Stay safe from lightning in the field"], hi: ["बारिश से पहले छिड़काव या सिंचाई से बचें", "पाले और गर्मी से पहले फसल बचाएं", "खेत में बिजली से सुरक्षित रहें"] },
    steps: { en: ["Check the Weather page in this app before field work", "Install IMD's Meghdoot (farm weather) and Damini (lightning) apps", "Leave open fields when thunder starts; do not shelter under a lone tree"], hi: ["खेत के काम से पहले इस ऐप का मौसम पन्ना देखें", "IMD के मेघदूत (खेती का मौसम) और दामिनी (बिजली) ऐप डालें", "गरज शुरू हो तो खुला खेत छोड़ें; अकेले पेड़ के नीचे न रुकें"] },
    video: yt("मेघदूत ऐप दामिनी ऐप किसान मौसम"), link: "https://mausam.imd.gov.in",
  },
  {
    id: "heatfrost", cat: "climate", crops: ["wheat", "mustard", "potato", "gram"],
    en: "Protect crops from heat and frost", hi: "गर्मी और पाले से फसल बचाएं",
    what: { en: "A light irrigation before a frost night, and timely sowing so wheat fills grain before March heat, cut weather losses.", hi: "पाले की रात से पहले हल्की सिंचाई, और समय पर बुवाई ताकि गेहूं मार्च की गर्मी से पहले दाना भर ले, मौसम का नुकसान घटाते हैं।" },
    benefits: { en: ["Less frost damage in mustard, potato and vegetables", "Less shrivelled wheat grain in early heat", "Cheap: mostly timing"], hi: ["सरसों, आलू और सब्ज़ियों में पाले का नुकसान कम", "जल्दी गर्मी में गेहूं का दाना कम सिकुड़ता है", "सस्ता: ज़्यादातर सही समय की बात"] },
    steps: { en: ["Watch for frost alerts on the Weather page", "Give a light evening irrigation when frost is forecast", "Sow wheat in the recommended window; ask HAU or IIWBR for heat-tolerant varieties for your zone", "In a heat spell during grain filling, a light irrigation helps"], hi: ["मौसम पन्ने पर पाले की चेतावनी देखें", "पाले का अनुमान हो तो शाम को हल्की सिंचाई करें", "गेहूं तय समय में बोएं; अपने इलाके के लिए गर्मी सहने वाली किस्में HAU या IIWBR से पूछें", "दाना भरते समय गर्मी के दौर में हल्की सिंचाई मदद करती है"] },
    video: yt("पाले से फसल बचाव गेहूं गर्मी से बचाव"), link: "https://iiwbr.icar.gov.in",
  },

  /* ---------------- orchards and trees ---------------- */
  {
    id: "agroforestry", cat: "trees", crops: ["wheat", "mustard", "paddy", "sugarcane"],
    en: "Trees on field boundaries (agroforestry)", hi: "खेत की मेड़ पर पेड़ (कृषि वानिकी)",
    what: { en: "Rows of poplar, eucalyptus or fruit trees on bunds or in wide rows give timber income while crops grow between them.", hi: "मेड़ पर या चौड़ी कतारों में पॉपलर, सफेदा या फल के पेड़ लकड़ी की कमाई देते हैं, जबकि उनके बीच फसल उगती है।" },
    benefits: { en: ["A lump-sum income every few years", "Windbreak and shade for animals", "Stores carbon and adds leaf litter"], hi: ["हर कुछ साल में एकमुश्त आमदनी", "पशुओं के लिए हवा रोक और छाया", "कार्बन जमा करते हैं और पत्तियां मिट्टी को मिलती हैं"] },
    steps: { en: ["Plant on the north side so trees shade the crop less", "Buy certified plants from the forest department or a known nursery", "See Trees and intercrops in this app for crops that suit poplar"], hi: ["उत्तर दिशा में लगाएं ताकि पेड़ फसल पर कम छाया करें", "वन विभाग या भरोसेमंद नर्सरी से प्रमाणित पौधे लें", "पॉपलर के साथ कौन सी फसलें ठीक हैं, इस ऐप के 'पेड़ और बीच की फसल' में देखें"] },
    video: yt("पॉपलर खेती मेड़ पर कृषि वानिकी हरियाणा"), link: "https://haryanaforest.gov.in",
  },
  {
    id: "polyhouse", cat: "trees", crops: [],
    en: "Polyhouse and net house vegetables", hi: "पॉलीहाउस और नेट हाउस में सब्ज़ी",
    what: { en: "Growing cucumber, capsicum or tomato under a protected structure gives higher, cleaner yields and an off-season price.", hi: "सुरक्षित ढांचे में खीरा, शिमला मिर्च या टमाटर उगाने से ज़्यादा, साफ़ उपज और बेमौसम का भाव मिलता है।" },
    benefits: { en: ["Much higher yield per acre", "Less pest pressure and weather damage", "Off-season produce sells higher"], hi: ["प्रति एकड़ बहुत ज़्यादा उपज", "कीट और मौसम का नुकसान कम", "बेमौसम की उपज ऊँचे भाव पर बिकती है"] },
    steps: { en: ["Train first; protected farming needs daily care", "Visit a working polyhouse in your district before investing", "Ask the district horticulture office about the current subsidy and approved builders", "Plan buyers before planting"], hi: ["पहले प्रशिक्षण लें; सुरक्षित खेती में रोज़ देखभाल चाहिए", "पैसा लगाने से पहले ज़िले का चालू पॉलीहाउस देखें", "आज की सब्सिडी और मंज़ूर बनाने वालों के बारे में ज़िला बागवानी दफ़्तर से पूछें", "बोने से पहले खरीदार तय करें"] },
    video: yt("पॉलीहाउस खेती हरियाणा सब्सिडी खीरा"), link: "https://hortharyana.gov.in",
  },
  {
    id: "kitchengarden", cat: "trees", crops: [],
    en: "Nutrition garden for the family", hi: "परिवार के लिए पोषण बगिया",
    what: { en: "A small patch near the house with seasonal vegetables, greens and a few fruit trees feeds the family fresh food all year.", hi: "घर के पास छोटी क्यारी में मौसमी सब्ज़ियां, साग और कुछ फल के पेड़ परिवार को साल भर ताज़ा खाना देते हैं।" },
    benefits: { en: ["Fresh vegetables without buying", "Better nutrition for children", "Uses kitchen water and compost"], hi: ["बिना खरीदे ताज़ी सब्ज़ियां", "बच्चों के लिए बेहतर पोषण", "रसोई का पानी और खाद काम आते हैं"] },
    steps: { en: ["Pick a sunny spot near water", "Sow small amounts every few weeks for a steady supply", "Ask the KVK for a seasonal seed kit"], hi: ["पानी के पास धूप वाली जगह चुनें", "लगातार मिलती रहें, इसलिए हर कुछ हफ़्ते थोड़ा-थोड़ा बोएं", "मौसमी बीज किट के लिए KVK से पूछें"] },
    video: yt("घर पर पोषण वाटिका किचन गार्डन कैसे बनाएं"), link: "https://hortharyana.gov.in",
  },

  /* ---------------- money ---------------- */
  {
    id: "kcc", cat: "income", crops: ALL_FIELD,
    en: "Kisan Credit Card for cheap crop loans", hi: "सस्ते फसल कर्ज़ के लिए किसान क्रेडिट कार्ड",
    what: { en: "A KCC from a bank gives a short-term crop loan at a low interest rate, lower still if you repay on time, instead of costly private loans.", hi: "बैंक का KCC महंगे निजी कर्ज़ की जगह कम ब्याज पर फसल का छोटा कर्ज़ देता है, समय पर लौटाने पर और भी कम।" },
    benefits: { en: ["Much cheaper than moneylender or shop credit", "Draw money when needed during the season", "Linked to crop insurance"], hi: ["साहूकार या दुकान के उधार से बहुत सस्ता", "मौसम में ज़रूरत पर पैसा निकालें", "फसल बीमा से जुड़ा"] },
    steps: { en: ["Go to your bank with land records, Aadhaar and a photo", "Borrow only what the year plan in this app needs", "Repay on time to keep the lower rate"], hi: ["ज़मीन के कागज़, आधार और फोटो लेकर अपने बैंक जाएं", "उतना ही कर्ज़ लें जितना इस ऐप की साल की योजना में चाहिए", "कम ब्याज बनाए रखने के लिए समय पर लौटाएं"] },
    video: yt("किसान क्रेडिट कार्ड कैसे बनवाएं ब्याज"), link: "https://www.myscheme.gov.in",
  },
];

// where the support amounts above come from (checked 1 December 2026)
export const MORE_SOURCES = [
  { for: "naturalfarm", src: "The Tribune: Haryana to give Rs 10,000 per acre yearly for 5 years to natural and organic farmers" },
  { for: "solarpump", src: "HAREDA, Solar water pumping programme (75%: 30% central under PM-KUSUM, 45% state)" },
  { for: "baling, chc", src: "Rajya Sabha answers and CRM operational guidelines: 50% to individual farmers, 80% to custom hiring centres" },
  { for: "beekeeping", src: "Haryana Vidhan Sabha reply: subsidy on bee boxes and colonies raised from 40% to 85%; beekeeping under Mukhyamantri Bagwani Bima Yojana" },
];
