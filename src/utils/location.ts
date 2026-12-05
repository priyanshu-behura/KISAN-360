export interface LocationDetails {
  village: string;
  gramPanchayat?: string;
  block: string;
  district: string;
  state: string;
  display: string;
  source: 'gps' | 'manual' | 'demo';
  updatedAt: string;
  lat?: number;
  lon?: number;
  isApproximate?: boolean;
  lgdNote?: string;
}

export interface StateDistrictMap {
  [state: string]: {
    [district: string]: string[]; // blocks
  };
}

// Verified Gram Panchayats for priority Odisha blocks (extensible LGD-compatible catalog)
export const BLOCK_GRAM_PANCHAYATS: Record<string, string[]> = {
  Tihidi: ['Tihidi', 'Paliabindha', 'Saya', 'Bodak', 'Kothara', 'Bhatapada', 'Guamal'],
  Bhadrak: ['Arnapa', 'Geltua', 'Kaupur', 'Rahanja', 'Sabarpur'],
  Basudevpur: ['Basudevpur', 'Adhuan', 'Betada', 'Eram', 'Nuagaon'],
  Dhamnagar: ['Dhamnagar', 'Asurali', 'Dhusuri', 'Kothar', 'Sohada'],
  Chandabali: ['Chandabali', 'Aradi', 'Bansada', 'Motto', 'Olaga'],
  'Cuttack Sadar': ['Bentakar', 'Gatiroutpatna', 'Kandarpur', 'Kishannagar', 'Urali'],
  Salipur: ['Salipur', 'Chhanipur', 'Mirzapur', 'Nischinta', 'Raisunguda'],
  'Puri Sadar': ['Baliguali', 'Chandanpur', 'Gopinathpur', 'Malatipatpur', 'Samangara'],
  Nimapada: ['Nimapada', 'Balanga', 'Bhubanpur', 'Chhanijanga', 'Gop'],
  Pipili: ['Pipili', 'Dandamukundapur', 'Kausalyapur', 'Mangalpur', 'Teisipur'],
  Balasore: ['Srikona', 'Kasafal', 'Olandasahi', 'Rasulpur'],
  Khordha: ['Khordha', 'Jatni', 'Kaipadar', 'Tangiapada'],
  Bhubaneswar: ['Andharua', 'Chandaka', 'Dhauli', 'Kalarahanga', 'Patia']
};

export const LOCATION_CATALOG: StateDistrictMap = {
  Odisha: {
    Bhadrak: ['Bhadrak', 'Basudevpur', 'Bhandaripokhari', 'Bonth', 'Chandabali', 'Dhamnagar', 'Tihidi'],
    Balasore: ['Balasore', 'Bahanaga', 'Baliapal', 'Basta', 'Bhograi', 'Jaleswar', 'Khaira', 'Nilagiri', 'Oupada', 'Remuna', 'Simulia', 'Soro'],
    Cuttack: ['Cuttack Sadar', 'Athagarh', 'Badamba', 'Banki', 'Baranga', 'Kantapada', 'Mahanga', 'Narasinghpur', 'Niali', 'Nischintakoili', 'Salipur', 'Tangi-Choudwar'],
    Puri: ['Puri Sadar', 'Astaranga', 'Brahmagiri', 'Delang', 'Gop', 'Kakatpur', 'Kanas', 'Krushnaprasad', 'Nimapada', 'Pipili', 'Satyabadi'],
    Kendrapara: ['Kendrapara', 'Aul', 'Derabish', 'Garadpur', 'Mahakalapada', 'Marshaghai', 'Pattamundai', 'Rajkanika', 'Rajnagar'],
    Khordha: ['Khordha', 'Balianta', 'Balipatna', 'Banpur', 'Begunia', 'Bhubaneswar', 'Bolagarh', 'Chilika', 'Jatni', 'Tangi'],
    Jagatsinghpur: ['Jagatsinghpur', 'Balikuda', 'Biridi', 'Erasama', 'Kujang', 'Naugaon', 'Raghunathpur', 'Tirtol'],
    Jajpur: ['Jajpur', 'Barchana', 'Bari', 'Binjharpur', 'Danagadi', 'Dasarathpur', 'Dharmasala', 'Korei', 'Rasulpur', 'Sukinda'],
    Ganjam: ['Chhatrapur', 'Aska', 'Beguniapada', 'Bellaguntha', 'Bhanjanagar', 'Buguda', 'Chikiti', 'Digapahandi', 'Ganjam', 'Hinjilicut', 'Kabisuryanagar', 'Khallikote', 'Polasara', 'Purushottampur', 'Rangeilunda', 'Sheragada'],
    Sambalpur: ['Dhankauda', 'Bamra', 'Jamankira', 'Jujomura', 'Kuchinda', 'Maneswar', 'Naktideul', 'Rairakhol', 'Rengali'],
    Mayurbhanj: ['Baripada', 'Badasahi', 'Bangriposi', 'Betnoti', 'Karanjia', 'Khunta', 'Moroda', 'Rairangpur', 'Suliapada', 'Udala'],
    Koraput: ['Koraput', 'Borigumma', 'Boipariguda', 'Dasmantpur', 'Jeypore', 'Kotpad', 'Kundra', 'Lamtaput', 'Laxmipur', 'Nandapur', 'Pottangi', 'Semiliguda'],
    Bargarh: ['Bargarh', 'Attabira', 'Barpali', 'Bhatli', 'Padampur', 'Sohela'],
    Kalahandi: ['Bhawanipatna', 'Dharamgarh', 'Junagarh', 'Kesinga', 'Lanjigarh']
  },
  'Andhra Pradesh': {
    Guntur: ['Guntur East', 'Mangalagiri', 'Ponnur', 'Tenali'],
    'East Godavari': ['Kakinada', 'Rajahmundry', 'Amalapuram', 'Mandapeta'],
    Krishna: ['Vijayawada', 'Gudivada', 'Machilipatnam', 'Nuzvid']
  },
  Assam: {
    Kamrup: ['Guwahati', 'Hajo', 'Rangia', 'Boko'],
    Nagaon: ['Nagaon', 'Hojai', 'Kaliabor', 'Raha']
  },
  Bihar: {
    Patna: ['Patna Sadar', 'Barh', 'Bikram', 'Danapur', 'Phulwari Sharif'],
    Nalanda: ['Bihar Sharif', 'Asthawan', 'Hilsa', 'Rajgir'],
    Gaya: ['Gaya Town', 'Bodh Gaya', 'Sherghati', 'Tekari'],
    Muzaffarpur: ['Mushahari', 'Kanti', 'Motipur', 'Sakra']
  },
  Chhattisgarh: {
    Raipur: ['Abhanpur', 'Arang', 'Dharsiwa', 'Tilda'],
    Bilaspur: ['Bilha', 'Kota', 'Masturi', 'Takhatpur'],
    Durg: ['Durg', 'Dhamdha', 'Patan']
  },
  Gujarat: {
    Rajkot: ['Gondal', 'Jasdan', 'Jetpur', 'Lodhika', 'Rajkot'],
    Anand: ['Anand', 'Borsad', 'Petlad', 'Umreth'],
    Surat: ['Bardoli', 'Choryasi', 'Kamrej', 'Olpad']
  },
  Haryana: {
    Karnal: ['Karnal', 'Assandh', 'Gharaunda', 'Nilokheri'],
    Hisar: ['Hisar', 'Adampur', 'Hansi', 'Narnaund']
  },
  Jharkhand: {
    Ranchi: ['Kanke', 'Namkum', 'Ormanjhi', 'Ratu'],
    'Purbi Singhbhum': ['Ghatshila', 'Golmuri', 'Potka']
  },
  Karnataka: {
    Mandya: ['Mandya', 'Maddur', 'Malavalli', 'Pandavapura'],
    Belagavi: ['Belagavi', 'Athani', 'Gokak', 'Saundatti']
  },
  Kerala: {
    Palakkad: ['Palakkad', 'Alathur', 'Chittur', 'Ottapalam'],
    Thrissur: ['Thrissur', 'Chalakudy', 'Kodungallur']
  },
  'Madhya Pradesh': {
    Bhopal: ['Berasia', 'Phanda'],
    Indore: ['Depalpur', 'Indore', 'Mhow', 'Sanwer'],
    Sehore: ['Sehore', 'Ashta', 'Ichhawar', 'Nasrullaganj']
  },
  Maharashtra: {
    Pune: ['Baramati', 'Haveli', 'Junnar', 'Khed', 'Shirur'],
    Nashik: ['Igatpuri', 'Niphad', 'Sinnar', 'Yeola'],
    Nagpur: ['Hingna', 'Kamptee', 'Katol', 'Umred']
  },
  Punjab: {
    Ludhiana: ['Jagraon', 'Khanna', 'Ludhiana I', 'Payal', 'Samrala'],
    Amritsar: ['Ajnala', 'Baba Bakala', 'Majitha', 'Tarn Taran'],
    Patiala: ['Patiala', 'Nabha', 'Rajpura', 'Samana']
  },
  Rajasthan: {
    Jaipur: ['Amber', 'Bassi', 'Chomu', 'Sanganer'],
    Kota: ['Itawa', 'Ladpura', 'Sangod', 'Sultanpur']
  },
  'Tamil Nadu': {
    Thanjavur: ['Thanjavur', 'Kumbakonam', 'Orathanadu', 'Pattukkottai'],
    Coimbatore: ['Pollachi', 'Mettupalayam', 'Sulur']
  },
  Telangana: {
    Nalgonda: ['Nalgonda', 'Miryalaguda', 'Suryapet', 'Devarakonda'],
    Warangal: ['Hanamkonda', 'Narsampet', 'Parkal']
  },
  'Uttar Pradesh': {
    Lucknow: ['Bakshi Ka Talab', 'Gosainganj', 'Malihabad', 'Mohanlalganj'],
    Varanasi: ['Arajiline', 'Chiraigaon', 'Cholapur', 'Kashi Vidyapeeth', 'Pindra'],
    Prayagraj: ['Chaka', 'Handia', 'Karchhana', 'Phulpur', 'Soraon'],
    Gorakhpur: ['Bansgaon', 'Campierganj', 'Chauri Chaura', 'Sahjanwa']
  },
  'West Bengal': {
    'Purba Medinipur': ['Tamluk', 'Contai', 'Egra', 'Haldia', 'Panskura'],
    Hooghly: ['Chinsurah', 'Arambagh', 'Chandannagar', 'Singur', 'Tarakeswar'],
    Bardhaman: ['Burdwan Sadar', 'Kalna', 'Katwa', 'Memari']
  }
};

// Approximate state-level fallback coordinates when village/district geocoding is offline
export const STATE_CENTER_FALLBACKS: Record<string, { lat: number; lon: number }> = {
  Odisha: { lat: 20.9517, lon: 85.0985 },
  'Andhra Pradesh': { lat: 15.9129, lon: 79.74 },
  Assam: { lat: 26.2006, lon: 92.9376 },
  Bihar: { lat: 25.0961, lon: 85.3131 },
  Chhattisgarh: { lat: 21.2787, lon: 81.8661 },
  Gujarat: { lat: 22.2587, lon: 71.1924 },
  Haryana: { lat: 29.0588, lon: 76.0856 },
  Jharkhand: { lat: 23.6102, lon: 85.2799 },
  Karnataka: { lat: 15.3173, lon: 75.7139 },
  Kerala: { lat: 10.8505, lon: 76.2711 },
  'Madhya Pradesh': { lat: 22.9734, lon: 78.6569 },
  Maharashtra: { lat: 19.7515, lon: 75.7139 },
  Punjab: { lat: 31.1471, lon: 75.3412 },
  Rajasthan: { lat: 27.0238, lon: 74.2179 },
  'Tamil Nadu': { lat: 11.1271, lon: 78.6569 },
  Telangana: { lat: 18.1124, lon: 79.0193 },
  'Uttar Pradesh': { lat: 26.8467, lon: 80.9462 },
  'West Bengal': { lat: 22.9868, lon: 87.855 }
};

export const DISTRICT_COORDINATE_HINTS: Record<string, { lat: number; lon: number }> = {
  bhadrak: { lat: 21.0574, lon: 86.4963 },
  balasore: { lat: 21.4934, lon: 86.9135 },
  cuttack: { lat: 20.4625, lon: 85.883 },
  puri: { lat: 19.8135, lon: 85.8312 },
  kendrapara: { lat: 20.5012, lon: 86.4167 },
  khordha: { lat: 20.1863, lon: 85.6223 },
  sambalpur: { lat: 21.4669, lon: 83.9812 },
  koraput: { lat: 18.8135, lon: 82.7123 },
  ganjam: { lat: 19.387, lon: 85.051 },
  mayurbhanj: { lat: 21.9319, lon: 86.7466 },
  patna: { lat: 25.5941, lon: 85.1376 },
  lucknow: { lat: 26.8467, lon: 80.9462 },
  pune: { lat: 18.5204, lon: 73.8567 },
  ludhiana: { lat: 30.901, lon: 75.8573 }
};

export function formatReadableLocation(
  details: Pick<LocationDetails, 'village' | 'gramPanchayat' | 'block' | 'district' | 'state'>
): string {
  const parts = [
    details.village,
    details.gramPanchayat ? `${details.gramPanchayat} GP` : '',
    details.block,
    details.district,
    details.state
  ]
    .map((s) => (s || '').trim())
    .filter(Boolean);

  const unique: string[] = [];
  for (const part of parts) {
    if (!unique.some((u) => u.toLowerCase() === part.toLowerCase())) {
      unique.push(part);
    }
  }
  return unique.join(', ');
}

function getStorageKey(phoneOrId: string): string {
  const clean = (phoneOrId || 'default').replace(/[^a-zA-Z0-9]/g, '_');
  return `kisan_saved_location_${clean}`;
}

export function loadSavedLocation(phoneOrId: string): LocationDetails | null {
  try {
    const raw = localStorage.getItem(getStorageKey(phoneOrId));
    return raw ? (JSON.parse(raw) as LocationDetails) : null;
  } catch {
    return null;
  }
}

export function saveUserLocation(phoneOrId: string, details: LocationDetails): void {
  try {
    localStorage.setItem(getStorageKey(phoneOrId), JSON.stringify(details));
  } catch {
    // ignore storage quota errors
  }
}

export type GpsErrorCode = 'unsupported' | 'permission_denied' | 'position_unavailable' | 'timeout' | 'geocode_failed';

export type GpsResult =
  | { ok: true; location: LocationDetails }
  | { ok: false; code: GpsErrorCode; coords?: { lat: number; lon: number } };

export async function detectLocationViaGPS(): Promise<GpsResult> {
  if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
    return { ok: false, code: 'unsupported' };
  }

  let coords: GeolocationCoordinates;
  try {
    coords = await new Promise<GeolocationCoordinates>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve(pos.coords),
        (err) => reject(err),
        { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 }
      );
    });
  } catch (err: any) {
    const code = err?.code;
    if (code === 1) return { ok: false, code: 'permission_denied' };
    if (code === 3) return { ok: false, code: 'timeout' };
    return { ok: false, code: 'position_unavailable' };
  }

  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      coords.latitude
    )}&lon=${encodeURIComponent(coords.longitude)}&zoom=14&addressdetails=1`;
    const res = await fetch(url, {
      headers: {
        Accept: 'application/json'
      }
    });
    if (!res.ok) {
      return { ok: false, code: 'geocode_failed', coords: { lat: coords.latitude, lon: coords.longitude } };
    }
    const data = await res.json();
    const addr = data?.address || {};

    const village =
      addr.village || addr.hamlet || addr.town || addr.suburb || addr.neighbourhood || '';
    const gramPanchayat = addr.municipality || addr.suburb || '';
    const block = addr.county || addr.state_subdistrict || addr.subdistrict || '';
    const district = (addr.state_district || addr.district || addr.city || '').replace(/\s+District$/i, '');
    const state = addr.state || '';

    const display = formatReadableLocation({ village, gramPanchayat, block, district, state });
    if (!display) {
      return { ok: false, code: 'geocode_failed', coords: { lat: coords.latitude, lon: coords.longitude } };
    }

    return {
      ok: true,
      location: {
        village,
        gramPanchayat,
        block,
        district: district || village || state,
        state,
        display,
        source: 'gps',
        updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        lat: Number(coords.latitude.toFixed(4)),
        lon: Number(coords.longitude.toFixed(4)),
        isApproximate: !village
      }
    };
  } catch {
    return { ok: false, code: 'geocode_failed', coords: { lat: coords.latitude, lon: coords.longitude } };
  }
}

/**
 * Resolve real coordinates for a manually selected village/block/district.
 * Returns null when the place cannot be verified, so callers can ask the
 * farmer to use GPS or pick a verified location instead of inventing a point.
 */
export async function resolveCoordinatesForManualLocation(input: {
  village?: string;
  gramPanchayat?: string;
  block?: string;
  district: string;
  state: string;
}): Promise<{ lat: number; lon: number; isApproximate: boolean } | null> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return null;
  }

  const stateLower = input.state.trim().toLowerCase();
  const districtLower = input.district.trim().toLowerCase();
  const queries: Array<{ name: string; isApproximate: boolean }> = [
    input.village?.trim() ? { name: input.village.trim(), isApproximate: false } : null,
    input.block?.trim() ? { name: input.block.trim(), isApproximate: true } : null,
    input.district?.trim() ? { name: input.district.trim(), isApproximate: true } : null
  ].filter((q): q is { name: string; isApproximate: boolean } => Boolean(q));

  for (const query of queries) {
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          query.name
        )}&count=10&language=en&format=json`
      );
      if (!res.ok) continue;
      const data = await res.json();
      const results: Array<{
        latitude: number;
        longitude: number;
        country_code?: string;
        admin1?: string;
        admin2?: string;
      }> = data?.results || [];

      const indianResults = results.filter((r) => r.country_code === 'IN');
      if (indianResults.length === 0) continue;

      const stateMatch = (r: (typeof indianResults)[number]) =>
        !stateLower ||
        (r.admin1 || '').toLowerCase().includes(stateLower) ||
        stateLower.includes((r.admin1 || '').toLowerCase());

      const districtMatch = (r: (typeof indianResults)[number]) =>
        !districtLower ||
        (r.admin2 || '').toLowerCase().includes(districtLower) ||
        districtLower.includes((r.admin2 || '').toLowerCase());

      const match =
        indianResults.find((r) => stateMatch(r) && districtMatch(r)) ||
        indianResults.find((r) => stateMatch(r)) ||
        indianResults[0];

      if (match) {
        return {
          lat: Number(match.latitude.toFixed(4)),
          lon: Number(match.longitude.toFixed(4)),
          isApproximate: query.isApproximate
        };
      }
    } catch {
      // Try the next, larger administrative unit.
    }
  }

  return null;
}
