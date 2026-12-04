import { getGeminiApiKey, callGeminiAPI, cleanJsonResponse, buildDiseaseDemoFallback } from './_geminiShared.js';

const STAGE1_PROMPT = `You are a strict agricultural image classifier. Analyze the uploaded image carefully.

Answer ONLY with a JSON object in this exact schema:
{
  "isPlant": boolean,
  "isCropLeaf": boolean,
  "isClearlyVisible": boolean,
  "singleLeaf": boolean,
  "detectedObject": string,
  "rejectionReasons": string[]
}

Reject non-plant images (vehicles, people, animals, buildings, phones, screenshots, memes, blank images). Only set all boolean fields to true for a clearly photographed single crop leaf.`;

function buildStage2Prompt(language, farmContext) {
  return `You are an expert crop disease diagnostic AI for Indian smallholder farmers. Diagnose any disease on the crop leaf.
Write explanation, treatment, recommendation, prevention, and weatherImpact in ${language}.
Current farm context: Crop=${farmContext?.cropType || 'Rice (Basmati)'}, District=${farmContext?.district || 'Bhadrak'}, Humidity=${farmContext?.humidity ?? 72}%, Temp=${farmContext?.temperature ?? 31}°C.

Respond ONLY with a JSON object in this exact schema:
{
  "crop": string,
  "diseaseName": string,
  "confidence": number,
  "severity": "Low" | "Medium" | "High",
  "explanation": string,
  "treatment": string,
  "recommendation": string,
  "prevention": string,
  "weatherImpact": string
}

If uncertain, set confidence below 70 and explain why.`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const {
      stage = 'validate',
      imageBase64 = '',
      mimeType = 'image/jpeg',
      language = 'English',
      farmContext = {},
      sampleType
    } = body;

    const apiKey = getGeminiApiKey(process.env);

    // Explicit demo sample or missing API key -> deterministic demo response
    if (sampleType || !apiKey) {
      res.status(200).json({
        data: buildDiseaseDemoFallback({ stage, sampleType: sampleType || 'brown_spot', language }),
        mode: 'demo',
        reason: sampleType ? 'Interactive sample leaf test' : 'GEMINI_API_KEY not configured on server'
      });
      return;
    }

    if (!imageBase64) {
      res.status(400).json({ error: 'Missing imageBase64 payload' });
      return;
    }

    const prompt = stage === 'validate' ? STAGE1_PROMPT : buildStage2Prompt(language, farmContext);

    try {
      const { text, model } = await callGeminiAPI({
        apiKey,
        contents: prompt,
        inlineImage: { mimeType, data: imageBase64 },
        jsonMode: true
      });

      const parsed = JSON.parse(cleanJsonResponse(text));
      res.status(200).json({
        data: parsed,
        mode: 'live',
        model
      });
    } catch (apiErr) {
      res.status(200).json({
        data: buildDiseaseDemoFallback({ stage, sampleType: 'brown_spot', language }),
        mode: 'demo',
        reason: apiErr?.message || 'Gemini Vision fallback triggered'
      });
    }
  } catch (err) {
    res.status(400).json({ error: err?.message || 'Invalid request payload' });
  }
}
