import React, { useState } from 'react';
import {
  Droplet,
  Mic,
  Upload,
  Landmark,
  Map,
  CloudSun,
  PlusCircle as PlusCircleIcon,
  FileText,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sprout,
  X
} from 'lucide-react';
import { DEMO_PERSONAS, useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';
import { LocationCard } from './LocationCard';
import { downloadStructuredPdfDocument } from '../utils/pdfReport';
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const FarmerDashboard: React.FC = () => {
  const {
    sensors,
    user,
    isDemoSession,
    isOnline,
    pendingSyncCount,
    lastSyncAt,
    syncPendingRecords,
    notifications,
    language,
    locationDetails,
    farms,
    activeFarmId,
    outcomes,
    waterSaved,
    electricitySaved,
    yieldImprovement,
    setActiveView,
    registerFarm,
    switchFarm,
    switchPersona,
    logFarmerOutcome
  } = useApp();

  const t = useTranslations(language);

  const [activeChartTab, setActiveChartTab] = useState<'soil' | 'temp' | 'water'>('soil');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [newFarmName, setNewFarmName] = useState('');
  const [newCropType, setNewCropType] = useState('Paddy (Swarna)');
  const [newFarmSize, setNewFarmSize] = useState('2.0 Acres');
  const [newDistrict, setNewDistrict] = useState(locationDetails?.district || user?.district || '');

  const [showOutcomeModal, setShowOutcomeModal] = useState(false);
  const [actionTaken, setActionTaken] = useState('Watered field for 30 mins in the morning');
  const [fieldOutcome, setFieldOutcome] = useState('Soil moisture looks good and leaves are green');

  const soilMoistureHistory = [
    { time: '6 AM', val: 35 },
    { time: '9 AM', val: 34 },
    { time: '12 PM', val: 32 },
    { time: '3 PM', val: 35 },
    { time: '6 PM', val: sensors.moisture },
    { time: '9 PM', val: 37 }
  ];

  const tempTrendData = [
    { time: 'Mon', val: 29 },
    { time: 'Tue', val: 31 },
    { time: 'Wed', val: 32 },
    { time: 'Thu', val: 30 },
    { time: 'Fri', val: 33 },
    { time: 'Sat', val: 34 },
    { time: 'Sun', val: sensors.temperature }
  ];

  const waterUsageData = [
    { time: 'Wk 1', val: 11200 },
    { time: 'Wk 2', val: 9800 },
    { time: 'Wk 3', val: 10400 },
    { time: 'Wk 4', val: 8900 }
  ];

  const getDailyAdvice = () => {
    if (sensors.moisture < 30) {
      return {
        title: language === 'Hindi' ? 'खेत को हल्के पानी की जरूरत है' : language === 'Odia' ? 'ଜମିକୁ ହାଲୁକା ପାଣି ଦରକାର' : 'Light Morning Watering Needed',
        description:
          language === 'Hindi'
            ? `मिट्टी की नमी ${sensors.moisture}% है। सुबह 30–35 मिनट हल्की सिंचाई करें।`
            : language === 'Odia'
              ? `ମାଟିର ଓଦାପଣ ${sensors.moisture}% ଅଛି। ସକାଳେ ୩୦-୩୫ ମିନିଟ୍ ହାଲୁକା ପାଣି ଦିଅନ୍ତୁ।`
              : `Soil moisture is ${sensors.moisture}%. Give light morning irrigation for 30 minutes.`,
        confidence: 94
      };
    } else if (sensors.moisture > 75) {
      return {
        title: language === 'Hindi' ? 'खेत में ज्यादा पानी है' : language === 'Odia' ? 'ଜମିରେ ଅଧିକ ପାଣି ଅଛି' : 'Drain Extra Water Today',
        description:
          language === 'Hindi'
            ? `मिट्टी की नमी ${sensors.moisture}% है। आज पंप बंद रखें।`
            : language === 'Odia'
              ? `ମାଟିର ଓଦାପଣ ${sensors.moisture}% ଅଛି। ଆଜି ପମ୍ପ ବନ୍ଦ ରଖନ୍ତୁ।`
              : `Soil moisture is ${sensors.moisture}%. Keep pump off and let extra water drain.`,
        confidence: 89
      };
    }
    return {
      title: language === 'Hindi' ? 'आपकी फसल अच्छी बढ़ रही है' : language === 'Odia' ? 'ଆପଣଙ୍କ ଫସଲ ଭଲ ବଢ଼ୁଛି' : 'Your Crop Looks Healthy Today',
      description:
        language === 'Hindi'
          ? 'मिट्टी की नमी संतुलित है (35–50%)। आज सिंचाई की जरूरत नहीं है।'
          : language === 'Odia'
            ? 'ମାଟିର ଓଦାପଣ ସଠିକ୍ ଅଛି (35–50%)। ଆଜି ପାଣି ଦେବା ଦରକାର ନାହିଁ।'
            : 'Soil moisture is in a healthy range (35–50%). No extra watering needed today.',
      confidence: 96
    };
  };

  const advice = getDailyAdvice();

  const handleExport = () => {
    downloadStructuredPdfDocument({
      fileName: 'KisanAlert_Farm_Summary.pdf',
      title: 'FARM CARE & WATER SUMMARY',
      subtitle: `Prepared on ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}`,
      badge: {
        text: `Crop Health Score: ${sensors.healthScore}/100  ·  ${advice.title}`,
        tone: sensors.healthScore >= 80 ? 'green' : 'amber'
      },
      meta: [
        { label: 'Farmer Name', value: user?.name || 'Farmer' },
        { label: 'Location', value: locationDetails?.display || user?.location || 'India' },
        { label: 'Crop & Size', value: `${user?.cropType || 'Paddy'} (${user?.farmSize || '2.5 Acres'})` },
        { label: 'Soil Moisture / Temp', value: `${sensors.moisture}% moisture · ${sensors.temperature}°C` }
      ],
      sections: [
        { heading: '1. Today’s Daily Advice', body: `${advice.title}: ${advice.description}`, tone: 'green' },
        {
          heading: '2. Water & Electricity Savings',
          body: `Total Water Saved: ${waterSaved.toLocaleString()} Liters\nElectricity Saved: ${electricitySaved} kWh\nTarget Yield Boost: +${yieldImprovement}%`
        },
        {
          heading: '3. Field Conditions Summary',
          body: `Air Humidity: ${sensors.humidity}% · Field Water Level: ${sensors.waterLevel}% · Crop Stage: ${user?.growthStage || 'Growing Stage'}`
        }
      ]
    });
  };

  const handleCreateFarmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFarmName.trim()) return;
    registerFarm({
      farmName: newFarmName.trim(),
      cropType: newCropType,
      farmSize: newFarmSize,
      growthStage: 'Growing Stage',
      location: locationDetails?.display || user?.location || '',
      district: newDistrict
    });
    setNewFarmName('');
    setShowRegisterModal(false);
  };

  const handleOutcomeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    logFarmerOutcome(actionTaken, fieldOutcome);
    setShowOutcomeModal(false);
  };

  return (
    <div className="space-y-6">
      {/* 1. Botanical Forest Morning Briefing Hero */}
      <section className="rounded-[28px] p-6 sm:p-8 text-white shadow-lg" style={{ background: 'var(--bg-hero)' }}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/15">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-amber-200">
              <Sprout className="w-3.5 h-3.5" />
              {t.dash_twin_active}
            </span>

            {isDemoSession ? (
              <select
                aria-label="Demo Farmer Switcher"
                value={DEMO_PERSONAS.find((p) => p.profile.name === user?.name)?.id || 'ramesh'}
                onChange={(e) => switchPersona(e.target.value)}
                className="rounded-xl px-3 py-1.5 text-xs font-bold bg-white/15 text-white border border-white/20 cursor-pointer"
              >
                {DEMO_PERSONAS.map((p) => (
                  <option key={p.id} value={p.id} className="text-slate-900">
                    Demo: {p.profile.name}
                  </option>
                ))}
              </select>
            ) : (
              <span className="rounded-xl px-3 py-1 text-xs font-bold bg-white/15 text-emerald-100 border border-white/20">
                {user?.roleLabel || 'Farmer Account'}
              </span>
            )}

            {!isOnline && (
              <span className="rounded-xl px-3 py-1 text-xs font-bold bg-amber-500 text-slate-900">
                Offline Mode {pendingSyncCount > 0 ? `(${pendingSyncCount} pending sync)` : ''}
              </span>
            )}
            {isOnline && pendingSyncCount > 0 && (
              <button
                type="button"
                onClick={syncPendingRecords}
                className="rounded-xl px-3 py-1 text-xs font-bold bg-amber-400 text-slate-900 cursor-pointer"
              >
                Sync {pendingSyncCount} Pending
              </button>
            )}
            {isOnline && lastSyncAt && (
              <span className="text-[11px] font-medium text-emerald-100/90">
                Synced {lastSyncAt}
              </span>
            )}

            {farms.length > 1 && (
              <select
                aria-label="Active Field"
                value={activeFarmId}
                onChange={(e) => switchFarm(e.target.value)}
                className="rounded-xl px-3 py-1.5 text-xs font-bold bg-white/15 text-white border border-white/20 cursor-pointer"
              >
                {farms.map((f) => (
                  <option key={f.id} value={f.id} className="text-slate-900">
                    {f.farmName}
                  </option>
                ))}
              </select>
            )}
          </div>

          <span className="text-xs font-semibold text-emerald-100">
            {user?.cropType} · {user?.farmSize}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-5">
          <div className="lg:col-span-7 space-y-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              {t.dash_title}, {user?.name}!
            </h1>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed max-w-xl">
              <strong className="text-amber-300">{advice.title}:</strong> {advice.description}
            </p>

            {outcomes.length > 0 && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 text-xs font-semibold text-emerald-100">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>{outcomes[0].actionTaken}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveView('planner')}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                {t.dash_apply_action}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowOutcomeModal(true)}
                className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                {t.dash_report_outcome}
              </button>
            </div>
          </div>

          {/* Score & 3 Key Field Stats */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl p-4 flex flex-col justify-between" style={{ background: 'var(--bg-hero-soft)' }}>
              <span className="text-xs font-bold text-emerald-200">{t.dash_vitality_score}</span>
              <div className="text-3xl sm:text-4xl font-extrabold mt-2">
                {sensors.healthScore}<span className="text-base font-medium text-emerald-200">/100</span>
              </div>
              <span className="text-xs text-amber-300 font-bold mt-1">
                {sensors.healthScore >= 80 ? t.dash_excel_growth : t.dash_resource_deficit}
              </span>
            </div>

            <div className="rounded-2xl p-4 space-y-2.5" style={{ background: 'var(--bg-hero-soft)' }}>
              <div>
                <span className="text-[11px] text-emerald-200 block">{t.dash_crop_stage}</span>
                <span className="text-sm font-bold">{user?.growthStage || 'Growing Stage'}</span>
              </div>
              <div>
                <span className="text-[11px] text-emerald-200 block">{t.dash_water_saved}</span>
                <span className="text-sm font-bold text-amber-300">{(waterSaved / 1000).toFixed(1)}k L · +{yieldImprovement}%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Real User Location Card ("Aapki Jagah") */}
      <LocationCard />

      {/* 3. 4 Big Action Pillars */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            icon: Mic,
            title: t.nav_voice,
            desc: t.voice_click_mic,
            view: 'voice' as const,
            badgeBg: 'bg-amber-600/10 text-amber-700'
          },
          {
            icon: Upload,
            title: t.nav_disease,
            desc: t.disease_upload,
            view: 'disease' as const,
            badgeBg: 'bg-emerald-700/10 text-emerald-800'
          },
          {
            icon: Droplet,
            title: t.nav_water,
            desc: t.water_inputs,
            view: 'planner' as const,
            badgeBg: 'bg-teal-700/10 text-teal-800'
          },
          {
            icon: Landmark,
            title: t.nav_schemes,
            desc: t.schemes_apply,
            view: 'schemes' as const,
            badgeBg: 'bg-amber-600/10 text-amber-700'
          }
        ].map((pillar) => {
          const Icon = pillar.icon;
          return (
            <button
              key={pillar.view}
              type="button"
              onClick={() => setActiveView(pillar.view)}
              className="agri-card p-5 text-left flex flex-col justify-between gap-4 h-full transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${pillar.badgeBg}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <ArrowRight className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              </div>
              <div>
                <h3 className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>{pillar.title}</h3>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{pillar.desc}</p>
              </div>
            </button>
          );
        })}
      </section>

      {/* 4. Asymmetric 2-Column Workspace: Field Gauges + Weekly Chart | Village Alerts & Weather */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Field Conditions Gauges + Chart */}
        <div className="lg:col-span-7 agri-card p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
                {isDemoSession
                  ? t.dash_telemetry_section
                  : t.dash_telemetry_section.replace(/\s*[（(][^)）]*[)）]\s*$/, '')}
              </h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.dash_charts_title}</p>
            </div>
            <div className="flex flex-wrap p-1 rounded-xl border gap-1 w-full sm:w-auto" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              {[
                { id: 'soil' as const, label: t.dash_soil_moisture },
                { id: 'temp' as const, label: t.dash_temperature },
                { id: 'water' as const, label: t.dash_water_saved }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveChartTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    activeChartTab === tab.id ? 'text-white' : ''
                  }`}
                  style={activeChartTab === tab.id ? { background: 'var(--bg-hero)' } : { color: 'var(--text-secondary)' }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Clear Visual Progress Meters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: t.dash_soil_moisture, value: `${sensors.moisture}%`, pct: sensors.moisture, bar: '#0f766e' },
              { label: t.dash_temperature, value: `${sensors.temperature}°C`, pct: Math.min(100, sensors.temperature * 2), bar: '#d97706' },
              { label: t.dash_humidity, value: `${sensors.humidity}%`, pct: sensors.humidity, bar: '#2d6a4f' },
              { label: t.dash_water_level, value: `${sensors.waterLevel}%`, pct: sensors.waterLevel, bar: '#0284c7' }
            ].map((meter) => (
              <div key={meter.label} className="agri-clay p-3.5 space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span style={{ color: 'var(--text-secondary)' }}>{meter.label}</span>
                  <span style={{ color: 'var(--text-primary)' }}>{meter.value}</span>
                </div>
                <div className="h-2 rounded-full bg-black/10 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${meter.pct}%`, background: meter.bar }} />
                </div>
              </div>
            ))}
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {activeChartTab === 'soil' ? (
                <AreaChart data={soilMoistureHistory} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="time" fontSize={11} />
                  <YAxis fontSize={11} domain={[0, 100]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="val" name={t.dash_soil_moisture} stroke="#0f766e" fill="#0f766e" fillOpacity={0.18} strokeWidth={2.5} />
                </AreaChart>
              ) : activeChartTab === 'temp' ? (
                <LineChart data={tempTrendData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="time" fontSize={11} />
                  <YAxis fontSize={11} domain={[15, 45]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="val" name={t.dash_temperature} stroke="#d97706" strokeWidth={2.5} />
                </LineChart>
              ) : (
                <BarChart data={waterUsageData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="time" fontSize={11} />
                  <YAxis fontSize={11} />
                  <Tooltip />
                  <Bar dataKey="val" name={t.dash_water_saved} fill="#1b4332" radius={[6, 6, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Village Alerts + Weather + Quick Tools */}
        <div className="lg:col-span-5 space-y-5">
          <div className="agri-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>{t.dash_regional_alerts}</h3>
              <button type="button" onClick={() => setActiveView('maps')} className="text-xs font-bold text-amber-700 inline-flex items-center gap-1 cursor-pointer">
                {t.nav_community} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {notifications.length > 0 ? (
                notifications.slice(0, 2).map((n) => (
                  <div
                    key={n.id}
                    className={`p-3.5 rounded-2xl border flex items-start gap-3 ${
                      n.type === 'alert' || n.type === 'warning'
                        ? 'bg-red-500/5 border-red-500/20'
                        : 'bg-emerald-700/5 border-emerald-700/20'
                    }`}
                  >
                    {n.type === 'alert' || n.type === 'warning' ? (
                      <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{n.title}</div>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{n.description}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-3.5 rounded-2xl bg-emerald-700/5 border border-emerald-700/20 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  No alerts yet. Set your location and visit Community or Weather to check local conditions.
                </div>
              )}
            </div>
          </div>

          <div className="agri-card p-5 space-y-3">
            <h3 className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>{t.dash_quick_commands}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setActiveView('weather')}
                className="agri-clay p-3 text-left flex items-center gap-2.5 hover:border-emerald-700 cursor-pointer"
              >
                <CloudSun className="w-5 h-5 text-amber-600 shrink-0" />
                <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{t.nav_weather}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('maps')}
                className="agri-clay p-3 text-left flex items-center gap-2.5 hover:border-emerald-700 cursor-pointer"
              >
                <Map className="w-5 h-5 text-teal-700 shrink-0" />
                <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{t.nav_community}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowRegisterModal(true)}
                className="agri-clay p-3 text-left flex items-center gap-2.5 hover:border-emerald-700 cursor-pointer"
              >
                <PlusCircleIcon className="w-5 h-5 text-emerald-700 shrink-0" />
                <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_register}</span>
              </button>
              <button
                type="button"
                onClick={handleExport}
                className="agri-clay p-3 text-left flex items-center gap-2.5 hover:border-emerald-700 cursor-pointer"
              >
                <FileText className="w-5 h-5 text-slate-700 shrink-0" />
                <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_export}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Register Field Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleCreateFarmSubmit} className="w-full max-w-md agri-card p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_register}</h3>
              <button type="button" onClick={() => setShowRegisterModal(false)} className="cursor-pointer" style={{ color: 'var(--text-muted)' }}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold block mb-1" style={{ color: 'var(--text-secondary)' }}>Field Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. East Canal Paddy"
                  value={newFarmName}
                  onChange={(e) => setNewFarmName(e.target.value)}
                  className="w-full border rounded-xl px-3 py-2.5 text-sm"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold block mb-1" style={{ color: 'var(--text-secondary)' }}>Crop</label>
                  <select value={newCropType} onChange={(e) => setNewCropType(e.target.value)} className="w-full border rounded-xl px-3 py-2.5 text-sm" style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}>
                    <option value="Paddy (Swarna)">Paddy (Swarna)</option>
                    <option value="Paddy (Basmati)">Paddy (Basmati)</option>
                    <option value="Mustard">Mustard</option>
                    <option value="Vegetables">Vegetables</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1" style={{ color: 'var(--text-secondary)' }}>Size</label>
                  <input type="text" value={newFarmSize} onChange={(e) => setNewFarmSize(e.target.value)} className="w-full border rounded-xl px-3 py-2.5 text-sm" style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }} />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold block mb-1" style={{ color: 'var(--text-secondary)' }}>District</label>
                <input type="text" value={newDistrict} onChange={(e) => setNewDistrict(e.target.value)} className="w-full border rounded-xl px-3 py-2.5 text-sm" style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }} />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowRegisterModal(false)} className="px-4 py-2 rounded-xl border text-sm font-semibold cursor-pointer">
                {t.btn_cancel}
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl text-sm font-bold text-white cursor-pointer" style={{ background: 'var(--bg-hero)' }}>
                {t.btn_save}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Outcome Feedback Modal */}
      {showOutcomeModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleOutcomeSubmit} className="w-full max-w-md agri-card p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>{t.dash_report_outcome}</h3>
              <button type="button" onClick={() => setShowOutcomeModal(false)} className="cursor-pointer" style={{ color: 'var(--text-muted)' }}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold block mb-1" style={{ color: 'var(--text-secondary)' }}>Work Done</label>
                <select value={actionTaken} onChange={(e) => setActionTaken(e.target.value)} className="w-full border rounded-xl px-3 py-2.5 text-sm" style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}>
                  <option value="Watered field for 30 mins in the morning">Watered field for 30 mins in the morning</option>
                  <option value="Skipped pump before rain">Skipped pump before rain</option>
                  <option value="Sprayed Neem Oil / medicine on leaves">Sprayed Neem Oil / medicine on leaves</option>
                  <option value="Talked to local KVK officer">Talked to local KVK officer</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold block mb-1" style={{ color: 'var(--text-secondary)' }}>Result in Field</label>
                <input type="text" required value={fieldOutcome} onChange={(e) => setFieldOutcome(e.target.value)} className="w-full border rounded-xl px-3 py-2.5 text-sm" style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }} />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowOutcomeModal(false)} className="px-4 py-2 rounded-xl border text-sm font-semibold cursor-pointer">
                {t.btn_cancel}
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl text-sm font-bold text-white cursor-pointer" style={{ background: 'var(--bg-hero)' }}>
                {t.btn_save}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
