import React, { useState, useEffect } from 'react';
import { MapPin, RefreshCw, Edit3, Check, AlertCircle, Loader2, X, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';
import { BLOCK_GRAM_PANCHAYATS, LOCATION_CATALOG } from '../utils/location';

export const LocationCard: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const {
    language,
    locationDetails,
    locationStatus,
    locationError,
    isOnline,
    requestGpsLocation,
    setManualLocation
  } = useApp();

  const t = useTranslations(language);

  const states = Object.keys(LOCATION_CATALOG);
  const [showManualModal, setShowManualModal] = useState(false);
  const [selectedState, setSelectedState] = useState<string>(
    locationDetails?.state && LOCATION_CATALOG[locationDetails.state] ? locationDetails.state : 'Odisha'
  );
  const districts = Object.keys(LOCATION_CATALOG[selectedState] || LOCATION_CATALOG.Odisha);
  const [selectedDistrict, setSelectedDistrict] = useState<string>(
    locationDetails?.district && districts.includes(locationDetails.district) ? locationDetails.district : districts[0]
  );
  const [customDistrict, setCustomDistrict] = useState<string>('');
  const blocks = (LOCATION_CATALOG[selectedState] || LOCATION_CATALOG.Odisha)[selectedDistrict] || [];
  const [selectedBlock, setSelectedBlock] = useState<string>(
    locationDetails?.block && blocks.includes(locationDetails.block) ? locationDetails.block : blocks[0] || ''
  );
  const [customBlock, setCustomBlock] = useState<string>('');
  const [gramPanchayat, setGramPanchayat] = useState<string>(locationDetails?.gramPanchayat || '');
  const [villageName, setVillageName] = useState<string>(locationDetails?.village || '');

  const gpSuggestions = BLOCK_GRAM_PANCHAYATS[customBlock.trim() || selectedBlock] || [];

  useEffect(() => {
    const newDistricts = Object.keys(LOCATION_CATALOG[selectedState] || LOCATION_CATALOG.Odisha);
    if (!newDistricts.includes(selectedDistrict)) {
      const nextDist = newDistricts[0] || '';
      setSelectedDistrict(nextDist);
      const nextBlocks = (LOCATION_CATALOG[selectedState] || LOCATION_CATALOG.Odisha)[nextDist] || [];
      setSelectedBlock(nextBlocks[0] || '');
    }
  }, [selectedState, selectedDistrict]);

  useEffect(() => {
    const nextBlocks = (LOCATION_CATALOG[selectedState] || LOCATION_CATALOG.Odisha)[selectedDistrict] || [];
    if (!nextBlocks.includes(selectedBlock)) {
      setSelectedBlock(nextBlocks[0] || '');
    }
  }, [selectedState, selectedDistrict, selectedBlock]);

  const handleOpenManual = () => {
    if (locationDetails?.state && LOCATION_CATALOG[locationDetails.state]) {
      setSelectedState(locationDetails.state);
    }
    const stateMap = LOCATION_CATALOG[locationDetails?.state || selectedState] || LOCATION_CATALOG.Odisha;
    if (locationDetails?.district) {
      if (stateMap[locationDetails.district]) {
        setSelectedDistrict(locationDetails.district);
        setCustomDistrict('');
      } else {
        setCustomDistrict(locationDetails.district);
      }
    }
    if (locationDetails?.block) {
      const distBlocks = stateMap[locationDetails.district] || [];
      if (distBlocks.includes(locationDetails.block)) {
        setSelectedBlock(locationDetails.block);
        setCustomBlock('');
      } else {
        setCustomBlock(locationDetails.block);
      }
    }
    setGramPanchayat(locationDetails?.gramPanchayat || '');
    setVillageName(locationDetails?.village || '');
    setShowManualModal(true);
  };

  const handleSaveManual = (e: React.FormEvent) => {
    e.preventDefault();
    void setManualLocation({
      village: villageName,
      gramPanchayat,
      block: customBlock.trim() || selectedBlock,
      district: customDistrict.trim() || selectedDistrict,
      state: selectedState
    });
    setShowManualModal(false);
  };

  const errorBannerText =
    locationStatus === 'denied' || locationError === 'permission_denied'
      ? t.loc_denied_msg
      : locationStatus === 'unavailable' || locationError
        ? t.loc_unavailable_msg
        : '';

  return (
    <>
      <div className={`agri-card p-5 sm:p-6 flex flex-col gap-3.5 ${compact ? '' : 'animate-soft-rise'}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
            >
              {locationStatus === 'loading' ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <MapPin className="w-6 h-6" />
              )}
            </div>

            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                  style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
                >
                  {t.loc_title}
                </span>
                {locationDetails?.source && (
                  <span className="text-[11px] font-semibold inline-flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <Compass className="w-3 h-3" />
                    {locationDetails.source === 'gps' ? 'GPS' : locationDetails.source === 'manual' ? 'Manual' : 'Saved'}
                  </span>
                )}
                {locationDetails?.isApproximate && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200">
                    Approx. coordinates
                  </span>
                )}
                {!isOnline && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200">
                    Offline Saved
                  </span>
                )}
              </div>

              {locationStatus === 'loading' ? (
                <p className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                  {t.loc_detecting}
                </p>
              ) : locationDetails?.display ? (
                <div>
                  <p className="text-lg font-extrabold font-display break-words" style={{ color: 'var(--text-primary)' }}>
                    {locationDetails.display}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-1.5">
                    {[
                      locationDetails.village && `${t.loc_village}: ${locationDetails.village}`,
                      locationDetails.gramPanchayat && `GP: ${locationDetails.gramPanchayat}`,
                      locationDetails.block && `${t.loc_block}: ${locationDetails.block}`,
                      locationDetails.district && `${t.loc_district}: ${locationDetails.district}`,
                      locationDetails.state && `${t.loc_state}: ${locationDetails.state}`
                    ]
                      .filter(Boolean)
                      .map((part, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-semibold px-2.5 py-1 rounded-full border"
                          style={{ background: 'var(--bg-beige)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                        >
                          {part}
                        </span>
                      ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {t.loc_why_text}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => void requestGpsLocation()}
              disabled={locationStatus === 'loading'}
              className="agri-pill-btn text-white text-xs sm:text-sm font-bold px-4 py-2.5 disabled:opacity-60"
              style={{ background: 'var(--bg-hero)' }}
            >
              <RefreshCw className={`w-4 h-4 ${locationStatus === 'loading' ? 'animate-spin' : ''}`} />
              {locationDetails ? t.loc_refresh : t.loc_allow_gps}
            </button>

            <button
              type="button"
              onClick={handleOpenManual}
              className="agri-pill-btn border text-xs sm:text-sm font-bold px-4 py-2.5"
              style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
            >
              <Edit3 className="w-4 h-4" style={{ color: 'var(--brand-primary)' }} />
              {locationDetails ? t.loc_change : t.loc_manual_title}
            </button>
          </div>
        </div>

        {errorBannerText && (
          <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/30 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-300" />
              <span>{errorBannerText}</span>
            </div>
            <button
              type="button"
              onClick={handleOpenManual}
              className="agri-pill-btn bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-3.5 py-2"
            >
              {t.loc_manual_title}
            </button>
          </div>
        )}
      </div>

      {/* Manual Location Selection Modal (State -> District -> Block -> Gram Panchayat -> Village) */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveManual}
            className="agri-card w-full max-w-md max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-2 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-lg font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                {t.loc_manual_title}
              </h3>
              <button
                type="button"
                onClick={() => setShowManualModal(false)}
                className="p-2 rounded-full hover:opacity-80 cursor-pointer"
                style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  {t.loc_state}
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => {
                    setSelectedState(e.target.value);
                    setCustomDistrict('');
                    setCustomBlock('');
                  }}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm font-semibold"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                >
                  {states.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                    {t.loc_district}
                  </label>
                  <select
                    value={selectedDistrict}
                    onChange={(e) => {
                      setSelectedDistrict(e.target.value);
                      setCustomDistrict('');
                      setCustomBlock('');
                    }}
                    className="w-full rounded-xl border px-3 py-2.5 text-sm font-semibold"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                  >
                    {districts.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                    Or Type District
                  </label>
                  <input
                    type="text"
                    value={customDistrict}
                    onChange={(e) => setCustomDistrict(e.target.value)}
                    placeholder="Other district"
                    className="w-full rounded-xl border px-3 py-2.5 text-sm"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                    {t.loc_block}
                  </label>
                  <select
                    value={selectedBlock}
                    onChange={(e) => {
                      setSelectedBlock(e.target.value);
                      setCustomBlock('');
                    }}
                    className="w-full rounded-xl border px-3 py-2.5 text-sm font-semibold"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                  >
                    {blocks.map((blk) => (
                      <option key={blk} value={blk}>
                        {blk}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                    Or Type Block
                  </label>
                  <input
                    type="text"
                    value={customBlock}
                    onChange={(e) => setCustomBlock(e.target.value)}
                    placeholder="Other block / tehsil"
                    className="w-full rounded-xl border px-3 py-2.5 text-sm"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  Gram Panchayat (Optional)
                </label>
                <input
                  type="text"
                  list="gp-suggestions-list"
                  value={gramPanchayat}
                  onChange={(e) => setGramPanchayat(e.target.value)}
                  placeholder="Enter your Gram Panchayat"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                />
                {gpSuggestions.length > 0 && (
                  <datalist id="gp-suggestions-list">
                    {gpSuggestions.map((gp) => (
                      <option key={gp} value={gp} />
                    ))}
                  </datalist>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  {t.loc_village}
                </label>
                <input
                  type="text"
                  value={villageName}
                  onChange={(e) => setVillageName(e.target.value)}
                  placeholder={t.loc_village_placeholder}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowManualModal(false)}
                className="agri-pill-btn border px-4 py-2.5 text-sm font-semibold"
                style={{ borderColor: 'var(--border-muted)', color: 'var(--text-secondary)' }}
              >
                {t.btn_cancel}
              </button>
              <button
                type="submit"
                className="agri-pill-btn px-5 py-2.5 text-white text-sm font-bold"
                style={{ background: 'var(--bg-hero)' }}
              >
                <Check className="w-4 h-4" />
                {t.loc_save_btn}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};
