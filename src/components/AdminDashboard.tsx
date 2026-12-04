import React from 'react';
import { Users, Droplet, AlertTriangle, Activity, MapPin, Download } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const districtData = [
    { name: 'Bhadrak', farmers: 412, water: 42000, diseaseRisk: 'Medium' },
    { name: 'Balasore', farmers: 580, water: 54000, diseaseRisk: 'High' },
    { name: 'Cuttack', farmers: 320, water: 31000, diseaseRisk: 'Low' },
    { name: 'Puri', farmers: 210, water: 22000, diseaseRisk: 'Low' },
    { name: 'Khordha', farmers: 320, water: 34000, diseaseRisk: 'Medium' }
  ];

  const diseaseDistribution = [
    { name: 'Rice Blast', value: 45, color: '#dc2626' },
    { name: 'Yellow Rust', value: 30, color: '#d97706' },
    { name: 'Bacterial Blight', value: 15, color: '#0f766e' },
    { name: 'Healthy Crops', value: 10, color: '#2d6a4f' }
  ];

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Title Banner */}
      <div className="agri-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span
            className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-2"
            style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
          >
            District Overview
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
            Government & District Admin Panel
          </h1>
          <p className="text-sm sm:text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
            Regional crop distribution, water reserves allocation, and disease migration analytics.
          </p>
        </div>

        <button
          type="button"
          className="agri-pill-btn px-4 py-2.5 border text-xs sm:text-sm font-bold self-start sm:self-center"
          style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
        >
          <Download className="w-4 h-4" style={{ color: 'var(--brand-primary)' }} />
          Export District Registry
        </button>
      </div>

      {/* Admin stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { icon: Users, label: 'Total Farmers Enrolled', val: '1,842', tint: 'bg-emerald-500/12 text-emerald-700' },
          { icon: Droplet, label: 'Water Allocation Pool', val: '1.83M Liters', tint: 'bg-teal-500/12 text-teal-700' },
          { icon: AlertTriangle, label: 'Outbreak Areas', val: '4 Hotspots', tint: 'bg-red-500/12 text-red-600' },
          { icon: Activity, label: 'Active Twin Models', val: '1,510', tint: 'bg-amber-500/12 text-amber-700' }
        ].map(({ icon: Icon, label, val, tint }) => (
          <div key={label} className="agri-card p-4 sm:p-5 flex items-center gap-3.5">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${tint}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wide truncate" style={{ color: 'var(--text-muted)' }}>
                {label}
              </span>
              <span className="text-lg sm:text-xl font-extrabold font-display block" style={{ color: 'var(--text-primary)' }}>
                {val}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 agri-card p-5 sm:p-6">
          <h2 className="text-base font-extrabold font-display mb-4" style={{ color: 'var(--text-primary)' }}>
            District Water Consumption Registry
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.22} vertical={false} />
                <XAxis dataKey="name" fontSize={11} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Bar dataKey="water" fill="#0f766e" name="Water Used (L)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="agri-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-extrabold font-display mb-4" style={{ color: 'var(--text-primary)' }}>
              Outbreak Pathogen Distribution
            </h2>
            <div className="h-48 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={diseaseDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={4} dataKey="value">
                    {diseaseDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute text-center">
                <span className="text-[10px] font-bold block uppercase" style={{ color: 'var(--text-muted)' }}>
                  Total Cases
                </span>
                <span className="text-lg font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                  128
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2 mt-4">
            {diseaseDistribution.map((item) => (
              <div key={item.name} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{item.name}</span>
                </div>
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Regional Grid: Mobile Cards + Desktop Table */}
      <div className="agri-card p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
          District Outbreak Severity Registry
        </h2>

        {/* Mobile Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
          {districtData.map((row) => (
            <div key={row.name} className="p-4 rounded-2xl border space-y-2" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              <div className="flex items-center justify-between">
                <span className="font-extrabold flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-primary)' }}>
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  {row.name}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase ${
                    row.diseaseRisk === 'High'
                      ? 'bg-red-500/15 text-red-700'
                      : row.diseaseRisk === 'Medium'
                        ? 'bg-amber-500/15 text-amber-800'
                        : 'bg-emerald-500/15 text-emerald-800'
                  }`}
                >
                  {row.diseaseRisk}
                </span>
              </div>
              <div className="flex justify-between text-xs" style={{ color: 'var(--text-secondary)' }}>
                <span>{row.farmers} Farmers</span>
                <span>{row.water.toLocaleString()} L</span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b text-xs font-extrabold uppercase" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                <th className="pb-3">District</th>
                <th className="pb-3">Active Farmers</th>
                <th className="pb-3">Estimated Water Reserve</th>
                <th className="pb-3">Outbreak Threat Index</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
              {districtData.map((row) => (
                <tr key={row.name}>
                  <td className="py-3.5 font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                    <MapPin className="w-4 h-4 text-emerald-700" />
                    {row.name}
                  </td>
                  <td className="py-3.5">{row.farmers} Registered</td>
                  <td className="py-3.5">{row.water.toLocaleString()} Liters</td>
                  <td className="py-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-full font-bold text-xs uppercase ${
                        row.diseaseRisk === 'High'
                          ? 'bg-red-500/15 text-red-700'
                          : row.diseaseRisk === 'Medium'
                            ? 'bg-amber-500/15 text-amber-800'
                            : 'bg-emerald-500/15 text-emerald-800'
                      }`}
                    >
                      {row.diseaseRisk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
