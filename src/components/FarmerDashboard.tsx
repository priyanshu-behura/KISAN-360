import React, { useState } from 'react';
import {
  Droplet,
  Droplets,
  Thermometer,
  CloudRain,
  Sun,
  Wind,
  Activity,
  Upload,
  Mic,
  Map,
  FileBarChart,
  FileText,
  Bell,
  Eye,
  PlusCircle as PlusCircleIcon,
  Sparkles,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
  Calendar,
  X
} from 'lucide-react';
import { DEMO_PERSONAS, useApp } from '../context/AppContext';
import { useTranslations, type Language } from '../i18n/translations';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  ComposedChart,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from 'recharts';

export const FarmerDashboard: React.FC = () => {
  const {
    sensors,
    user,
    farms,
    activeFarmId,
    outcomes,
    waterSaved,
    electricitySaved,
    yieldImprovement,
    carbonReduction,
    setActiveView,
    triggerNotification,
    registerFarm,
    switchFarm,
    switchPersona,
    logFarmerOutcome
  } = useApp();

  const lang: Language = user?.language || 'English';
  const t = useTranslations(lang);

  const [activeChartTab, setActiveChartTab] = useState<string>('soil');
  const [alertRadius, setAlertRadius] = useState<number>(15);

  // Register New Farm Modal State
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [newFarmName, setNewFarmName] = useState('');
  const [newCropType, setNewCropType] = useState('Rice (Basmati)');
  const [newFarmSize, setNewFarmSize] = useState('2.0 Acres');
  const [newDistrict, setNewDistrict] = useState('Bhadrak');

  // Outcome Feedback Modal State ("Farmer acts & reports outcome -> twin learns")
  const [showOutcomeModal, setShowOutcomeModal] = useState(false);
  const [actionTaken, setActionTaken] = useState('Applied Morning Drip Irrigation (30 mins)');
  const [fieldOutcome, setFieldOutcome] = useState('Soil moisture stabilized & leaves look healthy');

  const soilMoistureHistory = [
    { time: '06:00 AM', moisture: 35, optimalMin: 35, optimalMax: 50 },
    { time: '09:00 AM', moisture: 34, optimalMin: 35, optimalMax: 50 },
    { time: '12:00 PM', moisture: 32, optimalMin: 35, optimalMax: 50 },
    { time: '03:00 PM', moisture: 35, optimalMin: 35, optimalMax: 50 },
    { time: '06:00 PM', moisture: 38, optimalMin: 35, optimalMax: 50 },
    { time: '09:00 PM', moisture: 37, optimalMin: 35, optimalMax: 50 },
    { time: '12:00 AM', moisture: 39, optimalMin: 35, optimalMax: 50 }
  ];

  const tempTrendData = [
    { time: 'Mon', dayTemp: 29, nightTemp: 22, humidity: 70 },
    { time: 'Tue', dayTemp: 31, nightTemp: 23, humidity: 72 },
    { time: 'Wed', dayTemp: 32, nightTemp: 24, humidity: 75 },
    { time: 'Thu', dayTemp: 30, nightTemp: 22, humidity: 71 },
    { time: 'Fri', dayTemp: 33, nightTemp: 25, humidity: 73 },
    { time: 'Sat', dayTemp: 34, nightTemp: 26, humidity: 74 },
    { time: 'Sun', dayTemp: sensors.temperature, nightTemp: 23, humidity: sensors.humidity }
  ];

  const waterUsageData = [
    { week: 'Week 1', budget: 12000, actual: 11200 },
    { week: 'Week 2', budget: 12000, actual: 9800 },
    { week: 'Week 3', budget: 12000, actual: 10400 },
    { week: 'Week 4', budget: 12000, actual: 8900 }
  ];

  const cropGrowthData = [
    { day: 'Day 10', riceHeight: 15, target: 14 },
    { day: 'Day 20', riceHeight: 28, target: 25 },
    { day: 'Day 30', riceHeight: 45, target: 40 },
    { day: 'Day 40', riceHeight: 62, target: 58 },
    { day: 'Day 50', riceHeight: 78, target: 75 }
  ];

  const yieldForecastData = [
    { stage: 'Seedling', currentEst: 92, potentialMax: 100 },
    { stage: 'Vegetative', currentEst: 95, potentialMax: 100 },
    { stage: 'Flowering', currentEst: 97, potentialMax: 100 },
    { stage: 'Fruit Setting', currentEst: 96, potentialMax: 100 },
    { stage: 'Maturity', currentEst: 98, potentialMax: 100 }
  ];

  const diseaseProbabilityData = [
    { date: '07/02', blastProb: 12, blightProb: 8 },
    { date: '07/03', blastProb: 15, blightProb: 10 },
    { date: '07/04', blastProb: 24, blightProb: 14 },
    { date: '07/05', blastProb: 22, blightProb: 11 },
    { date: '07/06', blastProb: 18, blightProb: 9 },
    { date: '07/07', blastProb: 14, blightProb: 7 },
    { date: 'Today', blastProb: 9, blightProb: 5 }
  ];

  const weeklyPerformanceData = [
    { day: 'Mon', efficiency: 82, soilScore: 85, waterIndex: 78 },
    { day: 'Tue', efficiency: 85, soilScore: 84, waterIndex: 82 },
    { day: 'Wed', efficiency: 88, soilScore: 88, waterIndex: 85 },
    { day: 'Thu', efficiency: 80, soilScore: 81, waterIndex: 79 },
    { day: 'Fri', efficiency: 91, soilScore: 92, waterIndex: 90 },
    { day: 'Sat', efficiency: 94, soilScore: 95, waterIndex: 92 },
    { day: 'Sun', efficiency: sensors.healthScore, soilScore: Math.min(100, sensors.healthScore + 2), waterIndex: sensors.waterLevel }
  ];

  const getAiPrediction = () => {
    if (sensors.moisture < 30) {
      return {
        threat: lang === 'Hindi' ? 'हल्का नमी तनाव मिला' : lang === 'Odia' ? 'ସ୍ୱଳ୍ପ ଜଳ ଅଭାବ ସଙ୍କେତ' : 'Mild Moisture Stress Detected',
        status: 'warning' as const,
        description:
          lang === 'Hindi'
            ? `मिट्टी की नमी ${sensors.moisture}% तक गिर गई है और तापमान ${sensors.temperature}°C है। सुबह 35 मिनट ड्रिप सिंचाई करें।`
            : lang === 'Odia'
              ? `ମାଟିର ଆର୍ଦ୍ରତା ${sensors.moisture}% କୁ ଖସିଛି ଏବଂ ତାପମାତ୍ରା ${sensors.temperature}°C ଅଛି। ସକାଳେ ୩୫ ମିନିଟ୍ ଡ୍ରିପ୍ ଜଳସେଚନ କରନ୍ତୁ।`
              : `Soil moisture dropped to ${sensors.moisture}% at ${sensors.temperature}°C. Run targeted drip irrigation for 35 mins early morning.`,
        confidence: 94
      };
    } else if (sensors.moisture > 75) {
      return {
        threat: lang === 'Hindi' ? 'अधिक जल संतृप्ति चेतावनी' : lang === 'Odia' ? 'ଅତ୍ୟଧିକ ଜଳ ଜମା ସତର୍କତା' : 'High Water Saturation Zone',
        status: 'danger' as const,
        description:
          lang === 'Hindi'
            ? `अधिक नमी (${sensors.moisture}%) से जड़ों में ऑक्सीजन की कमी हो सकती है। शाम का पंप बंद रखें और जल निकासी खोलें।`
            : lang === 'Odia'
              ? `ଅଧିକ ଆର୍ଦ୍ରତା (${sensors.moisture}%) ଯୋଗୁଁ ଚେରରେ ଅମ୍ଳଜାନ ଅଭାବ ହୋଇପାରେ। ପମ୍ପ ବନ୍ଦ ରଖନ୍ତୁ।`
              : `High soil saturation (${sensors.moisture}%) may stress roots. Suspend evening sprinklers and open drainage.`,
        confidence: 89
      };
    } else {
      return {
        threat: lang === 'Hindi' ? 'उत्तम फसल स्वास्थ्य सूचकांक' : lang === 'Odia' ? 'ଉତ୍ତମ ଫସଲ ସ୍ୱାସ୍ଥ୍ୟ ସୂଚକାଙ୍କ' : 'Optimal Crop Vitality Index',
        status: 'success' as const,
        description:
          lang === 'Hindi'
            ? 'सिमुलेटेड सेंसर डेटा संतुलित हैं। नमी का स्तर (35–50%) वानस्पतिक अवस्था के लिए उपयुक्त है।'
            : lang === 'Odia'
              ? 'ସେନ୍ସର ତଥ୍ୟ ସନ୍ତୁଳିତ ଅଛି। ମାଟିର ଆର୍ଦ୍ରତା (35-50%) ଫସଲ ବୃଦ୍ଧି ପାଇଁ ଉତ୍ତମ ଅଟେ।'
              : 'Sensor streams show optimal parameters. Moisture (35–50%) aligns with vegetative stage guidelines.',
        confidence: 96
      };
    }
  };

  const prediction = getAiPrediction();

  const handleExport = () => {
    triggerNotification('Analytics Export Started', 'Compiling complete farm metrics into report format.', 'info');
    setTimeout(() => {
      const element = document.createElement('a');
      const file = new Blob(
        [
          `Kisan Alert 360 - Farm Report Summary\nFarmer: ${user?.name}\nCrop: ${user?.cropType}\nFarm Size: ${user?.farmSize}\nHealth Score: ${sensors.healthScore}/100\nWater Saved: ${waterSaved} Liters\nElectricity Saved: ${electricitySaved} kWh\n`
        ],
        { type: 'text/plain' }
      );
      element.href = URL.createObjectURL(file);
      element.download = 'kisan_farm_report.txt';
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      triggerNotification('Analytics Export Success', 'Farm report downloaded successfully.', 'success');
    }, 500);
  };

  const handleCreateFarmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFarmName.trim()) return;
    registerFarm({
      farmName: newFarmName.trim(),
      cropType: newCropType,
      farmSize: newFarmSize,
      growthStage: 'Seedling Stage',
      location: `${newDistrict}, Odisha`,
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
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8 overflow-y-auto max-h-[calc(100vh-80px)] bg-[#070b13]/40">
      {/* ─── HERO SECTION ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-fade-in-up">
        {/* Farm Overview Welcome and Circle Gauge */}
        <div className="lg:col-span-8 glass-card p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shimmer-container">
          <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10 animate-pulse-slow" />

          <div className="flex-1 space-y-4 text-left w-full">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                {t.dash_twin_active}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Demo Persona Switcher"
                  value={
                    DEMO_PERSONAS.find((p) => p.profile.name === user?.name)?.id || 'ramesh'
                  }
                  onChange={(e) => switchPersona(e.target.value)}
                  className="bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-400 rounded-xl px-2.5 py-1 font-semibold cursor-pointer"
                >
                  {DEMO_PERSONAS.map((p) => (
                    <option key={p.id} value={p.id} className="bg-slate-900 text-white">
                      Demo: {p.profile.name} ({p.badge})
                    </option>
                  ))}
                </select>

                {farms.length > 1 && (
                  <select
                    aria-label="Active Farm Plot"
                    value={activeFarmId}
                    onChange={(e) => switchFarm(e.target.value)}
                    className="bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-xl px-2.5 py-1 font-semibold cursor-pointer"
                  >
                    {farms.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.farmName} ({f.cropType})
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                {t.dash_title}: {user?.name}
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed mt-1">
                Synchronized via <strong className="text-white font-semibold">Simulated IoT Telemetry</strong> · Active Crop:{' '}
                <strong className="text-emerald-400 font-bold">{user?.cropType || 'Rice'}</strong> ({user?.location || 'Bhadrak, Odisha'})
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-2">
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 sm:p-3">
                <span className="block text-[9px] text-slate-500 uppercase tracking-widest font-bold">{t.dash_crop_stage}</span>
                <span className="text-xs font-bold block mt-0.5 truncate" style={{ color: 'var(--text-primary)' }}>
                  {user?.growthStage || 'Vegetative Stage'}
                </span>
              </div>
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 sm:p-3">
                <span className="block text-[9px] text-slate-500 uppercase tracking-widest font-bold">{t.dash_soil_health}</span>
                <span className="text-xs font-bold text-emerald-400 block mt-0.5">{t.lbl_optimal}</span>
              </div>
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-2.5 sm:p-3">
                <span className="block text-[9px] text-slate-500 uppercase tracking-widest font-bold">{t.dash_next_run}</span>
                <span className="text-xs font-bold block mt-0.5 truncate" style={{ color: 'var(--text-primary)' }}>09-Jul 06:00 AM</span>
              </div>
            </div>
          </div>

          {/* Circle Gauge Score */}
          <div className="flex flex-col items-center justify-center shrink-0 p-4 bg-slate-950/40 rounded-2xl border border-slate-800 w-full md:w-52 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3 block">{t.dash_vitality_score}</span>
            <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="70" className="stroke-slate-800/80" strokeWidth="8" fill="transparent" />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  className="stroke-emerald-500 animate-gauge"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="440"
                  strokeDashoffset={440 - (440 * (sensors.healthScore || 85)) / 100}
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                  {sensors.healthScore}
                </span>
                <span className="text-slate-500 text-xs block font-semibold">/100</span>
              </div>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold tracking-wider mt-3 block uppercase">
              {sensors.healthScore >= 80 ? t.dash_excel_growth : t.dash_resource_deficit}
            </span>
          </div>
        </div>

        {/* AI Farm Status Recommendation Banner (Overlap Fixed with Flex Row) */}
        <div className="lg:col-span-4 glass-card p-5 sm:p-6 flex flex-col justify-between border-l-4 border-l-emerald-500">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    prediction.status === 'warning'
                      ? 'bg-amber-400 animate-ping'
                      : prediction.status === 'danger'
                        ? 'bg-red-400 animate-ping'
                        : 'bg-emerald-400'
                  }`}
                />
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {prediction.threat}
                </h3>
              </div>
              <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase shrink-0">
                {t.dash_gemini_advisory}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{prediction.description}</p>

            {outcomes.length > 0 && (
              <div className="p-2 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-[10px] text-emerald-400">
                Twin learned ({outcomes[0].timestamp}): {outcomes[0].actionTaken}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-800/80 mt-4 space-y-2.5">
            <div className="flex gap-2">
              <div className="flex-1 bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                <span className="block text-[8px] text-slate-500 uppercase font-bold">{t.dash_confidence}</span>
                <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{prediction.confidence}%</span>
              </div>
              <div className="flex-1 bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                <span className="block text-[8px] text-slate-500 uppercase font-bold">{t.dash_risk_level}</span>
                <span
                  className={`text-xs font-bold ${
                    prediction.status === 'danger'
                      ? 'text-red-400'
                      : prediction.status === 'warning'
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                  }`}
                >
                  {prediction.status === 'danger' ? 'High' : prediction.status === 'warning' ? 'Medium' : 'Low'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setActiveView('planner')}
              className="w-full flex items-center justify-between px-3 py-2 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 rounded-xl text-xs font-bold hover:bg-emerald-500 hover:text-white transition-all cursor-pointer group"
            >
              <span>{t.dash_apply_action}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => setShowOutcomeModal(true)}
              className="w-full flex items-center justify-between px-3 py-1.5 bg-slate-900/60 border border-slate-800 text-slate-300 rounded-xl text-[11px] font-semibold hover:border-emerald-500/40 hover:text-emerald-400 transition-all cursor-pointer"
            >
              <span>{t.dash_report_outcome}</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── LIVE MONITORING CARDS ──────────────────────────────── */}
      <div className="space-y-3 animate-fade-in-up-1">
        <div className="flex items-center justify-between px-1 flex-wrap gap-2">
          <span className="section-label">{t.dash_telemetry_section}</span>
          <span className="badge-live">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-sensor-pulse" />
            {t.dash_receiving_stream}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          <div className="glass glass-hover rounded-2xl p-4 flex flex-col justify-between min-h-[130px]">
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{t.dash_soil_moisture}</span>
                <Droplets className="w-4 h-4 text-sky-400 shrink-0" />
              </div>
              <h4 className="text-xl font-black mt-2" style={{ color: 'var(--text-primary)' }}>{sensors.moisture}%</h4>
            </div>
            <div className="mt-2">
              <svg viewBox="0 0 100 20" className="w-full h-5">
                <path d="M0,10 Q25,3 50,15 T100,5" fill="none" stroke="#0ea5e9" strokeWidth="1.5" />
              </svg>
              <div className="flex justify-between text-[8px] text-slate-500 mt-1 font-semibold">
                <span>35-50%</span>
                <span className="text-emerald-400">{t.lbl_optimal}</span>
              </div>
            </div>
          </div>

          <div className="glass glass-hover rounded-2xl p-4 flex flex-col justify-between min-h-[130px]">
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{t.dash_temperature}</span>
                <Thermometer className="w-4 h-4 text-amber-400 shrink-0" />
              </div>
              <h4 className="text-xl font-black mt-2" style={{ color: 'var(--text-primary)' }}>{sensors.temperature}°C</h4>
            </div>
            <div className="mt-2">
              <svg viewBox="0 0 100 20" className="w-full h-5">
                <path d="M0,15 Q25,8 50,12 T100,6" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
              </svg>
              <div className="flex justify-between text-[8px] text-slate-500 mt-1 font-semibold">
                <span>22-38°C</span>
                <span className="text-emerald-400">Warm</span>
              </div>
            </div>
          </div>

          <div className="glass glass-hover rounded-2xl p-4 flex flex-col justify-between min-h-[130px]">
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{t.dash_humidity}</span>
                <CloudRain className="w-4 h-4 text-teal-400 shrink-0" />
              </div>
              <h4 className="text-xl font-black mt-2" style={{ color: 'var(--text-primary)' }}>{sensors.humidity}%</h4>
            </div>
            <div className="mt-2">
              <svg viewBox="0 0 100 20" className="w-full h-5">
                <path d="M0,8 Q25,18 50,5 T100,12" fill="none" stroke="#14b8a6" strokeWidth="1.5" />
              </svg>
              <div className="flex justify-between text-[8px] text-slate-500 mt-1 font-semibold">
                <span>Humidex 34°C</span>
                <span className="text-emerald-400">Good</span>
              </div>
            </div>
          </div>

          <div className="glass glass-hover rounded-2xl p-4 flex flex-col justify-between min-h-[130px]">
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{t.dash_solar_light}</span>
                <Sun className="w-4 h-4 text-amber-300 shrink-0" />
              </div>
              <h4 className="text-xl font-black mt-2" style={{ color: 'var(--text-primary)' }}>
                680 <span className="text-[9px] text-slate-500">W/m²</span>
              </h4>
            </div>
            <div className="mt-2">
              <svg viewBox="0 0 100 20" className="w-full h-5">
                <path d="M0,5 Q25,12 50,3 T100,15" fill="none" stroke="#fef08a" strokeWidth="1.5" />
              </svg>
              <div className="flex justify-between text-[8px] text-slate-500 mt-1 font-semibold">
                <span>Daylight</span>
                <span className="text-teal-400">{t.lbl_optimal}</span>
              </div>
            </div>
          </div>

          <div className="glass glass-hover rounded-2xl p-4 flex flex-col justify-between min-h-[130px]">
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{t.dash_water_level}</span>
                <Droplet className="w-4 h-4 text-blue-400 shrink-0" />
              </div>
              <h4 className="text-xl font-black mt-2" style={{ color: 'var(--text-primary)' }}>{sensors.waterLevel}%</h4>
            </div>
            <div className="mt-2">
              <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden mt-1.5">
                <div className="bg-blue-500 h-full rounded-full transition-all duration-500" style={{ width: `${sensors.waterLevel}%` }} />
              </div>
              <div className="flex justify-between text-[8px] text-slate-500 mt-1.5 font-semibold">
                <span>15k L</span>
                <span className="text-amber-400">Refill</span>
              </div>
            </div>
          </div>

          <div className="glass glass-hover rounded-2xl p-4 flex flex-col justify-between min-h-[130px]">
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{t.dash_rain_prob}</span>
                <CloudRain className="w-4 h-4 text-sky-300 shrink-0" />
              </div>
              <h4 className="text-xl font-black mt-2" style={{ color: 'var(--text-primary)' }}>12%</h4>
            </div>
            <div className="mt-2">
              <svg viewBox="0 0 100 20" className="w-full h-5">
                <path d="M0,18 Q25,18 50,15 T100,10" fill="none" stroke="#7dd3fc" strokeWidth="1.5" />
              </svg>
              <div className="flex justify-between text-[8px] text-slate-500 mt-1 font-semibold">
                <span>Clear</span>
                <span className="text-slate-400">Dry</span>
              </div>
            </div>
          </div>

          <div className="glass glass-hover rounded-2xl p-4 flex flex-col justify-between min-h-[130px]">
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{t.dash_wind_speed}</span>
                <Wind className="w-4 h-4 text-slate-300 shrink-0" />
              </div>
              <h4 className="text-xl font-black mt-2" style={{ color: 'var(--text-primary)' }}>
                14 <span className="text-[9px] text-slate-500">km/h</span>
              </h4>
            </div>
            <div className="mt-2">
              <svg viewBox="0 0 100 20" className="w-full h-5">
                <path d="M0,8 Q25,2 50,14 T100,6" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
              </svg>
              <div className="flex justify-between text-[8px] text-slate-500 mt-1 font-semibold">
                <span>East</span>
                <span className="text-emerald-400">Gentle</span>
              </div>
            </div>
          </div>

          <div className="glass glass-hover rounded-2xl p-4 flex flex-col justify-between min-h-[130px]">
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{t.dash_air_quality}</span>
                <Activity className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>
              <h4 className="text-xl font-black mt-2" style={{ color: 'var(--text-primary)' }}>
                42 <span className="text-[9px] text-slate-500">AQI</span>
              </h4>
            </div>
            <div className="mt-2">
              <svg viewBox="0 0 100 20" className="w-full h-5">
                <path d="M0,5 Q25,8 50,5 T100,5" fill="none" stroke="#10b981" strokeWidth="1.5" />
              </svg>
              <div className="flex justify-between text-[8px] text-slate-500 mt-1 font-semibold">
                <span>PM2.5</span>
                <span className="text-emerald-400">Clean</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── AI INSIGHTS & DIGITAL TWIN ─────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-fade-in-up-2">
        <div className="lg:col-span-7 glass-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-5 flex-wrap gap-2">
              <span className="section-label">{t.dash_crop_intel}</span>
              <span className="badge-ai">{t.dash_realtime_pred}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-slate-500 font-bold uppercase block">{t.dash_disease_risk}</span>
                  <span className="text-lg font-extrabold text-amber-400 block mt-1">9.2% Risk</span>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">Favorable weather lowers fungal spore spread.</p>
                </div>
                <button
                  onClick={() => setActiveView('disease')}
                  className="text-[9px] text-emerald-400 font-bold uppercase flex items-center gap-1 mt-3 hover:text-emerald-300 cursor-pointer"
                >
                  {t.dash_diagnose_leaf} <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-slate-500 font-bold uppercase block">{t.dash_yield_pred}</span>
                  <span className="text-lg font-extrabold text-emerald-400 block mt-1">+{yieldImprovement}% Est</span>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">Projected harvest efficiency in current stage.</p>
                </div>
                <button
                  onClick={() => setActiveView('impact')}
                  className="text-[9px] text-emerald-400 font-bold uppercase flex items-center gap-1 mt-3 hover:text-emerald-300 cursor-pointer"
                >
                  {t.dash_view_yield} <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-slate-500 font-bold uppercase block">{t.dash_water_saved}</span>
                  <span className="text-lg font-extrabold text-sky-400 block mt-1">{(waterSaved / 1000).toFixed(1)}k L</span>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">Saved via smart-irrigation & soil triggers.</p>
                </div>
                <button
                  onClick={() => setActiveView('planner')}
                  className="text-[9px] text-emerald-400 font-bold uppercase flex items-center gap-1 mt-3 hover:text-emerald-300 cursor-pointer"
                >
                  {t.dash_open_budget} <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-slate-500 font-bold uppercase block">{t.dash_electricity}</span>
                  <span className="text-lg font-extrabold text-amber-500 block mt-1">{electricitySaved} kWh</span>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">Optimized pump bypass avoids overwatering.</p>
                </div>
                <button
                  onClick={() => setActiveView('impact')}
                  className="text-[9px] text-emerald-400 font-bold uppercase flex items-center gap-1 mt-3 hover:text-emerald-300 cursor-pointer"
                >
                  {t.dash_analytics} <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-slate-500 font-bold uppercase block">{t.dash_carbon}</span>
                  <span className="text-lg font-extrabold text-teal-400 block mt-1">{carbonReduction} kg CO₂</span>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">Estimated carbon offset from pump savings.</p>
                </div>
                <button
                  onClick={() => setActiveView('impact')}
                  className="text-[9px] text-emerald-400 font-bold uppercase flex items-center gap-1 mt-3 hover:text-emerald-300 cursor-pointer"
                >
                  {t.dash_eco_report} <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-slate-500 font-bold uppercase block">{t.dash_ai_conf}</span>
                  <span className="text-lg font-extrabold text-indigo-400 block mt-1">96.8%</span>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">High-risk advice routes to KVK guidelines.</p>
                </div>
                <button
                  onClick={() => setActiveView('architecture')}
                  className="text-[9px] text-emerald-400 font-bold uppercase flex items-center gap-1 mt-3 hover:text-emerald-300 cursor-pointer"
                >
                  {t.dash_ml_arch} <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Digital Twin Preview Card */}
        <div className="lg:col-span-5 glass-card p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 to-transparent pointer-events-none" />

          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="section-label">{t.dash_twin_sandbox}</span>
              <span className="text-[9px] px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-md font-bold uppercase">
                {t.dash_active_sim}
              </span>
            </div>

            <div className="relative w-full h-36 bg-slate-950/80 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center p-4 [perspective:800px]">
              <div className="absolute inset-0 map-placeholder opacity-60" />
              <div className="w-36 h-24 border border-emerald-500/30 bg-emerald-500/5 rounded-lg flex flex-col justify-between p-2 [transform:rotateX(60deg)_rotateZ(-25deg)] transform-gpu transition-all duration-700 group-hover:[transform:rotateX(50deg)_rotateZ(-15deg)]">
                <div className="flex justify-between">
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-400/20 border border-emerald-400 flex items-center justify-center text-[8px] text-emerald-300 font-bold animate-pulse">1</div>
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-400/20 border border-emerald-400 flex items-center justify-center text-[8px] text-emerald-300 font-bold animate-pulse">2</div>
                </div>
                <div className="h-0.5 bg-emerald-500/40 w-full border-t border-dashed" />
                <div className="flex justify-between items-end">
                  <div className="w-2.5 h-2.5 rounded bg-blue-500/50 animate-bounce" />
                  <div className="w-3 h-3 bg-emerald-500 rounded-sm" />
                </div>
              </div>

              <div className="absolute top-2 left-2 text-[8.5px] font-bold text-slate-500 uppercase tracking-widest">Zone A-4 Plot</div>
              <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-slate-900/90 border border-slate-800 px-2 py-0.5 rounded text-[8px] text-emerald-400 font-bold">
                <Activity className="w-2.5 h-2.5" /> {t.lbl_optimal}
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-slate-400">{user?.growthStage || 'Vegetative Stage'}</span>
                <span className="text-emerald-400">72%</span>
              </div>
              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '72%' }} />
              </div>
              <div className="flex justify-between text-[8px] text-slate-500 uppercase tracking-wider font-semibold">
                <span>Sowing (Day 0)</span>
                <span>Tillering</span>
                <span>Harvest (Day 110)</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveView('twin')}
            className="w-full py-2.5 mt-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer group"
          >
            <Eye className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            {t.dash_enter_twin}
          </button>
        </div>
      </div>

      {/* ─── QUICK ACTIONS ──────────────────────────────────────── */}
      <div className="space-y-3 animate-fade-in-up-3">
        <span className="section-label px-1">{t.dash_quick_commands}</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          <button
            onClick={() => setActiveView('disease')}
            className="glass quick-action-card rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[104px]"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-2 text-emerald-400">
              <Upload className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold tracking-wide leading-tight" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_upload}</span>
          </button>

          <button
            onClick={() => setActiveView('voice')}
            className="glass quick-action-card rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[104px]"
          >
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-2 text-purple-400">
              <Mic className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold tracking-wide leading-tight" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_voice}</span>
          </button>

          <button
            onClick={() => setActiveView('planner')}
            className="glass quick-action-card rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[104px]"
          >
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-2 text-sky-400">
              <Droplet className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold tracking-wide leading-tight" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_water}</span>
          </button>

          <button
            onClick={() => setActiveView('maps')}
            className="glass quick-action-card rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[104px]"
          >
            <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mb-2 text-teal-400">
              <Map className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold tracking-wide leading-tight" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_map}</span>
          </button>

          <button
            onClick={() => setActiveView('reports')}
            className="glass quick-action-card rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[104px]"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-2 text-indigo-400">
              <FileBarChart className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold tracking-wide leading-tight" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_report}</span>
          </button>

          <button
            onClick={handleExport}
            className="glass quick-action-card rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[104px]"
          >
            <div className="w-9 h-9 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center mb-2 text-pink-400">
              <FileText className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold tracking-wide leading-tight" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_export}</span>
          </button>

          <button
            onClick={() => setShowRegisterModal(true)}
            className="glass quick-action-card rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[104px]"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-2 text-amber-400">
              <PlusCircleIcon className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold tracking-wide leading-tight" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_register}</span>
          </button>

          <button
            onClick={() => setActiveView('notifications')}
            className="glass quick-action-card rounded-2xl p-4 text-center flex flex-col items-center justify-center min-h-[104px]"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-2 text-blue-400">
              <Bell className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold tracking-wide leading-tight" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_alerts}</span>
          </button>
        </div>
      </div>

      {/* ─── ANALYTICS DASHBOARD ────────────────────────────────── */}
      <div className="glass-card p-5 sm:p-6 space-y-6 animate-fade-in-up-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
          <div>
            <span className="section-label">{t.dash_analytics_panel}</span>
            <h3 className="text-base font-bold tracking-tight mt-1" style={{ color: 'var(--text-primary)' }}>{t.dash_charts_title}</h3>
          </div>

          <div className="flex flex-wrap bg-slate-950/60 p-1.5 rounded-xl border border-slate-800 gap-1">
            {[
              { id: 'soil', label: t.dash_soil_moisture },
              { id: 'temp', label: t.dash_temperature },
              { id: 'water', label: t.dash_water_saved },
              { id: 'growth', label: 'Crop Growth' },
              { id: 'yield', label: t.dash_yield },
              { id: 'disease', label: t.dash_disease_risk },
              { id: 'performance', label: 'Efficiency' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveChartTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all uppercase tracking-wider cursor-pointer ${
                  activeChartTab === tab.id
                    ? 'bg-emerald-500/15 border border-emerald-500/20 text-emerald-400'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-72 sm:h-80 w-full bg-slate-950/20 p-3 sm:p-4 rounded-2xl border border-slate-800/60 relative">
          <ResponsiveContainer width="100%" height="100%">
            {activeChartTab === 'soil' ? (
              <AreaChart data={soilMoistureHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} domain={[0, 100]} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '10px', marginTop: '10px' }} />
                <Area type="monotone" dataKey="moisture" name="Soil Moisture (%)" stroke="#0ea5e9" strokeWidth={2.5} fillOpacity={1} fill="url(#moistureGradient)" />
                <Line type="monotone" dataKey="optimalMin" name="Threshold Min" stroke="#ef4444" strokeWidth={1} strokeDasharray="4 4" dot={false} />
                <Line type="monotone" dataKey="optimalMax" name="Threshold Max" stroke="#10b981" strokeWidth={1} strokeDasharray="4 4" dot={false} />
              </AreaChart>
            ) : activeChartTab === 'temp' ? (
              <LineChart data={tempTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} domain={[10, 45]} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '10px', marginTop: '10px' }} />
                <Line type="monotone" dataKey="dayTemp" name="Day Temp (°C)" stroke="#f59e0b" strokeWidth={2.5} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="nightTemp" name="Night Temp (°C)" stroke="#6366f1" strokeWidth={2} />
              </LineChart>
            ) : activeChartTab === 'water' ? (
              <BarChart data={waterUsageData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                <XAxis dataKey="week" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '10px', marginTop: '10px' }} />
                <Bar dataKey="budget" name="Water Budget (L)" fill="#475569" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" name="Actual Consumption (L)" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : activeChartTab === 'growth' ? (
              <AreaChart data={cropGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                <XAxis dataKey="day" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '10px', marginTop: '10px' }} />
                <Area type="monotone" dataKey="riceHeight" name="Rice Height (cm)" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#growthGrad)" />
                <Line type="monotone" dataKey="target" name="Target Height Curve" stroke="#64748b" strokeWidth={1.5} strokeDasharray="3 3" />
              </AreaChart>
            ) : activeChartTab === 'yield' ? (
              <AreaChart data={yieldForecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="yieldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                <XAxis dataKey="stage" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} domain={[50, 110]} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '10px', marginTop: '10px' }} />
                <Area type="monotone" dataKey="currentEst" name="Yield Estimate Index" stroke="#14b8a6" strokeWidth={2.5} fillOpacity={1} fill="url(#yieldGrad)" />
                <Line type="monotone" dataKey="potentialMax" name="Max Bio Yield Curve" stroke="#10b981" strokeWidth={1} strokeDasharray="5 5" />
              </AreaChart>
            ) : activeChartTab === 'disease' ? (
              <LineChart data={diseaseProbabilityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                <XAxis dataKey="date" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} domain={[0, 50]} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '10px', marginTop: '10px' }} />
                <Line type="monotone" dataKey="blastProb" name="Leaf Blast Prob (%)" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="blightProb" name="Bacterial Blight (%)" stroke="#f59e0b" strokeWidth={2} />
              </LineChart>
            ) : (
              <ComposedChart data={weeklyPerformanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                <XAxis dataKey="day" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '10px', marginTop: '10px' }} />
                <Bar dataKey="waterIndex" name="Water Efficiency (%)" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={20} />
                <Line type="monotone" dataKey="soilScore" name="Soil Condition Score" stroke="#f59e0b" strokeWidth={2} />
                <Line type="monotone" dataKey="efficiency" name="Overall Efficiency" stroke="#10b981" strokeWidth={2.5} />
              </ComposedChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* ─── COMMUNITY INTELLIGENCE ─────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-fade-in-up-5">
        <div className="lg:col-span-7 glass-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <span className="section-label mb-4 block">{t.dash_regional_alerts}</span>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-red-500/5 border border-red-500/15 rounded-xl">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>Yellow Rust Infection Alert</span>
                    <span className="text-[8px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded font-bold uppercase">Spotted 3km S</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    Spore spread detected in neighboring paddy plots. Maintain moisture and inspect leaves early morning.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-amber-500/5 border border-amber-500/15 rounded-xl">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>Bhadrak Canal Release Update</span>
                    <span className="text-[8px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded font-bold uppercase">Irrigation</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    Temporary 12h canal shutoff starting Thursday. Adjust water planner buffers accordingly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-emerald-500/5 border border-emerald-500/15 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>Community Spray Completed</span>
                    <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-bold uppercase">Resolved</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    Cooperative pest suppression completed across 45 contiguous acres in North Block.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveView('maps')}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-bold mt-6 transition-all cursor-pointer"
          >
            {t.dash_access_intel}
          </button>
        </div>

        <div className="lg:col-span-5 glass-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="section-label">{t.dash_radius_map}</span>
              <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{alertRadius} km Radius</span>
            </div>

            <div className="relative w-full h-40 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center bg-slate-950/80">
              <div className="absolute inset-0 map-placeholder opacity-50" />
              <div
                className="rounded-full border border-emerald-500/40 bg-emerald-500/5 flex items-center justify-center transition-all duration-300 relative"
                style={{
                  width: `${Math.min(100, Math.max(30, alertRadius * 6))}%`,
                  height: `${Math.min(100, Math.max(30, alertRadius * 6))}%`
                }}
              >
                <div className="absolute inset-0 rounded-full border border-emerald-500/60 animate-sensor-pulse" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 glow-green" />
                <div className="absolute top-1/4 left-1/3 w-2 h-2 rounded-full bg-red-500 animate-pulse" title="Fungal infection spot" />
                <div className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full bg-amber-500 animate-pulse" title="Waterlogging spot" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-slate-950/90 border-t border-slate-800 p-2 flex justify-between items-center text-[9px]">
                <span className="text-slate-500">Center: {user?.district || 'Bhadrak'} Node</span>
                <span className="text-red-400 font-bold">1 Danger Spot</span>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-[10px] font-semibold text-slate-400">
                <span>Filter Distance</span>
                <span>Max 50 km</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                value={alertRadius}
                onChange={(e) => setAlertRadius(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer h-1.5"
              />
            </div>
          </div>

          <button
            onClick={() => setActiveView('maps')}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-bold mt-4 transition-all cursor-pointer"
          >
            {t.dash_maximize_map}
          </button>
        </div>
      </div>

      {/* ─── TIMELINE & NOTIFICATION DETAILS ─────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 glass-card p-5 sm:p-6">
          <span className="section-label mb-6 block">{t.dash_timeline}</span>

          <div className="relative pl-8 space-y-6">
            <div className="relative">
              <div className="timeline-connector" />
              <div className="absolute -left-8 top-0.5 w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/35 flex items-center justify-center z-10">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>Smart Irrigation scheduler active</span>
                  <span className="text-[9px] text-slate-500 font-semibold shrink-0">Today 06:12 AM</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  Discharged 420 liters in 20 minutes before automated soil humidity cut-off threshold.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="timeline-connector" />
              <div className="absolute -left-8 top-0.5 w-6 h-6 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center z-10">
                <span className="w-2 h-2 rounded-full bg-red-500" />
              </div>
              <div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>Leaf Disease Spotting analysis</span>
                  <span className="text-[9px] text-slate-500 font-semibold shrink-0">Yesterday 04:35 PM</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  AI analyzed leaf photo uploaded by {user?.name || 'Ramesh Patel'}. Identified{' '}
                  <strong className="font-semibold text-amber-400">Brown Spot</strong> with 94.2% diagnostic confidence.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="timeline-connector" />
              <div className="absolute -left-8 top-0.5 w-6 h-6 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center z-10">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
              </div>
              <div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>Telemetry calibration sync</span>
                  <span className="text-[9px] text-slate-500 font-semibold shrink-0">Yesterday 11:00 AM</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  Simulated sensor stream updated calibration baseline for {user?.district || 'Bhadrak'} plot.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 top-0.5 w-6 h-6 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center z-10">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
              </div>
              <div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>PM-KISAN installment query</span>
                  <span className="text-[9px] text-slate-500 font-semibold shrink-0">05-Jul 02:24 PM</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  Voice Assistant answered query regarding scheme eligibility and official portal steps.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 glass-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <span className="section-label mb-4 block">{t.dash_notif_center}</span>
            <div className="space-y-3">
              <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/15 flex items-center justify-center text-sky-400 shrink-0">
                    <CloudRain className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold block truncate" style={{ color: 'var(--text-primary)' }}>Rain Forecast (8mm)</span>
                    <span className="text-[9px] text-slate-500">Expected: Tomorrow afternoon</span>
                  </div>
                </div>
                <span className="text-[9px] text-emerald-400 font-bold uppercase shrink-0">Incoming</span>
              </div>

              <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-red-500/15 flex items-center justify-center text-red-400 shrink-0">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold block truncate" style={{ color: 'var(--text-primary)' }}>Disease Outbreak Alert</span>
                    <span className="text-[9px] text-slate-500">Yellow Rust within 15km</span>
                  </div>
                </div>
                <span className="text-[9px] text-red-400 font-bold uppercase shrink-0">Danger</span>
              </div>

              <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold block truncate" style={{ color: 'var(--text-primary)' }}>Irrigation Scheduled</span>
                    <span className="text-[9px] text-slate-500">Scheduled: 09-Jul 06:00 AM</span>
                  </div>
                </div>
                <span className="text-[9px] text-emerald-400 font-bold uppercase shrink-0">Ready</span>
              </div>

              <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center text-indigo-400 shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold block truncate" style={{ color: 'var(--text-primary)' }}>Harvest Reminder Alert</span>
                    <span className="text-[9px] text-slate-500">Est. harvest in 4 weeks</span>
                  </div>
                </div>
                <span className="text-[9px] text-indigo-400 font-bold uppercase shrink-0">Notified</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveView('notifications')}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-bold mt-4 transition-all cursor-pointer"
          >
            {t.dash_review_alerts}
          </button>
        </div>
      </div>

      {/* Register New Farm Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateFarmSubmit}
            className="w-full max-w-md glass-card p-6 border rounded-3xl space-y-4"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{t.dash_cmd_register}</h3>
              <button type="button" onClick={() => setShowRegisterModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Plot Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Plot B — East Canal Paddy"
                  value={newFarmName}
                  onChange={(e) => setNewFarmName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Crop</label>
                  <select
                    value={newCropType}
                    onChange={(e) => setNewCropType(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="Rice (Basmati)">Rice (Basmati)</option>
                    <option value="Paddy (Swarna)">Paddy (Swarna)</option>
                    <option value="Cotton">Cotton</option>
                    <option value="Wheat (Durum)">Wheat (Durum)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Size</label>
                  <input
                    type="text"
                    value={newFarmSize}
                    onChange={(e) => setNewFarmSize(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">District (Odisha)</label>
                <input
                  type="text"
                  value={newDistrict}
                  onChange={(e) => setNewDistrict(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowRegisterModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
              >
                {t.btn_cancel}
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-xs font-bold text-white cursor-pointer">
                {t.btn_save}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Farmer Acts & Reports Outcome Modal */}
      {showOutcomeModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleOutcomeSubmit}
            className="w-full max-w-md glass-card p-6 border rounded-3xl space-y-4"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{t.dash_report_outcome}</h3>
              <button type="button" onClick={() => setShowOutcomeModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Logging what action you took helps the Farm Digital Twin calibrate future irrigation and disease alerts.
            </p>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Action Taken</label>
                <select
                  value={actionTaken}
                  onChange={(e) => setActionTaken(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="Applied Morning Drip Irrigation (30 mins)">Applied Morning Drip Irrigation (30 mins)</option>
                  <option value="Skipped Pump Before Predicted Rain">Skipped Pump Before Predicted Rain</option>
                  <option value="Sprayed Neem Oil / Copper Oxychloride">Sprayed Neem Oil / Copper Oxychloride</option>
                  <option value="Consulted Local KVK Officer">Consulted Local KVK Officer</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Observed Field Outcome</label>
                <input
                  type="text"
                  required
                  value={fieldOutcome}
                  onChange={(e) => setFieldOutcome(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowOutcomeModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
              >
                {t.btn_cancel}
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-xs font-bold text-white cursor-pointer">
                Submit Outcome
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
