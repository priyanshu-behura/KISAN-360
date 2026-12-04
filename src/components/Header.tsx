import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Bell,
  MapPin,
  Sun,
  Moon,
  Search,
  Mic,
  User,
  Settings,
  ChevronDown,
  LogOut,
  Sprout,
  LayoutDashboard,
  ShieldCheck,
  Droplet,
  Landmark,
  Leaf,
  Brain,
  Map,
  CloudSun,
  TrendingUp,
  FileBarChart,
  Layers,
  X,
  ArrowRight
} from 'lucide-react';
import { useApp, type Language, type ViewType } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';

interface HeaderProps {
  onOpenMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const {
    user,
    language,
    locationDetails,
    notifications,
    activeView,
    setLanguage,
    triggerNotification,
    darkMode,
    toggleDarkMode,
    searchQuery,
    setSearchQuery,
    setActiveView,
    logout
  } = useApp();

  const t = useTranslations(language);

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showAllTools, setShowAllTools] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const primaryTabs: Array<{ id: ViewType; label: string; icon: React.ComponentType<any> }> = [
    { id: 'dashboard', label: t.nav_dashboard, icon: LayoutDashboard },
    { id: 'voice', label: t.nav_voice, icon: Mic },
    { id: 'disease', label: t.nav_disease, icon: ShieldCheck },
    { id: 'planner', label: t.nav_water, icon: Droplet },
    { id: 'schemes', label: t.nav_schemes, icon: Landmark }
  ];

  const allToolsGrid: Array<{ id: ViewType; label: string; icon: React.ComponentType<any>; color: string }> = [
    { id: 'twin', label: t.nav_digital_twin, icon: Leaf, color: 'text-emerald-700 bg-emerald-700/10' },
    { id: 'insights', label: t.nav_ai_insights, icon: Brain, color: 'text-amber-700 bg-amber-600/10' },
    { id: 'maps', label: t.nav_community, icon: Map, color: 'text-teal-700 bg-teal-600/10' },
    { id: 'weather', label: t.nav_weather, icon: CloudSun, color: 'text-sky-700 bg-sky-600/10' },
    { id: 'impact', label: t.nav_impact, icon: TrendingUp, color: 'text-emerald-700 bg-emerald-700/10' },
    { id: 'reports', label: t.nav_reports, icon: FileBarChart, color: 'text-indigo-700 bg-indigo-600/10' },
    { id: 'notifications', label: t.nav_notifications, icon: Bell, color: 'text-amber-700 bg-amber-600/10' },
    { id: 'profile', label: t.nav_profile, icon: User, color: 'text-emerald-700 bg-emerald-700/10' },
    { id: 'settings', label: t.nav_settings, icon: Settings, color: 'text-slate-700 bg-slate-600/10' },
    { id: 'architecture', label: t.dash_ml_arch, icon: Layers, color: 'text-teal-700 bg-teal-600/10' }
  ];

  const searchableItems: Array<{ label: string; category: string; keywords: string; view: ViewType }> = useMemo(
    () => [
      { label: t.nav_dashboard, category: t.nav_core, keywords: 'home dashboard kheti moisture', view: 'dashboard' },
      { label: t.nav_voice, category: t.nav_core, keywords: 'voice speak ask hindi odia mic', view: 'voice' },
      { label: t.nav_disease, category: t.nav_core, keywords: 'disease leaf photo spot blast', view: 'disease' },
      { label: t.nav_digital_twin, category: t.nav_core, keywords: 'mera khet crop stage field', view: 'twin' },
      { label: t.nav_ai_insights, category: t.nav_core, keywords: 'risk fasal khatra advice', view: 'insights' },
      { label: t.nav_water, category: t.nav_operations, keywords: 'water paani irrigation pump plan', view: 'planner' },
      { label: t.nav_community, category: t.nav_operations, keywords: 'village alerts community map neighbor', view: 'maps' },
      { label: t.nav_weather, category: t.nav_operations, keywords: 'weather mausam rain temperature', view: 'weather' },
      { label: t.nav_schemes, category: t.nav_operations, keywords: 'schemes yojana pm-kisan cm-kisan kalia pmfby kcc', view: 'schemes' },
      { label: t.nav_impact, category: t.nav_operations, keywords: 'summary savings impact', view: 'impact' },
      { label: t.nav_notifications, category: t.nav_portal, keywords: 'alerts messages notifications', view: 'notifications' },
      { label: t.nav_profile, category: t.nav_portal, keywords: 'profile location village details', view: 'profile' },
      { label: t.nav_reports, category: t.nav_portal, keywords: 'reports download', view: 'reports' },
      { label: t.nav_settings, category: t.nav_portal, keywords: 'settings language theme', view: 'settings' }
    ],
    [t]
  );

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return searchableItems.slice(0, 6);
    return searchableItems
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [searchQuery, searchableItems]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) setShowNotifications(false);
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) setShowProfileDropdown(false);
      if (toolsRef.current && !toolsRef.current.contains(event.target as Node)) setShowAllTools(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setShowSearchModal(true);
        setTimeout(() => searchInputRef.current?.focus(), 50);
      }
      if (event.key === 'Escape') {
        setShowSearchModal(false);
        setShowAllTools(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    const msgs: Record<Language, string> = {
      English: 'Language changed to English.',
      Hindi: 'भाषा हिंदी में बदल दी गई है।',
      Odia: 'ଭାଷା ଓଡ଼ିଆକୁ ପରିବର୍ତ୍ତନ ହେଲା।'
    };
    triggerNotification('Language Updated', msgs[lang], 'info');
  };

  const handleSelectView = (view: ViewType) => {
    setActiveView(view);
    setShowAllTools(false);
    setShowSearchModal(false);
    setSearchQuery('');
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{ background: 'var(--header-bg)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          {/* Brand Crest - Never shrink or overlap */}
          <button
            type="button"
            onClick={() => setActiveView('dashboard')}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 cursor-pointer text-left"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white shadow-xs shrink-0" style={{ background: 'var(--bg-hero)' }}>
              <Sprout className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="shrink-0">
              <div className="text-sm sm:text-base font-extrabold tracking-tight leading-none whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>
                Kisan Alert <span className="text-amber-600">360°</span>
              </div>
              <div className="text-[11px] font-medium mt-0.5 hidden 2xl:block whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
                {locationDetails?.district ? `${locationDetails.district} · ${t.brand_subtitle}` : t.brand_subtitle}
              </div>
            </div>
          </button>

          {/* Desktop Center Pill Rail Navigation */}
          <nav
            className="hidden lg:flex items-center gap-0.5 p-1 rounded-2xl border min-w-0"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-0.5 min-w-0 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
              {primaryTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectView(tab.id)}
                    className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl text-[11px] xl:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive ? 'text-white shadow-xs' : 'hover:bg-black/5'
                    }`}
                    style={isActive ? { background: 'var(--bg-hero)' } : { color: 'var(--text-secondary)' }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* More Tools Mega Dropdown (kept outside overflow-x-auto so popover never clips) */}
            <div className="relative shrink-0" ref={toolsRef}>
              <button
                type="button"
                onClick={() => setShowAllTools(!showAllTools)}
                className={`flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-xl text-[11px] xl:text-xs font-bold cursor-pointer whitespace-nowrap ${
                  !primaryTabs.some((tItem) => tItem.id === activeView) ? 'text-white' : 'hover:bg-black/5'
                }`}
                style={
                  !primaryTabs.some((tItem) => tItem.id === activeView)
                    ? { background: 'var(--bg-hero)' }
                    : { color: 'var(--text-secondary)' }
                }
              >
                <span>More</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {showAllTools && (
                <div
                  className="absolute right-0 mt-3 w-[380px] rounded-3xl border shadow-2xl p-4 z-50 animate-soft-rise"
                  style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="grid grid-cols-2 gap-2">
                    {allToolsGrid.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeView === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectView(item.id)}
                          className={`flex items-center gap-2.5 p-2.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                            isActive ? 'border-emerald-700 bg-emerald-700/10' : 'hover:bg-black/5'
                          }`}
                          style={{ borderColor: isActive ? undefined : 'var(--border-subtle)' }}
                        >
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setShowSearchModal(true);
                setTimeout(() => searchInputRef.current?.focus(), 50);
              }}
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl border flex items-center justify-center text-xs font-bold cursor-pointer"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              aria-label={t.weather_search_btn}
              title={t.weather_search_btn}
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Language Selector */}
            <div className="flex p-0.5 rounded-xl border gap-0.5" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
              {([
                { id: 'English', short: 'EN', full: 'EN' },
                { id: 'Hindi', short: 'हिं', full: 'हिन्दी' },
                { id: 'Odia', short: 'ଓଡ଼ି', full: 'ଓଡ଼ିଆ' }
              ] as Array<{ id: Language; short: string; full: string }>).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleLanguageChange(opt.id)}
                  className={`px-1.5 xl:px-2 py-1.5 rounded-lg text-[11px] xl:text-xs font-bold transition-colors cursor-pointer ${
                    language === opt.id ? 'text-white' : ''
                  }`}
                  style={language === opt.id ? { background: 'var(--bg-hero)' } : { color: 'var(--text-secondary)' }}
                >
                  <span className="xl:hidden">{opt.short}</span>
                  <span className="hidden xl:inline">{opt.full}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleDarkMode}
              title={darkMode ? t.hdr_light_mode : t.hdr_dark_mode}
              className="hidden sm:flex h-10 w-10 rounded-xl border items-center justify-center cursor-pointer"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Alerts Bell */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center relative cursor-pointer"
                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                aria-label={t.nav_notifications}
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-600 text-[10px] text-white flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div
                  className="fixed inset-x-3 top-[68px] sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-[360px] rounded-3xl border shadow-2xl overflow-hidden z-50"
                  style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="p-4 border-b flex items-center justify-between" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                    <span className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{t.hdr_alerts_title}</span>
                    {unreadCount > 0 && (
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-600 text-white font-bold">{unreadCount}</span>
                    )}
                  </div>
                  <div className="max-h-[300px] overflow-y-auto divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-sm" style={{ color: 'var(--text-muted)' }}>{t.hdr_no_warnings}</div>
                    ) : (
                      notifications.map((notif) => (
                        <div key={notif.id} className="p-3.5">
                          <div className="flex justify-between items-start gap-2 mb-1">
                            <h5 className="font-bold text-xs sm:text-sm" style={{ color: 'var(--text-primary)' }}>{notif.title}</h5>
                            <span className="text-[11px] shrink-0" style={{ color: 'var(--text-muted)' }}>{notif.time}</span>
                          </div>
                          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{notif.description}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('notifications');
                      setShowNotifications(false);
                    }}
                    className="w-full py-3 text-xs font-bold text-center border-t text-emerald-800 dark:text-emerald-300 cursor-pointer"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    {t.hdr_enter_alerts}
                  </button>
                </div>
              )}
            </div>

            {onOpenMobileMenu && (
              <button
                type="button"
                onClick={onOpenMobileMenu}
                className="hidden sm:flex lg:hidden h-10 px-3 rounded-xl border items-center gap-1.5 text-xs font-bold cursor-pointer"
                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                <span>Menu</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Profile Menu */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center gap-2 p-1 pr-2 rounded-xl border cursor-pointer"
                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="w-8 h-8 rounded-lg text-white flex items-center justify-center font-bold text-xs" style={{ background: 'var(--bg-hero)' }}>
                  {user?.name.charAt(0)}
                </div>
                <span className="hidden xl:inline text-xs font-bold max-w-[92px] truncate" style={{ color: 'var(--text-primary)' }}>
                  {user?.name}
                </span>
                <ChevronDown className="w-3.5 h-3.5 hidden xl:inline" style={{ color: 'var(--text-muted)' }} />
              </button>

              {showProfileDropdown && (
                <div
                  className="fixed right-3 top-[68px] sm:absolute sm:top-auto sm:right-0 sm:mt-2 w-60 rounded-3xl border shadow-2xl overflow-hidden z-50"
                  style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="p-4 border-b" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
                    <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
                    <p className="text-xs mt-0.5 flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                      <MapPin className="w-3 h-3" />
                      {locationDetails?.display || user?.location || 'Set Location'}
                    </p>
                  </div>
                  <div className="p-2 space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveView('profile');
                        setShowProfileDropdown(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-xl font-semibold hover:bg-black/5 cursor-pointer"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <User className="w-4 h-4" />
                      {t.nav_profile}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveView('settings');
                        setShowProfileDropdown(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-xl font-semibold hover:bg-black/5 cursor-pointer"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <Settings className="w-4 h-4" />
                      {t.hdr_account_settings}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setShowProfileDropdown(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-red-600 rounded-xl font-bold hover:bg-red-500/10 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      {t.sidebar_sign_out}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Clean Search Quick-Jump Overlay */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-start justify-center pt-20 p-4">
          <div
            className="w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden animate-soft-rise"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="p-4 border-b flex items-center gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
              <Search className="w-5 h-5" style={{ color: 'var(--text-muted)' }} />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filteredResults.length > 0) {
                    handleSelectView(filteredResults[0].view);
                  }
                }}
                placeholder={t.hdr_search_placeholder}
                className="flex-1 text-sm bg-transparent focus:outline-none border-none"
              />
              <button type="button" onClick={() => setShowSearchModal(false)} className="p-1 cursor-pointer" style={{ color: 'var(--text-muted)' }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="divide-y max-h-80 overflow-y-auto" style={{ borderColor: 'var(--border-subtle)' }}>
              {filteredResults.map((item) => (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => handleSelectView(item.view)}
                  className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-emerald-700/5 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{item.label}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.category}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-700" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
