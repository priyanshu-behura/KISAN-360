import React, { useState } from 'react';
import { Save, ToggleLeft, ToggleRight, Trash2, Settings } from 'lucide-react';
import { useApp, type Language } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';

export const SystemSettings: React.FC = () => {
  const { darkMode, toggleDarkMode, resetSimulationData, triggerNotification, language, setLanguage } = useApp();
  const t = useTranslations(language);
  const [iotSyncInterval, setIotSyncInterval] = useState('4s');
  const [voiceVol, setVoiceVol] = useState(80);
  const [criticalNotifs, setCriticalNotifs] = useState(true);

  const handleSave = () => {
    triggerNotification(t.settings_save, 'Your settings have been saved.', 'success');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-soft-rise">
      <div className="agri-card p-6 flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
          style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
        >
          <Settings className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
            {t.settings_title}
          </h1>
          <p className="text-sm sm:text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
            {t.settings_subtitle}
          </p>
        </div>
      </div>

      <div className="agri-card p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 border-b gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <h2 className="text-sm font-extrabold" style={{ color: 'var(--text-primary)' }}>
              {t.settings_language}
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Applies to all pages and voice helper.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {([
              { id: 'English', label: 'English' },
              { id: 'Hindi', label: 'हिन्दी' },
              { id: 'Odia', label: 'ଓଡ଼ିଆ' }
            ] as Array<{ id: Language; label: string }>).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLanguage(opt.id)}
                className="agri-pill-btn px-4 py-2 text-xs sm:text-sm font-bold border"
                style={
                  language === opt.id
                    ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                    : { background: 'var(--bg-elevated)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }
                }
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center py-3 border-b gap-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <h2 className="text-sm font-extrabold" style={{ color: 'var(--text-primary)' }}>
              {t.settings_dark_mode}
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Keep off for warm harvest & botanical daylight viewing.
            </p>
          </div>
          <button type="button" onClick={toggleDarkMode} className="p-1 cursor-pointer shrink-0">
            {darkMode ? <ToggleRight className="w-10 h-10 text-emerald-700" /> : <ToggleLeft className="w-10 h-10 text-slate-400" />}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 border-b gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <h2 className="text-sm font-extrabold" style={{ color: 'var(--text-primary)' }}>
              {t.settings_iot_interval}
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              How fast sample numbers update on screen.
            </p>
          </div>
          <select
            value={iotSyncInterval}
            onChange={(e) => setIotSyncInterval(e.target.value)}
            className="border rounded-2xl px-4 py-2.5 text-sm font-semibold w-full sm:w-auto"
            style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
          >
            <option value="2s">Fast (2s)</option>
            <option value="4s">Normal (4s)</option>
            <option value="10s">Slow (10s)</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 border-b gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
          <h2 className="text-sm font-extrabold" style={{ color: 'var(--text-primary)' }}>
            {t.settings_voice_vol}
          </h2>
          <div className="flex items-center gap-3 w-full sm:w-56">
            <input
              type="range"
              min="0"
              max="100"
              value={voiceVol}
              onChange={(e) => setVoiceVol(Number(e.target.value))}
              className="flex-1 accent-emerald-700 cursor-pointer"
            />
            <span className="text-sm font-extrabold w-11 text-right" style={{ color: 'var(--text-primary)' }}>
              {voiceVol}%
            </span>
          </div>
        </div>

        <div className="flex justify-between items-center py-3 border-b gap-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <h2 className="text-sm font-extrabold" style={{ color: 'var(--text-primary)' }}>
            {t.settings_alerts}
          </h2>
          <button type="button" onClick={() => setCriticalNotifs(!criticalNotifs)} className="p-1 cursor-pointer shrink-0">
            {criticalNotifs ? <ToggleRight className="w-10 h-10 text-emerald-700" /> : <ToggleLeft className="w-10 h-10 text-slate-400" />}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 gap-3">
          <h2 className="text-sm font-extrabold text-red-600">{t.settings_reset}</h2>
          <button
            type="button"
            onClick={resetSimulationData}
            className="agri-pill-btn bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 text-red-700 dark:text-red-300 font-bold text-xs sm:text-sm py-2.5 px-4 self-start sm:self-center"
          >
            <Trash2 className="w-4 h-4" />
            {t.settings_reset}
          </button>
        </div>

        <div className="pt-4 border-t flex justify-end" style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            type="button"
            onClick={handleSave}
            className="agri-pill-btn text-white font-bold text-sm py-3 px-6"
            style={{ background: 'var(--bg-hero)' }}
          >
            <Save className="w-4 h-4" />
            {t.settings_save}
          </button>
        </div>
      </div>
    </div>
  );
};
