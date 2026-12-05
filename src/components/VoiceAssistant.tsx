import React, { useState, useEffect, useRef } from 'react';
import { Mic, Send, Volume2, ShieldCheck, Sparkles, Bot, User, AlertCircle, MapPin, Sprout, Thermometer, Droplets } from 'lucide-react';
import { useApp, type Language } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';
import { requestVoiceReply } from '../services/aiClient';
import { LANGUAGE_CODES, speakText, stopAllSpeech, isOdiaVoiceSupported } from '../utils/speech';
import { loadCachedWeather } from '../utils/weather';

interface Message {
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const WELCOME_MESSAGES: Record<Language, string> = {
  English:
    'Namaste! Tap the big microphone above or choose a question below. I can help you with watering, crop diseases, fertilizers, weather, and government schemes.',
  Hindi:
    'नमस्ते! ऊपर बड़े माइक पर क्लिक करें या नीचे कोई सवाल चुनें। मैं सिंचाई, फसल रोग, खाद, मौसम और सरकारी योजनाओं में आपकी मदद कर सकता हूँ।',
  Odia:
    'ନମସ୍କାର! ଉପରେ ଥିବା ବଡ଼ ମାଇକ୍ ଦବାନ୍ତୁ କିମ୍ବା ତଳୁ ଏକ ପ୍ରଶ୍ନ ବାଛନ୍ତୁ। ମୁଁ ପାଣି ଯୋଜନା, ଫସଲ ରୋଗ, ସାର, ପାଗ ଏବଂ ସରକାରୀ ଯୋଜନା ବିଷୟରେ ସାହାଯ୍ୟ କରିପାରିବି।'
};

const QUICK_PROMPTS: Record<Language, string[]> = {
  English: [
    'Should I water my paddy field today?',
    'Leaves have brown spots — what should I spray?',
    'Neighbor reported disease 3km away — what to do?',
    'Which government schemes can I apply for?',
    'How much Urea should I use right now?',
    'How can Kisan Mitra or KVK officer help?'
  ],
  Hindi: [
    'क्या आज मुझे धान के खेत में पानी देना चाहिए?',
    'पत्तियों पर भूरे धब्बे हैं — क्या छिड़काव करें?',
    'पड़ोस में 3 किमी दूर रोग दिखा है — क्या करें?',
    'मैं किन सरकारी योजनाओं का लाभ ले सकता हूँ?',
    'अभी यूरिया की सही मात्रा कितनी है?',
    'किसान मित्र और KVK अधिकारी कैसे मदद करते हैं?'
  ],
  Odia: [
    'ଆଜି ଧାନ ଜମିରେ ପାଣି ଦେବା ଉଚିତ୍ କି?',
    'ପତ୍ରରେ ବାଦାମୀ ଦାଗ ଅଛି — କେଉଁ ସ୍ପ୍ରେ କରିବି?',
    'ପାଖ ଜମିରେ ୩ କି.ମି. ଦୂରରେ ରୋଗ ଅଛି — କଣ କରିବି?',
    'ମୁଁ କେଉଁ ସରକାରୀ ଯୋଜନା ପାଇପାରିବି?',
    'ବର୍ତ୍ତମାନ ୟୁରିଆ ସାର କେତେ ଦେବି?',
    'କିସାନ ମିତ୍ର ଓ KVK ଅଧିକାରୀ କିପରି ସାହାଯ୍ୟ କରନ୍ତି?'
  ]
};

export const VoiceAssistant: React.FC = () => {
  const { user, language, setLanguage, locationDetails, sensors, waterPlans, isOnline, triggerNotification } = useApp();
  const activeLang: Language = language;
  const t = useTranslations(activeLang);

  const [listening, setListening] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [queryText, setQueryText] = useState('');
  const [aiMode, setAiMode] = useState<'live' | 'demo' | 'offline'>(isOnline ? 'demo' : 'offline');
  const [odiaVoiceAvailable, setOdiaVoiceAvailable] = useState<boolean>(true);
  const [voiceUnavailableNotice, setVoiceUnavailableNotice] = useState<boolean>(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: WELCOME_MESSAGES[activeLang],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [recognition, setRecognition] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVoiceUnavailableNotice(false);
    if (activeLang === 'Odia') {
      void isOdiaVoiceSupported().then((supported) => setOdiaVoiceAvailable(supported));
    } else {
      setOdiaVoiceAvailable(true);
    }
  }, [activeLang]);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].sender === 'ai') {
        return [{ ...prev[0], text: WELCOME_MESSAGES[activeLang] }];
      }
      return prev;
    });
  }, [activeLang]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, processing]);

  useEffect(() => {
    return () => stopAllSpeech();
  }, []);

  // Speech Recognition Setup (en-IN / hi-IN / or-IN)
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setRecognition(null);
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = LANGUAGE_CODES[activeLang];

    rec.onstart = () => setListening(true);

    rec.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      if (text.trim()) {
        setQueryText((prev) => (prev ? `${prev} ${text}` : text));
      }
    };

    rec.onerror = (event: any) => {
      setListening(false);
      if (event.error !== 'no-speech') {
        triggerNotification('Microphone Notice', `Could not hear clearly (${event.error}). You can type below.`, 'warning');
      }
    };

    rec.onend = () => setListening(false);
    setRecognition(rec);
  }, [activeLang, triggerNotification]);

  const startListening = () => {
    if (!recognition) {
      triggerNotification('Voice Input Notice', 'Voice input is not supported in this browser. Please type or tap a question below.', 'info');
      return;
    }
    try {
      recognition.start();
    } catch {
      recognition.stop();
      setTimeout(() => recognition.start(), 300);
    }
  };

  const handleSpeak = async (txt: string) => {
    const res = await speakText(txt, activeLang);
    if (!res.spoken && res.reason === 'odia_voice_unavailable') {
      setVoiceUnavailableNotice(true);
    } else {
      setVoiceUnavailableNotice(false);
    }
  };

  const handleSendMessage = async (overrideText?: string) => {
    const messageContent = (overrideText ?? queryText).trim();
    if (!messageContent || processing) return;

    const userMsg: Message = {
      sender: 'user',
      text: messageContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    if (!overrideText) setQueryText('');
    setProcessing(true);

    try {
      const distName = locationDetails?.district || user?.district || '';
      const cached = distName ? loadCachedWeather(distName, locationDetails?.lat, locationDetails?.lon) : null;
      const latestPlan = waterPlans[0];

      const result = await requestVoiceReply(
        newMessages.map((m) => ({ sender: m.sender, text: m.text })),
        activeLang,
        {
          cropType: user?.cropType,
          district: distName,
          state: locationDetails?.state,
          moisture: sensors.moisture,
          temperature: cached?.temp ?? sensors.temperature,
          humidity: cached?.humidity ?? sensors.humidity,
          weatherSummary: cached
            ? `${cached.temp}°C, ${cached.condition}, Humidity ${cached.humidity}%, Next 24h rain ${cached.outlook[0]?.rainMm ?? 0} mm (${cached.source === 'cached_offline' ? 'cached' : 'live'})`
            : undefined,
          waterPlanSummary: latestPlan
            ? `${latestPlan.crop} (${latestPlan.farmSizeAcres} acres): need ${latestPlan.netIrrigationNeededLiters.toLocaleString()} L/wk, sources ${latestPlan.totalSourceWaterLiters.toLocaleString()} L`
            : undefined
        }
      );

      setAiMode(result.mode);

      const aiMsg: Message = {
        sender: 'ai',
        text: result.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
      await handleSpeak(result.reply);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Conversational Forest Hero Voice Stage */}
      <section
        className="rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, var(--bg-hero) 0%, var(--bg-hero-soft) 100%)' }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-white/15 text-amber-200 border border-white/15">
                {aiMode === 'live' ? <ShieldCheck className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                {!isOnline || aiMode === 'offline'
                  ? 'Offline Local Guidance'
                  : aiMode === 'live'
                    ? t.voice_live_badge
                    : t.voice_demo_badge}
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-emerald-100">
                {activeLang} ({LANGUAGE_CODES[activeLang]})
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
              {t.voice_title}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              {t.voice_subtitle}
            </p>

            {/* Quick Language Pills inside Hero */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {(['English', 'Hindi', 'Odia'] as Language[]).map((langOpt) => (
                <button
                  key={langOpt}
                  type="button"
                  onClick={() => setLanguage(langOpt)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeLang === langOpt
                      ? 'bg-amber-400 text-slate-900 shadow-sm'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {langOpt === 'English' ? 'English' : langOpt === 'Hindi' ? 'हिन्दी' : 'ଓଡ଼ିଆ'}
                </button>
              ))}
            </div>
          </div>

          {/* Centered Big Tap-to-Speak Microphone Studio */}
          <div className="flex flex-col items-center justify-center bg-black/20 border border-white/15 rounded-3xl px-8 py-5 shrink-0">
            <button
              type="button"
              onClick={startListening}
              className={`w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition-transform active:scale-95 cursor-pointer ${
                listening
                  ? 'bg-red-500 ring-8 ring-red-400/30 animate-pulse'
                  : 'bg-amber-400 hover:bg-amber-300 text-slate-900 ring-8 ring-white/15'
              }`}
              title={t.voice_click_mic}
            >
              <Mic className={`w-9 h-9 ${listening ? 'text-white' : 'text-slate-900'}`} />
            </button>
            <span className="mt-3 text-sm font-bold text-white">
              {listening ? t.voice_listening : t.voice_click_mic}
            </span>
          </div>
        </div>
      </section>

      {/* Odia voice availability notice when browser lacks an Odia voice */}
      {activeLang === 'Odia' && (!odiaVoiceAvailable || voiceUnavailableNotice) && (
        <div className="p-4 rounded-2xl border border-amber-300 dark:border-amber-500/35 bg-amber-50 dark:bg-amber-500/10 flex items-center gap-3 text-sm font-semibold text-amber-900 dark:text-amber-200">
          <AlertCircle className="w-5 h-5 shrink-0 text-amber-700 dark:text-amber-300" />
          <span>{t.voice_odia_unavailable}</span>
        </div>
      )}

      {/* Farm Context Strip */}
      <div className="agri-clay p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
          <Bot className="w-4 h-4" style={{ color: 'var(--brand-primary)' }} />
          <span>{t.voice_context_title}:</span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-black/20" style={{ color: 'var(--text-primary)' }}>
            <Sprout className="w-3.5 h-3.5 text-emerald-700" />
            {user?.cropType || 'Paddy'}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-black/20" style={{ color: 'var(--text-primary)' }}>
            <MapPin className="w-3.5 h-3.5 text-emerald-700" />
            {locationDetails?.display || user?.location || 'Set Location on Home'}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-black/20" style={{ color: 'var(--text-primary)' }}>
            <Droplets className="w-3.5 h-3.5 text-teal-700" />
            {t.dash_soil_moisture}: {sensors.moisture}%
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-black/20" style={{ color: 'var(--text-primary)' }}>
            <Thermometer className="w-3.5 h-3.5 text-amber-700" />
            {t.dash_temperature}: {sensors.temperature}°C
          </span>
        </div>
      </div>

      {/* Main Conversation Stream + Quick Topic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Conversation Area */}
        <div className="lg:col-span-8 agri-card overflow-hidden flex flex-col">
          <div className="p-5 sm:p-6 space-y-4 min-h-[380px] max-h-[540px] overflow-y-auto">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-3 max-w-[92%] sm:max-w-[85%] ${m.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
                  style={
                    m.sender === 'user'
                      ? { background: 'var(--bg-hero)', color: '#ffffff' }
                      : { background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }
                  }
                >
                  {m.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>

                <div
                  className="rounded-2xl p-4 space-y-2 border"
                  style={{
                    background: m.sender === 'user' ? 'var(--bg-elevated)' : 'var(--bg-base)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)'
                  }}
                >
                  <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">{m.text}</p>
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <span className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      {m.timestamp}
                    </span>
                    {m.sender === 'ai' && (
                      <button
                        type="button"
                        onClick={() => void handleSpeak(m.text)}
                        className="agri-pill-btn px-3 py-1.5 border text-xs font-bold"
                        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                      >
                        <Volume2 className="w-3.5 h-3.5" style={{ color: 'var(--brand-primary)' }} />
                        {t.voice_speak_btn}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {processing && (
              <div className="flex gap-3 max-w-[80%]">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
                >
                  <Bot className="w-5 h-5" />
                </div>
                <div
                  className="rounded-2xl p-4 border text-sm font-medium"
                  style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                >
                  {t.voice_processing}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Composer */}
          <div className="p-4 border-t" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
            <div className="flex gap-2.5 items-center">
              <button
                type="button"
                onClick={startListening}
                className={`h-12 px-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-sm shrink-0 cursor-pointer transition-colors ${
                  listening ? 'bg-red-600 text-white' : 'text-white'
                }`}
                style={!listening ? { background: 'var(--bg-hero)' } : undefined}
                title={t.voice_click_mic}
              >
                <Mic className="w-5 h-5" />
                <span className="hidden sm:inline">{listening ? t.voice_listening : 'Mic'}</span>
              </button>

              <input
                id="voice-query-input"
                type="text"
                placeholder={t.voice_placeholder}
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && void handleSendMessage()}
                className="flex-1 h-12 border rounded-2xl px-4 text-sm sm:text-base focus:outline-none"
                style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
              />

              <button
                type="button"
                onClick={() => void handleSendMessage()}
                disabled={!queryText.trim() || processing}
                className="h-12 px-5 rounded-2xl disabled:opacity-50 text-white font-bold flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                style={{ background: 'var(--brand-primary)' }}
                aria-label="Send question"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Ask</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Easy Tap-to-Ask Questions */}
        <aside className="lg:col-span-4 agri-card p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-base font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
              {t.voice_presets}
            </h2>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
              {t.voice_click_mic}
            </p>
          </div>

          <div className="space-y-2.5">
            {QUICK_PROMPTS[activeLang].map((prompt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => void handleSendMessage(prompt)}
                disabled={processing}
                className="w-full text-left px-4 py-3 rounded-2xl border text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer disabled:opacity-50"
                style={{
                  background: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)'
                }}
              >
                {prompt}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};
