import React, { useState } from 'react';
import { Brain, RefreshCw, UserCheck, Sprout } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';

export const AiInsights: React.FC = () => {
  const { sensors, user, language, locationDetails, triggerNotification } = useApp();
  const t = useTranslations(language);
  const [loading, setLoading] = useState(false);
  const [escalated, setEscalated] = useState(false);
  const [currentInsight, setCurrentInsight] = useState(
    'Your soil moisture and weather look steady right now. Fungal disease risk is low, so regular morning checks are enough.'
  );

  const handleRecalculate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCurrentInsight(
        `Updated check for ${user?.cropType || 'Paddy'} (${locationDetails?.district || user?.district || 'Your Area'}): Soil moisture is ${sensors.moisture}% and temperature is ${sensors.temperature}°C. Keep following your morning water plan.`
      );
      triggerNotification('Advice Updated', 'Crop risk check refreshed.', 'success');
    }, 600);
  };

  const handleEscalate = () => {
    setEscalated(true);
    triggerNotification('Sent to KVK Officer', 'Your crop details were sent to a KVK officer for expert advice.', 'info');
  };

  const nutrients = [
    { label: 'Nitrogen (N)', value: sensors.nitrogen, pct: Math.min(100, Math.round((sensors.nitrogen / 120) * 100)), color: '#2d6a4f' },
    { label: 'Phosphorus (P)', value: sensors.phosphorus, pct: Math.min(100, Math.round((sensors.phosphorus / 80) * 100)), color: '#d97706' },
    { label: 'Potassium (K)', value: sensors.potassium, pct: Math.min(100, Math.round((sensors.potassium / 100) * 100)), color: '#0f766e' }
  ];

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Header Banner */}
      <div className="agri-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span
            className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-2"
            style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
          >
            <Brain className="w-3.5 h-3.5" />
            Crop Risk Advisor
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
            {t.insights_title}
          </h1>
          <p className="text-sm sm:text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
            {t.insights_subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleRecalculate}
          disabled={loading}
          className="agri-pill-btn px-5 py-3 text-white font-bold text-sm shrink-0"
          style={{ background: 'var(--bg-hero)' }}
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {t.insights_recalc}
        </button>
      </div>

      {/* Main Split Risk Hero + Soil Food Progress Bars */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 agri-card overflow-hidden">
          <div
            className="p-6 text-white flex items-center justify-between flex-wrap gap-3"
            style={{ background: 'linear-gradient(135deg, var(--bg-hero) 0%, var(--bg-hero-soft) 100%)' }}
          >
            <div className="flex items-center gap-2.5">
              <Sprout className="w-5 h-5 text-amber-300" />
              <h2 className="text-lg font-extrabold font-display">Today’s Crop Health Check</h2>
            </div>
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-white/15 text-emerald-100">
              {t.lbl_optimal} · 96%
            </span>
          </div>

          <div className="p-6 space-y-5">
            <p className="text-base leading-relaxed font-medium" style={{ color: 'var(--text-primary)' }}>
              {currentInsight}
            </p>

            <div className="agri-clay p-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs sm:text-sm font-bold" style={{ color: 'var(--text-secondary)' }}>
                {t.dash_confidence}: 96% · {user?.cropType || 'Paddy'}
              </span>
              <button
                type="button"
                onClick={handleEscalate}
                disabled={escalated}
                className="agri-pill-btn px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold disabled:opacity-60"
              >
                <UserCheck className="w-4 h-4" />
                {escalated ? 'Sent to KVK Expert ✓' : t.disease_escalate_kvk}
              </button>
            </div>
          </div>
        </div>

        <div className="xl:col-span-5 agri-card p-6 space-y-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider block" style={{ color: 'var(--brand-primary)' }}>
              Soil Food Levels (NPK)
            </span>
            <h2 className="text-lg font-extrabold font-display mt-0.5" style={{ color: 'var(--text-primary)' }}>
              Sample Soil Nutrients
            </h2>
          </div>

          <div className="space-y-4">
            {nutrients.map((n) => (
              <div key={n.label} className="space-y-1.5">
                <div className="flex justify-between text-xs sm:text-sm font-bold">
                  <span style={{ color: 'var(--text-secondary)' }}>{n.label}</span>
                  <span style={{ color: 'var(--text-primary)' }}>{n.value} mg/kg</span>
                </div>
                <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: 'var(--bg-elevated)' }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${n.pct}%`, background: n.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
