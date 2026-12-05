import React, { useState, useMemo } from 'react';
import {
  Droplet,
  Sparkles,
  TrendingUp,
  Calendar,
  Zap,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Download
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import {
  CROP_WATER_MM_PER_DAY,
  IRRIGATION_EFFICIENCY,
  calculateWaterBudget,
  createDefaultWaterSources
} from '../utils/waterPlannerCalc';
import type { WaterSourceEntry } from '../utils/userStore';
import { getWeatherScopeId, loadCachedWeather } from '../utils/weather';
import { downloadStructuredPdfDocument } from '../utils/pdfReport';

const CROP_OPTIONS = ['Paddy (Rice)', 'Cotton', 'Wheat', 'Vegetables'];

export const WaterPlanner: React.FC = () => {
  const {
    user,
    locationDetails,
    sensors,
    language,
    isOnline,
    waterPlans,
    saveWaterPlan,
    incrementSavings,
    triggerNotification
  } = useApp();
  const t = useTranslations(language);

  const parsedUserAcres = parseFloat((user?.farmSize || '').replace(/[^0-9.]/g, '')) || 2.5;
  const [farmSize, setFarmSize] = useState<number>(parsedUserAcres > 0 ? parsedUserAcres : 2.5);
  const [crop, setCrop] = useState<string>(
    user?.cropType?.includes('Cotton')
      ? 'Cotton'
      : user?.cropType?.includes('Wheat')
        ? 'Wheat'
        : user?.cropType?.includes('Veg')
          ? 'Vegetables'
          : 'Paddy (Rice)'
  );
  const [irrigationMethod, setIrrigationMethod] = useState<'flood' | 'sprinkler' | 'drip'>('drip');
  const [sources, setSources] = useState<WaterSourceEntry[]>(createDefaultWaterSources);
  const [expectedRain, setExpectedRain] = useState<number>(8);
  const [calculating, setCalculating] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string>('');
  const [lastSavedPlanId, setLastSavedPlanId] = useState<string | null>(null);

  const locationLabel = locationDetails?.display || user?.location || user?.district || 'Your Farm';
  const cachedWeather = loadCachedWeather(
    locationDetails?.district || user?.district || locationDetails?.display || 'farm',
    locationDetails?.lat,
    locationDetails?.lon,
    getWeatherScopeId(user)
  );
  const forecast7dRainMm = cachedWeather
    ? Number(cachedWeather.outlook.reduce((sum, d) => sum + d.rainMm, 0).toFixed(1))
    : null;

  const calculation = useMemo(
    () =>
      calculateWaterBudget({
        crop,
        farmSizeAcres: farmSize,
        irrigationMethod,
        sources,
        expectedRainMm: expectedRain,
        soilMoisturePct: sensors.moisture,
        locationLabel
      }),
    [crop, farmSize, irrigationMethod, sources, expectedRain, sensors.moisture, locationLabel]
  );

  const toggleSource = (id: WaterSourceEntry['id']) => {
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, selected: !s.selected } : s))
    );
  };

  const updateSourceLiters = (id: WaterSourceEntry['id'], rawVal: string) => {
    const val = Math.max(0, Number(rawVal) || 0);
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, availableLiters: val, selected: val > 0 ? true : s.selected } : s))
    );
  };

  const handleGeneratePlan = () => {
    setValidationError('');
    if (farmSize <= 0 || Number.isNaN(farmSize)) {
      setValidationError('Please enter a valid field area greater than 0 acres.');
      return;
    }
    if (!sources.some((s) => s.selected)) {
      setValidationError('Please select at least one available water source (Borewell, Pond, Canal, Rainwater, or Other).');
      return;
    }
    if (sources.some((s) => s.selected && s.availableLiters < 0)) {
      setValidationError('Available source water cannot be negative.');
      return;
    }

    setCalculating(true);
    setTimeout(() => {
      const saved = saveWaterPlan(calculation);
      setLastSavedPlanId(saved.id);
      setCalculating(false);
      incrementSavings(saved.waterSavedLiters, saved.electricitySavedKwh);
      triggerNotification(
        isOnline ? 'Water Plan Saved' : 'Water Plan Saved Offline',
        `${saved.crop} (${saved.farmSizeAcres} acres): Need ${saved.netIrrigationNeededLiters.toLocaleString()} L/week. ${
          saved.surplusOrShortageLiters >= 0
            ? `Surplus ${saved.surplusOrShortageLiters.toLocaleString()} L.`
            : `Shortage ${Math.abs(saved.surplusOrShortageLiters).toLocaleString()} L.`
        }`,
        saved.surplusOrShortageLiters >= 0 ? 'success' : 'warning'
      );
    }, 350);
  };

  const handleDownloadPlanPdf = (plan = waterPlans[0]) => {
    const target = plan || {
      ...calculation,
      id: 'preview',
      createdAt: new Date().toLocaleDateString('en-IN'),
      syncStatus: isOnline ? 'synced' : 'pending_offline'
    };
    const isSurplus = target.surplusOrShortageLiters >= 0;
    downloadStructuredPdfDocument({
      fileName: `KisanAlert_Water_Plan_${target.crop.replace(/[^a-zA-Z0-9]+/g, '_')}.pdf`,
      title: 'IRRIGATION & WATER BUDGET PLAN',
      subtitle: `Created: ${target.createdAt}  ·  ${target.locationLabel}`,
      badge: {
        text: isSurplus
          ? `Water Surplus: +${target.surplusOrShortageLiters.toLocaleString()} L`
          : `Water Shortage: -${Math.abs(target.surplusOrShortageLiters).toLocaleString()} L`,
        tone: isSurplus ? 'green' : 'amber'
      },
      meta: [
        { label: 'Farmer Name', value: user?.name || 'Farmer' },
        { label: 'Location', value: target.locationLabel },
        { label: 'Crop & Area', value: `${target.crop} (${target.farmSizeAcres} Acres)` },
        { label: 'Irrigation Method', value: IRRIGATION_EFFICIENCY[target.irrigationMethod].label }
      ],
      sections: [
        {
          heading: '1. Weekly Water Demand vs Available Sources',
          body: `Gross Crop Demand (7 days): ${target.weeklyCropDemandLiters.toLocaleString()} Liters\nEffective Rainfall Credit (${target.expectedRainMm} mm × 65%): ${target.effectiveRainLiters.toLocaleString()} Liters\nNet Irrigation Required: ${target.netIrrigationNeededLiters.toLocaleString()} Liters\nTotal Available Source Water: ${target.totalSourceWaterLiters.toLocaleString()} Liters`,
          tone: 'green'
        },
        {
          heading: '2. Selected Water Sources',
          body: target.sources
            .filter((s) => s.selected)
            .map((s) => `${s.label}: ${s.availableLiters.toLocaleString()} Liters`)
            .join('\n')
        },
        {
          heading: '3. 7-Day Irrigation Schedule (Liters / Day)',
          body: target.dailySchedule.map((d) => `${d.day}: ${d.water.toLocaleString()} L`).join('  |  '),
          tone: 'amber'
        }
      ]
    });
  };

  const cropRef = CROP_WATER_MM_PER_DAY[crop] || CROP_WATER_MM_PER_DAY['Paddy (Rice)'];
  const isSurplus = calculation.surplusOrShortageLiters >= 0;

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Deep Forest Green Water Plan Hero */}
      <div
        className="rounded-3xl p-6 sm:p-7 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-md"
        style={{ background: 'linear-gradient(135deg, var(--bg-hero) 0%, var(--bg-hero-soft) 100%)' }}
      >
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-teal-100">
              <Droplet className="w-3.5 h-3.5" />
              Smart Pump & Water Budget
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-black/20 text-emerald-100">
              <MapPin className="w-3 h-3" /> {locationLabel}
            </span>
            {!isOnline && (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-400 text-slate-900">
                Offline Ready
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display">{t.water_title}</h1>
          <p className="text-sm sm:text-base text-teal-100">{t.water_subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="px-4 py-3 rounded-2xl bg-black/20 border border-white/15">
            <span className="text-xs text-teal-100 block">Net Irrigation Needed (7 Days)</span>
            <span className="text-xl font-extrabold font-display">
              {calculation.netIrrigationNeededLiters.toLocaleString()} L
            </span>
          </div>
          <div className="px-4 py-3 rounded-2xl bg-black/20 border border-white/15">
            <span className="text-xs text-teal-100 block">
              {isSurplus ? 'Water Surplus' : 'Water Shortage'}
            </span>
            <span className={`text-xl font-extrabold font-display ${isSurplus ? 'text-emerald-200' : 'text-amber-300'}`}>
              {isSurplus ? '+' : '-'}
              {Math.abs(calculation.surplusOrShortageLiters).toLocaleString()} L
            </span>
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

          {/* Field Size (Acres) & Irrigation Method */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="farm-size-input" className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                {t.water_size} (Acres)
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFarmSize((prev) => Math.max(0.5, Number((prev - 0.5).toFixed(1))))}
                  className="w-10 h-11 rounded-xl border text-lg font-extrabold cursor-pointer"
                  style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                >
                  -
                </button>
                <input
                  id="farm-size-input"
                  type="number"
                  step="0.5"
                  min="0.1"
                  value={farmSize}
                  onChange={(e) => setFarmSize(Math.max(0.1, Number(e.target.value) || 0.1))}
                  className="w-full h-11 border text-center text-sm rounded-xl px-2 font-extrabold"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                />
                <button
                  type="button"
                  onClick={() => setFarmSize((prev) => Number((prev + 0.5).toFixed(1)))}
                  className="w-10 h-11 rounded-xl border text-lg font-extrabold cursor-pointer"
                  style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="irrigation-method" className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                Irrigation Method
              </label>
              <select
                id="irrigation-method"
                value={irrigationMethod}
                onChange={(e) => setIrrigationMethod(e.target.value as 'flood' | 'sprinkler' | 'drip')}
                className="w-full h-11 border rounded-xl px-3 text-xs font-bold"
                style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
              >
                <option value="drip">Drip (90% eff.)</option>
                <option value="sprinkler">Sprinkler (75% eff.)</option>
                <option value="flood">Flood / Furrow (55% eff.)</option>
              </select>
            </div>
          </div>

          {/* Multi-Source Water Selection */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span style={{ color: 'var(--text-secondary)' }}>Available Water Sources (Liters)</span>
              <span style={{ color: 'var(--brand-primary)' }}>
                Total: {calculation.totalSourceWaterLiters.toLocaleString()} L
              </span>
            </div>

            <div className="space-y-2">
              {sources.map((src) => (
                <div
                  key={src.id}
                  className="p-2.5 rounded-xl border flex items-center justify-between gap-2.5"
                  style={{
                    background: src.selected ? 'var(--bg-elevated)' : 'var(--bg-base)',
                    borderColor: src.selected ? 'var(--brand-primary)' : 'var(--border-subtle)'
                  }}
                >
                  <label className="flex items-center gap-2 text-xs font-bold cursor-pointer min-w-0">
                    <input
                      type="checkbox"
                      checked={src.selected}
                      onChange={() => toggleSource(src.id)}
                      className="accent-emerald-700 w-4 h-4 shrink-0"
                    />
                    <span className="truncate" style={{ color: 'var(--text-primary)' }}>
                      {src.label}
                    </span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1000"
                    disabled={!src.selected}
                    aria-label={`${src.label} Liters`}
                    value={src.availableLiters}
                    onChange={(e) => updateSourceLiters(src.id, e.target.value)}
                    className="w-28 border rounded-lg px-2.5 py-1.5 text-xs font-bold text-right disabled:opacity-45"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Forecast Rainfall Input (kept strictly separate from source water) */}
          <div className="agri-clay p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold gap-2 flex-wrap">
              <label htmlFor="expected-rain-slider" style={{ color: 'var(--text-secondary)' }}>
                {t.water_rain} (7 Days)
              </label>
              <div className="flex items-center gap-2">
                {forecast7dRainMm !== null && (
                  <button
                    type="button"
                    onClick={() => setExpectedRain(Math.min(100, Math.round(forecast7dRainMm)))}
                    className="text-[11px] font-bold underline cursor-pointer"
                    style={{ color: 'var(--brand-primary)' }}
                  >
                    Use Forecast ({forecast7dRainMm} mm)
                  </button>
                )}
                <span className="px-2.5 py-0.5 rounded-full bg-teal-700 text-white">{expectedRain} mm</span>
              </div>
            </div>
            <input
              id="expected-rain-slider"
              type="range"
              min="0"
              max="80"
              value={expectedRain}
              onChange={(e) => setExpectedRain(Number(e.target.value))}
              className="w-full accent-teal-700 cursor-pointer"
            />
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Effective rain contribution (65% usable after runoff): {calculation.effectiveRainLiters.toLocaleString()} L
            </p>
          </div>

          {validationError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-xs font-semibold text-red-800 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{validationError}</span>
            </div>
          )}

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
                Saving Plan...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                {t.water_generate}
              </>
            )}
          </button>
        </div>

        {/* Right: Budget Breakdown + Weekly Calendar Strip + Chart */}
        <div className="xl:col-span-7 space-y-6">
          <div className="agri-card p-6 space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <div>
                <h2 className="text-lg font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                  {t.water_plan_title} ({farmSize} Acres)
                </h2>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {cropRef.refNote} · 1 mm rainfall on 1 m² = 1 Liter (4,046.86 L/acre)
                </p>
              </div>
              <span
                className={`text-xs px-3 py-1.5 rounded-full font-bold inline-flex items-center gap-1 ${
                  isSurplus ? 'bg-emerald-600/15 text-emerald-800' : 'bg-amber-500/15 text-amber-900'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                {isSurplus ? 'Sources Cover Need' : 'Plan Deficit — Use Drip / Reduce Area'}
              </span>
            </div>

            {/* Distinct Breakdown Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-2xl border" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                <span className="text-[11px] font-bold block" style={{ color: 'var(--text-muted)' }}>Gross Crop Demand</span>
                <span className="text-sm sm:text-base font-extrabold block mt-0.5" style={{ color: 'var(--text-primary)' }}>
                  {calculation.weeklyCropDemandLiters.toLocaleString()} L
                </span>
              </div>
              <div className="p-3 rounded-2xl border" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                <span className="text-[11px] font-bold block" style={{ color: 'var(--text-muted)' }}>Effective Rain Credit</span>
                <span className="text-sm sm:text-base font-extrabold block mt-0.5 text-sky-700">
                  {calculation.effectiveRainLiters.toLocaleString()} L
                </span>
              </div>
              <div className="p-3 rounded-2xl border" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                <span className="text-[11px] font-bold block" style={{ color: 'var(--text-muted)' }}>Your Source Water</span>
                <span className="text-sm sm:text-base font-extrabold block mt-0.5 text-emerald-800">
                  {calculation.totalSourceWaterLiters.toLocaleString()} L
                </span>
              </div>
              <div className="p-3 rounded-2xl border" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                <span className="text-[11px] font-bold block" style={{ color: 'var(--text-muted)' }}>Est. Flood Savings</span>
                <span className="text-sm sm:text-base font-extrabold block mt-0.5 text-amber-700">
                  {calculation.waterSavedLiters.toLocaleString()} L
                </span>
              </div>
            </div>

            {/* 7-Day Visual Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {calculation.dailySchedule.map((d) => (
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
                    {d.water.toLocaleString()} L
                  </span>
                </div>
              ))}
            </div>

            {/* Multi-Series Comparison Chart: Crop Demand vs Effective Rain vs Net Irrigation */}
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={calculation.dailySchedule} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.22} vertical={false} />
                  <XAxis dataKey="day" fontSize={12} />
                  <YAxis fontSize={11} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="demand" name="Crop Demand (L)" fill="#d97706" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="water" name="Irrigation Needed (L)" fill="#1b4332" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="rainContrib" name="Effective Rain (L)" fill="#0284c7" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="agri-clay p-4 flex items-start justify-between gap-3 flex-wrap">
              <div className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed flex-1 min-w-[220px]" style={{ color: 'var(--text-secondary)' }}>
                <Zap className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold inline-flex items-center gap-1 mr-1" style={{ color: 'var(--text-primary)' }}>
                    <Calendar className="w-4 h-4 text-teal-700" /> Assumption Note:
                  </span>
                  Saved water is compared against 55%-efficient open flooding. Forecast rainfall ({expectedRain} mm) uses a 65% effective factor and never inflates stored borewell/pond water.
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleDownloadPlanPdf()}
                className="agri-pill-btn px-4 py-2 border text-xs font-bold shrink-0"
                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
              >
                <Download className="w-4 h-4" /> Export PDF Plan
              </button>
            </div>
          </div>

          {/* Saved Water Plans History for this Farmer Account */}
          <div className="agri-card p-6 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                Saved Water Plans ({waterPlans.length})
              </h3>
              {lastSavedPlanId && (
                <span className="text-xs font-bold inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" /> Saved to your account
                </span>
              )}
            </div>

            {waterPlans.length === 0 ? (
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                Click “{t.water_generate}” above to save your weekly irrigation schedule and source budget to your profile.
              </p>
            ) : (
              <div className="space-y-2.5">
                {waterPlans.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-3"
                    style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div>
                      <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                        {p.crop} · {p.farmSizeAcres} Acres ({p.irrigationMethod})
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                        Need {p.netIrrigationNeededLiters.toLocaleString()} L · Sources {p.totalSourceWaterLiters.toLocaleString()} L · {p.createdAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          p.syncStatus === 'pending_offline'
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-emerald-700/15 text-emerald-800'
                        }`}
                      >
                        {p.syncStatus === 'pending_offline' ? 'Saved Offline' : 'Synced'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDownloadPlanPdf(p)}
                        className="agri-pill-btn px-3 py-1.5 border text-xs font-bold"
                        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                      >
                        PDF
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
