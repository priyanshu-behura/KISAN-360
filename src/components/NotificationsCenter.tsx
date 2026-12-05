import React from 'react';
import { Bell, AlertTriangle, ShieldCheck, Info, Trash2, CheckCircle2, Phone, MessageSquare } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';

export const NotificationsCenter: React.FC = () => {
  const {
    user,
    notifications,
    archiveNotifications,
    alertPrefs,
    updateAlertPrefs,
    isOnline,
    triggerNotification,
    language
  } = useApp();
  const t = useTranslations(language);

  const typeConfig = {
    alert: { icon: AlertTriangle, bg: 'bg-red-500/12', border: 'border-red-500/25', text: 'text-red-600' },
    warning: { icon: AlertTriangle, bg: 'bg-amber-500/12', border: 'border-amber-500/25', text: 'text-amber-700' },
    success: { icon: ShieldCheck, bg: 'bg-emerald-700/12', border: 'border-emerald-700/25', text: 'text-emerald-700' },
    info: { icon: Info, bg: 'bg-teal-500/12', border: 'border-teal-500/25', text: 'text-teal-700' }
  };

  const handleToggleConsent = (key: 'smsConsent' | 'ivrConsent' | 'villageGroupShare') => {
    const nextVal = !alertPrefs[key];
    updateAlertPrefs({ [key]: nextVal });
    triggerNotification(
      'Alert Preference Saved',
      key === 'smsConsent' || key === 'ivrConsent'
        ? 'Consent preference saved. Note: live SMS/IVR delivery requires telecom gateway configuration.'
        : 'Village group alert sharing preference updated.',
      'info'
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-soft-rise">
      <div className="agri-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span
            className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-2"
            style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
          >
            <Bell className="w-3.5 h-3.5" />
            Farm Reminders {isOnline ? '' : '· Offline Cached'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
            {t.notif_title}
          </h1>
          <p className="text-sm sm:text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
            {t.notif_subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={archiveNotifications}
          className="agri-pill-btn border font-bold text-xs sm:text-sm py-2.5 px-4 self-start sm:self-center"
          style={{ borderColor: 'var(--border-muted)', color: 'var(--text-primary)', background: 'var(--bg-elevated)' }}
        >
          <Trash2 className="w-4 h-4" />
          {t.notif_archive}
        </button>
      </div>

      {/* Alert Notifications Feed */}
      <div className="space-y-3.5">
        {notifications.length > 0 ? (
          notifications.map((n) => {
            const cfg = typeConfig[n.type] || typeConfig.info;
            const Icon = cfg.icon;
            return (
              <div key={n.id} className="agri-card p-5 flex items-start gap-4">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${cfg.bg} ${cfg.border} ${cfg.text}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex justify-between items-center gap-3 flex-wrap">
                    <h2 className="text-base font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                      {n.title}
                    </h2>
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                      {n.time}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {n.description}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="agri-card p-10 text-center min-h-[200px] flex flex-col items-center justify-center">
            <Bell className="w-12 h-12 mb-3" style={{ color: 'var(--text-muted)' }} />
            <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
              {t.notif_empty}
            </p>
          </div>
        )}
      </div>

      {/* Honest Alert Delivery Channels & Telecom Consent Setup */}
      <section className="agri-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
              Alert Delivery Channels & Consent
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Registered mobile: <strong style={{ color: 'var(--text-primary)' }}>{user?.phone || 'Not set'}</strong>
            </p>
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-700/12 text-emerald-800">
            In-App & Offline Cache Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl border flex items-start justify-between gap-3" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
            <div>
              <p className="font-bold flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                <CheckCircle2 className="w-4 h-4 text-emerald-700" /> In-App & Offline Cached Alerts
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                Active now. Alerts stay readable offline until cleared.
              </p>
            </div>
            <span className="text-[11px] font-bold text-emerald-800 bg-emerald-500/15 px-2.5 py-1 rounded-full shrink-0">Active</span>
          </div>

          <label className="p-4 rounded-2xl border flex items-start justify-between gap-3 cursor-pointer" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
            <div>
              <p className="font-bold flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                <MessageSquare className="w-4 h-4 text-emerald-700" /> Village / KVK / SHG Sharing
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                Share community pest warnings with nearby farmers.
              </p>
            </div>
            <input
              type="checkbox"
              checked={alertPrefs.villageGroupShare}
              onChange={() => handleToggleConsent('villageGroupShare')}
              className="accent-emerald-700 w-4 h-4 mt-1 shrink-0"
            />
          </label>

          <label className="p-4 rounded-2xl border flex items-start justify-between gap-3 cursor-pointer" style={{ background: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}>
            <div>
              <p className="font-bold flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                <Phone className="w-4 h-4 text-amber-700" /> SMS Alert Opt-In (Consent)
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                Prepared for basic phones. <strong>Requires DLT/SMS gateway integration</strong> (not live yet).
              </p>
            </div>
            <input
              type="checkbox"
              checked={alertPrefs.smsConsent}
              onChange={() => handleToggleConsent('smsConsent')}
              className="accent-emerald-700 w-4 h-4 mt-1 shrink-0"
            />
          </label>

          <label className="p-4 rounded-2xl border flex items-start justify-between gap-3 cursor-pointer" style={{ background: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}>
            <div>
              <p className="font-bold flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                <Phone className="w-4 h-4 text-amber-700" /> IVR Voice Call Opt-In (Consent)
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                Prepared for voice alerts in Odia/Hindi. <strong>Requires telecom IVR integration</strong> (not live yet).
              </p>
            </div>
            <input
              type="checkbox"
              checked={alertPrefs.ivrConsent}
              onChange={() => handleToggleConsent('ivrConsent')}
              className="accent-emerald-700 w-4 h-4 mt-1 shrink-0"
            />
          </label>
        </div>
      </section>
    </div>
  );
};
