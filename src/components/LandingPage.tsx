import React, { useState } from 'react';
import {
  Sprout,
  ArrowRight,
  Mic,
  ShieldCheck,
  Droplet,
  Landmark,
  CloudSun,
  Users,
  Leaf,
  AlertTriangle,
  ChevronDown,
  CheckCircle2
} from 'lucide-react';
import { useApp, type Language } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const { language, setLanguage } = useApp();
  const t = useTranslations(language);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const journeySteps =
    language === 'Hindi'
      ? [
          { num: '01', title: 'बोलें या फोटो डालें', desc: 'अपनी भाषा में सवाल पूछें या फसल के पत्ते की फोटो लें।' },
          { num: '02', title: 'सीधी सलाह पाएं', desc: 'रोग, सिंचाई और मौसम की साफ सलाह तुरंत सुनें या पढ़ें।' },
          { num: '03', title: 'फसल व योजना बचाएं', desc: 'गांव के अलर्ट देखें और सरकारी योजनाओं की जांच करें।' }
        ]
      : language === 'Odia'
        ? [
            { num: '01', title: 'କୁହନ୍ତୁ କିମ୍ବା ଫଟୋ ଦିଅନ୍ତୁ', desc: 'ନିଜ ଭାଷାରେ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ କିମ୍ବା ପତ୍ରର ଫଟୋ ଉଠାନ୍ତୁ।' },
            { num: '02', title: 'ସହଜ ପରାମର୍ଶ ପାଆନ୍ତୁ', desc: 'ରୋଗ, ପାଣି ଏବଂ ପାଗର ସଠିକ୍ ପରାମର୍ଶ ତୁରନ୍ତ ପାଆନ୍ତୁ।' },
            { num: '03', title: 'ଫସଲ ଓ ଯୋଜନା ରକ୍ଷା କରନ୍ତୁ', desc: 'ଗାଁ ସତର୍କତା ଦେଖନ୍ତୁ ଏବଂ ସରକାରୀ ଯୋଜନା ଯାଞ୍ଚ କରନ୍ତୁ।' }
          ]
        : [
            { num: '01', title: 'Speak or Snap a Leaf', desc: 'Ask in Odia, Hindi, or English, or upload a crop leaf photo.' },
            { num: '02', title: 'Get Clear Farm Advice', desc: 'Receive simple watering, care, and spray guidance right away.' },
            { num: '03', title: 'Protect Crop & Benefits', desc: 'Warn neighbors early and check government schemes in 1 place.' }
          ];

  const services = [
    {
      icon: Mic,
      title: t.nav_voice,
      desc:
        language === 'Hindi'
          ? 'हिंदी, ओड़िया और अंग्रेज़ी में बोलकर सवाल पूछें।'
          : language === 'Odia'
            ? 'ଓଡ଼ିଆ, ହିନ୍ଦୀ ଓ ଇଂରାଜୀରେ କଥା ହୋଇ ପଚାରନ୍ତୁ।'
            : 'Ask farming questions by voice or text in 3 languages.',
      accent: 'bg-amber-600/10 text-amber-700'
    },
    {
      icon: ShieldCheck,
      title: t.nav_disease,
      desc:
        language === 'Hindi'
          ? 'पत्ते की फोटो से रोग पहचानें और सुरक्षित इलाज जानें।'
          : language === 'Odia'
            ? 'ପତ୍ର ଫଟୋରୁ ରୋଗ ଚିହ୍ନଟ କରି ଉପଚାର ଜାଣନ୍ତୁ।'
            : 'Check leaf photos for disease and escalate serious cases to KVK.',
      accent: 'bg-emerald-700/10 text-emerald-800'
    },
    {
      icon: Droplet,
      title: t.nav_water,
      desc:
        language === 'Hindi'
          ? 'बारिश के हिसाब से जानें कब और कितना पानी देना है।'
          : language === 'Odia'
            ? 'ବର୍ଷା ଦେଖି କେବେ ଓ କେତେ ପାଣି ଦରକାର ଜାଣନ୍ତୁ।'
            : 'Plan weekly watering using expected rain and field size.',
      accent: 'bg-teal-700/10 text-teal-800'
    },
    {
      icon: Users,
      title: t.nav_community,
      desc:
        language === 'Hindi'
          ? 'आसपास के खेतों में रोग फैलने से पहले चेतावनी पाएं।'
          : language === 'Odia'
            ? 'ପାଖ ଜମିରେ ରୋଗ ବ୍ୟାପିବା ପୂର୍ବରୁ ସତର୍କ ହୁଅନ୍ତୁ।'
            : 'See neighbor pest alerts and warn nearby farmers early.',
      accent: 'bg-red-600/10 text-red-700'
    },
    {
      icon: Landmark,
      title: t.nav_schemes,
      desc:
        language === 'Hindi'
          ? 'PM-KISAN, CM-KISAN, PMFBY व KCC की आसान जानकारी।'
          : language === 'Odia'
            ? 'PM-KISAN, CM-KISAN, PMFBY ଓ KCC ଯୋଜନା ସୂଚନା।'
            : 'Check eligibility for Central & Odisha farmer schemes.',
      accent: 'bg-amber-600/10 text-amber-700'
    },
    {
      icon: CloudSun,
      title: t.nav_weather,
      desc:
        language === 'Hindi'
          ? 'अपने जिले का मौसम और छिड़काव का सही समय देखें।'
          : language === 'Odia'
            ? 'ଆପଣଙ୍କ ଜିଲ୍ଲାର ପାଗ ଏବଂ ସ୍ପ୍ରେ ସମୟ ଦେଖନ୍ତୁ।'
            : '5-day weather forecast and safe morning spray timing.',
      accent: 'bg-sky-700/10 text-sky-800'
    },
    {
      icon: Leaf,
      title: t.nav_digital_twin,
      desc:
        language === 'Hindi'
          ? 'अपनी फसल की अवस्था और मिट्टी की नमी एक जगह देखें।'
          : language === 'Odia'
            ? 'ଫସଲ ଅବସ୍ଥା ଓ ମାଟିର ଓଦାପଣ ଗୋଟିଏ ଜାଗାରେ ଦେଖନ୍ତୁ।'
            : 'Track your crop growth stage and 3-day outlook easily.',
      accent: 'bg-emerald-700/10 text-emerald-800'
    },
    {
      icon: AlertTriangle,
      title: t.nav_ai_insights,
      desc:
        language === 'Hindi'
          ? 'फसल के खतरे जानें और जरूरत होने पर KVK मदद लें।'
          : language === 'Odia'
            ? 'ଫସଲ ବିପଦ ଜାଣନ୍ତୁ ଏବଂ KVK ବିଶେଷଜ୍ଞଙ୍କ ସହାୟତା ନିଅନ୍ତୁ।'
            : 'Spot early crop risks with KVK expert escalation.',
      accent: 'bg-amber-600/10 text-amber-700'
    }
  ];

  const faqs =
    language === 'Hindi'
      ? [
          {
            q: 'किसान अलर्ट 360° किनके लिए बनाया गया है?',
            a: 'यह छोटे और सीमांत किसानों के लिए आसान भाषा में बनाया गया खेती साथी है — हिंदी, ओड़िया और अंग्रेज़ी में।'
          },
          {
            q: 'क्या इसके लिए खेत में कोई मशीन या सेंसर लगाना जरूरी है?',
            a: 'नहीं! आप बिना किसी हार्डवेयर के फोन से ही मौसम, पत्ते की जांच, पानी प्लान और सरकारी योजनाओं का उपयोग कर सकते हैं।'
          },
          {
            q: 'सरकारी योजना का फॉर्म कहां भरा जाता है?',
            a: 'ऐप आपको सरल भाषा में पात्रता जांचने में मदद करता है और फिर आधिकारिक सरकारी पोर्टल पर ले जाता है।'
          }
        ]
      : language === 'Odia'
        ? [
            {
              q: 'କିସାନ ଆଲର୍ଟ 360° କାହା ପାଇଁ ତିଆରି ହୋଇଛି?',
              a: 'ଏହା କ୍ଷୁଦ୍ର ଓ ନାମମାତ୍ର ଚାଷୀଙ୍କ ପାଇଁ ଓଡ଼ିଆ, ହିନ୍ଦୀ ଏବଂ ଇଂରାଜୀରେ ଏକ ସହଜ ଚାଷ ସାଥୀ।'
            },
            {
              q: 'ଏହା ପାଇଁ ଜମିରେ କୌଣସି ଯନ୍ତ୍ର ଲଗାଇବା ଦରକାର କି?',
              a: 'ନାହିଁ! ବିନା କୌଣସି ଯନ୍ତ୍ରରେ ଆପଣ ଫୋନରୁ ପାଗ, ପତ୍ର ପରୀକ୍ଷା, ପାଣି ଯୋଜନା ଓ ସରକାରୀ ଯୋଜନା ବ୍ୟବହାର କରିପାରିବେ।'
            },
            {
              q: 'ସରକାରୀ ଯୋଜନା ଆବେଦନ କେଉଁଠି ହୁଏ?',
              a: 'ଆପ୍ ଆପଣଙ୍କୁ ସହଜ ଭାଷାରେ ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରିବାରେ ସାହାଯ୍ୟ କରେ ଏବଂ ସରକାରୀ ପୋର୍ଟାଲ ଖୋଲିଥାଏ।'
            }
          ]
        : [
            {
              q: 'Who is Kisan Alert 360° built for?',
              a: 'It is built for small and marginal farmers, women SHG cultivators, and village helpers in English, Hindi, and Odia.'
            },
            {
              q: 'Do I need field hardware or sensors to start?',
              a: 'No! You can start immediately using weather updates, leaf photo checks, community alerts, and water planning.'
            },
            {
              q: 'Where are government scheme applications submitted?',
              a: 'We explain rules simply and verify basic eligibility here, then link you straight to official government portals.'
            }
          ];

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      {/* Editorial Top Bar */}
      <header className="sticky top-0 z-40 border-b backdrop-blur-md" style={{ background: 'var(--header-bg)', borderColor: 'var(--border-subtle)' }}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl text-white flex items-center justify-center shrink-0" style={{ background: 'var(--bg-hero)' }}>
              <Sprout className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg font-extrabold tracking-tight block leading-none truncate" style={{ color: 'var(--text-primary)' }}>
                Kisan Alert <span className="text-amber-600">360°</span>
              </span>
              <span className="text-xs font-medium hidden sm:block" style={{ color: 'var(--text-muted)' }}>
                {t.brand_subtitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <div className="flex p-0.5 sm:p-1 rounded-xl border gap-0.5 sm:gap-1" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
              {([
                { id: 'English', short: 'EN', label: 'English' },
                { id: 'Hindi', short: 'हिं', label: 'हिन्दी' },
                { id: 'Odia', short: 'ଓଡ଼ି', label: 'ଓଡ଼ିଆ' }
              ] as Array<{ id: Language; short: string; label: string }>).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold cursor-pointer ${
                    language === opt.id ? 'text-white' : ''
                  }`}
                  style={language === opt.id ? { background: 'var(--bg-hero)' } : { color: 'var(--text-secondary)' }}
                >
                  <span className="sm:hidden">{opt.short}</span>
                  <span className="hidden sm:inline">{opt.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onGetStarted}
              className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 sm:gap-2 cursor-pointer agri-pill-btn"
              style={{ background: 'var(--bg-hero)' }}
            >
              {t.land_cta_start}
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Split Editorial Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-700/10 text-emerald-800 dark:text-emerald-300 border border-emerald-700/25">
              {t.land_badge}
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {t.land_hero_title}
              <span className="block mt-2 text-xl sm:text-3xl lg:text-4xl" style={{ color: 'var(--brand-accent)' }}>
                {t.land_hero_subtitle}
              </span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: 'var(--text-secondary)' }}>
              {t.land_hero_desc}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onGetStarted}
                className="w-full sm:w-auto justify-center px-7 py-4 rounded-2xl text-white text-base font-bold inline-flex items-center gap-2 cursor-pointer agri-pill-btn"
                style={{ background: 'var(--bg-hero)' }}
              >
                {t.land_cta_start}
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="#how-it-works"
                className="w-full sm:w-auto justify-center px-6 py-4 rounded-2xl border text-base font-bold inline-flex items-center gap-2"
                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
              >
                {t.land_cta_explore}
              </a>
            </div>
          </div>

          {/* Forest Product Showcase Card */}
          <div className="lg:col-span-6">
            <div className="rounded-[32px] p-6 sm:p-8 text-white space-y-5 shadow-xl" style={{ background: 'var(--bg-hero)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase tracking-wider text-emerald-200 font-bold">
                    {language === 'Hindi' ? 'उदाहरण खेत कार्ड' : language === 'Odia' ? 'ଉଦାହରଣ ଜମି କାର୍ଡ' : 'Live Farm Preview'}
                  </span>
                  <h3 className="text-xl font-extrabold mt-0.5">Kharif Paddy · Odisha</h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-extrabold">
                  EN · हिं · ଓଡ଼ି
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl p-4 space-y-1.5" style={{ background: 'var(--bg-hero-soft)' }}>
                  <div className="flex items-center gap-2 text-emerald-200 text-xs font-bold">
                    <Mic className="w-4 h-4" />
                    {t.nav_voice}
                  </div>
                  <p className="text-sm font-semibold leading-snug">
                    {language === 'Hindi'
                      ? '“कल हल्की बारिश है, आज शाम पंप बंद रखें।”'
                      : language === 'Odia'
                        ? '“ଆସନ୍ତାକାଲି ବର୍ଷା ଅଛି, ଆଜି ପମ୍ପ ବନ୍ଦ ରଖନ୍ତୁ।”'
                        : '“Light rain tomorrow — skip evening pump to save water.”'}
                  </p>
                </div>

                <div className="rounded-2xl p-4 space-y-1.5" style={{ background: 'var(--bg-hero-soft)' }}>
                  <div className="flex items-center gap-2 text-amber-300 text-xs font-bold">
                    <ShieldCheck className="w-4 h-4" />
                    {t.nav_disease}
                  </div>
                  <p className="text-sm font-semibold leading-snug">
                    {language === 'Hindi'
                      ? 'पत्ती जांच: ब्राउन स्पॉट पहचान व KVK सलाह'
                      : language === 'Odia'
                        ? 'ପତ୍ର ପରୀକ୍ଷା: ରୋଗ ଚିହ୍ନଟ ଓ KVK ପରାମର୍ଶ'
                        : 'Leaf Scan: Brown Spot check + KVK expert help'}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white text-[#1a241c] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                  <div>
                    <div className="text-sm font-extrabold">{t.nav_schemes}</div>
                    <div className="text-xs text-[#435246]">PM-KISAN · CM-KISAN / KALIA · PMFBY · KCC</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-800 shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Strip */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="agri-clay p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {journeySteps.map((step) => (
            <div key={step.num} className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center shrink-0" style={{ background: 'var(--bg-hero)' }}>
                {step.num}
              </div>
              <div>
                <h3 className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>{step.title}</h3>
                <p className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
            {t.land_features_title}
          </h2>
          <p className="text-sm sm:text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
            {t.land_features_subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div key={idx} className="agri-card p-5 space-y-3">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${srv.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>{srv.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{srv.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Common Questions */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-4">
        <h2 className="text-2xl font-extrabold text-center mb-4" style={{ color: 'var(--text-primary)' }}>
          {language === 'Hindi' ? 'आम सवाल' : language === 'Odia' ? 'ସାଧାରଣ ପ୍ରଶ୍ନ' : 'Common Questions'}
        </h2>
        {faqs.map((faq, idx) => (
          <div key={idx} className="agri-card overflow-hidden">
            <button
              type="button"
              onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
              className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base cursor-pointer"
              style={{ color: 'var(--text-primary)' }}
            >
              <span>{faq.q}</span>
              <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
            </button>
            {activeFaq === idx && (
              <div className="px-5 pb-4 text-sm leading-relaxed border-t pt-3" style={{ color: 'var(--text-secondary)', borderColor: 'var(--border-subtle)' }}>
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </section>

      <footer className="border-t py-8 px-4 text-center text-xs sm:text-sm" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
        © {new Date().getFullYear()} Kisan Alert 360° · Team CodeXTech · Hack for Social Cause (Odisha)
      </footer>
    </div>
  );
};
