import React from 'react';
import { Bell, AlertTriangle, ShieldCheck, Info, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';

export const NotificationsCenter: React.FC = () => {
  const { notifications, archiveNotifications, language } = useApp();
  const t = useTranslations(language);

  const typeConfig = {
    alert: { icon: AlertTriangle, bg: 'bg-red-500/12', border: 'border-red-500/25', text: 'text-red-600' },
    warning: { icon: AlertTriangle, bg: 'bg-amber-500/12', border: 'border-amber-500/25', text: 'text-amber-700' },
    success: { icon: ShieldCheck, bg: 'bg-emerald-700/12', border: 'border-emerald-700/25', text: 'text-emerald-700' },
    info: { icon: Info, bg: 'bg-teal-500/12', border: 'border-teal-500/25', text: 'text-teal-700' }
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
            Farm Reminders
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
          <div className="agri-card p-10 text-center min-h-[260px] flex flex-col items-center justify-center">
            <Bell className="w-12 h-12 mb-3" style={{ color: 'var(--text-muted)' }} />
            <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
              {t.notif_empty}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
