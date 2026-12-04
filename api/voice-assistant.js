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

    const systemInstruction = [
      `You are Kisan Alert 360°, a multilingual agricultural AI companion helping small and marginal farmers in Odisha, India.`,
      `Respond strictly in ${language} (${language === 'Odia' ? 'Odia script ଓଡ଼ିଆ' : language === 'Hindi' ? 'Devanagari Hindi हिंदी' : 'clear simple English'}).`,
      `Farm Context: Crop=${farmContext.cropType || 'Rice (Basmati)'}, District=${farmContext.district || 'Bhadrak'}, Soil Moisture=${farmContext.moisture ?? 38}%, Temp=${farmContext.temperature ?? 31}°C, Humidity=${farmContext.humidity ?? 72}%.`,
      `Keep answers concise (2-4 sentences), practical, scientific, and safe. Do not use raw markdown asterisks like **bold**.`
    ].join(' ');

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
        mode: 'demo',
        reason: apiErr?.message || 'Gemini API fallback triggered'
      });
    }
  } catch (err) {
    res.status(400).json({ error: err?.message || 'Invalid request payload' });
  }
}
