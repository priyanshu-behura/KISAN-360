// Shared Gemini API caller + multilingual agricultural demo fallbacks (Node ESM)

const GEMINI_MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash'];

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
        // Try next model on 404/model errors; fail fast on invalid key (400/401/403)
        if (response.status === 404) continue;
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
  const crop = farmContext.cropType || 'Rice (Basmati)';
  const moisture = farmContext.moisture ?? 38;
  const temp = farmContext.temperature ?? 31;
  const district = farmContext.district || 'Bhadrak';

  const isWater = /water|irrigat|moisture|rain|pump|drip|पानी|सिंचाई|ଜଳ|ପାଣି/.test(q);
  const isPest = /pest|disease|spot|blast|rust|leaf|spray|रोग|कीट|ପୋକ|ରୋଗ/.test(q);
  const isScheme = /scheme|kisan|pmfby|kalia|kcc|loan|insur|subsidy|योजना|बीमा|ଯୋଜନା/.test(q);
  const isFertilizer = /fertilizer|urea|npk|nitrogen|potash|खाद|उर्वरक|ସାର/.test(q);

  if (language === 'Hindi') {
    if (isWater) {
      return `आपके ${district} खेत (${crop}) में मिट्टी की नमी अभी ${moisture}% है और तापमान ${temp}°C है। अगले 2 दिनों में हल्की बारिश की संभावना को देखते हुए अभी पंप न चलाएं; सुबह 5:30 से 6:15 बजे के बीच केवल 30 मिनट ड्रिप सिंचाई पर्याप्त होगी।`;
    }
    if (isPest) {
      return `${district} के आसपास ब्राउन स्पॉट और येलो रस्ट का मध्यम जोखिम है। पत्तियों पर भूरे धब्बे दिखने पर नीम का तेल (3 मिली/लीटर) या कॉपर ऑक्सीक्लोराइड (2.5 ग्राम/लीटर) का छिड़काव सुबह करें, और अधिक नमी में फसल सुरक्षा के लिए KVK विशेषज्ञ से सलाह लें।`;
    }
    if (isScheme) {
      return `आप PM-KISAN (₹6,000/वर्ष), PMFBY फसल बीमा, किसान क्रेडिट कार्ड (4% ब्याज पर ऋण) और ओडिशा की CM-KISAN / KALIA योजना के लिए पात्र हो सकते हैं। आवेदन केवल आधिकारिक सरकारी पोर्टल (pmkisan.gov.in / pmfby.gov.in) पर करें।`;
    }
    if (isFertilizer) {
      return `आपकी ${crop} फसल के लिए मिट्टी में नाइट्रोजन 128 mg/kg और पोटाश 195 mg/kg है। अभी वानस्पतिक अवस्था में प्रति एकड़ 20 किग्रा यूरिया की हल्की टॉप ड्रेसिंग शाम के समय करना उपयुक्त रहेगा (बारिश से ठीक पहले खाद न डालें)।`;
    }
    return `आपके ${district} स्थित ${crop} खेत का स्वास्थ्य स्कोर 82/100 है (मिट्टी की नमी ${moisture}%, तापमान ${temp}°C)। अभी स्थिति संतुलित है—सुबह-शाम पत्तियों की जांच करें और पानी की बचत के लिए निर्धारित ड्रिप शेड्यूल का पालन करें।`;
  }

  if (language === 'Odia') {
    if (isWater) {
      return `ଆପଣଙ୍କ ${district} ଜମି (${crop}) ରେ ମାଟିର ଆର୍ଦ୍ରତା ବର୍ତ୍ତମାନ ${moisture}% ଏବଂ ତାପମାତ୍ରା ${temp}°C ଅଛି। ଆଗାମୀ ବର୍ଷା ସମ୍ଭାବନା ଥିବାରୁ ଆଜି ପମ୍ପ ବନ୍ଦ ରଖନ୍ତୁ; ସକାଳ ୫:୩୦ ରୁ ୬:୧୫ ମଧ୍ୟରେ କେବଳ ୩୦ ମିନିଟ୍ ଡ୍ରିପ୍ ଜଳସେଚନ ଯଥେଷ୍ଟ ହେବ।`;
    }
    if (isPest) {
      return `${district} ଆଖପାଖରେ ବ୍ରାଉନ୍ ସ୍ପଟ୍ ଓ ପତ୍ର ପୋଡ଼ା ରୋଗର ସତର୍କତା ଅଛି। ପତ୍ରରେ ଦାଗ ଦେଖାଗଲେ ନିମ୍ବ ତେଲ (୩ ମି.ଲି./ଲିଟର) କିମ୍ବା କପର ଅକ୍ସିକ୍ଲୋରାଇଡ୍ (୨.୫ ଗ୍ରାମ/ଲିଟର) ସକାଳେ ସ୍ପ୍ରେ କରନ୍ତୁ ଏବଂ ଆବଶ୍ୟକ ହେଲେ KVK ଅଧିକାରୀଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`;
    }
    if (isScheme) {
      return `ଆପଣ PM-KISAN (ବାର୍ଷିକ ₹୬,୦୦୦), PMFBY ଫସଲ ବୀମା, KCC ଋଣ ଏବଂ ଓଡ଼ିଶାର CM-KISAN / KALIA ଯୋଜନା ପାଇଁ ଯୋଗ୍ୟ ହୋଇପାରିବେ। ସରକାରୀ ପୋର୍ଟାଲ (pmkisan.gov.in / cmkisan.odisha.gov.in) ମାଧ୍ୟମରେ ଆବେଦନ କରନ୍ତୁ।`;
    }
    if (isFertilizer) {
      return `ଆପଣଙ୍କ ${crop} ଜମିରେ ନାଇଟ୍ରୋଜେନ୍ ୧୨୮ mg/kg ଏବଂ ପଟାସ୍ ୧୯୫ mg/kg ଅଛି। ବର୍ତ୍ତମାନର ବୃଦ୍ଧି ଅବସ୍ଥାରେ ଏକର ପ୍ରତି ୨୦ କି.ଗ୍ରା. ୟୁରିଆ ସନ୍ଧ୍ୟା ସମୟରେ ପ୍ରୟୋଗ କରନ୍ତୁ (ବର୍ଷା ପୂର୍ବରୁ ସାର ଦିଅନ୍ତୁ ନାହିଁ)।`;
    }
    return `ଆପଣଙ୍କ ${district} ସ୍ଥିତ ${crop} ଜମିର ସ୍ୱାସ୍ଥ୍ୟ ସ୍କୋର ୮୨/୧୦୦ ଅଛି (ମାଟି ଆର୍ଦ୍ରତା ${moisture}%, ତାପମାତ୍ରା ${temp}°C)। ଫସଲ ସ୍ଥିତି ଉତ୍ତମ ଅଛି—ସକାଳେ ପତ୍ର ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ଜଳ ବଜେଟ ଯୋଜନା ଅନୁସରଣ କରନ୍ତୁ।`;
  }

  if (isWater) {
    return `Your ${crop} field in ${district} currently shows ${moisture}% soil moisture at ${temp}°C. With light rain expected within 48 hours, skip evening pumping and run targeted 30-minute drip irrigation at 05:30 AM to conserve water and electricity.`;
  }
  if (isPest) {
    return `Moderate fungal risk (Brown Spot / Blast) is active near ${district}. Inspect lower paddy leaves early morning; if lesions appear, apply Neem Oil (3 ml/L) or Copper Oxychloride (2.5 g/L) and escalate high-severity cases to your local KVK officer.`;
  }
  if (isScheme) {
    return `You can check benefits under PM-KISAN (₹6,000/yr), PMFBY crop insurance, Kisan Credit Card (4% interest), and Odisha's CM-KISAN / KALIA portal. Always complete final submission on official portals like pmkisan.gov.in or cmkisan.odisha.gov.in.`;
  }
  if (isFertilizer) {
    return `Current NPK telemetry for ${crop} shows Nitrogen at 128 mg/kg and Potassium at 195 mg/kg. Apply a light split top-dressing of 20 kg Urea/acre in the late afternoon only when heavy rain is not forecasted within 24 hours.`;
  }
  return `Your ${crop} plot in ${district} is in good condition (soil moisture ${moisture}%, temperature ${temp}°C). Keep monitoring lower leaves for spots and follow the Water Budget Planner to reduce pump runtime by ~30%.`;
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
