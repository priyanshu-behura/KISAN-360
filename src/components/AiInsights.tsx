import React, { useState } from 'react';
import { Brain, RefreshCw, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations, type Language } from '../i18n/translations';

export const AiInsights: React.FC = () => {
  const { sensors, user, triggerNotification } = useApp();
  const lang: Language = user?.language || 'English';
  const t = useTranslations(lang);
  const [loading, setLoading] = useState(false);
  const [escalated, setEscalated] = useState(false);
  const [currentInsight, setCurrentInsight] = useState(
    'Based on live telemetry patterns, soil moisture is hovering around optimal vegetative levels with stable transpiration and low fungal spore risk.'
  );

  const handleRecalculate = () => {
    setLoading(true);
    triggerNotification('Recalculating AI Vectors', 'Processing telemetry, weather forecasts, and NPK balance...', 'info');
    setTimeout(() => {
      setLoading(false);
      setCurrentInsight(
        `Updated AI advisory for ${user?.cropType || 'Rice'} (${user?.district || 'Bhadrak'}): Soil moisture is ${sensors.moisture}%, Nitrogen is ${sensors.nitrogen} mg/kg, and temperature is ${sensors.temperature}°C. Maintain scheduled morning drip irrigation and check lower leaves.`
      );
      triggerNotification('Advisory Calibrated', 'Advisory recommendations updated successfully.', 'success');
    }, 1000);
  };

  const handleEscalate = () => {
    setEscalated(true);
    triggerNotification(
      'Sent to KVK Officer',
      `Shared farm telemetry & advisory for ${user?.district || 'Bhadrak'} with Krishi Vigyan Kendra (KVK) officer for verification.`,
      'info'
    );
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t.insights_title}</h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>{t.insights_subtitle}</p>
        </div>

        <button
          onClick={handleRecalculate}
          disabled={loading}
          className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {t.insights_recalc}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
        <div className="xl:col-span-2 glass-card p-6 border border-slate-800 rounded-3xl relative overflow-hidden flex flex-col justify-between min-h-[280px]">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                Advisory Active
              </span>
              <Brain className="w-5 h-5 text-emerald-400" />
            </div>

            <h3 className="text-sm font-bold leading-normal" style={{ color: 'var(--text-primary)' }}>Dynamic Advisory Insights</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{currentInsight}</p>
          </div>

          <div className="pt-6 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase flex-wrap gap-3">
            <div className="flex items-center gap-4">
              <span>{t.dash_confidence}: 96.8%</span>
              <span>Target: {user?.cropType || 'Rice'}</span>
            </div>
            <button
              onClick={handleEscalate}
              disabled={escalated}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-400 hover:bg-amber-500/20 disabled:opacity-60 cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5" />
              {escalated ? 'KVK Notified ✓' : t.disease_escalate_kvk}
            </button>
          </div>
        </div>

        <div className="glass-card p-6 border border-slate-800 rounded-3xl space-y-6">
          <div>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block">Active Nutrients Analysis</span>
            <h3 className="text-sm font-bold mt-1" style={{ color: 'var(--text-primary)' }}>NPK Sensor Array Vitals</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-semibold">Nitrogen (N)</span>
              <span className="font-bold text-emerald-400">{sensors.nitrogen} mg/kg</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-semibold">Phosphorus (P)</span>
              <span className="font-bold text-amber-400">{sensors.phosphorus} mg/kg</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-semibold">Potassium (K)</span>
              <span className="font-bold text-emerald-400">{sensors.potassium} mg/kg</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
