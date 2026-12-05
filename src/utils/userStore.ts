import type {
  AppNotification,
  DiseaseRecord,
  FarmPlot,
  OutcomeEntry,
  SensorData,
  UserProfile
} from '../context/AppContext';

export interface WaterSourceEntry {
  id: 'borewell' | 'pond' | 'canal' | 'rainwater' | 'other';
  label: string;
  selected: boolean;
  availableLiters: number;
}

export interface SavedWaterPlan {
  id: string;
  createdAt: string;
  crop: string;
  farmSizeAcres: number;
  irrigationMethod: 'flood' | 'sprinkler' | 'drip';
  locationLabel: string;
  sources: WaterSourceEntry[];
  totalSourceWaterLiters: number;
  expectedRainMm: number;
  effectiveRainLiters: number;
  weeklyCropDemandLiters: number;
  netIrrigationNeededLiters: number;
  surplusOrShortageLiters: number;
  waterSavedLiters: number;
  electricitySavedKwh: number;
  dailySchedule: Array<{ day: string; water: number; demand: number; rainContrib: number }>;
  syncStatus: 'synced' | 'pending_offline';
}

export interface CommunityAlertReport {
  id: string;
  farmOwner: string;
  crop: string;
  disease: string;
  distance: string;
  district: string;
  severity: 'high' | 'medium' | 'low';
  lat: number;
  lng: number;
  verificationStatus: string;
  createdAt: string;
  syncStatus?: 'synced' | 'pending_offline';
}

export interface AlertDeliveryPreferences {
  inApp: boolean;
  offlineCache: boolean;
  villageGroupShare: boolean;
  smsConsent: boolean;
  ivrConsent: boolean;
  updatedAt?: string;
}

export interface PendingSyncItem {
  id: string;
  kind: 'profile' | 'location' | 'water_plan' | 'outcome' | 'community_alert' | 'alert_prefs';
  summary: string;
  createdAt: string;
}

export interface UserScopedData {
  farms: FarmPlot[];
  activeFarmId: string;
  outcomes: OutcomeEntry[];
  diseaseHistory: DiseaseRecord[];
  notifications: AppNotification[];
  sensors: SensorData;
  waterPlans: SavedWaterPlan[];
  communityReports: CommunityAlertReport[];
  alertPrefs: AlertDeliveryPreferences;
  waterSaved: number;
  electricitySaved: number;
  yieldImprovement: number;
  carbonReduction: number;
  pendingSync: PendingSyncItem[];
  lastSyncAt: string | null;
}

const USER_DATA_PREFIX = 'kisan_user_data_v1_';

export function getAccountStorageKey(user: Pick<UserProfile, 'uid' | 'phone' | 'email' | 'name'> | null, isDemo: boolean, personaId?: string): string {
  if (!user) return `${USER_DATA_PREFIX}guest`;
  if (isDemo) {
    const cleanPersona = (personaId || user.name || 'demo').replace(/[^a-zA-Z0-9]/g, '_');
    return `${USER_DATA_PREFIX}demo_${cleanPersona}`;
  }
  const id = (user.uid || user.phone || user.email || user.name || 'farmer').replace(/[^a-zA-Z0-9]/g, '_');
  return `${USER_DATA_PREFIX}real_${id}`;
}

/**
 * A real farmer starts with an empty workspace. No demo farm, no demo crop,
 * no demo notifications and no demo sensor readings are ever copied in.
 * The first real farm is created only by the onboarding flow.
 */
const EMPTY_REAL_SENSORS: SensorData = {
  moisture: 0,
  temperature: 0,
  humidity: 0,
  nitrogen: 0,
  phosphorus: 0,
  potassium: 0,
  waterLevel: 0,
  healthScore: 0
};

const DEFAULT_ALERT_PREFS: AlertDeliveryPreferences = {
  inApp: true,
  offlineCache: true,
  villageGroupShare: true,
  smsConsent: false,
  ivrConsent: false
};

export function createFreshRealUserData(user: UserProfile): UserScopedData {
  return {
    farms: [],
    activeFarmId: '',
    outcomes: [],
    diseaseHistory: [],
    notifications: [
      {
        id: `welcome-${Date.now()}`,
        title: `Welcome, ${user.name || 'Farmer'}!`,
        description: 'Your private farm workspace is ready. Complete your farm details to view live weather and create your first Water Plan.',
        time: 'Just now',
        type: 'info',
        read: false
      }
    ],
    sensors: { ...EMPTY_REAL_SENSORS },
    waterPlans: [],
    communityReports: [],
    alertPrefs: { ...DEFAULT_ALERT_PREFS },
    waterSaved: 0,
    electricitySaved: 0,
    yieldImprovement: 0,
    carbonReduction: 0,
    pendingSync: [],
    lastSyncAt: null
  };
}

export function createOnboardedRealUserData(user: UserProfile, plot: FarmPlot): UserScopedData {
  return {
    farms: [plot],
    activeFarmId: plot.id,
    outcomes: [],
    diseaseHistory: [],
    notifications: [
      {
        id: `welcome-${Date.now()}`,
        title: `Welcome, ${user.name || 'Farmer'}!`,
        description: `Your farm profile is ready. Live weather will use ${plot.location || 'your saved farm location'}.`,
        time: 'Just now',
        type: 'info',
        read: false
      }
    ],
    sensors: { ...EMPTY_REAL_SENSORS },
    waterPlans: [],
    communityReports: [],
    alertPrefs: { ...DEFAULT_ALERT_PREFS },
    waterSaved: 0,
    electricitySaved: 0,
    yieldImprovement: 0,
    carbonReduction: 0,
    pendingSync: [],
    lastSyncAt: null
  };
}

const DEMO_FARM_IDS = new Set(['plot-1', 'plot-2']);
const DEMO_SENSOR_VALUES = {
  moisture: 38,
  temperature: 31,
  humidity: 72,
  nitrogen: 128,
  phosphorus: 42,
  potassium: 195,
  waterLevel: 65,
  healthScore: 82
};

function isDemoFarm(farm: FarmPlot): boolean {
  return DEMO_FARM_IDS.has(farm.id) && /bhadrak/i.test(farm.location || '');
}

function isDemoNotification(notification: AppNotification): boolean {
  const text = `${notification.title} ${notification.description}`;
  return /demo/i.test(text) || /harish das/i.test(text);
}

function isDemoDiseaseRecord(record: DiseaseRecord): boolean {
  return record.id === 'dh-1' && /02-jul-2026/i.test(record.date || '');
}

function isDemoOutcome(outcome: OutcomeEntry): boolean {
  return outcome.id === 'out-1' && /stopped evening pump/i.test(outcome.actionTaken || '');
}

function looksLikeDemoSensors(sensors: SensorData): boolean {
  return (
    sensors.moisture === DEMO_SENSOR_VALUES.moisture &&
    sensors.temperature === DEMO_SENSOR_VALUES.temperature &&
    sensors.humidity === DEMO_SENSOR_VALUES.humidity &&
    sensors.healthScore === DEMO_SENSOR_VALUES.healthScore
  );
}

/**
 * Safe, non-destructive migration for real accounts that were previously
 * created while the app still shared demo records globally. Only records with
 * the exact built-in demo IDs/markers are removed. Any real data is preserved.
 */
export function migrateRealScopedData(data: UserScopedData): { data: UserScopedData; changed: boolean } {
  let changed = false;

  const farms = data.farms.filter((farm) => {
    if (isDemoFarm(farm)) {
      changed = true;
      return false;
    }
    return true;
  });

  const notifications = data.notifications.filter((notification) => {
    if (isDemoNotification(notification)) {
      changed = true;
      return false;
    }
    return true;
  });

  const diseaseHistory = data.diseaseHistory.filter((record) => {
    if (isDemoDiseaseRecord(record)) {
      changed = true;
      return false;
    }
    return true;
  });

  const outcomes = data.outcomes.filter((outcome) => {
    if (isDemoOutcome(outcome)) {
      changed = true;
      return false;
    }
    return true;
  });

  let sensors = data.sensors;
  if (looksLikeDemoSensors(sensors)) {
    sensors = { ...EMPTY_REAL_SENSORS };
    changed = true;
  }

  const demoCounters =
    data.waterSaved === 34200 ||
    data.electricitySaved === 245 ||
    data.yieldImprovement === 14 ||
    data.carbonReduction === 185;

  const activeFarmId = farms.some((farm) => farm.id === data.activeFarmId)
    ? data.activeFarmId
    : farms[0]?.id || '';

  if (activeFarmId !== data.activeFarmId) changed = true;

  if (!changed) return { data, changed: false };

  return {
    changed: true,
    data: {
      ...data,
      farms,
      activeFarmId,
      notifications,
      diseaseHistory,
      outcomes,
      sensors,
      waterSaved: demoCounters ? 0 : data.waterSaved,
      electricitySaved: demoCounters ? 0 : data.electricitySaved,
      yieldImprovement: demoCounters ? 0 : data.yieldImprovement,
      carbonReduction: demoCounters ? 0 : data.carbonReduction
    }
  };
}

export function loadUserScopedData(key: string): UserScopedData | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as UserScopedData) : null;
  } catch {
    return null;
  }
}

export function saveUserScopedData(key: string, data: UserScopedData): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}
