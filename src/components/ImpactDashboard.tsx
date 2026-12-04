import React from 'react';
import { TrendingUp, Droplets, Zap, TreePine, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations, type Language } from '../i18n/translations';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid 
} from 'recharts';

export const ImpactDashboard: React.FC = () => {
  const { waterSaved, electricitySaved, yieldImprovement, carbonReduction, user } = useApp();
  const lang: Language = user?.language || 'English';
  const t = useTranslations(lang);

  const monthlyImpactData = [
    { month: 'Jan', water: 4200, co2: 24 },
    { month: 'Feb', water: 5100, co2: 30 },
    { month: 'Mar', water: 6800, co2: 38 },
    { month: 'Apr', water: 7400, co2: 42 },
    { month: 'May', water: 8200, co2: 48 },
    { month: 'Jun', water: waterSaved % 10000, co2: carbonReduction % 100 },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t.impact_title}</h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>{t.impact_subtitle}</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl font-bold">
          <Award className="w-4 h-4" />
          <span>Platinum Grade Certificate</span>
        </div>
      </div>

      {/* ESG Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Water Saved Card */}
        <div className="glass rounded-2xl p-6 relative overflow-hidden bg-gradient-to-br from-slate-900/40 to-sky-500/[0.02]">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-4">
            <Droplets className="w-5 h-5 text-sky-400" />
          </div>
          <span className="block text-xs text-slate-400 font-semibold uppercase">Total Water Conserved</span>
          <h3 className="text-2xl font-black text-white mt-1">{(waterSaved).toLocaleString()} <span className="text-xs font-normal text-slate-500">Liters</span></h3>
          <p className="text-[10px] text-emerald-400 mt-2">✓ Aligns with UN SDG Clean Water Goal</p>
        </div>

        {/* Electricity Saved Card */}
        <div className="glass rounded-2xl p-6 relative overflow-hidden bg-gradient-to-br from-slate-900/40 to-amber-500/[0.02]">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
            <Zap className="w-5 h-5 text-amber-400" />
          </div>
          <span className="block text-xs text-slate-400 font-semibold uppercase">Electricity Saved</span>
          <h3 className="text-2xl font-black text-white mt-1">{(electricitySaved).toLocaleString()} <span className="text-xs font-normal text-slate-500">kWh</span></h3>
          <p className="text-[10px] text-emerald-400 mt-2">✓ Decreased utility costs by 18%</p>
        </div>

        {/* Carbon Reduction Card */}
        <div className="glass rounded-2xl p-6 relative overflow-hidden bg-gradient-to-br from-slate-900/40 to-emerald-500/[0.02]">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
            <TreePine className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="block text-xs text-slate-400 font-semibold uppercase">CO2 Offset equivalent</span>
          <h3 className="text-2xl font-black text-white mt-1">{(carbonReduction).toLocaleString()} <span className="text-xs font-normal text-slate-500">kg CO2</span></h3>
          <p className="text-[10px] text-emerald-400 mt-2">✓ Equal to planting 12 pine trees</p>
        </div>

        {/* Crop Yield Improvement */}
        <div className="glass rounded-2xl p-6 relative overflow-hidden bg-gradient-to-br from-slate-900/40 to-indigo-500/[0.02]">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
            <TrendingUp className="w-5 h-5 text-indigo-400" />
          </div>
          <span className="block text-xs text-slate-400 font-semibold uppercase">Yield Expansion</span>
          <h3 className="text-2xl font-black text-white mt-1">+{yieldImprovement}% <span className="text-xs font-normal text-slate-500">growth rate</span></h3>
          <p className="text-[10px] text-emerald-400 mt-2">✓ Under optimized NPK saturation</p>
        </div>
      </div>

      {/* Detailed Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cumulative Water Saved */}
        <div className="glass rounded-2xl p-6">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-6">Conservation Trend (Monthly Saved Liters)</span>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyImpactData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090d16', border: '1px solid #1e293b', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '11px' }}
                />
                <Bar dataKey="water" fill="#0ea5e9" name="Water Conserved (L)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CO2 Emissions Offset */}
        <div className="glass rounded-2xl p-6">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-6">Carbon Emissions Offset Trend (kg CO2)</span>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyImpactData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090d16', border: '1px solid #1e293b', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '11px' }}
                />
                <Line type="monotone" dataKey="co2" name="Offset (kg)" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Proposed Odisha Kharif Pilot & SDG Alignment (PPT Slides 2, 4 & 5) */}
      <div className="glass rounded-2xl p-6 space-y-5 border border-emerald-500/20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Proposed Field Pilot & Research Baseline</span>
            <h3 className="text-base font-bold mt-1" style={{ color: 'var(--text-primary)' }}>
              2 Odisha Villages · ~50 Farmers · 1 Kharif (Paddy) Season
            </h3>
          </div>
          <span className="text-[10px] px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 font-semibold">
            Demo Simulation — Real KPIs Measured in Pilot
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
            <span className="text-xl font-black text-emerald-400 block">~86%</span>
            <span className="text-[11px] text-slate-400">Small & marginal farmers in India (Agri Census 2015-16)</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
            <span className="text-xl font-black text-sky-400 block">1.08 ha</span>
            <span className="text-[11px] text-slate-400">Average land holding — vulnerable to 1 bad season</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
            <span className="text-xl font-black text-amber-400 block">Up to 40%</span>
            <span className="text-[11px] text-slate-400">Global crop output lost to pests & diseases (FAO)</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
            <span className="text-xl font-black text-purple-400 block">~14%</span>
            <span className="text-[11px] text-slate-400">Holdings managed by women — supported via Odia voice</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800 text-[11px]">
          <div className="flex flex-wrap gap-2">
            {['SDG 1: No Poverty', 'SDG 2: Zero Hunger', 'SDG 5: Gender Equality', 'SDG 6: Clean Water', 'SDG 8: Kisan Mitra Jobs'].map((sdg) => (
              <span key={sdg} className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold">
                {sdg}
              </span>
            ))}
          </div>
          <span className="text-slate-400">
            Partners: FPOs · Women SHGs · KVKs · Odisha Agriculture Dept. · CSCs
          </span>
        </div>
      </div>
    </div>
  );
};
