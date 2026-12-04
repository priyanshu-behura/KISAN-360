// Shared Gemini API caller + multilingual agricultural demo fallbacks (Node ESM)

const GEMINI_MODELS = [
  'gemini-flash-latest',
  'gemini-flash-lite-latest',
  'gemini-2.5-flash-lite',
  'gemini-3-flash-preview',
  'gemini-2.5-flash'
];

export function getGeminiApiKey(env = process.env) {
  return (env.GEMINI_API_KEY || env.VITE_GEMINI_API_KEY || '').trim();
}

export async function callGeminiAPI({ apiKey, systemInstruction, contents, inlineImage, jsonMode = false }) {
  let lastError = null;

  for (const model of GEMINI_MODELS) {
    try {
      const requestContents = inlineImage
        ? [
            {
              parts: [
                { text: contents },
                { inlineData: { mimeType: inlineImage.mimeType, data: inlineImage.data } }
              ]
            }
          ]
        : contents;

      const body = {
        contents: requestContents,
        ...(systemInstruction
          ? { system_instruction: { parts: [{ text: systemInstruction }] } }
          : {}),
        ...(jsonMode ? { generationConfig: { responseMimeType: 'application/json' } } : {})
      };

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        }
      );

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        const msg = errJson?.error?.message || `Gemini API HTTP ${response.status}`;
        lastError = new Error(msg);
        if ([404, 429, 500, 503].includes(response.status)) continue;
        throw lastError;
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      if (!text) throw new Error('Empty response from Gemini API');
      return { text, model };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error('Unable to reach Gemini API');
}

export function cleanJsonResponse(raw) {
  return raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

export function buildVoiceDemoFallback({ query = '', language = 'English', farmContext = {} }) {
  const q = query.toLowerCase();
  const crop = farmContext.cropType || 'Rice (Swarna / Basmati)';
  const moisture = farmContext.moisture ?? 38;
  const temp = farmContext.temperature ?? 31;
  const district = farmContext.district || 'Bhadrak';

  const isNeighbor = /neighbor|neighbour|3km|community|blast|spread|पड़ोस|फैल|ପଡ଼ିଶା|ଆଖପାଖ/.test(q);
  const isWater = /water|irrigat|moisture|rain|pump|drip|पानी|सिंचाई|ଜଳ|ପାଣି/.test(q);
  const isPest = /pest|disease|spot|rust|leaf|spray|रोग|कीट|ପୋକ|ରୋଗ|ଦାଗ/.test(q);
  const isScheme = /scheme|kisan|pmfby|kalia|balaram|kcc|loan|insur|subsidy|योजना|बीमा|ଯୋଜନା/.test(q);
  const isFertilizer = /fertilizer|urea|npk|nitrogen|potash|खाद|उर्वरक|ସାର|ୟୁରିଆ/.test(q);
  const isKvk = /kvk|mitra|agent|officer|help|सहायता|अधिकारी|ମିତ୍ର|ଅଧିକାରୀ/.test(q);

  if (language === 'Hindi') {
    if (isNeighbor) {
      return `${district} में 3.2 किमी दूर पड़ोसी खेतों में राइस ब्लास्ट / ब्राउन स्पॉट की सूचना मिली है। तेज हवा व नमी से बचाव के लिए सुबह पत्तियों की जांच करें और सुरक्षात्मक नीम या ट्राइसाइक्लाजोल (0.6 ग्राम/लीटर) का छिड़काव करें।`;
    }
    if (isWater) {
      return `आपके ${district} खेत (${crop}) में मिट्टी की नमी अभी ${moisture}% और तापमान ${temp}°C है। अगले 48 घंटे में हल्की बारिश की संभावना है, इसलिए शाम को पंप बंद रखें और केवल सुबह 30 मिनट ड्रिप सिंचाई चलाएं।`;
    }
    if (isPest) {
      return `${district} के आसपास ब्राउन स्पॉट और ब्लास्ट का जोखिम है। पत्तियों पर भूरे धब्बे दिखने पर मैन्कोजेब (2.5 ग्राम/लीटर) या नीम तेल (3 मिली/लीटर) सुबह स्प्रे करें और गंभीर स्थिति में KVK अधिकारी से पुष्टि कराएं।`;
    }
    if (isScheme) {
      return `आप PM-KISAN (₹6,000/वर्ष), ओडिशा CM-KISAN / KALIA (₹4,000/वर्ष), PMFBY फसल बीमा, बलराम योजना और KCC (4% ब्याज) की पात्रता ऐप में जांच सकते हैं। अंतिम आवेदन आधिकारिक सरकारी पोर्टल पर ही करें।`;
    }
    if (isFertilizer) {
      return `आपकी ${crop} फसल के लिए मिट्टी में नाइट्रोजन 128 mg/kg और पोटाश 195 mg/kg है। अभी प्रति एकड़ 20 किग्रा यूरिया की हल्की टॉप ड्रेसिंग शाम को करें—बारिश से ठीक पहले खाद न डालें।`;
    }
    if (isKvk) {
      return `बिना स्मार्टफोन वाले किसानों की मदद के लिए किसान मित्र ग्राम एजेंट (योजनाबद्ध) और KVK विशेषज्ञ उपलब्ध हैं। उच्च जोखिम वाली सलाह सीधे सत्यापित KVK दिशानिर्देशों के पास भेजी जाती है।`;
    }
    return `आपके ${district} स्थित ${crop} खेत का स्वास्थ्य स्कोर 82/100 है (मिट्टी की नमी ${moisture}%, तापमान ${temp}°C)। स्थिति संतुलित है—सुबह-शाम निगरानी रखें और जल बजट योजना का पालन करें।`;
  }

  if (language === 'Odia') {
    if (isNeighbor) {
      return `${district} ଅଞ୍ଚଳର ୩.୨ କି.ମି. ଦୂର ପଡ଼ିଶା ଜମିରେ ରାଇସ୍ ବ୍ଲାଷ୍ଟ / ବ୍ରାଉନ୍ ସ୍ପଟ୍ ସୂଚନା ମିଳିଛି। ସକାଳେ ପତ୍ର ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ସୁରକ୍ଷା ପାଇଁ ନିମ୍ବ ତେଲ କିମ୍ବା ଟ୍ରାଇସାଇକ୍ଲାଜୋଲ୍ (୦.୬ ଗ୍ରାମ/ଲିଟର) ସ୍ପ୍ରେ କରନ୍ତୁ।`;
    }
    if (isWater) {
      return `ଆପଣଙ୍କ ${district} ଜମି (${crop}) ରେ ମାଟି ଆର୍ଦ୍ରତା ${moisture}% ଓ ତାପମାତ୍ରା ${temp}°C ଅଛି। ଆଗାମୀ ବର୍ଷା ସମ୍ଭାବନା ଥିବାରୁ ସନ୍ଧ୍ୟାରେ ପମ୍ପ ବନ୍ଦ ରଖନ୍ତୁ; ସକାଳ ୫:୩୦ ରେ ୩୦ ମିନିଟ୍ ଡ୍ରିପ୍ ଜଳସେଚନ ଯଥେଷ୍ଟ ହେବ।`;
    }
    if (isPest) {
      return `${district} ଆଖପାଖରେ ବ୍ରାଉନ୍ ସ୍ପଟ୍ ଓ ପତ୍ର ପୋଡ଼ା ରୋଗର ସତର୍କତା ଅଛି। ପତ୍ରରେ ଦାଗ ଦେଖାଗଲେ ମ୍ୟାନ୍‌କୋଜେବ୍ (୨.୫ ଗ୍ରାମ/ଲିଟର) କିମ୍ବା ନିମ୍ବ ତେଲ ସକାଳେ ସ୍ପ୍ରେ କରନ୍ତୁ ଏବଂ KVK ଅଧିକାରୀଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`;
    }
    if (isScheme) {
      return `ଆପଣ PM-KISAN (₹୬,୦୦୦/ବର୍ଷ), ଓଡ଼ିଶା CM-KISAN / KALIA (₹୪,୦୦୦/ବର୍ଷ), PMFBY ଫସଲ ବୀମା, ବଳରାମ ଯୋଜନା ଓ KCC ଋଣ ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରିପାରିବେ। ଚୂଡ଼ାନ୍ତ ଆବେଦନ ସରକାରୀ ପୋର୍ଟାଲରେ କରନ୍ତୁ।`;
    }
    if (isFertilizer) {
      return `ଆପଣଙ୍କ ${crop} ଜମିରେ ନାଇଟ୍ରୋଜେନ୍ ୧୨୮ mg/kg ଓ ପଟାସ୍ ୧୯୫ mg/kg ଅଛି। ଏକର ପ୍ରତି ୨୦ କି.ଗ୍ରା. ୟୁରିଆ ସନ୍ଧ୍ୟାରେ ପ୍ରୟୋଗ କରନ୍ତୁ (ବର୍ଷା ପୂର୍ବରୁ ସାର ଦିଅନ୍ତୁ ନାହିଁ)।`;
    }
    if (isKvk) {
      return `ସ୍ମାର୍ଟଫୋନ୍ ନଥିବା ଚାଷୀଙ୍କୁ ସାହାଯ୍ୟ କରିବା ପାଇଁ କିସାନ ମିତ୍ର ଗ୍ରାମ ଏଜେଣ୍ଟ (ଯୋଜନାବଦ୍ଧ) ଏବଂ KVK କୃଷି ବିଶେଷଜ୍ଞ ଅଛନ୍ତି। ଅଧିକ ବିପଦ ଥିବା ପରାମର୍ଶ KVK ଅଧିକାରୀଙ୍କ ନିକଟକୁ ପଠାଯାଏ।`;
    }
    return `ଆପଣଙ୍କ ${district} ସ୍ଥିତ ${crop} ଜମିର ସ୍ୱାସ୍ଥ୍ୟ ସ୍କୋର ୮୨/୧୦୦ ଅଛି (ଆର୍ଦ୍ରତା ${moisture}%, ତାପମାତ୍ରା ${temp}°C)। ଫସଲ ସ୍ଥିତି ଉତ୍ତମ ଅଛି—ଜଳ ବଜେଟ ଯୋଜନା ଅନୁସରଣ କରନ୍ତୁ।`;
  }

  if (isNeighbor) {
    return `Active community alert 3.2 km south of ${district} (Rice Blast & Brown Spot). Inspect lower leaves at dawn and apply preventive Neem Oil (3 ml/L) or Tricyclazole 75% WP (0.6 g/L) before evening humidity rises.`;
  }
  if (isWater) {
    return `Your ${crop} field in ${district} shows ${moisture}% soil moisture at ${temp}°C. With light rain expected within 48 hours, skip evening pumping and run a 30-minute morning drip cycle at 05:30 AM.`;
  }
  if (isPest) {
    return `Moderate fungal risk (Brown Spot / Blast) is active near ${district}. Inspect lower paddy leaves; if lesions appear, spray Mancozeb 75% WP (2.5 g/L) or Neem Oil (3 ml/L) and escalate severe cases to your KVK officer.`;
  }
  if (isScheme) {
    return `You can check PM-KISAN (₹6,000/yr), Odisha CM-KISAN / KALIA (₹4,000/yr), PMFBY crop insurance, Balaram Yojana (JLG/SHG credit), and KCC (4% interest) right in the Schemes tab, then submit on the official portals.`;
  }
  if (isFertilizer) {
    return `Soil NPK for ${crop} reads Nitrogen 128 mg/kg and Potassium 195 mg/kg. Apply a light split dose of 20 kg Urea/acre in late afternoon only if no heavy rain is forecast within 24 hours.`;
  }
  if (isKvk) {
    return `For farmers without smartphones, planned Kisan Mitra village agents provide shared access & voice help, while high-risk or low-confidence AI alerts escalate directly to verified KVK officers.`;
  }
  return `Your ${crop} plot in ${district} is in good health (soil moisture ${moisture}%, temp ${temp}°C). Keep scouting lower leaves and follow the Water Budget Planner to conserve water and electricity.`;
}

export function buildDiseaseDemoFallback({ stage, sampleType = 'brown_spot', language = 'English' }) {
  if (stage === 'validate') {
    if (sampleType === 'invalid') {
      return {
        isPlant: false,
        isCropLeaf: false,
        isClearlyVisible: true,
        singleLeaf: false,
        detectedObject: 'Non-crop object (demo validation check)',
        rejectionReasons: ['Demo validation: please upload a clear close-up photo of a single crop leaf.']
      };
    }
    return {
      isPlant: true,
      isCropLeaf: true,
      isClearlyVisible: true,
      singleLeaf: true,
      detectedObject: 'Rice (Paddy) leaf',
      rejectionReasons: []
    };
  }

  if (sampleType === 'low_confidence') {
    return {
      crop: 'Rice (Paddy)',
      diseaseName: 'Uncertain Leaf Lesion (Low Image Clarity)',
      confidence: 54,
      severity: 'Medium',
      explanation:
        language === 'Hindi'
          ? 'पत्ती की छवि धुंधली/कम रोशनी में है (विश्वास स्कोर 54%)। गलत सुझाव से बचने के लिए स्पष्ट फोटो अपलोड करें या KVK अधिकारी को भेजें।'
          : language === 'Odia'
            ? 'ପତ୍ର ଛବି ଅସ୍ପଷ୍ଟ ଅଛି (ସଠିକତା ୫୪%)। ଭୁଲ ପରାମର୍ଶ ଏଡ଼ାଇବା ପାଇଁ ସ୍ପଷ୍ଟ ଫଟୋ ଦିଅନ୍ତୁ କିମ୍ବା KVK ଅଧିକାରୀଙ୍କୁ ପଠାନ୍ତୁ।'
            : 'Image is slightly blurry / shadowed (54% confidence, below our 70% safety threshold). To avoid wrong advice, please upload a sharper photo or consult your KVK officer.',
      treatment: 'Hold chemical spray until confirmed with a clearer photo or KVK officer.',
      recommendation: 'Capture single leaf in natural daylight against a plain background.',
      prevention: 'Regular morning field scouting.',
      weatherImpact: 'Monitor humidity closely over the next 24 hours.'
    };
  }

  if (sampleType === 'rice_blast') {
    if (language === 'Hindi') {
      return {
        crop: 'Rice (Swarna Paddy)',
        diseaseName: 'राइस लीफ ब्लास्ट (Rice Blast - Magnaporthe oryzae)',
        confidence: 93,
        severity: 'High',
        explanation: 'पत्तियों पर नाव के आकार (spindle-shaped) के भूरे-स्लेटी धब्बे दिख रहे हैं, जो धान के गंभीर ब्लास्ट रोग का संकेत है।',
        treatment: 'ट्राइसाइक्लाजोल 75% WP (0.6 ग्राम/लीटर) का तुरंत छिड़काव करें और उच्च जोखिम होने के कारण KVK अधिकारी को सूचित करें।',
        recommendation: 'अतिरिक्त यूरिया (नाइट्रोजन) तुरंत बंद करें; संतुलित पोटाश दें।',
        prevention: 'खेत में लगातार पानी जमा न रखें और रोगरोधी किस्मों का उपयोग करें।',
        weatherImpact: 'ओडिशा तटीय क्षेत्रों में रात की ठंडक व 72%+ आर्द्रता से ब्लास्ट 48 घंटे में तेजी से फैल सकता है।'
      };
    }
    if (language === 'Odia') {
      return {
        crop: 'Rice (Swarna Paddy)',
        diseaseName: 'ଧାନ ପତ୍ର ବ୍ଲାଷ୍ଟ ରୋଗ (Rice Leaf Blast)',
        confidence: 93,
        severity: 'High',
        explanation: 'ପତ୍ରରେ ଡଙ୍ଗା ଆକୃତିର ଧୂସର-ବାଦାମୀ ଦାଗ ଦେଖାଯାଉଛି, ଯାହା ଧାନର ବ୍ଲାଷ୍ଟ ରୋଗର ପ୍ରମୁଖ ଲକ୍ଷଣ।',
        treatment: 'ତୁରନ୍ତ ଟ୍ରାଇସାଇକ୍ଲାଜୋଲ୍ 75% WP (୦.୬ ଗ୍ରାମ/ଲିଟର) ସ୍ପ୍ରେ କରନ୍ତୁ ଏବଂ ଅଧିକ ବିପଦ ଥିବାରୁ KVK ଅଧିକାରୀଙ୍କୁ ଜଣାନ୍ତୁ।',
        recommendation: 'ଅତିରିକ୍ତ ୟୁରିଆ ସାର ବନ୍ଦ କରନ୍ତୁ; ପଟାସ୍ ସାର ସନ୍ତୁଳିତ ରଖନ୍ତୁ।',
        prevention: 'ଜମିରେ ପାଣି ଜମିବାକୁ ଦିଅନ୍ତୁ ନାହିଁ ଏବଂ ପଡ଼ିଶା ଚାଷୀଙ୍କୁ ସତର୍କ କରନ୍ତୁ।',
        weatherImpact: '୭୨%+ ଆର୍ଦ୍ରତା ଯୋଗୁଁ ଆଗାମୀ ୪୮ ଘଣ୍ଟାରେ ରୋଗ ବ୍ୟାପିବାର ଅଧିକ ସମ୍ଭାବନା ଅଛି।'
      };
    }
    return {
      crop: 'Rice (Swarna Paddy)',
      diseaseName: 'Rice Leaf Blast (Magnaporthe oryzae)',
      confidence: 93,
      severity: 'High',
      explanation: 'Diamond/spindle-shaped lesions with grey centers and dark brown borders indicate active Rice Blast infection.',
      treatment: 'Apply Tricyclazole 75% WP (0.6 g/L) or Isoprothiolane (1.5 ml/L) immediately and escalate to your local KVK officer for field verification.',
      recommendation: 'Halt nitrogen/urea top-dressing right away; maintain adequate Potassium.',
      prevention: 'Avoid continuous deep flooding, keep bunds weed-free, and broadcast a community warning to nearby farms.',
      weatherImpact: 'High coastal humidity (72%+) and overnight dew favor rapid spore spread within 48 hours.'
    };
  }

  if (sampleType === 'bacterial_blight') {
    if (language === 'Hindi') {
      return {
        crop: 'Rice (Basmati)',
        diseaseName: 'जीवाणु पत्ती झुलसा (Bacterial Leaf Blight)',
        confidence: 88,
        severity: 'High',
        explanation: 'पत्ती के किनारों पर लहरदार पीली-सफेद धारियां दिख रही हैं, जो बैक्टीरियल लीफ ब्लाइट का संकेत है।',
        treatment: 'तांबा युक्त जीवाणुनाशक (कॉपर ऑक्सीक्लोराइड 2.5 ग्राम/लीटर) का छिड़काव करें और अतिरिक्त पानी निकाल दें।',
        recommendation: 'नाइट्रोजन की खुराक कम करें और खेत से खेत में पानी का बहाव रोकें।',
        prevention: 'तेज हवा/बारिश के बाद तुरंत सिंचाई न करें।',
        weatherImpact: 'तेज हवा व वर्षा के छींटे जीवाणु को आसपास के प्लॉट तक फैला सकते हैं।'
      };
    }
    if (language === 'Odia') {
      return {
        crop: 'Rice (Basmati)',
        diseaseName: 'ଜୀବାଣୁ ପତ୍ର ପୋଡ଼ା (Bacterial Leaf Blight)',
        confidence: 88,
        severity: 'High',
        explanation: 'ପତ୍ରର ଧାରରେ ହଳଦିଆ-ଧଳା ଲହରୀ ଦାଗ ଦେଖାଯାଉଛି, ଯାହା ଜୀବାଣୁ ପତ୍ର ପୋଡ଼ା ରୋଗର ଲକ୍ଷଣ।',
        treatment: 'କପର ଅକ୍ସିକ୍ଲୋରାଇଡ୍ (୨.୫ ଗ୍ରାମ/ଲିଟର) ସ୍ପ୍ରେ କରନ୍ତୁ ଏବଂ ଜମିରୁ ଅତିରିକ୍ତ ପାଣି ନିଷ୍କାସନ କରନ୍ତୁ।',
        recommendation: 'ୟୁରିଆ ସାର କମ କରନ୍ତୁ ଏବଂ ଗୋଟିଏ ଜମିରୁ ଅନ୍ୟ ଜମିକୁ ପାଣି ବହିବାକୁ ଦିଅନ୍ତୁ ନାହିଁ।',
        prevention: 'ବର୍ଷା ଓ ପବନ ସମୟରେ ଜଳ ନିଷ୍କାସନ ଠିକ୍ ରଖନ୍ତୁ।',
        weatherImpact: 'ପବନ ଓ ବର୍ଷା ଛିଟା ଦ୍ୱାରା ଜୀବାଣୁ ଶୀଘ୍ର ବ୍ୟାପିପାରେ।'
      };
    }
    return {
      crop: 'Rice (Basmati)',
      diseaseName: 'Bacterial Leaf Blight (Xanthomonas oryzae)',
      confidence: 88,
      severity: 'High',
      explanation: 'Wavy yellow-to-straw stripes along leaf margins match Bacterial Leaf Blight commonly seen after monsoon winds.',
      treatment: 'Drain excess standing water, spray Copper Oxychloride (2.5 g/L), and notify KVK officer if >20% tillers are affected.',
      recommendation: 'Avoid nitrogen top-dressing and stop water flow from infected plots to healthy plots.',
      prevention: 'Use tolerant paddy varieties and maintain balanced Potassium.',
      weatherImpact: 'Wind-driven rain splashes rapidly transmit bacteria across neighboring paddy fields.'
    };
  }

  if (sampleType === 'healthy') {
    if (language === 'Hindi') {
      return {
        crop: 'Rice (Basmati)',
        diseaseName: 'स्वस्थ फसल - कोई रोग नहीं पाया गया',
        confidence: 95,
        severity: 'Low',
        explanation: 'पत्ती का रंग एकसमान हरा है और कोई फफूंद या जीवाणु के धब्बे नहीं दिख रहे हैं।',
        treatment: 'अभी किसी रासायनिक छिड़काव की आवश्यकता नहीं है।',
        recommendation: 'संतुलित NPK और नियमित सिंचाई बनाए रखें।',
        prevention: 'खेत की मेड़ साफ रखें और हर सप्ताह पत्तियों की जांच करते रहें।',
        weatherImpact: 'वर्तमान मौसम अनुकूल है; अधिक जलभराव से बचें।'
      };
    }
    if (language === 'Odia') {
      return {
        crop: 'Rice (Basmati)',
        diseaseName: 'ସୁସ୍ଥ ଫସଲ - କୌଣସି ରୋଗ ଚିହ୍ନଟ ହୋଇନାହିଁ',
        confidence: 95,
        severity: 'Low',
        explanation: 'ପତ୍ରର ରଙ୍ଗ ସମାନ ସବୁଜ ଅଛି ଏବଂ କୌଣସି ଦାଗ କିମ୍ବା ସଂକ୍ରମଣ ଚିହ୍ନ ଦେଖାଯାଉନାହିଁ।',
        treatment: 'ବର୍ତ୍ତମାନ କୌଣସି ରାସାୟନିକ ସ୍ପ୍ରେ ଆବଶ୍ୟକ ନାହିଁ।',
        recommendation: 'ସୁଷମ NPK ସାର ଏବଂ ନିୟମିତ ଜଳସେଚନ ଜାରି ରଖନ୍ତୁ।',
        prevention: 'ପ୍ରତି ସପ୍ତାହରେ ପତ୍ର ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ଜମି ସଫା ରଖନ୍ତୁ।',
        weatherImpact: 'ବର୍ତ୍ତମାନର ପାଗ ଅନୁକୂଳ ଅଛି; ଅତିରିକ୍ତ ପାଣି ଜମିବାକୁ ଦିଅନ୍ତୁ ନାହିଁ।'
      };
    }
    return {
      crop: 'Rice (Basmati)',
      diseaseName: 'Healthy - No Disease Detected',
      confidence: 95,
      severity: 'Low',
      explanation: 'Leaf tissue shows uniform chlorophyll density with no fungal lesions or bacterial blight streaks.',
      treatment: 'No fungicide or bactericide spray is required right now.',
      recommendation: 'Maintain balanced NPK levels and avoid excess nitrogen top-dressing.',
      prevention: 'Keep field bunds weed-free and continue weekly leaf scouting.',
      weatherImpact: 'Current microclimate is favorable; avoid prolonged standing water.'
    };
  }

  if (language === 'Hindi') {
    return {
      crop: 'Rice (Basmati)',
      diseaseName: 'ब्राउन स्पॉट (Brown Spot - Bipolaris oryzae)',
      confidence: 91,
      severity: 'Medium',
      explanation: 'पत्ती पर अंडाकार भूरे धब्बे और पीला घेरा दिखाई दे रहा है, जो धान के ब्राउन स्पॉट रोग का संकेत है।',
      treatment: 'मैन्कोजेब 75% WP (2.5 ग्राम/लीटर) या कॉपर ऑक्सीक्लोराइड (2.5 ग्राम/लीटर) का सुबह छिड़काव करें। गंभीर स्थिति में KVK कृषि विशेषज्ञ से पुष्टि करें।',
      recommendation: 'पोटाश की कमी न होने दें; संतुलित पोटाश और जिंक सल्फेट का उपयोग करें।',
      prevention: 'बीज उपचार के बाद बुवाई करें और खेत में जल निकासी सही रखें।',
      weatherImpact: 'उच्च आर्द्रता (72%+) और हल्की बारिश से फफूंद तेजी से फैल सकता है—अगले 48 घंटे में निगरानी बढ़ाएं।'
    };
  }

  if (language === 'Odia') {
    return {
      crop: 'Rice (Basmati)',
      diseaseName: 'ବ୍ରାଉନ୍ ସ୍ପଟ୍ (Brown Spot - ଧାନ ପତ୍ର ଦାଗ ରୋଗ)',
      confidence: 91,
      severity: 'Medium',
      explanation: 'ପତ୍ରରେ ଅଣ୍ଡାକାର ବାଦାମୀ ଦାଗ ଓ ହଳଦିଆ ବଳୟ ଦେଖାଯାଉଛି, ଯାହା ଧାନର ବ୍ରାଉନ୍ ସ୍ପଟ୍ ରୋଗର ଲକ୍ଷଣ।',
      treatment: 'ମ୍ୟାନ୍‌କୋଜେବ୍ 75% WP (୨.୫ ଗ୍ରାମ/ଲିଟର) କିମ୍ବା କପର ଅକ୍ସିକ୍ଲୋରାଇଡ୍ ସକାଳେ ସ୍ପ୍ରେ କରନ୍ତୁ। ଅଧିକ ସଂକ୍ରମଣ ହେଲେ KVK ଅଧିକାରୀଙ୍କ ସହିତ ପରାମର୍ଶ କରନ୍ତୁ।',
      recommendation: 'ଜମିରେ ପଟାସ୍ ଓ ଜିଙ୍କ୍ ସାରର ଅଭାବ ହେବାକୁ ଦିଅନ୍ତୁ ନାହିଁ।',
      prevention: 'ବିଶୋଧିତ ବିହନ ବ୍ୟବହାର କରନ୍ତୁ ଏବଂ ଉଚିତ ଜଳ ନିଷ୍କାସନ ବ୍ୟବସ୍ଥା ରଖନ୍ତୁ।',
      weatherImpact: 'ଅଧିକ ଆର୍ଦ୍ରତା (୭୨%+) ଯୋଗୁଁ ରୋଗ ବଢ଼ିପାରେ—ଆଗାମୀ ୪୮ ଘଣ୍ଟା ସତର୍କ ରହନ୍ତୁ।'
    };
  }

  return {
    crop: 'Rice (Basmati)',
    diseaseName: 'Rice Brown Spot (Bipolaris oryzae)',
    confidence: 91,
    severity: 'Medium',
    explanation: 'Oval brown lesions with yellow halos on paddy leaf surface match early-to-mid stage Brown Spot fungal infection.',
    treatment: 'Spray Mancozeb 75% WP (2.5 g/L) or Copper Oxychloride (2.5 g/L) in calm morning hours. Escalate to your local KVK officer if lesions cover >25% of leaves.',
    recommendation: 'Correct potassium/zinc deficiency with balanced MOP top-dressing; avoid excessive urea.',
    prevention: 'Use disease-free treated seeds and maintain proper drainage between irrigation cycles.',
    weatherImpact: 'High humidity (72%+) in Bhadrak accelerates spore spread—act within 24–48 hours before rain.'
  };
}
