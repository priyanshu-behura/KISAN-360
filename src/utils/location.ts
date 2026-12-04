export interface LocationDetails {
  village: string;
  block: string;
  district: string;
  state: string;
  display: string;
  source: 'gps' | 'manual' | 'demo';
  updatedAt: string;
}

export interface StateDistrictMap {
  [state: string]: {
    [district: string]: string[]; // blocks
  };
}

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
    Koraput: ['Koraput', 'Borigumma', 'Boipariguda', 'Dasmantpur', 'Jeypore', 'Kotpad', 'Kundra', 'Lamtaput', 'Laxmipur', 'Nandapur', 'Pottangi', 'Semiliguda']
  },
  'West Bengal': {
    'Purba Medinipur': ['Tamluk', 'Contai', 'Egra', 'Haldia', 'Panskura'],
    Hooghly: ['Chinsurah', 'Arambagh', 'Chandannagar', 'Singur', 'Tarakeswar'],
    Bardhaman: ['Burdwan Sadar', 'Kalna', 'Katwa', 'Memari']
  },
  Bihar: {
    Patna: ['Patna Sadar', 'Barh', 'Bikram', 'Danapur', 'Phulwari Sharif'],
    Nalanda: ['Bihar Sharif', 'Asthawan', 'Hilsa', 'Rajgir'],
    Gaya: ['Gaya Town', 'Bodh Gaya', 'Sherghati', 'Tekari']
  },
  'Uttar Pradesh': {
    Lucknow: ['Bakshi Ka Talab', 'Gosainganj', 'Malihabad', 'Mohanlalganj'],
    Varanasi: ['Arajiline', 'Chiraigaon', 'Cholapur', 'Kashi Vidyapeeth', 'Pindra'],
    Prayagraj: ['Chaka', 'Handia', 'Karchhana', 'Phulpur', 'Soraon']
  },
  Chhattisgarh: {
    Raipur: ['Abhanpur', 'Arang', 'Dharsiwa', 'Tilda'],
    Bilaspur: ['Bilha', 'Kota', 'Masturi', 'Takhatpur']
  },
  'Madhya Pradesh': {
    Bhopal: ['Berasia', 'Phanda'],
    Indore: ['Depalpur', 'Indore', 'Mhow', 'Sanwer']
  },
  Maharashtra: {
    Pune: ['Baramati', 'Haveli', 'Junnar', 'Khed', 'Shirur'],
    Nashik: ['Igatpuri', 'Niphad', 'Sinnar', 'Yeola']
  },
  Gujarat: {
    Rajkot: ['Gondal', 'Jasdan', 'Jetpur', 'Lodhika', 'Rajkot'],
    Anand: ['Anand', 'Borsad', 'Petlad', 'Umreth']
  },
  Punjab: {
    Ludhiana: ['Jagraon', 'Khanna', 'Ludhiana I', 'Payal', 'Samrala'],
    Amritsar: ['Ajnala', 'Baba Bakala', 'Majitha', 'Tarn Taran']
  }
};

export function formatReadableLocation(details: Pick<LocationDetails, 'village' | 'block' | 'district' | 'state'>): string {
  const parts = [details.village, details.block, details.district, details.state]
    .map((s) => s.trim())
    .filter(Boolean);
  // Deduplicate adjacent identical names (e.g. Bhadrak block & Bhadrak district)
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
  | { ok: false; code: GpsErrorCode };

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
      return { ok: false, code: 'geocode_failed' };
    }
    const data = await res.json();
    const addr = data?.address || {};

    const village =
      addr.village || addr.hamlet || addr.town || addr.suburb || addr.neighbourhood || addr.city || '';
    const block = addr.county || addr.state_subdistrict || addr.subdistrict || '';
    const district = (addr.state_district || addr.district || addr.city || '').replace(/\s+District$/i, '');
    const state = addr.state || '';

    const display = formatReadableLocation({ village, block, district, state });
    if (!display) {
      return { ok: false, code: 'geocode_failed' };
    }

    return {
      ok: true,
      location: {
        village,
        block,
        district: district || village || state,
        state,
        display,
        source: 'gps',
        updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    };
  } catch {
    return { ok: false, code: 'geocode_failed' };
  }
}
