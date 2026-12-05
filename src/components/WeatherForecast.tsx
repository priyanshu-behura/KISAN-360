import React, { useState, useEffect } from 'react';
import { CloudSun, Sun, CloudRain, Wind, Droplet, Compass, Search, MapPin, AlertTriangle, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';
import { LocationCard } from './LocationCard';
import {
  fetchOpenMeteoWeather,
  getWeatherScopeId,
  loadCachedWeather,
  type WeatherDataResult
} from '../utils/weather';

export const WeatherForecast: React.FC = () => {
  const { user, language, locationDetails, isOnline } = useApp();
  const t = useTranslations(language);

  const scopeId = getWeatherScopeId(user);
  const farmLabel = locationDetails?.display || user?.location || '';
  const farmDistrict = locationDetails?.district || user?.district || '';
  const farmLat = locationDetails?.lat;
  const farmLon = locationDetails?.lon;
  const hasFarmCoords = typeof farmLat === 'number' && typeof farmLon === 'number';

  const [viewMode, setViewMode] = useState<'farm' | 'place'>('farm');
  const [city, setCity] = useState(farmLabel || farmDistrict);
  const [searchVal, setSearchVal] = useState('');
  const [customCoords, setCustomCoords] = useState<{ lat?: number; lon?: number; isApprox?: boolean }>({
    lat: farmLat,
    lon: farmLon,
    isApprox: locationDetails?.isApproximate
  });

  const [weather, setWeather] = useState<WeatherDataResult | null>(() => {
    if (!hasFarmCoords) return null;
    return loadCachedWeather(farmLabel || farmDistrict, farmLat, farmLon, scopeId);
  });
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    const label = locationDetails?.display || user?.location || locationDetails?.district || user?.district || '';
    if (typeof locationDetails?.lat === 'number' && typeof locationDetails?.lon === 'number') {
      setViewMode('farm');
      setCity(label);
      setCustomCoords({
        lat: locationDetails.lat,
        lon: locationDetails.lon,
        isApprox: locationDetails.isApproximate
      });
    } else {
      setViewMode('farm');
      setCity('');
      setCustomCoords({});
      setWeather(null);
      setFetchError(null);
    }
  }, [
    locationDetails?.display,
    locationDetails?.district,
    locationDetails?.lat,
    locationDetails?.lon,
    locationDetails?.isApproximate,
    user?.location,
    user?.district
  ]);

  const loadWeather = async (targetCity: string, lat?: number, lon?: number, isApprox?: boolean) => {
    setLoading(true);
    setFetchError(null);
    const result = await fetchOpenMeteoWeather({
      placeName: targetCity,
      lat,
      lon,
      isApproximate: isApprox,
      scopeId
    });
    setWeather(result);
    if (!result) {
      setFetchError(
        !isOnline
          ? `You are offline and no cached weather is saved for ${targetCity || 'this farm'} yet.`
          : `Could not fetch live weather for "${targetCity || 'your farm'}". No fake weather is shown. Please retry or check your location.`
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    if (viewMode === 'farm') {
      if (!hasFarmCoords) {
        setWeather(null);
        setFetchError(null);
        setLoading(false);
        return;
      }
      void loadWeather(farmLabel || farmDistrict, farmLat, farmLon, locationDetails?.isApproximate);
      return;
    }
    if (city.trim()) {
      void loadWeather(city, undefined, undefined, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewMode, city, farmLat, farmLon, farmLabel, hasFarmCoords, isOnline, scopeId]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchVal.trim();
    if (!q) return;
    setCustomCoords({ lat: undefined, lon: undefined, isApprox: false });
    setViewMode('place');
    setCity(q);
    setWeather(null);
  };

  const handleQuickCity = (dist: string) => {
    setCustomCoords({ lat: undefined, lon: undefined, isApprox: false });
    setViewMode('place');
    setCity(dist);
    setWeather(null);
  };

  const handleBackToFarm = () => {
    if (!hasFarmCoords) return;
    setViewMode('farm');
    setCity(farmLabel || farmDistrict);
    setCustomCoords({ lat: farmLat, lon: farmLon, isApprox: locationDetails?.isApproximate });
    setWeather(loadCachedWeather(farmLabel || farmDistrict, farmLat, farmLon, scopeId));
  };

  const quickCities = [
    locationDetails?.district,
    'Bhadrak',
    'Cuttack',
    'Puri',
    'Patna',
    'Lucknow',
    'Pune',
    'Ludhiana'
  ].filter((v, idx, arr): v is string => Boolean(v) && arr.indexOf(v) === idx);

  const placeWeatherTarget = viewMode === 'place' ? city : farmLabel || farmDistrict;

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Top Search & Quick All-India Districts Bar */}
      <div className="agri-card p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
              {t.weather_title}
            </h1>
            <p className="text-sm sm:text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
              {t.weather_subtitle}
            </p>
          </div>
          <form onSubmit={handleSearch} className="flex gap-2 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder={t.weather_search}
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full border rounded-2xl py-3 pl-10 pr-4 text-sm"
                style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
              />
            </div>
            <button type="submit" className="agri-pill-btn px-5 py-3 text-white text-sm font-bold" style={{ background: 'var(--bg-hero)' }}>
              {t.weather_search_btn}
            </button>
          </form>
        </div>

        <div className="flex items-center gap-2 flex-wrap pt-1">
          <span className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>Quick Places (All India):</span>
          {hasFarmCoords && (
            <button
              type="button"
              onClick={handleBackToFarm}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer"
              style={
                viewMode === 'farm'
                  ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                  : { background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }
              }
            >
              My Farm Location
            </button>
          )}
          {quickCities.map((dist) => (
            <button
              key={dist}
              type="button"
              onClick={() => handleQuickCity(dist)}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer"
              style={
                viewMode === 'place' && city.toLowerCase() === dist.toLowerCase()
                  ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                  : { background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }
              }
            >
              {dist}
            </button>
          ))}
        </div>
      </div>

      {/* Location is required for real weather */}
      {viewMode === 'farm' && !hasFarmCoords && (
        <div className="space-y-4">
          <div className="agri-card p-6 border-amber-300 bg-amber-50 dark:bg-amber-500/10 space-y-2">
            <div className="flex items-start gap-2.5 text-sm font-semibold text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-5 h-5 shrink-0 text-amber-700 mt-0.5" />
              <div>
                <p className="font-extrabold">Set or verify your farm location to see weather</p>
                <p className="mt-1 font-medium">
                  Live weather needs your own farm coordinates. We will not show another district's weather or invent
                  a location. Please use GPS or select your village below.
                </p>
              </div>
            </div>
          </div>
          <LocationCard />
        </div>
      )}

      {/* Offline / Approximate / Fetch Error Banner */}
      {weather && (weather.source === 'cached_offline' || weather.isApproximate) && (
        <div className="p-4 rounded-2xl border border-amber-300 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700" />
            <span>
              {weather.source === 'cached_offline'
                ? `Showing cached weather for ${weather.locationName} (last updated ${new Date(weather.fetchedAt).toLocaleString('en-IN')})${weather.isStale ? ' — this forecast is stale.' : '.'} Reconnect internet for live updates.`
                : 'Using verified block/district coordinates for weather. Use GPS or select your exact village for farm-level accuracy.'}
            </span>
          </div>
          {isOnline && (
            <button
              type="button"
              onClick={() => void loadWeather(placeWeatherTarget, customCoords.lat, customCoords.lon, customCoords.isApprox)}
              className="agri-pill-btn px-3 py-1.5 text-xs font-bold text-white"
              style={{ background: 'var(--bg-hero)' }}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
          )}
        </div>
      )}

      {fetchError && !weather && (
        <div className="agri-card p-6 border-red-300 bg-red-50 dark:bg-red-500/10 text-sm font-semibold text-red-800 dark:text-red-200 flex items-center gap-2.5">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{fetchError}</span>
        </div>
      )}

      {loading && !weather && (
        <div className="agri-card p-6 flex items-center gap-2.5 text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
          <RefreshCw className="w-4 h-4 animate-spin" />
          Fetching live weather…
        </div>
      )}

      {weather && (
        <>
          {/* Weather Hero Card */}
          <section
            className="rounded-3xl p-6 sm:p-8 text-white shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            style={{ background: 'linear-gradient(135deg, var(--bg-hero) 0%, var(--bg-hero-soft) 100%)' }}
          >
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-teal-100">
                  <MapPin className="w-3.5 h-3.5" />
                  {weather.locationName} ({weather.lat.toFixed(2)}°N, {weather.lon.toFixed(2)}°E)
                </span>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-black/25 text-emerald-100">
                  {weather.source === 'live_open_meteo'
                    ? `Live Open-Meteo · Updated ${new Date(weather.fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                    : `Cached · Last updated ${new Date(weather.fetchedAt).toLocaleString('en-IN')}`}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-5xl sm:text-6xl font-extrabold font-display">{weather.temp}°C</span>
                <div>
                  <p className="text-lg font-extrabold text-amber-200">{weather.condition}</p>
                  <p className="text-xs sm:text-sm text-emerald-100 mt-0.5 max-w-md leading-relaxed">
                    {weather.advisory}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              {[
                { icon: Wind, label: 'Wind', val: weather.wind },
                { icon: Droplet, label: 'Humidity', val: `${weather.humidity}%` },
                { icon: Compass, label: 'Rain Now', val: `${weather.rainNowMm} mm` }
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="rounded-2xl p-4 bg-black/20 border border-white/15 text-center space-y-1.5">
                  <Icon className="w-5 h-5 mx-auto text-amber-300" />
                  <span className="text-[11px] font-bold block text-emerald-100">{label}</span>
                  <span className="text-sm font-extrabold block">{val}</span>
                </div>
              ))}
            </div>
          </section>

          {weather.warningNote && (
            <div className="p-4 rounded-2xl border border-amber-300 dark:border-amber-500/35 bg-amber-50 dark:bg-amber-500/10 flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-5 h-5 shrink-0 text-amber-700 mt-0.5" />
              <span>{weather.warningNote}</span>
            </div>
          )}

          {/* Next Hours Forecast Strip */}
          {weather.hourly.length > 0 && (
            <section className="agri-card p-6 space-y-4">
              <h2 className="text-base font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                Hourly Forecast (Next 8 Hours)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
                {weather.hourly.map((h, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-2xl border text-center space-y-1"
                    style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="text-xs font-bold block" style={{ color: 'var(--text-muted)' }}>
                      {h.timeLabel}
                    </span>
                    <span className="text-base font-extrabold block" style={{ color: 'var(--text-primary)' }}>
                      {h.temp}°C
                    </span>
                    <span className="text-[11px] font-semibold block text-sky-700 dark:text-sky-300">
                      {h.rainProb}% · {h.rainMm} mm
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 7-Day Card Strip */}
          <section className="agri-card p-6 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-base font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                7-Day Forecast ({weather.locationName})
              </h2>
              <div className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                <span>Forecast rain is indicative, not guaranteed</span>
                <CloudSun className="w-5 h-5" style={{ color: 'var(--brand-primary)' }} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {weather.outlook.map((f, i) => (
                <div
                  key={f.dateIso}
                  className="p-4 rounded-2xl border flex sm:flex-col items-center sm:items-start justify-between gap-2"
                  style={{
                    background: i === 0 ? 'var(--bg-elevated)' : 'var(--bg-base)',
                    borderColor: i === 0 ? 'var(--brand-primary)' : 'var(--border-subtle)'
                  }}
                >
                  <div>
                    <span className="text-sm font-extrabold block" style={{ color: 'var(--text-primary)' }}>
                      {f.day}
                    </span>
                    <span className="text-xs font-medium block" style={{ color: 'var(--text-muted)' }}>
                      {f.desc}
                    </span>
                    <span className="text-[11px] font-bold block mt-1 text-sky-700 dark:text-sky-300">
                      Rain: {f.rainMm} mm ({f.rainProb}% chance)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:mt-2 sm:w-full sm:justify-between">
                    {f.rain ? <CloudRain className="w-6 h-6 text-sky-600" /> : <Sun className="w-6 h-6 text-amber-500" />}
                    <span className="text-sm font-extrabold" style={{ color: 'var(--text-primary)' }}>
                      {f.range}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
};
