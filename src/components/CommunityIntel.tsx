import React, { useState } from 'react';
import { MapPin, ShieldAlert, Users, ZoomIn, ZoomOut, Plus, X, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';

interface Hotspot {
  id: string;
  farmOwner: string;
  crop: string;
  disease: string;
  distance: string;
  severity: 'high' | 'medium' | 'low';
  lat: number;
  lng: number;
  verificationStatus: string;
}

const demoHotspots: Hotspot[] = [
  { id: '1', farmOwner: 'Harish Das', crop: 'Paddy (Swarna)', disease: 'Brown Spot', distance: '3.2 km', severity: 'high', lat: 205, lng: 185, verificationStatus: 'Verified (3 reports)' },
  { id: '2', farmOwner: 'Subhas Mohanty', crop: 'Paddy (Basmati)', disease: 'Leaf Blast', distance: '4.8 km', severity: 'high', lat: 245, lng: 350, verificationStatus: 'KVK Reviewed' },
  { id: '3', farmOwner: 'Laxmi Behera (SHG)', crop: 'Paddy (Lalat)', disease: 'Sheath Blight', distance: '4.4 km', severity: 'medium', lat: 130, lng: 235, verificationStatus: 'Verified (3 reports)' },
  { id: '4', farmOwner: 'Manoj Sahoo (Mitra)', crop: 'Paddy (Pooja)', disease: 'Stem Borer', distance: '7.1 km', severity: 'medium', lat: 270, lng: 270, verificationStatus: 'Verified · Kisan Mitra' },
  { id: '5', farmOwner: 'Kamal Kant', crop: 'Cotton', disease: 'Leaf Spot', distance: '12.4 km', severity: 'low', lat: 115, lng: 425, verificationStatus: 'Verified (3 reports)' },
  { id: '6', farmOwner: 'Pravati Nayak (WSHG)', crop: 'Vegetables', disease: 'Leaf Curl', distance: '8.6 km', severity: 'low', lat: 175, lng: 455, verificationStatus: 'Pending Community Verification' }
];

export const CommunityIntel: React.FC = () => {
  const { user, isDemoSession, communityReports, addCommunityReport, language, locationDetails, triggerNotification } = useApp();
  const t = useTranslations(language);

  const centerName = locationDetails?.district || user?.district || 'Your Area';

  const persistedHotspots: Hotspot[] = communityReports.map((r) => ({
    id: r.id,
    farmOwner: r.farmOwner,
    crop: r.crop,
    disease: r.disease,
    distance: r.distance,
    severity: r.severity,
    lat: r.lat,
    lng: r.lng,
    verificationStatus: r.syncStatus === 'pending_offline' ? `${r.verificationStatus} (Saved Offline)` : r.verificationStatus
  }));

  const hotspots = isDemoSession ? [...persistedHotspots, ...demoHotspots] : persistedHotspots;
  const [selectedRadius, setSelectedRadius] = useState<number>(10);
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'high'>('all');
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(hotspots[0]?.id || null);
  const [zoom, setZoom] = useState<number>(1);

  const [showReportModal, setShowReportModal] = useState(false);
  const [reportCrop, setReportCrop] = useState(user?.cropType || 'Paddy');
  const [reportDisease, setReportDisease] = useState('Brown Spot on Leaves');
  const [reportSeverity, setReportSeverity] = useState<'high' | 'medium' | 'low'>('high');

  const selectedHotspot = hotspots.find((h) => h.id === selectedHotspotId) || hotspots[0] || null;
  const setSelectedHotspot = (spot: Hotspot) => setSelectedHotspotId(spot.id);

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCommunityReport({
      farmOwner: `${user?.name || 'Farmer'} (You)`,
      crop: reportCrop,
      disease: reportDisease,
      distance: '0.5 km (Your Field)',
      district: centerName,
      severity: reportSeverity,
      lat: 145 + Math.round(Math.random() * 60),
      lng: 220 + Math.round(Math.random() * 90),
      verificationStatus: 'Pending Community Verification'
    });
    setShowReportModal(false);
    triggerNotification('Alert Saved', `Recorded ${reportDisease} report for ${centerName}.`, 'warning');
  };

  const filteredSpots = hotspots.filter((spot) => {
    if (filterSeverity === 'high' && spot.severity !== 'high') return false;
    return true;
  });

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Header & Top Stats */}
      <div className="agri-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span
            className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-2"
            style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
          >
            <Users className="w-3.5 h-3.5" />
            {centerName} Neighborhood
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
            {t.comm_title}
          </h1>
          <p className="text-sm sm:text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
            {t.comm_subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="agri-clay px-4 py-2.5 flex items-center gap-4 text-xs font-bold">
            <div>
              <span className="block text-[11px]" style={{ color: 'var(--text-muted)' }}>Nearby Farmers</span>
              <span className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>412</span>
            </div>
            <div className="w-px h-7" style={{ background: 'var(--border-muted)' }} />
            <div>
              <span className="block text-[11px]" style={{ color: 'var(--text-muted)' }}>Active Alerts</span>
              <span className="text-base font-extrabold text-red-600">{hotspots.length}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowReportModal(true)}
            className="agri-pill-btn px-4 py-3 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold shadow-sm"
          >
            <Plus className="w-4 h-4" />
            {t.comm_report_btn}
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterSeverity('all')}
            className="agri-pill-btn px-4 py-2 text-xs sm:text-sm font-bold border"
            style={
              filterSeverity === 'all'
                ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                : { background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }
            }
          >
            {t.comm_all} ({hotspots.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterSeverity('high')}
            className="agri-pill-btn px-4 py-2 text-xs sm:text-sm font-bold border"
            style={
              filterSeverity === 'high'
                ? { background: '#dc2626', borderColor: '#dc2626', color: '#ffffff' }
                : { background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }
            }
          >
            {t.comm_high}
          </button>
        </div>

        <div className="flex items-center gap-2">
          {[5, 10, 15].map((rad) => (
            <button
              key={rad}
              type="button"
              onClick={() => setSelectedRadius(rad)}
              className="px-3.5 py-2 rounded-full text-xs font-bold border cursor-pointer"
              style={
                selectedRadius === rad
                  ? { background: 'var(--bg-elevated)', borderColor: 'var(--brand-primary)', color: 'var(--brand-primary)' }
                  : { background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }
              }
            >
              {rad} km
            </button>
          ))}
        </div>
      </div>

      {/* Split Map + Feed & Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Warm Botanical Village Map */}
        <div className="xl:col-span-7 agri-card p-5 space-y-4 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
              Village Crop Map ({centerName} · {selectedRadius} km)
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                className="p-2 rounded-xl border cursor-pointer"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                className="p-2 rounded-xl border cursor-pointer"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--border-subtle)' }}>
            <svg viewBox="0 0 600 350" className="w-full h-auto bg-[#efe8d8] dark:bg-[#131d19]">
              <defs>
                <pattern id="warmGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(45, 106, 79, 0.12)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="600" height="350" fill="url(#warmGrid)" />

              <g transform={`translate(300, 175) scale(${zoom}) translate(-300, -175)`}>
                <g transform="translate(300, 175)">
                  <circle cx="0" cy="0" r={selectedRadius * 12} fill="rgba(45, 106, 79, 0.09)" stroke="#2d6a4f" strokeWidth="1.5" strokeDasharray="5,5" />
                  <circle cx="0" cy="0" r="10" fill="#1b4332" stroke="#ffffff" strokeWidth="2.5" />
                  <text x="0" y="-16" textAnchor="middle" fill="#1b4332" fontSize="11" fontWeight="bold">
                    My Farm ({centerName})
                  </text>
                </g>

                {filteredSpots.map((spot) => {
                  const isSelected = selectedHotspot?.id === spot.id;
                  const fill = spot.severity === 'high' ? '#dc2626' : spot.severity === 'medium' ? '#d97706' : '#0f766e';
                  return (
                    <g
                      key={spot.id}
                      transform={`translate(${spot.lng}, ${spot.lat})`}
                      onClick={() => setSelectedHotspot(spot)}
                      className="cursor-pointer"
                    >
                      {isSelected && <circle cx="0" cy="0" r="15" fill={fill} fillOpacity="0.22" />}
                      <circle cx="0" cy="0" r="9" fill={fill} stroke="#ffffff" strokeWidth="2" />
                      <text x="0" y="-14" textAnchor="middle" fill="#1f2933" fontSize="10" fontWeight="700">
                        {spot.farmOwner} ({spot.distance})
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            Tap any village marker on the map or pick a report on the right to see advice.
          </p>
        </div>

        {/* Right: Selected Alert Card + Clickable Report Feed */}
        <div className="xl:col-span-5 space-y-5">
          {selectedHotspot ? (
            <div className="agri-card p-6 space-y-4">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider block" style={{ color: 'var(--brand-primary)' }}>
                    {t.comm_investigator}
                  </span>
                  <h3 className="text-lg font-extrabold font-display mt-0.5" style={{ color: 'var(--text-primary)' }}>
                    {selectedHotspot.farmOwner}
                  </h3>
                  <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                    {selectedHotspot.distance} away
                  </span>
                </div>
                <span
                  className={`text-xs font-extrabold uppercase px-3 py-1 rounded-full ${
                    selectedHotspot.severity === 'high'
                      ? 'bg-red-500/15 text-red-700'
                      : selectedHotspot.severity === 'medium'
                        ? 'bg-amber-500/15 text-amber-800'
                        : 'bg-teal-500/15 text-teal-800'
                  }`}
                >
                  {selectedHotspot.severity}
                </span>
              </div>

              <div className="agri-clay p-4 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-muted)' }}>Crop:</span>
                  <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{selectedHotspot.crop}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-muted)' }}>Problem:</span>
                  <span className="text-red-600 font-bold">{selectedHotspot.disease}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-muted)' }}>Checked By:</span>
                  <span className="font-bold inline-flex items-center gap-1" style={{ color: 'var(--brand-primary)' }}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {selectedHotspot.verificationStatus}
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-amber-500/10 border border-amber-500/25 rounded-2xl text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Tip: </strong>
                Check your {selectedHotspot.crop} leaves in the morning and spray neem oil if spots start appearing.
              </div>
            </div>
          ) : (
            <div className="agri-card p-8 text-center">
              <MapPin className="w-8 h-8 mx-auto mb-2" style={{ color: 'var(--text-muted)' }} />
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Tap any dot on the map to read details.</p>
            </div>
          )}

          {/* Live List of Village Reports */}
          <div className="agri-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Recent Village Reports
              </span>
              <ShieldAlert className="w-4 h-4 text-red-600" />
            </div>

            <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
              {filteredSpots.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedHotspot(spot)}
                  className="w-full text-left p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2"
                  style={{
                    background: selectedHotspot?.id === spot.id ? 'var(--bg-elevated)' : 'var(--bg-base)',
                    borderColor: selectedHotspot?.id === spot.id ? 'var(--brand-primary)' : 'var(--border-subtle)'
                  }}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                      {spot.disease} · {spot.crop}
                    </p>
                    <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                      {spot.farmOwner} · {spot.distance} away
                    </p>
                  </div>
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      spot.severity === 'high' ? 'bg-red-600' : spot.severity === 'medium' ? 'bg-amber-500' : 'bg-teal-600'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleReportSubmit} className="agri-card w-full max-w-md p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-lg font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                {t.comm_report_btn}
              </h3>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="p-2 rounded-full cursor-pointer"
                style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3.5">
              <div>
                <label className="text-xs font-bold block mb-1.5" style={{ color: 'var(--text-secondary)' }}>Crop Name</label>
                <input
                  type="text"
                  required
                  value={reportCrop}
                  onChange={(e) => setReportCrop(e.target.value)}
                  className="w-full border rounded-xl px-3.5 py-2.5 text-sm"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                />
              </div>
              <div>
                <label className="text-xs font-bold block mb-1.5" style={{ color: 'var(--text-secondary)' }}>What Did You See?</label>
                <input
                  type="text"
                  required
                  value={reportDisease}
                  onChange={(e) => setReportDisease(e.target.value)}
                  className="w-full border rounded-xl px-3.5 py-2.5 text-sm"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                />
              </div>
              <div>
                <label className="text-xs font-bold block mb-1.5" style={{ color: 'var(--text-secondary)' }}>How Serious Is It?</label>
                <select
                  value={reportSeverity}
                  onChange={(e) => setReportSeverity(e.target.value as 'high' | 'medium' | 'low')}
                  className="w-full border rounded-xl px-3.5 py-2.5 text-sm"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                >
                  <option value="high">Urgent (Spreading Fast)</option>
                  <option value="medium">Medium</option>
                  <option value="low">Early / Small Spots</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="agri-pill-btn px-4 py-2.5 border text-sm font-semibold"
                style={{ borderColor: 'var(--border-muted)', color: 'var(--text-secondary)' }}
              >
                {t.btn_cancel}
              </button>
              <button type="submit" className="agri-pill-btn px-5 py-2.5 bg-red-600 hover:bg-red-700 text-sm font-bold text-white">
                Share Alert
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
