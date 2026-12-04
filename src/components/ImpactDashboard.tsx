import React from 'react';
import { TrendingUp, Droplets, Zap, TreePine, Sprout } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';

export const ImpactDashboard: React.FC = () => {
  const { waterSaved, electricitySaved, yieldImprovement, carbonReduction, language } = useApp();
  const t = useTranslations(language);

  const monthlyImpactData = [
    { month: 'Jan', water: 4200, co2: 24 },
    { month: 'Feb', water: 5100, co2: 30 },
    { month: 'Mar', water: 6800, co2: 38 },
    { month: 'Apr', water: 7400, co2: 42 },
    { month: 'May', water: 8200, co2: 48 },
    { month: 'Jun', water: waterSaved % 10000, co2: carbonReduction % 100 }
  ];

  const stats = [
    { icon: Droplets, label: 'Water Saved', val: `${waterSaved.toLocaleString()} L`, color: 'text-teal-700', bg: 'bg-teal-500/12' },
    { icon: Zap, label: 'Electricity Saved', val: `${electricitySaved.toLocaleString()} kWh`, color: 'text-amber-700', bg: 'bg-amber-500/12' },
    { icon: TreePine, label: 'Clean Air Saved', val: `${carbonReduction.toLocaleString()} kg`, color: 'text-emerald-700', bg: 'bg-emerald-500/12' },
    { icon: TrendingUp, label: 'Harvest Target', val: `+${yieldImprovement}%`, color: 'text-emerald-800', bg: 'bg-emerald-700/12' }
  ];

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Header Banner */}
      <div
        className="rounded-3xl p-6 sm:p-7 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-md"
        style={{ background: 'linear-gradient(135deg, var(--bg-hero) 0%, var(--bg-hero-soft) 100%)' }}
      >
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-amber-200 mb-2">
            <Sprout className="w-3.5 h-3.5" />
            Season Impact & Savings
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display">{t.impact_title}</h1>
          <p className="text-sm sm:text-base text-emerald-100 mt-1">{t.impact_subtitle}</p>
        </div>

        <span className="text-xs px-4 py-2 rounded-full bg-white/15 border border-white/15 text-amber-200 font-bold self-start lg:self-center">
          Sample Projection (Measured in Field Pilot)
        </span>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map(({ icon: Icon, label, val, color, bg }) => (
          <div key={label} className="agri-card p-4 sm:p-5 space-y-3">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${bg} ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                {label}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold font-display mt-0.5" style={{ color: 'var(--text-primary)' }}>
                {val}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="agri-card p-5 sm:p-6">
          <h2 className="text-base font-extrabold font-display mb-4" style={{ color: 'var(--text-primary)' }}>
            Monthly Water Saved (Liters)
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyImpactData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.22} vertical={false} />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Bar dataKey="water" fill="#0f766e" name="Water Saved (L)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="agri-card p-5 sm:p-6">
          <h2 className="text-base font-extrabold font-display mb-4" style={{ color: 'var(--text-primary)' }}>
            Monthly Clean Air Impact
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyImpactData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.22} vertical={false} />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Line type="monotone" dataKey="co2" name="Offset (kg)" stroke="#1b4332" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Odisha Field Pilot & Community Goals */}
      <div className="agri-clay p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
              Odisha Pilot Plan
            </span>
            <h2 className="text-lg font-extrabold font-display mt-0.5" style={{ color: 'var(--text-primary)' }}>
              2 Villages in Odisha · ~50 Farmers · 1 Kharif Season
            </h2>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/70 dark:bg-black/20" style={{ color: 'var(--text-secondary)' }}>
            FPOs · Women SHGs · KVK Partners
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { num: '~86%', text: 'Small & marginal farmers in India' },
            { num: '1.08 ha', text: 'Average farm size' },
            { num: 'Up to 40%', text: 'Crops lost to pests & disease' },
            { num: '~14%', text: 'Farms managed by women' }
          ].map((stat) => (
            <div key={stat.num} className="p-4 rounded-2xl border" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
              <span className="text-xl font-extrabold font-display block" style={{ color: 'var(--brand-primary)' }}>
                {stat.num}
              </span>
              <span className="text-xs font-medium mt-1 block" style={{ color: 'var(--text-secondary)' }}>
                {stat.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
