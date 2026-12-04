import React, { useState, useEffect } from 'react';
import { CloudSun, Sun, CloudRain, Wind, Droplet, Compass, Search, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';

interface DistrictWeather {
  temp: number;
  humidity: number;
  wind: string;
  pressure: string;
  condition: string;
  advisory: string;
  outlook: Array<{ day: string; range: string; desc: string; rain: boolean }>;
}

const DISTRICT_PROFILES: Record<string, DistrictWeather> = {
  bhadrak: {
    temp: 31,
    humidity: 72,
    wind: '14 km/h',
    pressure: '1012 hPa',
    condition: 'Partly Cloudy',
    advisory: 'Good weather for morning spraying before tomorrow rain.',
    outlook: [
      { day: 'Today', range: '31°C / 23°C', desc: 'Partly Cloudy', rain: false },
      { day: 'Tomorrow', range: '29°C / 22°C', desc: 'Light Rain (8mm)', rain: true },
      { day: 'Friday', range: '32°C / 24°C', desc: 'Sunny', rain: false },
      { day: 'Saturday', range: '33°C / 25°C', desc: 'Warm & Humid', rain: false },
      { day: 'Sunday', range: '30°C / 23°C', desc: 'Rain Showers', rain: true }
    ]
  },
  cuttack: {
    temp: 33,
    humidity: 68,
    wind: '11 km/h',
    pressure: '1010 hPa',
    condition: 'Warm & Cloudy',
    advisory: 'Water fields early morning to avoid daytime drying.',
    outlook: [
      { day: 'Today', range: '33°C / 24°C', desc: 'Partly Cloudy', rain: false },
      { day: 'Tomorrow', range: '31°C / 23°C', desc: 'Evening Rain (6mm)', rain: true },
      { day: 'Friday', range: '34°C / 25°C', desc: 'Sunny & Humid', rain: false },
      { day: 'Saturday', range: '34°C / 25°C', desc: 'Warm Breeze', rain: false },
      { day: 'Sunday', range: '31°C / 23°C', desc: 'Light Showers', rain: true }
    ]
  },
  puri: {
    temp: 29,
    humidity: 81,
    wind: '21 km/h',
    pressure: '1009 hPa',
    condition: 'Coastal Breeze',
    advisory: 'High humidity and strong breeze — avoid spraying during windy hours.',
    outlook: [
      { day: 'Today', range: '29°C / 25°C', desc: 'Coastal Clouds', rain: false },
      { day: 'Tomorrow', range: '28°C / 24°C', desc: 'Coastal Rain (12mm)', rain: true },
      { day: 'Friday', range: '30°C / 25°C', desc: 'Breezy & Clear', rain: false },
      { day: 'Saturday', range: '31°C / 26°C', desc: 'Humid Sun', rain: false },
      { day: 'Sunday', range: '29°C / 24°C', desc: 'Showers', rain: true }
    ]
  },
  sambalpur: {
    temp: 35,
    humidity: 54,
    wind: '9 km/h',
    pressure: '1013 hPa',
    condition: 'Dry & Sunny',
    advisory: 'Warm daytime heat — check soil moisture so paddy does not dry out.',
    outlook: [
      { day: 'Today', range: '35°C / 24°C', desc: 'Clear Sky', rain: false },
      { day: 'Tomorrow', range: '36°C / 25°C', desc: 'Sunny & Dry', rain: false },
      { day: 'Friday', range: '35°C / 24°C', desc: 'Light Clouds', rain: false },
      { day: 'Saturday', range: '34°C / 24°C', desc: 'Partly Cloudy', rain: false },
      { day: 'Sunday', range: '32°C / 23°C', desc: 'Light Rain', rain: true }
    ]
  },
  balasore: {
    temp: 30,
    humidity: 78,
    wind: '16 km/h',
    pressure: '1010 hPa',
    condition: 'Humid Breeze',
    advisory: 'High air moisture — check lower paddy leaves for spots early morning.',
    outlook: [
      { day: 'Today', range: '30°C / 23°C', desc: 'Cloudy & Humid', rain: false },
      { day: 'Tomorrow', range: '28°C / 22°C', desc: 'Moderate Rain (14mm)', rain: true },
      { day: 'Friday', range: '30°C / 23°C', desc: 'Partly Cloudy', rain: false },
      { day: 'Saturday', range: '31°C / 24°C', desc: 'Warm & Humid', rain: false },
      { day: 'Sunday', range: '29°C / 23°C', desc: 'Showers', rain: true }
    ]
  },
  kendrapara: {
    temp: 31,
    humidity: 79,
    wind: '18 km/h',
    pressure: '1009 hPa',
    condition: 'Cloudy',
    advisory: 'Keep field drains clear before tomorrow coastal rain.',
    outlook: [
      { day: 'Today', range: '31°C / 24°C', desc: 'Humid Clouds', rain: false },
      { day: 'Tomorrow', range: '29°C / 23°C', desc: 'Rain Showers (11mm)', rain: true },
      { day: 'Friday', range: '31°C / 24°C', desc: 'Sunny Intervals', rain: false },
      { day: 'Saturday', range: '32°C / 25°C', desc: 'Warm & Humid', rain: false },
      { day: 'Sunday', range: '29°C / 23°C', desc: 'Showers', rain: true }
    ]
  }
};

function getDistrictWeather(cityName: string, fallbackTemp: number, fallbackHumidity: number): DistrictWeather {
  const key = cityName.trim().toLowerCase();
  if (DISTRICT_PROFILES[key]) return DISTRICT_PROFILES[key];

  const hash = [...key].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const temp = 27 + (hash % 9);
  const humidity = 55 + (hash % 26);
  return {
    temp: key === 'bhadrak' ? fallbackTemp : temp,
    humidity: key === 'bhadrak' ? fallbackHumidity : humidity,
    wind: `${10 + (hash % 12)} km/h`,
    pressure: `${1008 + (hash % 8)} hPa`,
    condition: humidity > 75 ? 'Humid & Cloudy' : 'Partly Cloudy',
    advisory: `Weather update for ${cityName}: spray crops in calm morning hours when rain is not expected.`,
    outlook: [
      { day: 'Today', range: `${temp}°C / ${temp - 7}°C`, desc: humidity > 75 ? 'Cloudy' : 'Partly Cloudy', rain: false },
      { day: 'Tomorrow', range: `${temp - 1}°C / ${temp - 8}°C`, desc: 'Light Rain', rain: true },
      { day: 'Friday', range: `${temp + 1}°C / ${temp - 7}°C`, desc: 'Sunny', rain: false },
      { day: 'Saturday', range: `${temp + 2}°C / ${temp - 6}°C`, desc: 'Warm & Humid', rain: false },
      { day: 'Sunday', range: `${temp - 2}°C / ${temp - 8}°C`, desc: 'Light Showers', rain: true }
    ]
  };
}

export const WeatherForecast: React.FC = () => {
  const { sensors, user, language, locationDetails } = useApp();
  const t = useTranslations(language);
  const [city, setCity] = useState(locationDetails?.district || user?.district || 'Bhadrak');
  const [searchVal, setSearchVal] = useState('');

  useEffect(() => {
    if (locationDetails?.district) {
      setCity(locationDetails.district);
    }
  }, [locationDetails?.district]);

  const weather = getDistrictWeather(city, sensors.temperature, sensors.humidity);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) setCity(searchVal.trim());
  };

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Top Search & Quick Districts Bar */}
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
          <span className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>Quick Districts:</span>
          {['Bhadrak', 'Balasore', 'Cuttack', 'Puri', 'Kendrapara', 'Sambalpur'].map((dist) => (
            <button
              key={dist}
              type="button"
              onClick={() => setCity(dist)}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer"
              style={
                city.toLowerCase() === dist.toLowerCase()
                  ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                  : { background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }
              }
            >
              {dist}
            </button>
          ))}
        </div>
      </div>

      {/* Weather Hero Card */}
      <section
        className="rounded-3xl p-6 sm:p-8 text-white shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        style={{ background: 'linear-gradient(135deg, var(--bg-hero) 0%, var(--bg-hero-soft) 100%)' }}
      >
        <div className="lg:col-span-7 space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-teal-100">
            <MapPin className="w-3.5 h-3.5" />
            {city} · Local Weather
          </span>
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
            { icon: Compass, label: 'Air', val: weather.pressure }
          ].map(({ icon: Icon, label, val }) => (
            <div key={label} className="rounded-2xl p-4 bg-black/20 border border-white/15 text-center space-y-1.5">
              <Icon className="w-5 h-5 mx-auto text-amber-300" />
              <span className="text-[11px] font-bold block text-emerald-100">{label}</span>
              <span className="text-sm font-extrabold block">{val}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5-Day Horizontal Card Strip */}
      <section className="agri-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
            {t.weather_5day} ({city})
          </h2>
          <CloudSun className="w-5 h-5" style={{ color: 'var(--brand-primary)' }} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {weather.outlook.map((f, i) => (
            <div
              key={i}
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
                <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  {f.desc}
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
    </div>
  );
};
