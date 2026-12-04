import type { Language } from '../context/AppContext';

export interface VoiceMessageInput {
  sender: 'user' | 'ai';
  text: string;
}

export interface FarmContextPayload {
  cropType?: string;
  district?: string;
  moisture?: number;
  temperature?: number;
  humidity?: number;
}

export interface VoiceReplyResult {
  reply: string;
  mode: 'live' | 'demo';
  reason?: string;
}

export interface DiseaseValidationData {
  isPlant: boolean;
  isCropLeaf: boolean;
  isClearlyVisible: boolean;
  singleLeaf: boolean;
  detectedObject: string;
  rejectionReasons: string[];
}

export interface DiseaseDiagnosisData {
  crop: string;
  diseaseName: string;
  confidence: number;
  severity: 'Low' | 'Medium' | 'High';
  explanation: string;
  treatment: string;
  recommendation: string;
  prevention: string;
  weatherImpact: string;
}

export type SampleLeafType =
  | 'brown_spot'
  | 'rice_blast'
  | 'bacterial_blight'
  | 'healthy'
  | 'low_confidence'
  | 'invalid';

function buildClientVoiceFallback(query: string, language: Language, farmContext: FarmContextPayload): string {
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
    if (isNeighbor) return `${district} में 3.2 किमी दूर पड़ोसी खेतों में राइस ब्लास्ट / ब्राउन स्पॉट मिला है। सुबह पत्तियों की जांच करें और नीम तेल या ट्राइसाइक्लाजोल (0.6 ग्राम/लीटर) का छिड़काव करें।`;
    if (isWater) return `आपके ${district} खेत (${crop}) में मिट्टी की नमी ${moisture}% और तापमान ${temp}°C है। अभी पंप न चलाएं; सुबह 5:30 बजे 30 मिनट ड्रिप सिंचाई पर्याप्त है।`;
    if (isPest) return `${district} क्षेत्र में ब्राउन स्पॉट की सतर्कता है। पत्तियों पर धब्बे दिखने पर नीम का तेल (3 मिली/लीटर) या मैन्कोजेब (2.5 ग्राम/लीटर) का छिड़काव करें।`;
    if (isScheme) return `आप PM-KISAN, ओडिशा CM-KISAN / KALIA, PMFBY, बलराम योजना और KCC के पात्र हो सकते हैं। आवेदन आधिकारिक सरकारी पोर्टल पर ही करें।`;
    if (isFertilizer) return `आपकी ${crop} फसल में नाइट्रोजन 128 mg/kg और पोटाश 195 mg/kg है। अभी 20 किग्रा यूरिया/एकड़ शाम के समय दें।`;
    if (isKvk) return `बिना स्मार्टफोन वाले किसानों के लिए किसान मित्र ग्राम एजेंट (योजनाबद्ध) और KVK विशेषज्ञ परामर्श उपलब्ध है।`;
    return `आपके ${district} स्थित ${crop} खेत का स्वास्थ्य स्कोर 82/100 है (नमी ${moisture}%, तापमान ${temp}°C)। स्थिति सामान्य है—नियमित निगरानी रखें।`;
  }

  if (language === 'Odia') {
    if (isNeighbor) return `${district} ରେ ୩.୨ କି.ମି. ଦୂର ପଡ଼ିଶା ଜମିରେ ବ୍ଲାଷ୍ଟ / ବ୍ରାଉନ୍ ସ୍ପଟ୍ ଦେଖାଯାଇଛି। ସକାଳେ ପତ୍ର ଯାଞ୍ଚ କରି ନିମ୍ବ ତେଲ କିମ୍ବା ଟ୍ରାଇସାଇକ୍ଲାଜୋଲ୍ ସ୍ପ୍ରେ କରନ୍ତୁ।`;
    if (isWater) return `ଆପଣଙ୍କ ${district} ଜମି (${crop}) ରେ ମାଟି ଆର୍ଦ୍ରତା ${moisture}% ଓ ତାପମାତ୍ରା ${temp}°C ଅଛି। ସକାଳ ୫:୩୦ ରେ ୩୦ ମିନିଟ୍ ଡ୍ରିପ୍ ଜଳସେଚନ ଯଥେଷ୍ଟ ହେବ।`;
    if (isPest) return `${district} ଅଞ୍ଚଳରେ ବ୍ରାଉନ୍ ସ୍ପଟ୍ ରୋଗ ସତର୍କତା ଅଛି। ପତ୍ରରେ ଦାଗ ଦେଖାଗଲେ ନିମ୍ବ ତେଲ କିମ୍ବା ମ୍ୟାନ୍‌କୋଜେବ୍ ସ୍ପ୍ରେ କରନ୍ତୁ।`;
    if (isScheme) return `ଆପଣ PM-KISAN, ଓଡ଼ିଶା CM-KISAN / KALIA, PMFBY, ବଳରାମ ଯୋଜନା ଏବଂ KCC ବିଷୟରେ ସରକାରୀ ପୋର୍ଟାଲରେ ଯାଞ୍ଚ କରିପାରିବେ।`;
    if (isFertilizer) return `ଆପଣଙ୍କ ${crop} ଜମିରେ ନାଇଟ୍ରୋଜେନ୍ ୧୨୮ mg/kg ଓ ପଟାସ୍ ୧୯୫ mg/kg ଅଛି। ଏକର ପ୍ରତି ୨୦ କି.ଗ୍ରା. ୟୁରିଆ ସନ୍ଧ୍ୟାରେ ଦିଅନ୍ତୁ।`;
    if (isKvk) return `ସ୍ମାର୍ଟଫୋନ୍ ନଥିବା ଚାଷୀଙ୍କ ପାଇଁ କିସାନ ମିତ୍ର ଗ୍ରାମ ଏଜେଣ୍ଟ (ଯୋଜନାବଦ୍ଧ) ଏବଂ KVK ବିଶେଷଜ୍ଞ ପରାମର୍ଶ ଉପଲବ୍ଧ।`;
    return `ଆପଣଙ୍କ ${district} ସ୍ଥିତ ${crop} ଜମିର ସ୍ୱାସ୍ଥ୍ୟ ସ୍କୋର ୮୨/୧୦୦ ଅଛି (ଆର୍ଦ୍ରତା ${moisture}%, ତାପମାତ୍ରା ${temp}°C)।`;
  }

  if (isNeighbor) return `Active community alert 3.2 km south of ${district} (Rice Blast & Brown Spot). Scout leaves at dawn and apply Neem Oil (3 ml/L) or Tricyclazole (0.6 g/L).`;
  if (isWater) return `Your ${crop} field in ${district} has ${moisture}% soil moisture at ${temp}°C. Run a 30-minute morning drip cycle at 05:30 AM and skip evening pumping.`;
  if (isPest) return `Moderate Brown Spot / Blast risk is active near ${district}. Inspect lower leaves and spray Mancozeb (2.5 g/L) or Neem Oil (3 ml/L) if lesions appear.`;
  if (isScheme) return `Check PM-KISAN, Odisha CM-KISAN / KALIA, Balaram Yojana, PMFBY, and KCC in the Government Schemes tab, then submit on official portals.`;
  if (isFertilizer) return `Soil NPK shows Nitrogen 128 mg/kg and Potassium 195 mg/kg. Apply 20 kg Urea/acre in late afternoon if no heavy rain is expected.`;
  if (isKvk) return `Planned Kisan Mitra village agents help non-smartphone farmers, while high-risk AI cases escalate directly to verified KVK officers.`;
  return `Your ${crop} field in ${district} is healthy (moisture ${moisture}%, temp ${temp}°C). Follow the Water Budget Planner to conserve water and electricity.`;
}

export async function requestVoiceReply(
  messages: VoiceMessageInput[],
  language: Language,
  farmContext: FarmContextPayload
): Promise<VoiceReplyResult> {
  try {
    const res = await fetch('/api/voice-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, language, farmContext })
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.reply) {
        return { reply: data.reply, mode: data.mode || 'demo', reason: data.reason };
      }
    }
  } catch {
    // Fall back gracefully when running static preview or offline
  }

  const lastUser = [...messages].reverse().find((m) => m.sender === 'user')?.text || '';
  return {
    reply: buildClientVoiceFallback(lastUser, language, farmContext),
    mode: 'demo',
    reason: 'Local offline fallback'
  };
}

export async function requestDiseaseAnalysis<T>(payload: {
  stage: 'validate' | 'diagnose';
  imageBase64?: string;
  mimeType?: string;
  language: Language;
  farmContext: FarmContextPayload;
  sampleType?: SampleLeafType;
}): Promise<{ data: T; mode: 'live' | 'demo'; reason?: string }> {
  try {
    const res = await fetch('/api/disease-detect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const json = await res.json();
      if (json?.data) {
        return { data: json.data as T, mode: json.mode || 'demo', reason: json.reason };
      }
    }
  } catch {
    // Fall back below if backend route isn't reachable
  }

  if (payload.stage === 'validate') {
    const isInvalid = payload.sampleType === 'invalid';
    return {
      mode: 'demo',
      reason: 'Local offline fallback',
      data: {
        isPlant: !isInvalid,
        isCropLeaf: !isInvalid,
        isClearlyVisible: true,
        singleLeaf: !isInvalid,
        detectedObject: isInvalid ? 'Non-crop image (demo check)' : 'Rice (Paddy) leaf',
        rejectionReasons: isInvalid ? ['Demo check: upload a clear single crop leaf photo.'] : []
      } as T
    };
  }

  if (payload.sampleType === 'low_confidence') {
    return {
      mode: 'demo',
      reason: 'Safety threshold demo',
      data: {
        crop: 'Rice (Paddy)',
        diseaseName: 'Uncertain Leaf Lesion',
        confidence: 54,
        severity: 'Medium',
        explanation: 'Image is slightly blurry (54% confidence, below 70% threshold). Please upload a sharper photo or consult a KVK officer.',
        treatment: 'Hold chemical spray until confirmed.',
        recommendation: 'Retake photo in natural daylight.',
        prevention: 'Morning leaf scouting.',
        weatherImpact: 'Monitor humidity closely.'
      } as T
    };
  }

  if (payload.sampleType === 'rice_blast') {
    return {
      mode: 'demo',
      reason: 'Local offline fallback',
      data: {
        crop: 'Rice (Swarna Paddy)',
        diseaseName: payload.language === 'Hindi' ? 'राइस लीफ ब्लास्ट (Rice Blast)' : payload.language === 'Odia' ? 'ଧାନ ପତ୍ର ବ୍ଲାଷ୍ଟ ରୋଗ (Rice Blast)' : 'Rice Leaf Blast (Magnaporthe oryzae)',
        confidence: 93,
        severity: 'High',
        explanation: 'Spindle-shaped lesions with grey centers and dark brown borders indicate active Rice Blast.',
        treatment: 'Spray Tricyclazole 75% WP (0.6 g/L) immediately and escalate to your local KVK officer.',
        recommendation: 'Halt nitrogen/urea top-dressing right away; maintain Potassium.',
        prevention: 'Avoid continuous flooding and warn nearby community farms.',
        weatherImpact: 'High coastal humidity (72%+) favors rapid spread within 48 hours.'
      } as T
    };
  }

  if (payload.sampleType === 'bacterial_blight') {
    return {
      mode: 'demo',
      reason: 'Local offline fallback',
      data: {
        crop: 'Rice (Basmati)',
        diseaseName: payload.language === 'Hindi' ? 'जीवाणु पत्ती झुलसा (Bacterial Blight)' : payload.language === 'Odia' ? 'ଜୀବାଣୁ ପତ୍ର ପୋଡ଼ା (Bacterial Blight)' : 'Bacterial Leaf Blight (Xanthomonas oryzae)',
        confidence: 88,
        severity: 'High',
        explanation: 'Wavy yellow-to-straw stripes along leaf margins match Bacterial Leaf Blight.',
        treatment: 'Drain excess standing water and spray Copper Oxychloride (2.5 g/L).',
        recommendation: 'Avoid nitrogen top-dressing and stop water flow between plots.',
        prevention: 'Use tolerant paddy varieties and balanced Potassium.',
        weatherImpact: 'Wind-driven rain splashes transmit bacteria rapidly across neighboring fields.'
      } as T
    };
  }

  const isHealthy = payload.sampleType === 'healthy';
  return {
    mode: 'demo',
    reason: 'Local offline fallback',
    data: (isHealthy
      ? {
          crop: 'Rice (Basmati)',
          diseaseName: payload.language === 'Hindi' ? 'स्वस्थ फसल - कोई रोग नहीं' : payload.language === 'Odia' ? 'ସୁସ୍ଥ ଫସଲ - ରୋଗ ନାହିଁ' : 'Healthy - No Disease Detected',
          confidence: 95,
          severity: 'Low',
          explanation: 'Leaf tissue looks healthy with uniform green chlorophyll and no active fungal lesions.',
          treatment: 'No fungicide spray required right now.',
          recommendation: 'Maintain balanced NPK fertilization and scheduled drip irrigation.',
          prevention: 'Continue weekly leaf inspections and keep bunds weed-free.',
          weatherImpact: 'Current microclimate is favorable; avoid prolonged waterlogging.'
        }
      : {
          crop: 'Rice (Basmati)',
          diseaseName: payload.language === 'Hindi' ? 'ब्राउन स्पॉट (Brown Spot)' : payload.language === 'Odia' ? 'ବ୍ରାଉନ୍ ସ୍ପଟ୍ (ଧାନ ପତ୍ର ଦାଗ)' : 'Rice Brown Spot (Bipolaris oryzae)',
          confidence: 91,
          severity: 'Medium',
          explanation: 'Oval brown spots with yellow halos detected on paddy leaf, typical of Brown Spot fungal infection.',
          treatment: 'Apply Mancozeb 75% WP (2.5 g/L) or Copper Oxychloride (2.5 g/L) during calm morning hours.',
          recommendation: 'Ensure adequate Potassium and Zinc nutrition; avoid excess nitrogen.',
          prevention: 'Use treated seeds and maintain proper field drainage.',
          weatherImpact: 'High humidity (72%+) in Bhadrak increases spore spread over the next 48 hours.'
        }) as T
  };
}
