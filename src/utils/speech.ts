import type { Language } from '../context/AppContext';

export const LANGUAGE_CODES: Record<Language, string> = {
  English: 'en-IN',
  Hindi: 'hi-IN',
  Odia: 'or-IN'
};

export interface SpeakResult {
  spoken: boolean;
  source?: 'browser' | 'cloud_tts';
  reason?: 'unsupported' | 'odia_voice_unavailable' | 'voice_unavailable';
}

let activeAudioElement: HTMLAudioElement | null = null;

export function stopAllSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (activeAudioElement) {
    activeAudioElement.pause();
    activeAudioElement.src = '';
    activeAudioElement = null;
  }
}

function getVoicesAsync(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return Promise.resolve([]);
  }
  const existing = window.speechSynthesis.getVoices();
  if (existing.length > 0) return Promise.resolve(existing);

  return new Promise((resolve) => {
    let resolved = false;
    const finish = () => {
      if (resolved) return;
      resolved = true;
      resolve(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.addEventListener('voiceschanged', finish, { once: true });
    setTimeout(finish, 450);
  });
}

export function findVoiceForLanguage(voices: SpeechSynthesisVoice[], lang: Language): SpeechSynthesisVoice | null {
  if (lang === 'Odia') {
    // Strictly match genuine Odia voices ONLY — never substitute a Hindi voice for Odia text
    return (
      voices.find((v) => {
        const l = v.lang.toLowerCase();
        const n = v.name.toLowerCase();
        return l === 'or-in' || l === 'or' || l.startsWith('or-') || n.includes('odia') || n.includes('oriya');
      }) || null
    );
  }

  if (lang === 'Hindi') {
    return (
      voices.find((v) => v.lang.toLowerCase() === 'hi-in') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
      null
    );
  }

  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    null
  );
}

export async function isOdiaVoiceSupported(): Promise<boolean> {
  const voices = await getVoicesAsync();
  if (findVoiceForLanguage(voices, 'Odia')) return true;
  try {
    const res = await fetch('/api/tts?check=1');
    if (res.ok) {
      const data = await res.json();
      return Boolean(data?.odiaAvailable);
    }
  } catch {
    // ignore
  }
  return false;
}

export async function speakText(text: string, lang: Language, volume = 1): Promise<SpeakResult> {
  stopAllSpeech();
  const cleanText = text.trim();
  if (!cleanText) return { spoken: false, reason: 'unsupported' };

  const voices = await getVoicesAsync();
  const matchedVoice = findVoiceForLanguage(voices, lang);

  // 1. If a genuine matching voice exists on this browser/device, speak with it
  if (matchedVoice && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.voice = matchedVoice;
    utterance.lang = matchedVoice.lang || LANGUAGE_CODES[lang];
    utterance.volume = Math.max(0, Math.min(1, volume));
    window.speechSynthesis.speak(utterance);
    return { spoken: true, source: 'browser' };
  }

  // 2. For Odia when device lacks an Odia Web Speech voice, check /api/tts cloud TTS (or-IN)
  if (lang === 'Odia') {
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanText, language: 'Odia', langCode: 'or-IN' })
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.audioBase64) {
          const audio = new Audio(`data:${data.mimeType || 'audio/mp3'};base64,${data.audioBase64}`);
          audio.volume = Math.max(0, Math.min(1, volume));
          activeAudioElement = audio;
          await audio.play();
          return { spoken: true, source: 'cloud_tts' };
        }
      }
    } catch {
      // cloud TTS unavailable; do NOT fall back to Hindi voice
    }
    return { spoken: false, reason: 'odia_voice_unavailable' };
  }

  // 3. For English/Hindi if speechSynthesis exists without an explicit voice list (e.g., mobile WebView)
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = LANGUAGE_CODES[lang];
    utterance.volume = Math.max(0, Math.min(1, volume));
    window.speechSynthesis.speak(utterance);
    return { spoken: true, source: 'browser' };
  }

  return { spoken: false, reason: 'unsupported' };
}
