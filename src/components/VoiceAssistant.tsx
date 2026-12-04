import React, { useState, useEffect, useRef } from 'react';
import { Mic, Send, Volume2, ShieldCheck, Sparkles, Bot, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations, type Language } from '../i18n/translations';
import { requestVoiceReply } from '../services/aiClient';

interface Message {
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const WELCOME_MESSAGES: Record<Language, string> = {
  English:
    'Hello! I am your Kisan AI assistant. Ask me anything about crops, soil moisture, pests, weather, irrigation, or government schemes.',
  Hindi:
    'नमस्ते! मैं किसान सहायक हूँ। आप मुझसे खेती-बाड़ी, फसल रोग, मौसम, सिंचाई या सरकारी योजनाओं के बारे में कोई भी प्रश्न पूछ सकते हैं।',
  Odia:
    'ନମସ୍କାର! ମୁଁ କିସାନ ସହାୟକ। ଆପଣ ଚାଷ, ଫସଲ ରୋଗ, ପାଗ, ଜଳସେଚନ କିମ୍ବା ସରକାରୀ ଯୋଜନା ବିଷୟରେ ଯେକୌଣସି ପ୍ରଶ୍ନ ପଚାରିପାରିବେ।'
};

const QUICK_PROMPTS: Record<Language, string[]> = {
  English: [
    'Should I irrigate my paddy field today?',
    'Leaves have brown spots — what spray should I use?',
    'Neighbor reported blast 3km away — what should I do?',
    'Which Odisha & Central schemes can I apply for?',
    'What is the right Urea dose right now?',
    'How can Kisan Mitra or KVK officer help me?'
  ],
  Hindi: [
    'क्या आज मुझे धान के खेत की सिंचाई करनी चाहिए?',
    'पत्तियों पर भूरे धब्बे हैं — कौन सा छिड़काव करें?',
    'पड़ोस में 3 किमी दूर ब्लास्ट फैला है — क्या करें?',
    'मैं किन सरकारी और ओडिशा योजनाओं के लिए पात्र हूँ?',
    'अभी यूरिया की सही मात्रा क्या है?',
    'किसान मित्र और KVK अधिकारी कैसे मदद करते हैं?'
  ],
  Odia: [
    'ଆଜି ଧାନ ଜମିରେ ପାଣି ଦେବା ଉଚିତ୍ କି?',
    'ପତ୍ରରେ ବାଦାମୀ ଦାଗ ଅଛି — କେଉଁ ସ୍ପ୍ରେ କରିବି?',
    'ପଡ଼ିଶା ଜମିରେ ୩ କି.ମି. ଦୂରରେ ବ୍ଲାଷ୍ଟ ଅଛି — କଣ କରିବି?',
    'ମୁଁ କେଉଁ ଓଡ଼ିଶା ଓ କେନ୍ଦ୍ରୀୟ ଯୋଜନା ପାଇପାରିବି?',
    'ବର୍ତ୍ତମାନ ୟୁରିଆ ସାରର ସଠିକ୍ ମାତ୍ରା କେତେ?',
    'କିସାନ ମିତ୍ର ଓ KVK ଅଧିକାରୀ କିପରି ସାହାଯ୍ୟ କରନ୍ତି?'
  ]
};

export const VoiceAssistant: React.FC = () => {
  const { user, sensors, triggerNotification } = useApp();
  const activeLang: Language = user?.language || 'English';
  const t = useTranslations(activeLang);

  const [listening, setListening] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [queryText, setQueryText] = useState('');
  const [aiMode, setAiMode] = useState<'live' | 'demo'>('demo');
  const [statusReason, setStatusReason] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: WELCOME_MESSAGES[activeLang],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [recognition, setRecognition] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Update initial greeting when user switches language before chatting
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

  // Speech Recognition Setup (EN / HI / OD)
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setRecognition(null);
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = activeLang === 'Hindi' ? 'hi-IN' : activeLang === 'Odia' ? 'or-IN' : 'en-IN';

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
        triggerNotification('Microphone Notice', `Speech recognition: ${event.error}`, 'warning');
      }
    };

    rec.onend = () => setListening(false);
    setRecognition(rec);
  }, [activeLang, triggerNotification]);

  const startListening = () => {
    if (!recognition) {
      triggerNotification(
        'Voice Input Fallback',
        'Browser speech recognition is unavailable here—type or tap a quick query below.',
        'info'
      );
      return;
    }
    try {
      recognition.start();
    } catch {
      recognition.stop();
      setTimeout(() => recognition.start(), 300);
    }
  };

  const triggerVoiceSynthesis = (txt: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(txt);
    const voices = window.speechSynthesis.getVoices();
    const targetLang = activeLang === 'Hindi' ? 'hi-IN' : activeLang === 'Odia' ? 'or-IN' : 'en-IN';

    // Pick best matching voice; if OS lacks or-IN voice, fall back cleanly to hi-IN / en-IN
    const exactVoice = voices.find((v) => v.lang.toLowerCase().startsWith(targetLang.split('-')[0]));
    if (exactVoice) {
      utterance.voice = exactVoice;
      utterance.lang = exactVoice.lang;
    } else if (activeLang === 'Odia') {
      const fallbackVoice = voices.find((v) => v.lang.toLowerCase().includes('hi') || v.lang.toLowerCase().includes('en-in'));
      if (fallbackVoice) utterance.voice = fallbackVoice;
      utterance.lang = fallbackVoice?.lang || 'hi-IN';
    } else {
      utterance.lang = targetLang;
    }

    window.speechSynthesis.speak(utterance);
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
      const result = await requestVoiceReply(
        newMessages.map((m) => ({ sender: m.sender, text: m.text })),
        activeLang,
        {
          cropType: user?.cropType,
          district: user?.district,
          moisture: sensors.moisture,
          temperature: sensors.temperature,
          humidity: sensors.humidity
        }
      );

      setAiMode(result.mode);
      setStatusReason(result.reason || '');

      const aiMsg: Message = {
        sender: 'ai',
        text: result.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
      triggerVoiceSynthesis(result.reply);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 flex flex-col h-[calc(100vh-80px)] overflow-y-auto lg:overflow-hidden">
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shrink-0">
        <div>
          <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t.voice_title}</h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>{t.voice_subtitle}</p>
        </div>
        <span
          className={`text-[10px] font-bold px-3 py-1 rounded-full border ${
            aiMode === 'live'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
          }`}
        >
          {aiMode === 'live' ? t.voice_live_badge : t.voice_demo_badge}
        </span>
      </div>

      {/* Main Grid View */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 flex-1 min-h-0">
        {/* Chat History Panel */}
        <div className="lg:col-span-3 flex flex-col min-h-[380px] lg:min-h-0 bg-slate-950/20 border border-slate-800 rounded-2xl overflow-hidden relative">
          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex gap-3 max-w-[90%] sm:max-w-[85%] ${m.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                    m.sender === 'user'
                      ? 'bg-slate-800 border-slate-700 text-emerald-400'
                      : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 glow-green'
                  }`}
                >
                  {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`rounded-2xl p-3.5 space-y-1 relative group ${
                    m.sender === 'user'
                      ? 'bg-slate-900 border border-slate-800 text-slate-200'
                      : 'bg-slate-950/50 border border-slate-800 text-slate-300'
                  }`}
                >
                  <p className="text-xs leading-relaxed whitespace-pre-wrap pr-6">{m.text}</p>
                  <span className="text-[9px] text-slate-500 block text-right mt-1">{m.timestamp}</span>

                  {m.sender === 'ai' && (
                    <button
                      onClick={() => triggerVoiceSynthesis(m.text)}
                      className="absolute right-2 top-2 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity p-1 bg-slate-900 border border-slate-800 rounded text-slate-400 hover:text-white"
                      title={t.disease_speak}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {processing && (
              <div className="flex gap-3 max-w-[80%]">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-emerald-500/10 border-emerald-500/20 text-emerald-400 glow-green animate-pulse">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Farming Prompts */}
          <div className="px-4 py-2.5 border-t border-slate-800/70 bg-slate-950/30 flex items-center gap-2 overflow-x-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 shrink-0">{t.voice_presets}:</span>
            {QUICK_PROMPTS[activeLang].map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(prompt)}
                disabled={processing}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Interactive Chat Input Area */}
          <div className="p-3 sm:p-4 border-t border-slate-800 bg-[#070b13]/40">
            <div className="flex gap-2">
              <button
                onClick={startListening}
                className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all shrink-0 cursor-pointer ${
                  listening
                    ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
                title={listening ? t.voice_listening : t.voice_click_mic}
              >
                <Mic className="w-4 h-4" />
              </button>

              <input
                id="voice-query-input"
                type="text"
                placeholder={t.voice_placeholder}
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 text-xs text-white focus:outline-none focus:border-emerald-500/50"
              />

              <button
                onClick={() => handleSendMessage()}
                disabled={!queryText.trim() || processing}
                className="w-11 h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-800 disabled:text-slate-500 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Info & Status Panel */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="glass rounded-2xl p-5 space-y-4 bg-slate-950/20">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span>{t.voice_status}</span>
              <span className="text-emerald-400 font-semibold">{activeLang} {t.voice_mode_suffix}</span>
            </div>

            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                <Bot className="w-4 h-4 text-emerald-400" />
                <span>{t.voice_context_title}</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {user?.cropType || 'Rice (Basmati)'} · {user?.district || 'Bhadrak'} · {t.dash_soil_moisture}: {sensors.moisture}% · {t.dash_temperature}: {sensors.temperature}°C
              </p>
            </div>

            <div
              className={`p-3.5 border rounded-xl flex gap-2.5 ${
                aiMode === 'live'
                  ? 'bg-emerald-500/5 border-emerald-500/20'
                  : 'bg-amber-500/5 border-amber-500/20'
              }`}
            >
              {aiMode === 'live' ? (
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              )}
              <div className="text-[11px] leading-relaxed text-slate-300">
                {aiMode === 'live'
                  ? 'Connected to Gemini via /api/voice-assistant with live farm telemetry context.'
                  : `Interactive demo fallback active${statusReason ? ` (${statusReason})` : ''}. Voice, text, and quick farming queries work immediately in English, Hindi, and Odia.`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
