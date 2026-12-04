import React, { useState } from 'react';
import { CloudSun, Sun, CloudRain, Wind, Droplet, Compass, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations, type Language } from '../i18n/translations';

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
    condition: 'Scattered Clouds',
    advisory: 'Moderate humidity; good window for morning foliar spray before tomorrow rain.',
    outlook: [
      { day: 'Today', range: '31°C / 23°C', desc: 'Scattered Clouds', rain: false },
      { day: 'Tomorrow', range: '29°C / 22°C', desc: 'Light Rain (8mm)', rain: true },
      { day: 'Friday', range: '32°C / 24°C', desc: 'Clear & Sunny', rain: false },
      { day: 'Saturday', range: '33°C / 25°C', desc: 'Hot & Humid', rain: false },
      { day: 'Sunday', range: '30°C / 23°C', desc: 'Thunderstorms', rain: true }
    ]
  },
  cuttack: {
    temp: 33,
    humidity: 68,
    wind: '11 km/h',
    pressure: '1010 hPa',
    condition: 'Partly Cloudy & Warm',
    advisory: 'Warm Mahanadi delta conditions; run irrigation early morning to cut evaporation.',
    outlook: [
      { day: 'Today', range: '33°C / 24°C', desc: 'Partly Cloudy', rain: false },
      { day: 'Tomorrow', range: '31°C / 23°C', desc: 'Evening Showers (6mm)', rain: true },
      { day: 'Friday', range: '34°C / 25°C', desc: 'Humid & Sunny', rain: false },
      { day: 'Saturday', range: '34°C / 25°C', desc: 'Warm Breeze', rain: false },
      { day: 'Sunday', range: '31°C / 23°C', desc: 'Passing Rain', rain: true }
    ]
  },
  puri: {
    temp: 29,
    humidity: 81,
    wind: '21 km/h',
    pressure: '1009 hPa',
    condition: 'Coastal Breeze & Humid',
    advisory: 'High coastal humidity (81%) increases fungal risk; avoid spraying during strong gusts.',
    outlook: [
      { day: 'Today', range: '29°C / 25°C', desc: 'Coastal Clouds', rain: false },
      { day: 'Tomorrow', range: '28°C / 24°C', desc: 'Coastal Rain (12mm)', rain: true },
      { day: 'Friday', range: '30°C / 25°C', desc: 'Breezy & Clear', rain: false },
      { day: 'Saturday', range: '31°C / 26°C', desc: 'Humid Coastal Sun', rain: false },
      { day: 'Sunday', range: '29°C / 24°C', desc: 'Moderate Showers', rain: true }
    ]
  },
  sambalpur: {
    temp: 35,
    humidity: 54,
    wind: '9 km/h',
    pressure: '1013 hPa',
    condition: 'Dry & Sunny',
    advisory: 'Lower humidity and higher daytime heat; ensure soil moisture stays above 35%.',
    outlook: [
      { day: 'Today', range: '35°C / 24°C', desc: 'Clear Sky', rain: false },
      { day: 'Tomorrow', range: '36°C / 25°C', desc: 'Sunny & Dry', rain: false },
      { day: 'Friday', range: '35°C / 24°C', desc: 'Light Clouds', rain: false },
      { day: 'Saturday', range: '34°C / 24°C', desc: 'Scattered Clouds', rain: false },
      { day: 'Sunday', range: '32°C / 23°C', desc: 'Isolated Showers', rain: true }
    ]
  },
  balasore: {
    temp: 30,
    humidity: 78,
    wind: '16 km/h',
    pressure: '1010 hPa',
    condition: 'Humid Coastal Breeze',
    advisory: 'High moisture (78% RH) increases paddy blast pressure; scout leaves early morning.',
    outlook: [
      { day: 'Today', range: '30°C / 23°C', desc: 'Cloudy & Humid', rain: false },
      { day: 'Tomorrow', range: '28°C / 22°C', desc: 'Moderate Rain (14mm)', rain: true },
      { day: 'Friday', range: '30°C / 23°C', desc: 'Partly Cloudy', rain: false },
      { day: 'Saturday', range: '31°C / 24°C', desc: 'Warm & Humid', rain: false },
      { day: 'Sunday', range: '29°C / 23°C', desc: 'Coastal Showers', rain: true }
    ]
  },
  kendrapara: {
    temp: 31,
    humidity: 79,
    wind: '18 km/h',
    pressure: '1009 hPa',
    condition: 'Delta Cloud Cover',
    advisory: 'Check lowland drainage channels before tomorrow coastal showers.',
    outlook: [
      { day: 'Today', range: '31°C / 24°C', desc: 'Humid Clouds', rain: false },
      { day: 'Tomorrow', range: '29°C / 23°C', desc: 'Rain Showers (11mm)', rain: true },
      { day: 'Friday', range: '31°C / 24°C', desc: 'Sunny Intervals', rain: false },
      { day: 'Saturday', range: '32°C / 25°C', desc: 'Warm & Humid', rain: false },
      { day: 'Sunday', range: '29°C / 23°C', desc: 'Thunderstorms', rain: true }
    ]
  }
};

function getDistrictWeather(cityName: string, fallbackTemp: number, fallbackHumidity: number): DistrictWeather {
  const key = cityName.trim().toLowerCase();
  if (DISTRICT_PROFILES[key]) return DISTRICT_PROFILES[key];

  // Deterministic variation for any other searched city/district
  const hash = [...key].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const temp = 27 + (hash % 9);
  const humidity = 55 + (hash % 26);
  return {
    temp: key === 'bhadrak' ? fallbackTemp : temp,
    humidity: key === 'bhadrak' ? fallbackHumidity : humidity,
    wind: `${10 + (hash % 12)} km/h`,
    pressure: `${1008 + (hash % 8)} hPa`,
    condition: humidity > 75 ? 'Humid & Overcast' : 'Partly Cloudy',
    advisory: `Localized forecast for ${cityName}: monitor soil moisture and schedule sprays during calm morning hours.`,
    outlook: [
      { day: 'Today', range: `${temp}°C / ${temp - 7}°C`, desc: humidity > 75 ? 'Overcast' : 'Partly Cloudy', rain: false },
      { day: 'Tomorrow', range: `${temp - 1}°C / ${temp - 8}°C`, desc: 'Light Rain Shower', rain: true },
      { day: 'Friday', range: `${temp + 1}°C / ${temp - 7}°C`, desc: 'Clear & Sunny', rain: false },
      { day: 'Saturday', range: `${temp + 2}°C / ${temp - 6}°C`, desc: 'Warm & Humid', rain: false },
      { day: 'Sunday', range: `${temp - 2}°C / ${temp - 8}°C`, desc: 'Scattered Showers', rain: true }
    ]
  };
}

export const WeatherForecast: React.FC = () => {
  const { sensors, user } = useApp();
  const lang: Language = user?.language || 'English';
  const t = useTranslations(lang);
  const [city, setCity] = useState(user?.district || 'Bhadrak');
  const [searchVal, setSearchVal] = useState('');

  const weather = getDistrictWeather(city, sensors.temperature, sensors.humidity);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) setCity(searchVal.trim());
  };

  const cardStyle = { borderColor: 'var(--border-subtle)', background: 'var(--bg-elevated)' };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t.weather_title}</h2>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{t.weather_subtitle}</p>
        </div>
        <form onSubmit={handleSearch} className="relative flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-2.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder={t.weather_search}
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full sm:w-64 border rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-emerald-500/50"
              style={{ background: 'var(--input-bg)', color: 'var(--text-primary)', borderColor: 'var(--border-subtle)' }}
            />
          </div>
          <button type="submit" className="bg-emerald-500 hover:bg-emerald-600 px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer">
            {t.weather_search_btn}
          </button>
        </form>
      </div>

      {/* Quick Odisha District Switcher Chips */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Odisha Districts:</span>
        {['Bhadrak', 'Balasore', 'Cuttack', 'Puri', 'Kendrapara', 'Sambalpur'].map((dist) => (
          <button
            key={dist}
            onClick={() => setCity(dist)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              city.toLowerCase() === dist.toLowerCase()
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {dist}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border rounded-3xl relative overflow-hidden flex flex-col justify-between" style={cardStyle}>
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>{city}</h3>
                <span className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: 'var(--text-muted)' }}>
                  District Microclimate Profile
                </span>
              </div>
              <CloudSun className="w-10 h-10 text-emerald-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>{weather.temp}°C</span>
              <span className="text-xs font-bold uppercase text-emerald-400">{weather.condition}</span>
            </div>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{weather.advisory}</p>
          </div>
          <div className="grid grid-cols-3 gap-2.5 border-t pt-6 mt-6" style={{ borderColor: 'var(--border-subtle)' }}>
            {[
              { icon: Wind, label: 'Wind', val: weather.wind, color: 'var(--text-muted)' },
              { icon: Droplet, label: 'Humidity', val: `${weather.humidity}%`, color: '#38bdf8' },
              { icon: Compass, label: 'Pressure', val: weather.pressure, color: '#34d399' }
            ].map(({ icon: Icon, label, val, color }) => (
              <div key={label} className="rounded-xl p-3 text-center space-y-1" style={{ background: 'var(--bg-surface)' }}>
                <Icon className="w-4 h-4 mx-auto" style={{ color }} />
                <span className="text-[9px] uppercase font-bold block" style={{ color: 'var(--text-muted)' }}>{label}</span>
                <span className="text-xs font-bold block" style={{ color: 'var(--text-primary)' }}>{val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 border rounded-3xl md:col-span-2 space-y-4" style={cardStyle}>
          <span className="text-[10px] font-bold tracking-widest uppercase block" style={{ color: 'var(--text-muted)' }}>
            {t.weather_5day} ({city})
          </span>
          <div className="divide-y divide-slate-800/40">
            {weather.outlook.map((f, i) => (
              <div key={i} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                <span className="text-xs font-bold w-24" style={{ color: 'var(--text-primary)' }}>{f.day}</span>
                <div className="flex items-center gap-3">
                  {f.rain ? <CloudRain className="w-5 h-5 text-sky-400" /> : <Sun className="w-5 h-5 text-amber-400" />}
                  <span className="text-xs w-36" style={{ color: 'var(--text-secondary)' }}>{f.desc}</span>
                </div>
                <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{f.range}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
