import React, { useState } from 'react';
import { Droplet, Sparkles, TrendingUp, Calendar, Zap, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const CROP_OPTIONS = ['Paddy (Rice)', 'Cotton', 'Wheat', 'Vegetables'];

export const WaterPlanner: React.FC = () => {
  const { sensors, language, incrementSavings, triggerNotification } = useApp();
  const t = useTranslations(language);

  const [farmSize, setFarmSize] = useState<number>(2.5);
  const [crop, setCrop] = useState<string>('Paddy (Rice)');
  const [availableWater, setAvailableWater] = useState<number>(85000);
  const [expectedRain, setExpectedRain] = useState<number>(8);
  const [calculating, setCalculating] = useState<boolean>(false);

  const getIrrigationSchedule = () => {
    const baselineDailyNeed = crop.includes('Paddy') || crop.includes('Rice') ? 1200 : crop.includes('Cotton') ? 800 : 600;
    const rainOffset = expectedRain * 250;
    const soilMoistureAdjustment = sensors.moisture > 60 ? 0.3 : sensors.moisture < 30 ? 1.3 : 0.8;

    const dailyWaterNeeded = Math.max(100, Math.round(baselineDailyNeed * farmSize * soilMoistureAdjustment - rainOffset));
    const electricityPerLiter = 0.0003;

    const chartData = [
      { day: 'Mon', water: dailyWaterNeeded },
      { day: 'Tue', water: Math.round(dailyWaterNeeded * 0.9) },
      { day: 'Wed', water: Math.round(dailyWaterNeeded * 0.8) },
      { day: 'Thu', water: Math.round(dailyWaterNeeded * 1.1) },
      { day: 'Fri', water: Math.round(dailyWaterNeeded * 1.0) },
      { day: 'Sat', water: Math.round(dailyWaterNeeded * 0.7) },
      { day: 'Sun', water: Math.round(dailyWaterNeeded * 0.8) }
    ];

    const weeklyWaterSum = chartData.reduce((acc, curr) => acc + curr.water, 0);
    const regularWeeklySum = baselineDailyNeed * farmSize * 7;
    const waterSaved = Math.max(2000, regularWeeklySum - weeklyWaterSum);
    const electricitySaved = Number((waterSaved * electricityPerLiter).toFixed(1));

    return { chartData, weeklyWaterSum, waterSaved, electricitySaved };
  };

  const schedule = getIrrigationSchedule();

  const handleGeneratePlan = () => {
    setCalculating(true);
    setTimeout(() => {
      setCalculating(false);
      incrementSavings(schedule.waterSaved, schedule.electricitySaved);
      triggerNotification(
        'Water Plan Ready',
        `You can save about ${schedule.waterSaved.toLocaleString()} Liters of water this week.`,
        'success'
      );
    }, 600);
  };

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Deep Forest Green Water Plan Hero */}
      <div
        className="rounded-3xl p-6 sm:p-7 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-md"
        style={{ background: 'linear-gradient(135deg, var(--bg-hero) 0%, var(--bg-hero-soft) 100%)' }}
      >
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-teal-100 mb-2">
            <Droplet className="w-3.5 h-3.5" />
            Smart Pump & Water Saver
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display">{t.water_title}</h1>
          <p className="text-sm sm:text-base text-teal-100 mt-1">{t.water_subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="px-4 py-3 rounded-2xl bg-black/20 border border-white/15">
            <span className="text-xs text-teal-100 block">{t.water_conserved}</span>
            <span className="text-xl font-extrabold font-display">{schedule.waterSaved.toLocaleString()} L</span>
          </div>
          <div className="px-4 py-3 rounded-2xl bg-black/20 border border-white/15">
            <span className="text-xs text-teal-100 block">{t.water_elec_conserved}</span>
            <span className="text-xl font-extrabold font-display">{schedule.electricitySaved} kWh</span>
          </div>
        </div>
      </div>

      {/* Main Split Calculator + Schedule */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Form Controls */}
        <div className="xl:col-span-5 agri-card p-6 space-y-5">
          <span className="text-xs font-extrabold uppercase tracking-wider block" style={{ color: 'var(--brand-primary)' }}>
            {t.water_inputs}
          </span>

          {/* Visual Crop Pill Selector */}
          <div>
            <label className="block text-xs font-bold mb-2" style={{ color: 'var(--text-secondary)' }}>
              {t.water_crop}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {CROP_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setCrop(opt)}
                  className="px-3.5 py-2.5 rounded-2xl border text-xs sm:text-sm font-bold transition-all cursor-pointer"
                  style={
                    crop === opt
                      ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                      : { background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }
                  }
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Field Size Stepper */}
          <div>
            <label htmlFor="farm-size-input" className="block text-xs font-bold mb-2" style={{ color: 'var(--text-secondary)' }}>
              {t.water_size}
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFarmSize((prev) => Math.max(0.5, Number((prev - 0.5).toFixed(1))))}
                className="w-11 h-11 rounded-xl border text-lg font-extrabold cursor-pointer"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
              >
                -
              </button>
              <input
                id="farm-size-input"
                type="number"
                step="0.5"
                min="0.5"
                value={farmSize}
                onChange={(e) => setFarmSize(Math.max(0.5, Number(e.target.value) || 0.5))}
                className="flex-1 h-11 border text-center text-base rounded-xl px-4 font-extrabold"
                style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
              />
              <button
                type="button"
                onClick={() => setFarmSize((prev) => Number((prev + 0.5).toFixed(1)))}
                className="w-11 h-11 rounded-xl border text-lg font-extrabold cursor-pointer"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
              >
                +
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="available-water-input" className="block text-xs font-bold mb-2" style={{ color: 'var(--text-secondary)' }}>
              {t.water_pool}
            </label>
            <input
              id="available-water-input"
              type="number"
              step="5000"
              value={availableWater}
              onChange={(e) => setAvailableWater(Number(e.target.value))}
              className="w-full border text-sm rounded-xl px-4 py-3 font-semibold"
              style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
            />
          </div>

          <div className="agri-clay p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <label htmlFor="expected-rain-slider" style={{ color: 'var(--text-secondary)' }}>
                {t.water_rain}
              </label>
              <span className="px-2.5 py-0.5 rounded-full bg-teal-700 text-white">{expectedRain} mm</span>
            </div>
            <input
              id="expected-rain-slider"
              type="range"
              min="0"
              max="40"
              value={expectedRain}
              onChange={(e) => setExpectedRain(Number(e.target.value))}
              className="w-full accent-teal-700 cursor-pointer"
            />
          </div>

          <button
            type="button"
            onClick={handleGeneratePlan}
            disabled={calculating}
            className="agri-pill-btn w-full py-3.5 text-white font-bold text-sm"
            style={{ background: 'var(--bg-hero)' }}
          >
            {calculating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Making Plan...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                {t.water_generate}
              </>
            )}
          </button>
        </div>

        {/* Right: Weekly Calendar Strip + Chart */}
        <div className="xl:col-span-7 agri-card p-6 space-y-6">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <div>
              <h2 className="text-lg font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                {t.water_plan_title}
              </h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.water_daily_chart}</p>
            </div>
            <span className="text-xs px-3 py-1.5 rounded-full font-bold inline-flex items-center gap-1 bg-teal-600/15 text-teal-800 dark:text-teal-300">
              <TrendingUp className="w-3.5 h-3.5" />
              {t.lbl_optimal}
            </span>
          </div>

          {/* 7-Day Visual Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {schedule.chartData.map((d) => (
              <div
                key={d.day}
                className="p-2.5 rounded-2xl border text-center"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <span className="text-[11px] font-bold block" style={{ color: 'var(--text-muted)' }}>
                  {d.day}
                </span>
                <Droplet className="w-4 h-4 mx-auto my-1 text-teal-700" />
                <span className="text-xs font-extrabold block" style={{ color: 'var(--text-primary)' }}>
                  {d.water}L
                </span>
              </div>
            ))}
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={schedule.chartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.22} vertical={false} />
                <XAxis dataKey="day" fontSize={12} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Bar dataKey="water" fill="#0f766e" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="agri-clay p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0 text-amber-700">
              <Zap className="w-5 h-5" />
            </div>
            <div className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <span className="font-bold block mb-0.5 inline-flex items-center gap-1" style={{ color: 'var(--text-primary)' }}>
                <Calendar className="w-4 h-4 text-teal-700" /> Weekly Pump Advice:
              </span>
              {language === 'Hindi'
                ? `अगले 3 दिनों में ${expectedRain} mm बारिश की उम्मीद से आप पंप चलाने का समय करीब 30% कम कर सकते हैं।`
                : language === 'Odia'
                  ? `ଆଗାମୀ ୩ ଦିନରେ ${expectedRain} mm ବର୍ଷା ଆଶା ଥିବାରୁ ଆପଣ ପମ୍ପ ସମୟ ପ୍ରାୟ 30% କମ୍ କରିପାରିବେ।`
                  : `With ${expectedRain} mm expected rain, you can reduce pump run-time by about 30% while keeping your crop healthy.`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
