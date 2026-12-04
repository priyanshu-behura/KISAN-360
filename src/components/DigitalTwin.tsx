import React, { useState } from 'react';
import { Sprout, CheckCircle2, CloudSun, Droplets, Thermometer, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';

export const DigitalTwin: React.FC = () => {
  const { sensors, user, language, outcomes } = useApp();
  const t = useTranslations(language);
  const [selectedTimeline, setSelectedTimeline] = useState<'24h' | '48h' | '72h'>('24h');
  const [activeLayer, setActiveLayer] = useState<'all' | 'air' | 'crop' | 'soil'>('all');

  const predictions: Record<
    '24h' | '48h' | '72h',
    {
      label: string;
      moisture: string;
      temp: string;
      status: string;
      badgeBg: string;
      insight: string;
    }
  > = {
    '24h': {
      label: 'Next 24 Hours',
      moisture: 'Around 31%',
      temp: '32°C (Warm)',
      status: 'Getting slightly dry',
      badgeBg: 'bg-amber-500/15 text-amber-800 dark:text-amber-300',
      insight: 'Give light morning watering around 5:30 AM if leaves start curling.'
    },
    '48h': {
      label: 'In 48 Hours',
      moisture: 'Rises to 48%',
      temp: '29°C (Rainy)',
      status: 'Light rain expected',
      badgeBg: 'bg-sky-500/15 text-sky-800 dark:text-sky-300',
      insight: 'Light rain (4–6 mm) is likely. Keep irrigation pumps turned off.'
    },
    '72h': {
      label: 'In 72 Hours',
      moisture: 'Stays near 45%',
      temp: '28°C',
      status: 'Healthy soil moisture',
      badgeBg: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300',
      insight: 'Soil moisture is balanced after rain — good time for normal crop growth.'
    }
  };

  const growthStages = [
    { name: 'Seed', status: 'completed', day: 'Day 1–10' },
    { name: 'Seedling', status: 'completed', day: 'Day 11–28' },
    { name: 'Growing', status: 'active', day: 'Day 29–60' },
    { name: 'Flowering', status: 'upcoming', day: 'Day 61–85' },
    { name: 'Harvest', status: 'upcoming', day: 'Day 86–110' }
  ];

  const currentPredict = predictions[selectedTimeline];

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Header Banner */}
      <div
        className="rounded-3xl p-6 sm:p-7 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md"
        style={{ background: 'linear-gradient(135deg, var(--bg-hero) 0%, var(--bg-hero-soft) 100%)' }}
      >
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-amber-200 mb-2">
            <Sprout className="w-3.5 h-3.5" />
            {t.dash_active_sim}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display">{t.twin_title}</h1>
          <p className="text-sm sm:text-base text-emerald-100 mt-1">{t.twin_subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2.5 text-xs font-bold">
          <div className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15">
            <span className="text-emerald-200 block text-[11px]">Crop</span>
            <span className="text-sm font-extrabold">{user?.cropType || 'Paddy'}</span>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15">
            <span className="text-emerald-200 block text-[11px]">Field Size</span>
            <span className="text-sm font-extrabold">{user?.farmSize || '2.5 Acres'}</span>
          </div>
        </div>
      </div>

      {/* Horizontal Crop Growth Journey */}
      <section className="agri-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
            {t.twin_timeline}
          </h2>
          <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}>
            Current stage: <strong style={{ color: 'var(--text-primary)' }}>{user?.growthStage || 'Growing Stage'}</strong> · ~35 days to harvest
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {growthStages.map((stage, i) => (
            <div
              key={stage.name}
              className="p-3.5 rounded-2xl border flex items-center gap-3"
              style={
                stage.status === 'active'
                  ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                  : stage.status === 'completed'
                    ? { background: 'var(--bg-elevated)', borderColor: 'var(--brand-primary)', color: 'var(--text-primary)' }
                    : { background: 'var(--bg-base)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }
              }
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0"
                style={
                  stage.status === 'active'
                    ? { background: '#fbbf24', color: '#0f172a' }
                    : stage.status === 'completed'
                      ? { background: 'var(--brand-primary)', color: '#ffffff' }
                      : { background: 'var(--bg-elevated)', color: 'var(--text-muted)' }
                }
              >
                {i + 1}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-tight">{stage.name}</p>
                <p className="text-[11px] opacity-80">{stage.day}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Field Layer Studio + Outcome Log */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 agri-card p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4" style={{ color: 'var(--brand-primary)' }} />
              <span className="text-sm font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                Field Layers (Air · Crop · Soil)
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['all', 'air', 'crop', 'soil'] as const).map((layer) => (
                <button
                  key={layer}
                  type="button"
                  onClick={() => setActiveLayer(layer)}
                  className="px-3 py-1.5 rounded-full text-xs font-bold border capitalize cursor-pointer"
                  style={
                    activeLayer === layer
                      ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                      : { background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }
                  }
                >
                  {layer === 'all' ? 'All Layers' : layer}
                </button>
              ))}
            </div>
          </div>

          <div className="agri-clay p-4 flex items-center justify-center">
            <svg viewBox="0 0 600 320" className="w-full max-w-[490px]">
              <ellipse
                cx="300"
                cy="65"
                rx="210"
                ry="26"
                fill="none"
                stroke="#0f766e"
                strokeOpacity={activeLayer === 'all' || activeLayer === 'air' ? 0.45 : 0.12}
                strokeWidth="2"
                strokeDasharray="6,6"
              />
              <text
                x="300"
                y="50"
                textAnchor="middle"
                fill="#0f766e"
                fontSize="12"
                fontWeight="bold"
                opacity={activeLayer === 'all' || activeLayer === 'air' ? 1 : 0.35}
              >
                AIR HUMIDITY: {sensors.humidity}% · TEMP: {sensors.temperature}°C
              </text>

              <polygon
                points="300,90 480,170 300,250 120,170"
                fill="#2d6a4f"
                fillOpacity={activeLayer === 'all' || activeLayer === 'crop' ? 0.16 : 0.05}
                stroke="#1b4332"
                strokeWidth="2.5"
              />
              <g transform="translate(240, 118)" opacity={activeLayer === 'all' || activeLayer === 'crop' ? 1 : 0.35}>
                <path d="M50 38 Q62 5 74 26 T50 38" fill="#2d6a4f" stroke="#1b4332" strokeWidth="2" />
                <path d="M46 42 Q32 14 24 30 T46 42" fill="#40916c" stroke="#1b4332" strokeWidth="2" />
                <line x1="50" y1="38" x2="50" y2="66" stroke="#1b4332" strokeWidth="3" />
              </g>
              <polygon
                points="300,250 480,170 480,205 300,285"
                fill="#78350f"
                fillOpacity={activeLayer === 'all' || activeLayer === 'soil' ? 0.32 : 0.1}
              />
              <polygon
                points="300,250 120,170 120,205 300,285"
                fill="#92400e"
                fillOpacity={activeLayer === 'all' || activeLayer === 'soil' ? 0.25 : 0.08}
              />
              <text
                x="300"
                y="307"
                textAnchor="middle"
                fill="#1b4332"
                fontSize="12"
                fontWeight="bold"
                opacity={activeLayer === 'all' || activeLayer === 'soil' ? 1 : 0.35}
              >
                SOIL MOISTURE AT ROOTS: {sensors.moisture}%
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-2xl border" style={{ background: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}>
              <Droplets className="w-4 h-4 mx-auto mb-1 text-teal-700" />
              <p className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>Soil Water</p>
              <p className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>{sensors.moisture}%</p>
            </div>
            <div className="p-3 rounded-2xl border" style={{ background: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}>
              <Thermometer className="w-4 h-4 mx-auto mb-1 text-amber-700" />
              <p className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>Heat</p>
              <p className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>{sensors.temperature}°C</p>
            </div>
            <div className="p-3 rounded-2xl border" style={{ background: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}>
              <CloudSun className="w-4 h-4 mx-auto mb-1 text-emerald-700" />
              <p className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>Humidity</p>
              <p className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>{sensors.humidity}%</p>
            </div>
          </div>
        </div>

        {/* Right: Field Outcomes + Selected Horizon Advice */}
        <div className="xl:col-span-5 space-y-5">
          <div className="agri-card p-6 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-wider block" style={{ color: 'var(--text-muted)' }}>
              {t.twin_horizon} (Selected: {currentPredict.label})
            </span>

            <div className="grid grid-cols-3 gap-2">
              {(['24h', '48h', '72h'] as const).map((horizon) => (
                <button
                  key={horizon}
                  type="button"
                  onClick={() => setSelectedTimeline(horizon)}
                  className="p-3 rounded-2xl border text-left transition-all cursor-pointer"
                  style={
                    selectedTimeline === horizon
                      ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                      : { background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }
                  }
                >
                  <span className="text-xs font-extrabold block">{horizon}</span>
                  <span className="text-[11px] opacity-85 block mt-0.5">{predictions[horizon].moisture}</span>
                </button>
              ))}
            </div>

            <div className="agri-clay p-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{currentPredict.label}</span>
                <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${currentPredict.badgeBg}`}>
                  {currentPredict.status}
                </span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span style={{ color: 'var(--text-muted)' }}>Expected Soil Moisture:</span>
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{currentPredict.moisture}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span style={{ color: 'var(--text-muted)' }}>Temperature:</span>
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{currentPredict.temp}</span>
              </div>
              <p className="pt-2 border-t text-xs sm:text-sm leading-relaxed" style={{ borderColor: 'var(--border-muted)', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Advice: </strong>
                {currentPredict.insight}
              </p>
            </div>
          </div>

          <div className="agri-card p-6 space-y-3.5">
            <span className="text-xs font-extrabold uppercase tracking-wider block" style={{ color: 'var(--text-muted)' }}>
              {t.twin_training}
            </span>
            {outcomes.length > 0 ? (
              <div className="space-y-2.5">
                {outcomes.slice(0, 3).map((o) => (
                  <div
                    key={o.id}
                    className="p-3.5 rounded-2xl border flex items-start gap-2.5 text-xs sm:text-sm"
                    style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                    <div>
                      <p className="font-bold">{o.actionTaken}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                        Result: {o.outcome} · {o.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Log your field work on Home to record outcomes here.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
