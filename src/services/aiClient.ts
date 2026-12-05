import type { Language } from '../context/AppContext';

export interface VoiceMessageInput {
  sender: 'user' | 'ai';
  text: string;
}

export interface FarmContextPayload {
  cropType?: string;
  district?: string;
  state?: string;
  moisture?: number;
  temperature?: number;
  humidity?: number;
  weatherSummary?: string;
  waterPlanSummary?: string;
}

export interface VoiceReplyResult {
  reply: string;
  mode: 'live' | 'demo' | 'offline';
  reason?: string;
}

export interface DiseaseValidationData {
  isPlant: boolean;
  isCropLeaf: boolean;
  isClearlyVisible: boolean;
  singleLeaf: boolean;
  focusRegion?: string;
  imageQualityNote?: string;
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

function buildHonestOfflineGuidance(query: string, language: Language, farmContext: FarmContextPayload): string {
  const q = query.toLowerCase();
  const crop = farmContext.cropType || 'your crop';
  const place = [farmContext.district, farmContext.state].filter(Boolean).join(', ') || 'your saved location';
  const weatherLine = farmContext.weatherSummary ? ` Cached weather: ${farmContext.weatherSummary}.` : '';
  const waterLine = farmContext.waterPlanSummary ? ` Saved water plan: ${farmContext.waterPlanSummary}.` : '';

  const isWater = /water|irrigat|moisture|rain|pump|drip|पानी|सिंचाई|ଜଳ|ପାଣି/.test(q);
  const isPest = /pest|disease|spot|rust|leaf|spray|रोग|कीट|ପୋକ|ରୋଗ|ଦାଗ/.test(q);
  const isScheme = /scheme|kisan|pmfby|kalia|balaram|kcc|loan|insur|subsidy|योजना|बीमा|ଯୋଜନା/.test(q);

  if (language === 'Hindi') {
    if (isWater) {
      return `ऑफलाइन स्थानीय सलाह (${crop}, ${place}): सिंचाई तय करने के लिए 'पानी का प्लान' में अपने बोरवेल/तालाब का पानी और खेत का क्षेत्रफल जांचें।${weatherLine}${waterLine} इंटरनेट जुड़ने पर Gemini से लाइव उत्तर मिल सकेगा।`;
    }
    if (isPest) {
      return `ऑफलाइन सलाह (${crop}): पत्तियों की साफ फोटो दिन की रोशनी में लें और इंटरनेट आने पर 'फसल की जांच' करें। यदि धब्बे तेजी से बढ़ रहे हों तो नजदीकी KVK विशेषज्ञ से संपर्क करें।`;
    }
    if (isScheme) {
      return `आप 'सरकारी योजनाएं' टैब में PM-KISAN, PMFBY, KCC और राज्य योजनाओं की पात्रता ऑफलाइन भी देख सकते हैं; आवेदन केवल आधिकारिक वेबसाइट पर होता है।`;
    }
    return `अभी इंटरनेट/Gemini उपलब्ध नहीं है। यह आपके सेव किए गए खेत (${crop}, ${place}) की स्थानीय जानकारी है।${weatherLine}${waterLine}`;
  }

  if (language === 'Odia') {
    if (isWater) {
      return `ଅଫଲାଇନ୍ ସ୍ଥାନୀୟ ପରାମର୍ଶ (${crop}, ${place}): ପାଣି ଯୋଜନା ଟ୍ୟାବ୍‌ରେ ଆପଣଙ୍କ ଜମିର ଆକାର ଓ ବୋରୱେଲ୍/ପୋଖରୀ ପାଣି ହିସାବ ଦେଖନ୍ତୁ।${weatherLine}${waterLine}`;
    }
    if (isPest) {
      return `ଅଫଲାଇନ୍ ପରାମର୍ଶ (${crop}): ଦିନ ଆଲୋକରେ ପତ୍ରର ଫଟୋ ଉଠାନ୍ତୁ ଓ ଇଣ୍ଟରନେଟ୍ ଆସିଲେ ଯାଞ୍ଚ କରନ୍ତୁ। ରୋଗ ବଢ଼ୁଥିଲେ KVK ବିଶେଷଜ୍ଞଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`;
    }
    if (isScheme) {
      return `ଆପଣ 'ସରକାରୀ ଯୋଜନା' ଟ୍ୟାବ୍‌ରେ PM-KISAN, CM-KISAN / KALIA, PMFBY ଓ KCC ସୂଚନା ଦେଖିପାରିବେ।`;
    }
    return `ବର୍ତ୍ତମାନ ଇଣ୍ଟରନେଟ୍/Gemini ଉପଲବ୍ଧ ନାହିଁ। ଏହା ଆପଣଙ୍କ ସଞ୍ଚିତ ଜମି (${crop}, ${place}) ଆଧାରିତ ସ୍ଥାନୀୟ ସୂଚନା।${weatherLine}${waterLine}`;
  }

  if (isWater) {
    return `Offline Local Guidance (${crop}, ${place}): Open Water Plan to check your saved water sources and effective rain schedule.${weatherLine}${waterLine} Reconnect to ask Gemini for live advice.`;
  }
  if (isPest) {
    return `Offline Guidance (${crop}): Take a clear daylight photo of the leaf and scan it once internet returns, or contact your local KVK officer before spraying.`;
  }
  if (isScheme) {
    return `You can browse PM-KISAN, CM-KISAN, PMFBY, Balaram Yojana, and KCC offline in the Govt. Schemes tab; applications open on official portals when online.`;
  }
  return `Gemini AI is currently unreachable (offline or server unavailable). Showing saved local context for ${crop} (${place}).${weatherLine}${waterLine}`;
}

export async function requestVoiceReply(
  messages: VoiceMessageInput[],
  language: Language,
  farmContext: FarmContextPayload
): Promise<VoiceReplyResult> {
  const lastUser = [...messages].reverse().find((m) => m.sender === 'user')?.text || '';

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return {
      reply: buildHonestOfflineGuidance(lastUser, language, farmContext),
      mode: 'offline',
      reason: 'Device is offline'
    };
  }

  try {
    const res = await fetch('/api/voice-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, language, farmContext })
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.reply) {
        return {
          reply: data.reply,
          mode: data.mode === 'live' ? 'live' : data.mode === 'demo' ? 'demo' : 'offline',
          reason: data.reason
        };
      }
    }
  } catch {
    // Fall back honestly below
  }

  return {
    reply: buildHonestOfflineGuidance(lastUser, language, farmContext),
    mode: 'offline',
    reason: 'Backend/Gemini unreachable'
  };
}

export async function requestDiseaseAnalysis<T>(payload: {
  stage: 'validate' | 'diagnose';
  imageBase64?: string;
  mimeType?: string;
  language: Language;
  farmContext: FarmContextPayload;
  sampleType?: SampleLeafType;
}): Promise<{ data?: T; mode: 'live' | 'demo' | 'offline'; unavailable?: boolean; reason?: string }> {
  // Real uploaded image when browser is offline: never fake a disease result
  if (!payload.sampleType && typeof navigator !== 'undefined' && !navigator.onLine) {
    return {
      mode: 'offline',
      unavailable: true,
      reason: 'You are offline. Live crop leaf photo diagnosis needs an internet connection. You can still test the interactive sample leaves below or consult KVK.'
    };
  }

  try {
    const res = await fetch('/api/disease-detect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const json = await res.json();
      if (json?.unavailable) {
        return {
          mode: 'offline',
          unavailable: true,
          reason: json.reason || 'Live image analysis is temporarily unavailable.'
        };
      }
      if (json?.data) {
        return { data: json.data as T, mode: json.mode || 'demo', reason: json.reason };
      }
    }
  } catch {
    if (!payload.sampleType) {
      return {
        mode: 'offline',
        unavailable: true,
        reason: 'Could not reach the AI vision service. Please check your connection and try again.'
      };
    }
  }

  // Deterministic demo fallback ONLY for explicit sample buttons when server route is unreachable
  if (!payload.sampleType) {
    return {
      mode: 'offline',
      unavailable: true,
      reason: 'Image diagnosis service is currently unavailable.'
    };
  }

  if (payload.stage === 'validate') {
    const isInvalid = payload.sampleType === 'invalid';
    return {
      mode: 'demo',
      reason: 'Sample leaf check',
      data: {
        isPlant: !isInvalid,
        isCropLeaf: !isInvalid,
        isClearlyVisible: true,
        singleLeaf: !isInvalid,
        focusRegion: 'Center paddy leaf blade',
        detectedObject: isInvalid ? 'Non-crop image (demo check)' : 'Rice (Paddy) leaf',
        rejectionReasons: isInvalid ? ['Demo check: upload a crop leaf photo.'] : []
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
      reason: 'Sample leaf diagnosis',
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
      reason: 'Sample leaf diagnosis',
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
    reason: 'Sample leaf diagnosis',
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
