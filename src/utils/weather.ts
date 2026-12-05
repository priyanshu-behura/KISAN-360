export interface HourlyForecastPoint {
  timeLabel: string;
  temp: number;
  rainMm: number;
  rainProb: number;
}

export interface DailyForecastPoint {
  dateIso: string;
  day: string;
  tempMax: number;
  tempMin: number;
  range: string;
  rainMm: number;
  rainProb: number;
  desc: string;
  rain: boolean;
}

export interface WeatherDataResult {
  locationName: string;
  lat: number;
  lon: number;
  temp: number;
  humidity: number;
  wind: string;
  windKmh: number;
  rainNowMm: number;
  condition: string;
  advisory: string;
  warningNote: string | null;
  hourly: HourlyForecastPoint[];
  outlook: DailyForecastPoint[];
  fetchedAt: string;
  source: 'live_open_meteo' | 'cached_offline';
  isApproximate: boolean;
  isStale?: boolean;
}

export interface WeatherUserScope {
  uid?: string;
  phone?: string;
  email?: string;
  name?: string;
  isDemo?: boolean;
  demoPersonaId?: string;
}

const WEATHER_CACHE_PREFIX = 'kisan_weather_cache_v2_';
const LEGACY_WEATHER_CACHE_PREFIX = 'kisan_weather_cache_v1_';

/** Demo and real farmers never share a weather cache namespace. */
export function getWeatherScopeId(user: WeatherUserScope | null): string {
  if (!user) return 'guest';
  if (user.isDemo) {
    const persona = (user.demoPersonaId || user.name || 'demo').replace(/[^a-zA-Z0-9]/g, '_');
    return `demo_${persona}`;
  }
  const id = (user.uid || user.phone || user.email || user.name || 'farmer').replace(/[^a-zA-Z0-9]/g, '_');
  return `real_${id}`;
}

function wmoCodeToLabel(code: number): string {
  if (code === 0) return 'Clear Sky';
  if (code <= 3) return 'Partly Cloudy';
  if (code <= 48) return 'Fog / Mist';
  if (code <= 57) return 'Light Drizzle';
  if (code <= 65) return 'Rain Showers';
  if (code <= 67) return 'Freezing Rain';
  if (code <= 77) return 'Snow / Hail';
  if (code <= 82) return 'Heavy Rain Showers';
  if (code <= 99) return 'Thunderstorm Risk';
  return 'Partly Cloudy';
}

function buildAgriAdvisory(temp: number, humidity: number, windKmh: number, nextRainMm: number, nextRainProb: number): {
  advisory: string;
  warningNote: string | null;
} {
  let warningNote: string | null = null;
  if (nextRainMm >= 25 && nextRainProb >= 60) {
    warningNote = `Heavy forecast rainfall (~${nextRainMm.toFixed(1)} mm, ${nextRainProb}% probability). Open field drains & check official IMD district alerts at mausam.imd.gov.in.`;
  } else if (temp >= 40) {
    warningNote = `High daytime heat (${temp}°C). Irrigate early morning/late evening and monitor official IMD heat advisories.`;
  } else if (windKmh >= 25) {
    warningNote = `Strong winds (${Math.round(windKmh)} km/h). Avoid chemical spraying until wind drops.`;
  }

  let advisory = 'Conditions look moderate for routine morning field checks.';
  if (nextRainMm >= 5 && nextRainProb >= 50) {
    advisory = `Forecast rain (~${nextRainMm.toFixed(1)} mm, ${nextRainProb}% chance). Hold irrigation pumps and avoid foliar spray before rain.`;
  } else if (humidity >= 80) {
    advisory = 'High air humidity increases fungal spot risk — inspect lower paddy leaves early in the morning.';
  } else if (windKmh <= 15 && nextRainProb < 35) {
    advisory = 'Calm wind & low rain chance — good window for morning irrigation or safe spraying.';
  }

  return { advisory, warningNote };
}

function cacheKey(place: string, scopeId: string, prefix: string, lat?: number, lon?: number): string {
  if (typeof lat === 'number' && typeof lon === 'number') {
    return `${prefix}${scopeId}_${lat.toFixed(4)}_${lon.toFixed(4)}`;
  }
  return `${prefix}${scopeId}_${place.trim().toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
}

/**
 * Load weather cached for this exact farmer + farm location.
 * When no scope is supplied (legacy callers such as voice hints), only the
 * old pre-scope cache is read so one farmer's cache can never leak to another.
 */
export function loadCachedWeather(
  place: string,
  lat?: number,
  lon?: number,
  scopeId?: string
): WeatherDataResult | null {
  try {
    const key = scopeId
      ? cacheKey(place, scopeId, WEATHER_CACHE_PREFIX, lat, lon)
      : cacheKey(place, '', LEGACY_WEATHER_CACHE_PREFIX, lat, lon);
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WeatherDataResult;
    const fetchedMs = new Date(parsed.fetchedAt).getTime();
    const isStale = Number.isFinite(fetchedMs) ? Date.now() - fetchedMs > 3 * 60 * 60 * 1000 : true;
    return { ...parsed, source: 'cached_offline', isStale };
  } catch {
    return null;
  }
}

function saveCachedWeather(result: WeatherDataResult, place: string, scopeId: string): void {
  try {
    const json = JSON.stringify(result);
    localStorage.setItem(
      cacheKey(place, scopeId, WEATHER_CACHE_PREFIX, result.lat, result.lon),
      json
    );
  } catch {
    // ignore storage errors
  }
}

export async function geocodeIndianPlace(placeName: string): Promise<{
  name: string;
  lat: number;
  lon: number;
  isApproximate: boolean;
} | null> {
  const cleaned = placeName.trim();
  if (!cleaned) return null;

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleaned)}&count=6&language=en&format=json`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const results: Array<{
      name: string;
      latitude: number;
      longitude: number;
      country_code?: string;
      admin1?: string;
    }> = data?.results || [];
    const indianMatch = results.find((r) => r.country_code === 'IN') || results[0];
    if (!indianMatch) return null;
    return {
      name: indianMatch.admin1 ? `${indianMatch.name}, ${indianMatch.admin1}` : indianMatch.name,
      lat: Number(indianMatch.latitude.toFixed(4)),
      lon: Number(indianMatch.longitude.toFixed(4)),
      isApproximate: false
    };
  } catch {
    return null;
  }
}

function finiteNumber(value: unknown): number | null {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : null;
}

export async function fetchOpenMeteoWeather(params: {
  placeName: string;
  lat?: number;
  lon?: number;
  isApproximate?: boolean;
  scopeId: string;
}): Promise<WeatherDataResult | null> {
  const { placeName, scopeId } = params;
  let lat = params.lat;
  let lon = params.lon;
  let resolvedName = placeName;
  let isApproximate = Boolean(params.isApproximate);

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return loadCachedWeather(placeName, lat, lon, scopeId);
  }

  if (typeof lat !== 'number' || typeof lon !== 'number') {
    const geo = await geocodeIndianPlace(placeName);
    if (!geo) {
      return loadCachedWeather(placeName, lat, lon, scopeId);
    }
    lat = geo.lat;
    lon = geo.lon;
    resolvedName = geo.name;
    isApproximate = geo.isApproximate;
  }

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,rain,wind_speed_10m,weather_code` +
      `&hourly=temperature_2m,precipitation_probability,rain` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,rain_sum,precipitation_probability_max` +
      `&timezone=Asia%2FKolkata&forecast_days=7`;

    const res = await fetch(url);
    if (!res.ok) {
      return loadCachedWeather(placeName, lat, lon, scopeId);
    }
    const data = await res.json();
    const current = data?.current || {};
    const hourlyRaw = data?.hourly || {};
    const dailyRaw = data?.daily || {};

    const tempRaw = finiteNumber(current.temperature_2m);
    const humidityRaw = finiteNumber(current.relative_humidity_2m);
    const windRaw = finiteNumber(current.wind_speed_10m);
    const rainRaw = finiteNumber(current.rain);
    const codeRaw = finiteNumber(current.weather_code);

    // Never fill missing live readings with invented values.
    if (tempRaw === null || humidityRaw === null || windRaw === null || rainRaw === null || codeRaw === null) {
      return loadCachedWeather(placeName, lat, lon, scopeId);
    }

    const temp = Math.round(tempRaw);
    const humidity = Math.round(humidityRaw);
    const windKmh = Math.round(windRaw);
    const rainNowMm = Number(rainRaw.toFixed(1));
    const condition = wmoCodeToLabel(codeRaw);

    const nowHourIdx = Math.max(
      0,
      (hourlyRaw.time || []).findIndex((t: string) => new Date(t).getTime() >= Date.now() - 3600000)
    );
    const hourly: HourlyForecastPoint[] = [];
    for (let i = nowHourIdx; i < Math.min((hourlyRaw.time || []).length, nowHourIdx + 8); i++) {
      const dt = new Date(hourlyRaw.time[i]);
      const pointTemp = finiteNumber(hourlyRaw.temperature_2m?.[i]);
      if (pointTemp === null) continue;
      hourly.push({
        timeLabel: dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        temp: Math.round(pointTemp),
        rainMm: Number((finiteNumber(hourlyRaw.rain?.[i]) ?? 0).toFixed(1)),
        rainProb: Math.round(finiteNumber(hourlyRaw.precipitation_probability?.[i]) ?? 0)
      });
    }

    const outlook: DailyForecastPoint[] = [];
    const daysCount = Math.min(7, (dailyRaw.time || []).length);
    for (let i = 0; i < daysCount; i++) {
      const dateStr: string = dailyRaw.time[i];
      const tMaxRaw = finiteNumber(dailyRaw.temperature_2m_max?.[i]);
      const tMinRaw = finiteNumber(dailyRaw.temperature_2m_min?.[i]);
      const dayCode = finiteNumber(dailyRaw.weather_code?.[i]);
      if (tMaxRaw === null || tMinRaw === null || dayCode === null) continue;

      const dt = new Date(`${dateStr}T00:00:00`);
      const dayLabel =
        i === 0
          ? 'Today'
          : i === 1
            ? 'Tomorrow'
            : dt.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
      const tMax = Math.round(tMaxRaw);
      const tMin = Math.round(tMinRaw);
      const rainMm = Number((finiteNumber(dailyRaw.rain_sum?.[i]) ?? 0).toFixed(1));
      const rainProb = Math.round(finiteNumber(dailyRaw.precipitation_probability_max?.[i]) ?? 0);
      const desc = wmoCodeToLabel(dayCode);

      outlook.push({
        dateIso: dateStr,
        day: dayLabel,
        tempMax: tMax,
        tempMin: tMin,
        range: `${tMax}°C / ${tMin}°C`,
        rainMm,
        rainProb,
        desc,
        rain: rainMm >= 1 || rainProb >= 50
      });
    }

    const nextDayRainMm = outlook[0]?.rainMm ?? rainNowMm;
    const nextDayRainProb = outlook[0]?.rainProb ?? 0;
    const { advisory, warningNote } = buildAgriAdvisory(temp, humidity, windKmh, nextDayRainMm, nextDayRainProb);

    const result: WeatherDataResult = {
      locationName: resolvedName,
      lat,
      lon,
      temp,
      humidity,
      wind: `${windKmh} km/h`,
      windKmh,
      rainNowMm,
      condition,
      advisory,
      warningNote,
      hourly,
      outlook,
      fetchedAt: new Date().toISOString(),
      source: 'live_open_meteo',
      isApproximate
    };

    saveCachedWeather(result, placeName, scopeId);
    return result;
  } catch {
    return loadCachedWeather(placeName, lat, lon, scopeId);
  }
}
