// Optional Cloud Text-to-Speech endpoint for Odia (or-IN) when device lacks a native Odia voice.
// Uses Google Cloud Text-to-Speech REST API if GOOGLE_CLOUD_TTS_KEY is configured in environment variables.

export default async function handler(req, res) {
  const apiKey = (process.env.GOOGLE_CLOUD_TTS_KEY || '').trim();

  if (req.method === 'GET') {
    res.status(200).json({ odiaAvailable: Boolean(apiKey) });
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const { text = '', langCode = 'or-IN' } = body;

    if (!apiKey) {
      res.status(200).json({ available: false, reason: 'GOOGLE_CLOUD_TTS_KEY not configured' });
      return;
    }

    if (!String(text).trim()) {
      res.status(400).json({ error: 'Missing text' });
      return;
    }

    const ttsResponse = await fetch(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: { text: String(text).slice(0, 1200) },
          voice: { languageCode: langCode, ssmlGender: 'FEMALE' },
          audioConfig: { audioEncoding: 'MP3' }
        })
      }
    );

    if (!ttsResponse.ok) {
      res.status(200).json({ available: false, reason: `Cloud TTS HTTP ${ttsResponse.status}` });
      return;
    }

    const data = await ttsResponse.json();
    if (!data?.audioContent) {
      res.status(200).json({ available: false, reason: 'No audio returned' });
      return;
    }

    res.status(200).json({
      available: true,
      audioBase64: data.audioContent,
      mimeType: 'audio/mp3'
    });
  } catch (err) {
    res.status(200).json({ available: false, reason: err?.message || 'TTS error' });
  }
}
