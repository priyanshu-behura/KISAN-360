import React, { useState } from 'react';
import {
  LayoutDashboard,
  Mic,
  ShieldCheck,
  Droplet,
  Menu,
  Leaf,
  Brain,
  Map,
  CloudSun,
  Landmark,
  TrendingUp,
  Bell,
  UserCircle,
  FileBarChart,
  Settings,
  LogOut,
  RefreshCw,
  Sun,
  Moon,
  X
} from 'lucide-react';
import { useApp, type ViewType } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';

interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen = false, onCloseMobile }) => {
  const {
    activeView,
    setActiveView,
    language,
    logout,
    resetSimulationData,
    pubSubActive,
    setPubSubActive,
    darkMode,
    toggleDarkMode
  } = useApp();

  const t = useTranslations(language);
  const [sheetOpen, setSheetOpen] = useState(false);

  const isSheetOpen = mobileOpen || sheetOpen;
  const closeSheet = () => {
    setSheetOpen(false);
    onCloseMobile?.();
  };

  const dockItems: Array<{ id: ViewType; label: string; icon: React.ComponentType<any> }> = [
    { id: 'dashboard', label: t.nav_dashboard, icon: LayoutDashboard },
    { id: 'voice', label: t.nav_voice, icon: Mic },
    { id: 'disease', label: t.nav_disease, icon: ShieldCheck },
    { id: 'planner', label: t.nav_water, icon: Droplet }
  ];

  const allServices: Array<{ id: ViewType; label: string; icon: React.ComponentType<any> }> = [
    { id: 'twin', label: t.nav_digital_twin, icon: Leaf },
    { id: 'insights', label: t.nav_ai_insights, icon: Brain },
    { id: 'maps', label: t.nav_community, icon: Map },
    { id: 'weather', label: t.nav_weather, icon: CloudSun },
    { id: 'schemes', label: t.nav_schemes, icon: Landmark },
    { id: 'impact', label: t.nav_impact, icon: TrendingUp },
    { id: 'notifications', label: t.nav_notifications, icon: Bell },
    { id: 'profile', label: t.nav_profile, icon: UserCircle },
    { id: 'reports', label: t.nav_reports, icon: FileBarChart },
    { id: 'settings', label: t.nav_settings, icon: Settings }
  ];

  const handleSelect = (view: ViewType) => {
    setActiveView(view);
    closeSheet();
  };

  return (
    <>
      {/* Mobile / Tablet Bottom App Dock */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t px-1.5 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] flex items-center justify-around backdrop-blur-md"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        aria-label="Mobile Navigation"
      >
        {dockItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className="flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl cursor-pointer"
              style={{ color: isActive ? 'var(--brand-primary)' : 'var(--text-muted)' }}
            >
              <div
                className={`w-9 h-7 rounded-full flex items-center justify-center ${
                  isActive ? 'text-white' : ''
                }`}
                style={isActive ? { background: 'var(--bg-hero)' } : {}}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold truncate max-w-full px-0.5">{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl cursor-pointer"
          style={{ color: 'var(--text-muted)' }}
        >
          <div className="w-9 h-7 rounded-full flex items-center justify-center">
            <Menu className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-bold truncate max-w-full">Menu</span>
        </button>
      </nav>

      {/* Mobile Full Services Bottom Sheet */}
      {isSheetOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center sm:justify-center sm:p-4">
          <div
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl border p-5 space-y-5 max-h-[85vh] overflow-y-auto animate-soft-rise"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>
                {t.brand_subtitle}
              </h3>
              <button type="button" onClick={closeSheet} className="p-2 rounded-xl border cursor-pointer" style={{ borderColor: 'var(--border-subtle)' }}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {allServices.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`flex items-center gap-2.5 p-3 rounded-2xl border text-left cursor-pointer ${
                      isActive ? 'text-white' : ''
                    }`}
                    style={
                      isActive
                        ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)' }
                        : { background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold leading-tight">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t flex-wrap" style={{ borderColor: 'var(--border-subtle)' }}>
              <button
                type="button"
                onClick={toggleDarkMode}
                className="p-2.5 rounded-xl border cursor-pointer"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                aria-label="Toggle Theme"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setPubSubActive(!pubSubActive)}
                className="flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold cursor-pointer"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                {pubSubActive ? t.hdr_live_stream : t.hdr_resume_stream}
              </button>
              <button
                type="button"
                onClick={resetSimulationData}
                className="p-2.5 rounded-xl border cursor-pointer"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                title={t.sidebar_reset_title}
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={logout}
                className="py-2.5 px-3 rounded-xl bg-red-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                {t.sidebar_sign_out}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
