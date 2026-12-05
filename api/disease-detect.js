import { getGeminiApiKey, callGeminiAPI, cleanJsonResponse, buildDiseaseDemoFallback } from './_geminiShared.js';

const STAGE1_PROMPT = `You are a helpful agricultural image pre-screener built for ordinary low-end rural smartphone photos in India.

Analyze the uploaded image carefully. Farmers often take photos with slight motion blur, uneven sunlight, imperfect framing, or multiple crop leaves together.
Accept the image whenever a crop leaf or plant canopy region is still analyzable for spotting disease/healthy signs.
Reject ONLY if the image is completely unusable (vehicles, people, buildings, blank screen, screenshots/text only, or severe blur where no plant leaf surface is recognizable).

Answer ONLY with a JSON object in this exact schema:
{
  "isPlant": boolean,
  "isCropLeaf": boolean,
  "isClearlyVisible": boolean,
  "singleLeaf": boolean,
  "focusRegion": string,
  "imageQualityNote": string,
  "detectedObject": string,
  "rejectionReasons": string[]
}

Set "isPlant", "isCropLeaf", and "isClearlyVisible" to true even if there are multiple leaves or minor blur, as long as leaf surface texture/spots can be examined. Set "singleLeaf" to false only as a gentle framing note if needed, NOT to reject a usable multi-leaf canopy photo. Mention the main leaf region you will inspect in "focusRegion".`;

function buildStage2Prompt(language, farmContext) {
  const locationStr = [farmContext?.district, farmContext?.state].filter(Boolean).join(', ') || 'India';
  return `You are an experienced agricultural crop doctor advising farmers in ${locationStr}.
Inspect the main crop leaf region carefully (even if the smartphone photo has slight blur or multiple leaves in frame).
Write explanation, treatment, recommendation, prevention, and weatherImpact in ${language}.
Current farm context: Crop=${farmContext?.cropType || 'Crop Leaf'}, Location=${locationStr}, Humidity=${farmContext?.humidity ?? 'N/A'}%, Temp=${farmContext?.temperature ?? 'N/A'}°C.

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

Safety Rule: Never guarantee a disease diagnosis if lighting, blur, or symptoms are unclear—if evidence is insufficient, set confidence strictly below 70 and advise consulting a local KVK or agriculture officer.`;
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

    // Interactive sample leaf buttons always use deterministic demo responses
    if (sampleType) {
      res.status(200).json({
        data: buildDiseaseDemoFallback({ stage, sampleType, language }),
        mode: 'demo',
        reason: 'Interactive sample leaf test'
      });
      return;
    }

    const apiKey = getGeminiApiKey(process.env);
    if (!apiKey) {
      res.status(200).json({
        unavailable: true,
        mode: 'offline',
        reason: 'Live image diagnosis requires GEMINI_API_KEY configured on the server.'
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
        unavailable: true,
        mode: 'offline',
        reason: apiErr?.message || 'Gemini Vision temporarily unreachable'
      });
    }
  } catch (err) {
    res.status(400).json({ error: err?.message || 'Invalid request payload' });
  }
}
