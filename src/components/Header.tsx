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
  CloudSun,
  LogOut,
  Menu,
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
    notifications,
    setLanguage,
    triggerNotification,
    sensors,
    darkMode,
    toggleDarkMode,
    searchQuery,
    setSearchQuery,
    setActiveView,
    logout
  } = useApp();

  const t = useTranslations(user?.language || 'English');

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const searchableItems: Array<{ label: string; category: string; keywords: string; view: ViewType }> = useMemo(
    () => [
      { label: t.nav_dashboard, category: t.nav_core, keywords: 'dashboard home telemetry soil moisture health', view: 'dashboard' },
      { label: t.nav_digital_twin, category: t.nav_core, keywords: 'digital twin 3d stage growth prediction', view: 'twin' },
      { label: t.nav_ai_insights, category: t.nav_core, keywords: 'ai insights npk nitrogen phosphorus potassium advisory', view: 'insights' },
      { label: t.nav_disease, category: t.nav_core, keywords: 'disease leaf photo diagnosis brown spot blast rust', view: 'disease' },
      { label: t.nav_voice, category: t.nav_core, keywords: 'voice assistant hindi odia english chat mic', view: 'voice' },
      { label: t.nav_community, category: t.nav_operations, keywords: 'community map outbreak neighbor alert radius', view: 'maps' },
      { label: t.nav_weather, category: t.nav_operations, keywords: 'weather rain forecast bhadrak cuttack temperature', view: 'weather' },
      { label: t.nav_water, category: t.nav_operations, keywords: 'water budget planner irrigation drip pump schedule', view: 'planner' },
      { label: t.nav_impact, category: t.nav_operations, keywords: 'impact analytics carbon co2 savings electricity', view: 'impact' },
      { label: t.nav_schemes, category: t.nav_portal, keywords: 'schemes pm-kisan pmfby kcc cm-kisan kalia subsidy loan', view: 'schemes' },
      { label: t.nav_reports, category: t.nav_portal, keywords: 'reports download audit summary pdf', view: 'reports' },
      { label: t.nav_profile, category: t.nav_portal, keywords: 'profile farmer farm size crop location dpdp', view: 'profile' },
      { label: t.nav_notifications, category: t.nav_portal, keywords: 'notifications alerts warnings', view: 'notifications' },
      { label: t.nav_settings, category: t.nav_portal, keywords: 'settings language dark light mode', view: 'settings' },
      { label: 'System Architecture', category: 'Tech', keywords: 'architecture gemini pipeline cloud', view: 'architecture' }
    ],
    [t]
  );

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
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
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
        setShowSearchResults(true);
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
    const msgs: Record<string, string> = {
      English: 'Language set to English. Voice and AI will respond in English.',
      Hindi: 'भाषा हिंदी में बदल दी गई है। वॉयस और AI हिंदी में जवाब देंगे।',
      Odia: 'ଭାଷା ଓଡ଼ିଆକୁ ପରିବର୍ତ୍ତନ ହେଲା। ଭଏସ ଓ AI ଓଡ଼ିଆରେ ଉତ୍ତର ଦେବ।'
    };
    triggerNotification('Language Updated', msgs[lang], 'info');
  };

  const handleVoiceSearch = () => {
    setIsListening(true);
    triggerNotification('Voice Assistant Ready', 'Opening multilingual Voice Assistant...', 'info');
    setTimeout(() => {
      setIsListening(false);
      setActiveView('voice');
    }, 600);
  };

  const handleSearchSelect = (view: ViewType) => {
    setActiveView(view);
    setShowSearchResults(false);
    setSearchQuery('');
  };

  return (
    <header
      className="h-20 border-b px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 sticky top-0 z-30 backdrop-blur-xl"
      style={{ background: 'var(--header-bg)', borderColor: 'var(--border-subtle)' }}
    >
      {/* Left section: Mobile Hamburger + Search Bar */}
      <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0 max-w-xl">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden h-10 w-10 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white shrink-0"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative flex-1 min-w-0" ref={searchRef}>
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </span>
          <input
            ref={searchInputRef}
            id="global-search-input"
            type="text"
            placeholder={t.hdr_search_placeholder}
            value={searchQuery}
            onFocus={() => setShowSearchResults(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchResults(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && filteredResults.length > 0) {
                handleSearchSelect(filteredResults[0].view);
              } else if (e.key === 'Escape') {
                setShowSearchResults(false);
              }
            }}
            className="w-full h-10 sm:h-11 pl-9 pr-3 sm:pr-12 text-xs font-medium placeholder-slate-500 border rounded-xl focus:outline-none focus:border-emerald-500/50 transition-all"
            style={{ background: 'var(--input-bg)', color: 'var(--text-primary)', borderColor: 'var(--border-subtle)' }}
          />
          <kbd className="hidden sm:flex absolute inset-y-0 right-3 items-center pointer-events-none">
            <span className="px-1.5 py-0.5 text-[9px] font-semibold text-slate-500 bg-slate-800/80 rounded border border-slate-700">⌘K</span>
          </kbd>

          {/* Search Quick-Jump Dropdown */}
          {showSearchResults && searchQuery.trim().length > 0 && (
            <div
              className="absolute left-0 right-0 mt-2 rounded-2xl border shadow-2xl overflow-hidden z-50"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              {filteredResults.length > 0 ? (
                <div className="divide-y divide-slate-800/40">
                  {filteredResults.map((item) => (
                    <button
                      key={item.view}
                      onClick={() => handleSearchSelect(item.view)}
                      className="w-full px-4 py-2.5 flex items-center justify-between text-left hover:bg-emerald-500/10 transition-colors cursor-pointer"
                    >
                      <div>
                        <span className="text-xs font-semibold block" style={{ color: 'var(--text-primary)' }}>{item.label}</span>
                        <span className="text-[10px] text-slate-500">{item.category}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-xs text-slate-500 text-center">No matching modules found</div>
              )}
            </div>
          )}
        </div>

        {/* Voice Search Button */}
        <button
          onClick={handleVoiceSearch}
          title={t.nav_voice}
          className={`hidden sm:flex h-10 w-10 sm:h-11 sm:w-11 rounded-xl items-center justify-center border transition-all shrink-0 cursor-pointer ${
            isListening
              ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse'
              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
          }`}
        >
          <Mic className={`h-4 w-4 ${isListening ? 'animate-bounce' : ''}`} />
        </button>
      </div>

      {/* Right section: Location, Language, Theme, Alerts, Profile */}
      <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4 shrink-0">
        {/* Weather Briefing */}
        <div className="hidden xl:flex items-center gap-2.5 bg-slate-900/40 border border-slate-800/50 py-1.5 px-3 rounded-xl text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
          <MapPin className="w-3.5 h-3.5 text-emerald-400" />
          <span className="truncate max-w-[110px]">{user?.location || 'Bhadrak, Odisha'}</span>
          <div className="w-1 h-1 rounded-full bg-slate-700" />
          <CloudSun className="w-4 h-4 text-amber-400" />
          <span>{sensors.temperature}°C</span>
        </div>

        {/* Language Selection Pills */}
        <div className="flex bg-slate-900/60 p-0.5 sm:p-1 rounded-xl border border-slate-800">
          {(['English', 'Hindi', 'Odia'] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => handleLanguageChange(lang)}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wide transition-all cursor-pointer ${
                user?.language === lang
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              {lang === 'English' ? 'EN' : lang === 'Hindi' ? 'HI' : 'OD'}
            </button>
          ))}
        </div>

        {/* Dark/Light Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          title={darkMode ? t.hdr_light_mode : t.hdr_dark_mode}
          className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
        >
          {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-400" />}
        </button>

        {/* Notification Bell Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all relative cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-[9px] text-white flex items-center justify-center font-bold ring-2 ring-[#070b13]">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div
              className="absolute right-0 mt-3 w-[calc(100vw-1.5rem)] sm:w-[380px] rounded-2xl border shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl overflow-hidden z-50 animate-fade-in-up"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="p-4 border-b flex items-center justify-between gradient-card-header" style={{ borderColor: 'var(--border-subtle)' }}>
                <span className="font-bold text-xs uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                  {t.hdr_alerts_title}
                </span>
                {unreadCount > 0 && (
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold uppercase">
                    {unreadCount} New
                  </span>
                )}
              </div>
              <div className="max-h-[340px] overflow-y-auto divide-y divide-slate-800/40">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500">{t.hdr_no_warnings}</div>
                ) : (
                  notifications.map((notif) => (
                    <div key={notif.id} className="p-4 hover:bg-emerald-500/5 transition-colors">
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              notif.type === 'alert'
                                ? 'bg-red-500'
                                : notif.type === 'warning'
                                  ? 'bg-amber-500'
                                  : notif.type === 'success'
                                    ? 'bg-emerald-500'
                                    : 'bg-blue-500'
                            }`}
                          />
                          <h5 className="font-bold text-xs" style={{ color: 'var(--text-primary)' }}>{notif.title}</h5>
                        </div>
                        <span className="text-[9px] text-slate-500 font-medium shrink-0">{notif.time}</span>
                      </div>
                      <p className="text-[11px] leading-relaxed pl-4" style={{ color: 'var(--text-secondary)' }}>{notif.description}</p>
                    </div>
                  ))
                )}
              </div>
              <button
                onClick={() => {
                  setActiveView('notifications');
                  setShowNotifications(false);
                }}
                className="w-full py-3 bg-slate-900/60 hover:bg-emerald-500/10 text-slate-400 hover:text-emerald-400 transition-all text-xs font-bold text-center border-t cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                {t.hdr_enter_alerts}
              </button>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="flex items-center gap-2 p-1 sm:p-1.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all text-left cursor-pointer"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-extrabold text-sm shrink-0 glow-green">
              {user?.name.charAt(0)}
            </div>
            <div className="hidden md:block pr-1">
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold max-w-[90px] truncate" style={{ color: 'var(--text-primary)' }}>{user?.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>
          </button>

          {showProfileDropdown && (
            <div
              className="absolute right-0 mt-3 w-56 rounded-2xl border shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl overflow-hidden z-50 animate-fade-in-up"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="p-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{t.hdr_signed_in_as}</p>
                <p className="text-xs font-bold mt-0.5 truncate" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
                <p className="text-[10px] text-slate-400 mt-1 truncate">{user?.phone}</p>
              </div>
              <div className="p-1">
                <button
                  onClick={() => {
                    setActiveView('profile');
                    setShowProfileDropdown(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-emerald-500/10 rounded-xl transition-all font-medium cursor-pointer"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <User className="w-4 h-4 text-slate-500" />
                  {t.nav_profile}
                </button>
                <button
                  onClick={() => {
                    setActiveView('settings');
                    setShowProfileDropdown(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-emerald-500/10 rounded-xl transition-all font-medium cursor-pointer"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Settings className="w-4 h-4 text-slate-500" />
                  {t.hdr_account_settings}
                </button>
              </div>
              <div className="p-1 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <button
                  onClick={() => {
                    logout();
                    setShowProfileDropdown(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs text-red-400 hover:bg-red-500/10 rounded-xl transition-all font-bold cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-red-400" />
                  {t.sidebar_sign_out}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
