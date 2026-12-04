import React, { useState } from 'react';
import { MapPin, ShieldAlert, Users, Radio, ZoomIn, ZoomOut, Plus, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations, type Language } from '../i18n/translations';

interface Hotspot {
  id: string;
  farmOwner: string;
  crop: string;
  disease: string;
  distance: string;
  severity: 'high' | 'medium' | 'low';
  lat: number;
  lng: number;
  verificationStatus: 'Verified (3 reports)' | 'KVK Reviewed' | 'Verified · Kisan Mitra' | 'Pending Community Verification';
}

const initialHotspots: Hotspot[] = [
  { id: '1', farmOwner: 'Harish Das', crop: 'Rice (Swarna)', disease: 'Brown Spot Fungus', distance: '3.2 km', severity: 'high', lat: 205, lng: 185, verificationStatus: 'Verified (3 reports)' },
  { id: '2', farmOwner: 'Subhas Mohanty', crop: 'Rice (Basmati)', disease: 'Rice Blast', distance: '4.8 km', severity: 'high', lat: 245, lng: 350, verificationStatus: 'KVK Reviewed' },
  { id: '3', farmOwner: 'Laxmi Behera (SHG)', crop: 'Paddy (Lalat)', disease: 'Sheath Blight', distance: '4.4 km', severity: 'medium', lat: 130, lng: 235, verificationStatus: 'Verified (3 reports)' },
  { id: '4', farmOwner: 'Manoj Sahoo (Mitra)', crop: 'Paddy (Pooja)', disease: 'Yellow Stem Borer', distance: '7.1 km', severity: 'medium', lat: 270, lng: 270, verificationStatus: 'Verified · Kisan Mitra' },
  { id: '5', farmOwner: 'Kamal Kant', crop: 'Cotton', disease: 'Bacterial Blight', distance: '12.4 km', severity: 'low', lat: 115, lng: 425, verificationStatus: 'Verified (3 reports)' },
  { id: '6', farmOwner: 'Pravati Nayak (WSHG)', crop: 'Vegetables', disease: 'Leaf Curl Virus', distance: '8.6 km', severity: 'low', lat: 175, lng: 455, verificationStatus: 'Pending Community Verification' }
];

export const CommunityIntel: React.FC = () => {
  const { user, triggerNotification } = useApp();
  const lang: Language = user?.language || 'English';
  const t = useTranslations(lang);

  const [hotspots, setHotspots] = useState<Hotspot[]>(initialHotspots);
  const [selectedRadius, setSelectedRadius] = useState<number>(10);
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'high'>('all');
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(initialHotspots[0]);
  const [zoom, setZoom] = useState<number>(1);

  // Report Outbreak Modal State
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportCrop, setReportCrop] = useState('Rice (Paddy)');
  const [reportDisease, setReportDisease] = useState('Leaf Blast / Brown Spot');
  const [reportSeverity, setReportSeverity] = useState<'high' | 'medium' | 'low'>('high');

  const handleHotspotClick = (spot: Hotspot) => {
    setSelectedHotspot(spot);
    triggerNotification(
      'Outbreak Detail Selected',
      `Inspecting ${spot.disease} hotspot at ${spot.farmOwner}'s farm (${spot.distance} away).`,
      'info'
    );
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSpot: Hotspot = {
      id: Date.now().toString(),
      farmOwner: `${user?.name || 'Farmer'} (You)`,
      crop: reportCrop,
      disease: reportDisease,
      distance: '1.4 km',
      severity: reportSeverity,
      lat: 145 + Math.round(Math.random() * 60),
      lng: 220 + Math.round(Math.random() * 90),
      verificationStatus: 'Pending Community Verification'
    };
    setHotspots((prev) => [newSpot, ...prev]);
    setSelectedHotspot(newSpot);
    setShowReportModal(false);
    triggerNotification(
      'Community Outbreak Reported',
      `Shared ${reportDisease} alert for ${reportCrop}. Queued for neighbor & KVK multi-report verification.`,
      'warning'
    );
  };

  const filteredSpots = hotspots.filter((spot) => {
    if (filterSeverity === 'high' && spot.severity !== 'high') return false;
    return true;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
      {/* Title & Filters */}
      <div className="flex justify-between items-start sm:items-center flex-wrap gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t.comm_title}</h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>{t.comm_subtitle}</p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <button
            onClick={() => setShowReportModal(true)}
            className="px-3.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-400 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            {t.comm_report_btn}
          </button>

          <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs font-semibold">
            <button
              onClick={() => setFilterSeverity('all')}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${filterSeverity === 'all' ? 'bg-emerald-500 text-white' : 'text-slate-400'}`}
            >
              {t.comm_all}
            </button>
            <button
              onClick={() => setFilterSeverity('high')}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${filterSeverity === 'high' ? 'bg-emerald-500 text-white' : 'text-slate-400'}`}
            >
              {t.comm_high}
            </button>
          </div>

          <select
            aria-label="Alert Radius"
            value={selectedRadius}
            onChange={(e) => setSelectedRadius(Number(e.target.value))}
            className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 font-semibold focus:outline-none"
          >
            <option value={5}>5 km Radius</option>
            <option value={10}>10 km Radius</option>
            <option value={15}>15 km Radius</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Map Simulator Panel */}
        <div className="lg:col-span-2 glass rounded-3xl p-4 min-h-[420px] relative overflow-hidden bg-slate-950/40 flex flex-col justify-between">
          <div className="absolute top-6 left-6 z-20 bg-slate-900/90 border border-slate-800 rounded-xl p-1.5 flex flex-col gap-1.5 backdrop-blur-md">
            <button
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute top-6 right-6 z-20 bg-red-500/10 border border-red-500/30 rounded-xl px-3 py-1.5 text-[10px] text-red-400 font-bold tracking-wide uppercase flex items-center gap-1.5 backdrop-blur-md animate-pulse">
            <Radio className="w-3.5 h-3.5" />
            <span>Alert Circle Active ({Math.round(zoom * 100)}%)</span>
          </div>

          <div className="w-full flex-1 flex items-center justify-center p-2 sm:p-4 min-h-[340px] overflow-hidden">
            <svg viewBox="0 0 600 350" className="w-full h-full bg-[#0c1221] rounded-2xl border border-slate-800">
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="600" height="350" fill="url(#grid)" />

              <g transform={`translate(300, 175) scale(${zoom}) translate(-300, -175)`}>
                {/* Your Farm (Center Pin) */}
                <g transform="translate(300, 175)">
                  <circle
                    cx="0"
                    cy="0"
                    r={selectedRadius * 12}
                    fill="rgba(16, 185, 129, 0.04)"
                    stroke="rgba(16, 185, 129, 0.35)"
                    strokeWidth="1.5"
                    strokeDasharray="4,4"
                  />
                  <circle cx="0" cy="0" r="10" fill="#10b981" fillOpacity="0.2" />
                  <circle cx="0" cy="0" r="5" fill="#10b981" />
                  <text x="0" y="-14" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="bold">
                    My Farm ({user?.district || 'Bhadrak'})
                  </text>
                </g>

                {filteredSpots.map((spot) => (
                  <g
                    key={spot.id}
                    transform={`translate(${spot.lng}, ${spot.lat})`}
                    onClick={() => handleHotspotClick(spot)}
                    className="cursor-pointer group"
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r="12"
                      fill={spot.severity === 'high' ? '#ef4444' : spot.severity === 'medium' ? '#f59e0b' : '#3b82f6'}
                      fillOpacity="0.2"
                      className="animate-ping"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="6"
                      fill={spot.severity === 'high' ? '#ef4444' : spot.severity === 'medium' ? '#f59e0b' : '#3b82f6'}
                    />
                    <text x="0" y="-12" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="600">
                      {spot.farmOwner} ({spot.distance})
                    </text>
                  </g>
                ))}
              </g>
            </svg>
          </div>

          <div className="text-[10px] text-slate-500 p-2 flex justify-between items-center border-t border-slate-800 flex-wrap gap-2">
            <span>Simulated Village GIS Radar · {user?.location || 'Bhadrak, Odisha'}</span>
            <span>Radius scale: 1px = ~0.1km</span>
          </div>
        </div>

        {/* Info panel */}
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 space-y-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">{t.comm_investigator}</span>

            {selectedHotspot ? (
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h4 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{selectedHotspot.farmOwner}'s Farm</h4>
                    <span className="text-xs text-slate-400">{selectedHotspot.distance} away</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      selectedHotspot.severity === 'high'
                        ? 'bg-red-500/15 text-red-400 border border-red-500/20'
                        : selectedHotspot.severity === 'medium'
                          ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                          : 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                    }`}
                  >
                    {selectedHotspot.severity} alert
                  </span>
                </div>

                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Crop Affected:</span>
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{selectedHotspot.crop}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Pathogen:</span>
                    <span className="text-red-400 font-semibold">{selectedHotspot.disease}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Status:</span>
                    <span className="text-emerald-400 font-semibold">{selectedHotspot.verificationStatus}</span>
                  </div>
                </div>

                <div className="p-3 bg-red-500/5 border border-red-500/15 rounded-xl text-[11px] text-slate-300 leading-relaxed">
                  <strong>Outbreak Advisory:</strong> Wind and rain-splash models indicate{' '}
                  <strong>{selectedHotspot.disease}</strong> may migrate within your {selectedRadius}km radius over the next 48 hours.
                </div>
              </div>
            ) : (
              <div className="text-center py-10">
                <MapPin className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                <p className="text-xs text-slate-500">Click a neighborhood marker on the map to inspect threat migration forecasts.</p>
              </div>
            )}
          </div>

          <div className="glass rounded-2xl p-6 space-y-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">{t.comm_stats}</span>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                <Users className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                <span className="block text-[10px] text-slate-500 uppercase tracking-wider">Farmers Online</span>
                <span className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>412</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                <ShieldAlert className="w-5 h-5 text-red-400 mx-auto mb-1" />
                <span className="block text-[10px] text-slate-500 uppercase tracking-wider">Active Threats</span>
                <span className="text-base font-extrabold text-red-400">{hotspots.length} Zones</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Outbreak Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleReportSubmit}
            className="w-full max-w-md glass-card p-6 border rounded-3xl space-y-4"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{t.comm_report_btn}</h3>
              <button type="button" onClick={() => setShowReportModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Affected Crop</label>
                <input
                  type="text"
                  required
                  value={reportCrop}
                  onChange={(e) => setReportCrop(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Observed Disease / Pest</label>
                <input
                  type="text"
                  required
                  value={reportDisease}
                  onChange={(e) => setReportDisease(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Severity Level</label>
                <select
                  value={reportSeverity}
                  onChange={(e) => setReportSeverity(e.target.value as 'high' | 'medium' | 'low')}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="high">High Severity (Fast Spread)</option>
                  <option value="medium">Medium Severity</option>
                  <option value="low">Low / Early Observation</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
              >
                {t.btn_cancel}
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-xs font-bold text-white cursor-pointer">
                Broadcast Alert
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
