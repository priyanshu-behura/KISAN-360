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

function buildClientVoiceFallback(query: string, language: Language, farmContext: FarmContextPayload): string {
  const q = query.toLowerCase();
  const crop = farmContext.cropType || 'Rice (Basmati)';
  const moisture = farmContext.moisture ?? 38;
  const temp = farmContext.temperature ?? 31;
  const district = farmContext.district || 'Bhadrak';

  const isWater = /water|irrigat|moisture|rain|pump|drip|पानी|सिंचाई|ଜଳ|ପାଣି/.test(q);
  const isPest = /pest|disease|spot|blast|rust|leaf|spray|रोग|कीट|ପୋକ|ରୋଗ/.test(q);
  const isScheme = /scheme|kisan|pmfby|kalia|kcc|loan|insur|subsidy|योजना|बीमा|ଯୋଜନା/.test(q);

  if (language === 'Hindi') {
    if (isWater) return `आपके ${district} खेत (${crop}) में मिट्टी की नमी ${moisture}% और तापमान ${temp}°C है। अभी पंप न चलाएं; सुबह 5:30 बजे 30 मिनट ड्रिप सिंचाई पर्याप्त है।`;
    if (isPest) return `${district} क्षेत्र में ब्राउन स्पॉट की सतर्कता है। पत्तियों पर धब्बे दिखने पर नीम का तेल (3 मिली/लीटर) या कॉपर ऑक्सीक्लोराइड (2.5 ग्राम/लीटर) का छिड़काव करें।`;
    if (isScheme) return `आप PM-KISAN, PMFBY फसल बीमा, KCC और ओडिशा CM-KISAN / KALIA के पात्र हो सकते हैं। आवेदन आधिकारिक सरकारी पोर्टल पर ही करें।`;
    return `आपके ${district} स्थित ${crop} खेत का स्वास्थ्य स्कोर 82/100 है (नमी ${moisture}%, तापमान ${temp}°C)। स्थिति सामान्य है—नियमित निगरानी रखें।`;
  }

  if (language === 'Odia') {
    if (isWater) return `ଆପଣଙ୍କ ${district} ଜମି (${crop}) ରେ ମାଟି ଆର୍ଦ୍ରତା ${moisture}% ଓ ତାପମାତ୍ରା ${temp}°C ଅଛି। ସକାଳ ୫:୩୦ ରେ ୩୦ ମିନିଟ୍ ଡ୍ରିପ୍ ଜଳସେଚନ ଯଥେଷ୍ଟ ହେବ।`;
    if (isPest) return `${district} ଅଞ୍ଚଳରେ ବ୍ରାଉନ୍ ସ୍ପଟ୍ ରୋଗ ସତର୍କତା ଅଛି। ପତ୍ରରେ ଦାଗ ଦେଖାଗଲେ ନିମ୍ବ ତେଲ କିମ୍ବା କପର ଅକ୍ସିକ୍ଲୋରାଇଡ୍ ସ୍ପ୍ରେ କରନ୍ତୁ।`;
    if (isScheme) return `ଆପଣ PM-KISAN, PMFBY, KCC ଏବଂ ଓଡ଼ିଶା CM-KISAN / KALIA ଯୋଜନା ବିଷୟରେ ସରକାରୀ ପୋର୍ଟାଲରେ ଯାଞ୍ଚ କରିପାରିବେ।`;
    return `ଆପଣଙ୍କ ${district} ସ୍ଥିତ ${crop} ଜମିର ସ୍ୱାସ୍ଥ୍ୟ ସ୍କୋର ୮୨/୧୦୦ ଅଛି (ଆର୍ଦ୍ରତା ${moisture}%, ତାପମାତ୍ରା ${temp}°C)।`;
  }

  if (isWater) return `Your ${crop} field in ${district} has ${moisture}% soil moisture at ${temp}°C. Run a 30-minute morning drip cycle at 05:30 AM and avoid evening pumping.`;
  if (isPest) return `Moderate Brown Spot / Blast risk is active near ${district}. Inspect lower leaves and spray Neem Oil (3 ml/L) or Copper Oxychloride (2.5 g/L) if spots appear.`;
  if (isScheme) return `Check PM-KISAN, PMFBY, KCC, and Odisha CM-KISAN / KALIA in the Government Schemes tab, and submit applications on the linked official portals.`;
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
  sampleType?: 'brown_spot' | 'healthy' | 'invalid';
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
    // Fall back below if backend route isn't reachable (e.g., static vite preview)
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
          weatherImpact: 'Current microclimate is stable; avoid prolonged waterlogging.'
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
