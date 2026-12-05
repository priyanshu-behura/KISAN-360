import { getGeminiApiKey, callGeminiAPI, buildVoiceDemoFallback } from './_geminiShared.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const { messages = [], language = 'English', farmContext = {} } = body;

    const latestUserMsg = [...messages].reverse().find((m) => m.sender === 'user')?.text || '';
    const apiKey = getGeminiApiKey(process.env);

    if (!apiKey) {
      res.status(200).json({
        reply: buildVoiceDemoFallback({ query: latestUserMsg, language, farmContext }),
        mode: 'demo',
        reason: 'GEMINI_API_KEY not configured on server'
      });
      return;
    }

    const historyContents = messages
      .filter((_, idx) => idx !== 0)
      .map((msg) => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: String(msg.text || '') }]
      }));

    if (historyContents.length === 0 && latestUserMsg) {
      historyContents.push({ role: 'user', parts: [{ text: latestUserMsg }] });
    }

    const placeStr = [farmContext.district, farmContext.state].filter(Boolean).join(', ') || 'India';
    const weatherPart = farmContext.weatherSummary
      ? `Observed/Cached Weather: ${farmContext.weatherSummary}.`
      : `Current field temp: ${farmContext.temperature ?? 'unknown'}°C, Humidity: ${farmContext.humidity ?? 'unknown'}%.`;
    const waterPart = farmContext.waterPlanSummary
      ? `Saved Water Plan: ${farmContext.waterPlanSummary}.`
      : '';

    const systemInstruction = [
      `You are Kisan Alert 360°, an agricultural advisor helping smallholder farmers in ${placeStr}.`,
      `Respond strictly in ${language} (${language === 'Odia' ? 'Odia script ଓଡ଼ିଆ' : language === 'Hindi' ? 'Devanagari Hindi हिंदी' : 'simple plain English'}).`,
      `Farmer Context: Crop=${farmContext.cropType || 'General Crop'}, Location=${placeStr}, Soil Moisture=${farmContext.moisture ?? 'unknown'}%.`,
      weatherPart,
      waterPart,
      `Rules: Answer ONLY what the farmer asked. Keep answers short (2-4 clear sentences), practical, and free of technical jargon or raw markdown like **bold**. Never invent weather, chemical doses, or test measurements—if key details like crop or symptoms are missing, ask one brief follow-up question.`
    ]
      .filter(Boolean)
      .join(' ');

    try {
      const { text, model } = await callGeminiAPI({
        apiKey,
        systemInstruction,
        contents: historyContents
      });

      res.status(200).json({
        reply: text.replace(/\*\*/g, ''),
        mode: 'live',
        model
      });
    } catch (apiErr) {
      res.status(200).json({
        reply: buildVoiceDemoFallback({ query: latestUserMsg, language, farmContext }),
        mode: 'offline',
        reason: apiErr?.message || 'Gemini API temporarily unavailable'
      });
    }
  } catch (err) {
    res.status(400).json({ error: err?.message || 'Invalid request payload' });
  }
}
