import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  detectLocationViaGPS,
  formatReadableLocation,
  loadSavedLocation,
  resolveCoordinatesForManualLocation,
  saveUserLocation,
  type GpsErrorCode,
  type LocationDetails
} from '../utils/location';
import { loadSavedProfileByUid, saveProfileForUid } from '../utils/authStore';
import {
  createFreshRealUserData,
  createOnboardedRealUserData,
  getAccountStorageKey,
  loadUserScopedData,
  migrateRealScopedData,
  saveUserScopedData,
  type AlertDeliveryPreferences,
  type CommunityAlertReport,
  type PendingSyncItem,
  type SavedWaterPlan,
  type UserScopedData
} from '../utils/userStore';

export type Language = 'English' | 'Hindi' | 'Odia';
export type ViewType =
  | 'dashboard'
  | 'twin'
  | 'disease'
  | 'maps'
  | 'planner'
  | 'impact'
  | 'admin'
  | 'architecture'
  | 'voice'
  | 'insights'
  | 'weather'
  | 'schemes'
  | 'reports'
  | 'settings'
  | 'notifications'
  | 'profile';

export interface UserProfile {
  uid?: string;
  email?: string;
  isDemo?: boolean;
  demoPersonaId?: string;
  onboardingCompleted?: boolean;
  onboardingCompletedAt?: string;
  name: string;
  phone: string;
  cropType: string;
  farmSize: string;
  growthStage: string;
  location: string;
  district: string;
  language: Language;
  roleLabel?: string;
}

export interface OnboardingInput {
  name: string;
  phone: string;
  language: Language;
  state: string;
  district: string;
  block: string;
  gramPanchayat: string;
  village: string;
  farmName: string;
  cropType: string;
  farmSize: string;
  growthStage: string;
  locationDetails: LocationDetails;
}

export interface DemoPersona {
  id: string;
  badge: string;
  description: string;
  profile: UserProfile;
  locationDetails: LocationDetails;
}

export const DEMO_PERSONAS: DemoPersona[] = [
  {
    id: 'ramesh',
    badge: 'Small Farmer (~1.0 ha)',
    description: 'Paddy farmer in Bhadrak using water planning and scheme help',
    profile: {
      isDemo: true,
      demoPersonaId: 'ramesh',
      name: 'Ramesh Patel',
      phone: '+91 98765 43210',
      cropType: 'Paddy (Swarna)',
      farmSize: '2.5 Acres',
      growthStage: 'Growing Stage',
      location: 'Bhadrak, Odisha',
      district: 'Bhadrak',
      language: 'English',
      roleLabel: 'Small Farmer'
    },
    locationDetails: {
      village: 'Tihidi',
      gramPanchayat: 'Tihidi',
      block: 'Tihidi',
      district: 'Bhadrak',
      state: 'Odisha',
      display: 'Tihidi, Tihidi GP, Bhadrak, Odisha',
      source: 'demo',
      updatedAt: 'Demo profile',
      lat: 21.0285,
      lon: 86.6316,
      isApproximate: true
    }
  },
  {
    id: 'sabita',
    badge: 'Women SHG Farmer (Odia)',
    description: 'Woman farmer (1.8 Acres) using Odia voice help for paddy care',
    profile: {
      isDemo: true,
      demoPersonaId: 'sabita',
      name: 'Sabita Devi',
      phone: '+91 94371 22890',
      cropType: 'Paddy + Mustard',
      farmSize: '1.8 Acres',
      growthStage: 'Leaf Stage',
      location: 'Balasore, Odisha',
      district: 'Balasore',
      language: 'Odia',
      roleLabel: 'Woman Farmer (SHG)'
    },
    locationDetails: {
      village: 'Soro',
      gramPanchayat: 'Soro',
      block: 'Soro',
      district: 'Balasore',
      state: 'Odisha',
      display: 'Soro, Soro GP, Balasore, Odisha',
      source: 'demo',
      updatedAt: 'Demo profile',
      lat: 21.2896,
      lon: 86.6889,
      isApproximate: true
    }
  },
  {
    id: 'bikash',
    badge: 'Kisan Mitra Helper',
    description: 'Village helper assisting 50 farmers across 2 villages in Cuttack',
    profile: {
      isDemo: true,
      demoPersonaId: 'bikash',
      name: 'Bikash Jena',
      phone: '+91 99370 55104',
      cropType: 'Village Paddy Group',
      farmSize: '50 Farmers (2 Villages)',
      growthStage: 'Flowering Stage',
      location: 'Cuttack, Odisha',
      district: 'Cuttack',
      language: 'Hindi',
      roleLabel: 'Kisan Mitra Helper'
    },
    locationDetails: {
      village: 'Salipur',
      gramPanchayat: 'Salipur',
      block: 'Salipur',
      district: 'Cuttack',
      state: 'Odisha',
      display: 'Salipur, Salipur GP, Cuttack, Odisha',
      source: 'demo',
      updatedAt: 'Demo profile',
      lat: 20.4789,
      lon: 86.1103,
      isApproximate: true
    }
  }
];

export interface FarmPlot {
  id: string;
  farmName: string;
  cropType: string;
  farmSize: string;
  growthStage: string;
  location: string;
  district: string;
}

export interface OutcomeEntry {
  id: string;
  actionTaken: string;
  outcome: string;
  timestamp: string;
}

export interface SensorData {
  moisture: number;
  temperature: number;
  humidity: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  waterLevel: number;
  healthScore: number;
}

export interface DiseaseRecord {
  id: string;
  date: string;
  crop: string;
  diseaseName: string;
  confidence: number;
  cause: string;
  treatment: string;
  prevention: string;
  weatherImpact: string;
  imageUrl: string;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'info' | 'warning' | 'alert' | 'success';
  read: boolean;
}

export type LocationStatus = 'idle' | 'loading' | 'ready' | 'needs_permission' | 'denied' | 'unavailable';

interface AppContextType {
  user: UserProfile | null;
  isDemoSession: boolean;
  needsOnboarding: boolean;
  language: Language;
  locationDetails: LocationDetails | null;
  locationStatus: LocationStatus;
  locationError: GpsErrorCode | null;
  isOnline: boolean;
  lastSyncAt: string | null;
  pendingSyncCount: number;
  syncPendingRecords: () => void;
  farms: FarmPlot[];
  activeFarmId: string;
  outcomes: OutcomeEntry[];
  activeView: ViewType;
  sensors: SensorData;
  notifications: AppNotification[];
  diseaseHistory: DiseaseRecord[];
  waterPlans: SavedWaterPlan[];
  communityReports: CommunityAlertReport[];
  alertPrefs: AlertDeliveryPreferences;
  pubSubActive: boolean;
  waterSaved: number;
  electricitySaved: number;
  yieldImprovement: number;
  carbonReduction: number;
  darkMode: boolean;
  toggleDarkMode: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  login: (name: string, phone: string, demo?: boolean, personaId?: string) => void;
  loginWithAccount: (profile: UserProfile) => void;
  completeOnboarding: (input: OnboardingInput) => void;
  switchPersona: (personaId: string) => void;
  logout: () => void;
  setActiveView: (view: ViewType) => void;
  setLanguage: (lang: Language) => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  requestGpsLocation: () => Promise<void>;
  setManualLocation: (input: {
    village: string;
    gramPanchayat?: string;
    block: string;
    district: string;
    state: string;
  }) => Promise<void>;
  registerFarm: (plot: Omit<FarmPlot, 'id'>) => void;
  switchFarm: (farmId: string) => void;
  logFarmerOutcome: (actionTaken: string, outcome: string) => void;
  saveWaterPlan: (plan: Omit<SavedWaterPlan, 'id' | 'createdAt' | 'syncStatus'>) => SavedWaterPlan;
  addCommunityReport: (report: Omit<CommunityAlertReport, 'id' | 'createdAt' | 'syncStatus'>) => void;
  updateAlertPrefs: (prefs: Partial<AlertDeliveryPreferences>) => void;
  setPubSubActive: (active: boolean) => void;
  triggerNotification: (title: string, description: string, type: AppNotification['type']) => void;
  archiveNotifications: () => void;
  addDiseaseRecord: (record: Omit<DiseaseRecord, 'id' | 'date'>) => void;
  resetSimulationData: () => void;
  incrementSavings: (water: number, electricity: number) => void;
}

const defaultDemoFarms: FarmPlot[] = [
  {
    id: 'plot-1',
    farmName: 'Main Paddy Field',
    cropType: 'Paddy (Swarna)',
    farmSize: '2.5 Acres',
    growthStage: 'Growing Stage',
    location: 'Bhadrak, Odisha',
    district: 'Bhadrak'
  },
  {
    id: 'plot-2',
    farmName: 'Canal Side Rice Plot',
    cropType: 'Paddy (Pooja)',
    farmSize: '1.2 Acres',
    growthStage: 'Leaf Stage',
    location: 'Bhadrak, Odisha',
    district: 'Bhadrak'
  }
];

const initialDemoSensors: SensorData = {
  moisture: 38,
  temperature: 31,
  humidity: 72,
  nitrogen: 128,
  phosphorus: 42,
  potassium: 195,
  waterLevel: 65,
  healthScore: 82
};

const initialDemoOutcomes: OutcomeEntry[] = [
  {
    id: 'out-1',
    actionTaken: 'Stopped evening pump before light rain',
    outcome: 'Saved 1,800 L water; crop remained healthy',
    timestamp: 'Yesterday 06:30 PM'
  }
];

const initialDemoDiseaseHistory: DiseaseRecord[] = [
  {
    id: 'dh-1',
    date: '02-Jul-2026',
    crop: 'Paddy (Swarna)',
    diseaseName: 'Brown Spot (Early Stage)',
    confidence: 91,
    cause: 'Low potash and humid weather.',
    treatment: 'Sprayed Mancozeb (2.5 g/L) and balanced potash.',
    prevention: 'Use clean treated seeds and keep field drained.',
    weatherImpact: 'High humidity helped spots spread.',
    imageUrl: ''
  }
];

const initialDemoNotifications: AppNotification[] = [
  {
    id: '1',
    title: 'Nearby Crop Disease Alert (3.2 km away · Demo)',
    description: 'Sample demo alert: Neighbor Harish Das reported Brown Spot on paddy leaves nearby.',
    time: '45 mins ago',
    type: 'alert',
    read: false
  },
  {
    id: '2',
    title: 'Light Rain Expected Tomorrow (Demo)',
    description: 'Sample advisory: Light rain expected tomorrow afternoon. Consider skipping evening irrigation.',
    time: '2 hours ago',
    type: 'info',
    read: false
  }
];

function createDemoScopedData(): UserScopedData {
  return {
    farms: [...defaultDemoFarms],
    activeFarmId: 'plot-1',
    outcomes: [...initialDemoOutcomes],
    diseaseHistory: [...initialDemoDiseaseHistory],
    notifications: [...initialDemoNotifications],
    sensors: { ...initialDemoSensors },
    waterPlans: [],
    communityReports: [],
    alertPrefs: {
      inApp: true,
      offlineCache: true,
      villageGroupShare: true,
      smsConsent: false,
      ivrConsent: false
    },
    waterSaved: 34200,
    electricitySaved: 245,
    yieldImprovement: 14,
    carbonReduction: 185,
    pendingSync: [],
    lastSyncAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function getInitialLanguage(): Language {
  const stored = localStorage.getItem('kisan_language');
  if (stored === 'English' || stored === 'Hindi' || stored === 'Odia') return stored;
  return 'English';
}

function getInitialScopedState(user: UserProfile | null): UserScopedData {
  if (!user) {
    return createDemoScopedData();
  }
  const key = getAccountStorageKey(user, Boolean(user.isDemo), user.demoPersonaId);
  const existing = loadUserScopedData(key);
  if (existing) {
    if (user.isDemo) return existing;
    // Non-destructive migration for accounts created by older builds that
    // copied global demo records into real farmer storage.
    const migrated = migrateRealScopedData(existing);
    if (migrated.changed) saveUserScopedData(key, migrated.data);
    return migrated.data;
  }
  return user.isDemo ? createDemoScopedData() : createFreshRealUserData(user);
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem('kisan_user');
    if (!stored) return null;
    const parsed = JSON.parse(stored) as UserProfile;
    const savedLang = getInitialLanguage();
    return { ...parsed, language: savedLang };
  });

  const isDemoSession = Boolean(user?.isDemo);
  // Only explicitly new real accounts are gated. Legacy accounts without the
  // flag keep working with their existing saved records (safe migration).
  const needsOnboarding = Boolean(user && !user.isDemo && user.onboardingCompleted === false);

  const initialScopedRef = useRef<UserScopedData>(getInitialScopedState(user));

  const [locationDetails, setLocationDetails] = useState<LocationDetails | null>(() => {
    if (user?.isDemo) {
      const persona = DEMO_PERSONAS.find((p) => p.id === user.demoPersonaId) || DEMO_PERSONAS[0];
      const savedDemo = loadSavedLocation(`demo_${persona.id}`);
      return savedDemo || persona.locationDetails;
    }
    if (user) {
      const saved = loadSavedLocation(user.uid || user.phone || user.email || user.name);
      if (saved) return saved;
    }
    return null;
  });

  const [locationStatus, setLocationStatus] = useState<LocationStatus>(() =>
    locationDetails ? 'ready' : 'needs_permission'
  );
  const [locationError, setLocationError] = useState<GpsErrorCode | null>(null);

  const [farms, setFarms] = useState<FarmPlot[]>(initialScopedRef.current.farms);
  const [activeFarmId, setActiveFarmId] = useState<string>(initialScopedRef.current.activeFarmId);
  const [outcomes, setOutcomes] = useState<OutcomeEntry[]>(initialScopedRef.current.outcomes);
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [sensors, setSensors] = useState<SensorData>(initialScopedRef.current.sensors);
  const [notifications, setNotifications] = useState<AppNotification[]>(initialScopedRef.current.notifications);
  const [diseaseHistory, setDiseaseHistory] = useState<DiseaseRecord[]>(initialScopedRef.current.diseaseHistory);
  const [waterPlans, setWaterPlans] = useState<SavedWaterPlan[]>(initialScopedRef.current.waterPlans || []);
  const [communityReports, setCommunityReports] = useState<CommunityAlertReport[]>(
    initialScopedRef.current.communityReports || []
  );
  const [alertPrefs, setAlertPrefs] = useState<AlertDeliveryPreferences>(
    initialScopedRef.current.alertPrefs || {
      inApp: true,
      offlineCache: true,
      villageGroupShare: true,
      smsConsent: false,
      ivrConsent: false
    }
  );
  const [pendingSync, setPendingSync] = useState<PendingSyncItem[]>(initialScopedRef.current.pendingSync || []);
  const [lastSyncAt, setLastSyncAt] = useState<string | null>(initialScopedRef.current.lastSyncAt || null);

  const [pubSubActive, setPubSubActive] = useState<boolean>(true);
  const [waterSaved, setWaterSaved] = useState<number>(initialScopedRef.current.waterSaved);
  const [electricitySaved, setElectricitySaved] = useState<number>(initialScopedRef.current.electricitySaved);
  const [yieldImprovement, setYieldImprovement] = useState<number>(initialScopedRef.current.yieldImprovement);
  const [carbonReduction, setCarbonReduction] = useState<number>(initialScopedRef.current.carbonReduction);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const stored = localStorage.getItem('kisan_theme_mode');
    return stored === 'dark';
  });
  const [searchQuery, setSearchQuery] = useState<string>('');

  const applyScopedDataState = useCallback((scoped: UserScopedData) => {
    setFarms(scoped.farms);
    setActiveFarmId(scoped.activeFarmId);
    setOutcomes(scoped.outcomes);
    setSensors(scoped.sensors);
    setNotifications(scoped.notifications);
    setDiseaseHistory(scoped.diseaseHistory);
    setWaterPlans(scoped.waterPlans || []);
    setCommunityReports(scoped.communityReports || []);
    setAlertPrefs(
      scoped.alertPrefs || {
        inApp: true,
        offlineCache: true,
        villageGroupShare: true,
        smsConsent: false,
        ivrConsent: false
      }
    );
    setWaterSaved(scoped.waterSaved);
    setElectricitySaved(scoped.electricitySaved);
    setYieldImprovement(scoped.yieldImprovement);
    setCarbonReduction(scoped.carbonReduction);
    setPendingSync(scoped.pendingSync || []);
    setLastSyncAt(scoped.lastSyncAt || null);
  }, []);

  // Persist user-scoped workspace safely (completely isolated per real farmer or demo persona)
  useEffect(() => {
    if (!user) return;
    const key = getAccountStorageKey(user, Boolean(user.isDemo), user.demoPersonaId);
    saveUserScopedData(key, {
      farms,
      activeFarmId,
      outcomes,
      diseaseHistory,
      notifications,
      sensors,
      waterPlans,
      communityReports,
      alertPrefs,
      waterSaved,
      electricitySaved,
      yieldImprovement,
      carbonReduction,
      pendingSync,
      lastSyncAt
    });
  }, [
    user,
    farms,
    activeFarmId,
    outcomes,
    diseaseHistory,
    notifications,
    sensors,
    waterPlans,
    communityReports,
    alertPrefs,
    waterSaved,
    electricitySaved,
    yieldImprovement,
    carbonReduction,
    pendingSync,
    lastSyncAt
  ]);

  const queueOrMarkSynced = useCallback(
    (kind: PendingSyncItem['kind'], summary: string) => {
      if (typeof navigator !== 'undefined' && navigator.onLine) {
        setLastSyncAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        return 'synced' as const;
      }
      setPendingSync((prev) => [
        {
          id: `sync-${Date.now()}`,
          kind,
          summary,
          createdAt: new Date().toISOString()
        },
        ...prev
      ]);
      return 'pending_offline' as const;
    },
    []
  );

  const syncPendingRecords = useCallback(() => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    setWaterPlans((prev) => prev.map((p) => (p.syncStatus === 'pending_offline' ? { ...p, syncStatus: 'synced' } : p)));
    setCommunityReports((prev) =>
      prev.map((r) => (r.syncStatus === 'pending_offline' ? { ...r, syncStatus: 'synced' } : r))
    );
    setPendingSync((prev) => {
      if (prev.length > 0) {
        setLastSyncAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      }
      return [];
    });
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      syncPendingRecords();
    };
    const handleOffline = () => {
      setIsOnline(false);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [syncPendingRecords]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('kisan_theme_mode', next ? 'dark' : 'light');
      return next;
    });
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('kisan_language', language);
  }, [language]);

  useEffect(() => {
    if (user) localStorage.setItem('kisan_user', JSON.stringify(user));
    else localStorage.removeItem('kisan_user');
  }, [user]);

  // Simulate gentle telemetry variation ONLY for Demo sessions (never mutate real farmers' metrics randomly)
  useEffect(() => {
    if (!pubSubActive || !user?.isDemo) return;

    const interval = setInterval(() => {
      setSensors((prev) => {
        const moistureDelta = (Math.random() - 0.5) * 1.5;
        const tempDelta = (Math.random() - 0.5) * 0.8;
        const humidityDelta = (Math.random() - 0.5) * 2;
        const waterDelta = (Math.random() - 0.5) * 1.2;

        const newMoisture = Math.max(15, Math.min(95, Math.round(prev.moisture + moistureDelta)));
        const newTemp = Math.max(18, Math.min(48, Math.round((prev.temperature + tempDelta) * 10) / 10));
        const newHumidity = Math.max(30, Math.min(99, Math.round(prev.humidity + humidityDelta)));
        const newWaterLevel = Math.max(0, Math.min(100, Math.round(prev.waterLevel + waterDelta)));

        let penalty = 0;
        if (newMoisture < 30) penalty += (30 - newMoisture) * 1.2;
        if (newMoisture > 75) penalty += (newMoisture - 75) * 0.8;
        if (newTemp > 38) penalty += (newTemp - 38) * 1.5;
        if (newTemp < 22) penalty += (22 - newTemp) * 1.0;

        const newHealth = Math.max(40, Math.min(100, Math.round(92 - penalty)));

        return {
          ...prev,
          moisture: newMoisture,
          temperature: newTemp,
          humidity: newHumidity,
          waterLevel: newWaterLevel,
          healthScore: newHealth
        };
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [pubSubActive, user?.isDemo]);

  const triggerNotification = useCallback((title: string, description: string, type: AppNotification['type']) => {
    const newNotif: AppNotification = {
      id: Date.now().toString(),
      title,
      description,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type,
      read: false
    };
    setNotifications((prev) => [newNotif, ...prev]);
  }, []);

  const applyLocationToUser = useCallback(
    (details: LocationDetails) => {
      setLocationDetails(details);
      setLocationStatus('ready');
      setLocationError(null);
      setUser((prev) => {
        if (!prev) return prev;
        const updated = {
          ...prev,
          location: details.display,
          district: details.district || prev.district
        };
        const storageId = prev.isDemo
          ? `demo_${prev.demoPersonaId || 'ramesh'}`
          : prev.uid || prev.phone || prev.email || prev.name;
        saveUserLocation(storageId, details);
        if (!prev.isDemo && prev.uid) {
          saveProfileForUid(prev.uid, updated);
        }
        return updated;
      });
      queueOrMarkSynced('location', details.display);
    },
    [queueOrMarkSynced]
  );

  const requestGpsLocation = useCallback(async () => {
    setLocationStatus('loading');
    setLocationError(null);
    const result = await detectLocationViaGPS();
    if (result.ok) {
      applyLocationToUser(result.location);
      triggerNotification('Location Updated', `Your location is set to ${result.location.display}.`, 'success');
    } else {
      setLocationError(result.code);
      setLocationStatus(result.code === 'permission_denied' ? 'denied' : 'unavailable');
    }
  }, [applyLocationToUser, triggerNotification]);

  const setManualLocation = useCallback(
    async (input: {
      village: string;
      gramPanchayat?: string;
      block: string;
      district: string;
      state: string;
    }) => {
      const display = formatReadableLocation({
        village: input.village,
        gramPanchayat: input.gramPanchayat,
        block: input.block,
        district: input.district,
        state: input.state
      });
      const coords = await resolveCoordinatesForManualLocation(input);
      const details: LocationDetails = {
        village: input.village.trim(),
        gramPanchayat: (input.gramPanchayat || '').trim(),
        block: input.block.trim(),
        district: input.district.trim(),
        state: input.state.trim(),
        display,
        source: 'manual',
        updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        ...(coords ? { lat: coords.lat, lon: coords.lon, isApproximate: coords.isApproximate } : {})
      };
      applyLocationToUser(details);
      if (!coords) {
        triggerNotification(
          'Location Saved — Coordinates Needed',
          `Saved ${display}, but coordinates could not be verified. Use GPS or try a nearby verified village so live weather can load.`,
          'warning'
        );
        return;
      }
      triggerNotification(
        'Location Saved',
        coords.isApproximate
          ? `Location saved (${display}) using approximate block/district coordinates.`
          : `Location saved (${display}) with verified village coordinates.`,
        'success'
      );
    },
    [applyLocationToUser, triggerNotification]
  );

  const login = (name: string, phone: string, demo = false, personaId?: string) => {
    const activeLang = getInitialLanguage();

    if (demo || personaId) {
      const persona = DEMO_PERSONAS.find((p) => p.id === (personaId || 'ramesh')) || DEMO_PERSONAS[0];
      const chosenLang = localStorage.getItem('kisan_language_explicit') ? activeLang : persona.profile.language;
      setLanguageState(chosenLang);
      const demoUser: UserProfile = {
        ...persona.profile,
        isDemo: true,
        demoPersonaId: persona.id,
        language: chosenLang
      };
      const scoped = getInitialScopedState(demoUser);
      applyScopedDataState(scoped);
      setUser(demoUser);
      const savedDemoLoc = loadSavedLocation(`demo_${persona.id}`);
      setLocationDetails(savedDemoLoc || persona.locationDetails);
      setLocationStatus('ready');
      setLocationError(null);
      setActiveView('dashboard');
      triggerNotification(`Demo Mode: ${persona.profile.name}`, `${persona.badge} sample workspace loaded.`, 'info');
      return;
    }

    const realUser: UserProfile = {
      isDemo: false,
      onboardingCompleted: false,
      name,
      phone,
      cropType: '',
      farmSize: '',
      growthStage: '',
      location: '',
      district: '',
      language: activeLang,
      roleLabel: 'Farmer'
    };
    const savedLoc = loadSavedLocation(phone || name);
    if (savedLoc) {
      realUser.location = savedLoc.display;
      realUser.district = savedLoc.district;
    }
    const scoped = getInitialScopedState(realUser);
    applyScopedDataState(scoped);
    setLocationDetails(savedLoc);
    setLocationStatus(savedLoc ? 'ready' : 'needs_permission');
    setLocationError(null);
    setUser(realUser);
    setActiveView('dashboard');
  };

  const loginWithAccount = (incomingProfile: UserProfile) => {
    const activeLang = getInitialLanguage();
    const uid = incomingProfile.uid || incomingProfile.phone || incomingProfile.email || incomingProfile.name;
    const savedProfile = loadSavedProfileByUid(uid);
    const mergedProfile: UserProfile = {
      ...(savedProfile || incomingProfile),
      isDemo: false,
      onboardingCompleted:
        savedProfile?.onboardingCompleted ?? incomingProfile.onboardingCompleted,
      language: activeLang
    };

    const savedLoc = loadSavedLocation(uid) || (mergedProfile.phone ? loadSavedLocation(mergedProfile.phone) : null);
    if (savedLoc) {
      mergedProfile.location = savedLoc.display;
      mergedProfile.district = savedLoc.district || mergedProfile.district;
    }

    const scoped = getInitialScopedState(mergedProfile);
    applyScopedDataState(scoped);

    setLocationDetails(savedLoc);
    setLocationStatus(savedLoc ? 'ready' : 'needs_permission');
    setLocationError(null);
    setUser(mergedProfile);
    setActiveView('dashboard');
    if (mergedProfile.uid) {
      saveProfileForUid(mergedProfile.uid, mergedProfile);
    }
  };

  const completeOnboarding = (input: OnboardingInput) => {
    if (!user || user.isDemo) return;

    const uid = user.uid || user.phone || user.email || user.name;
    const details: LocationDetails = {
      ...input.locationDetails,
      village: input.village.trim(),
      gramPanchayat: input.gramPanchayat.trim(),
      block: input.block.trim(),
      district: input.district.trim(),
      state: input.state.trim(),
      source: input.locationDetails.source === 'demo' ? 'manual' : input.locationDetails.source,
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedProfile: UserProfile = {
      ...user,
      name: input.name.trim(),
      phone: input.phone.trim(),
      language: input.language,
      cropType: input.cropType.trim(),
      farmSize: input.farmSize.trim(),
      growthStage: input.growthStage.trim(),
      location: details.display,
      district: details.district,
      roleLabel: user.roleLabel || 'Farmer',
      onboardingCompleted: true,
      onboardingCompletedAt: new Date().toISOString()
    };

    const plot: FarmPlot = {
      id: `plot-${Date.now()}`,
      farmName: input.farmName.trim() || `${updatedProfile.name.split(' ')[0] || 'My'}'s Field`,
      cropType: updatedProfile.cropType,
      farmSize: updatedProfile.farmSize,
      growthStage: updatedProfile.growthStage,
      location: details.display,
      district: details.district
    };

    const scopedKey = getAccountStorageKey(updatedProfile, false);
    const previous = loadUserScopedData(scopedKey);
    const cleanedPrevious = previous ? migrateRealScopedData(previous).data : null;
    const base = createOnboardedRealUserData(updatedProfile, plot);

    // New accounts have no records yet. If a legacy account already had real
    // records (or manually added fields), preserve them while adding the farm.
    const merged: UserScopedData = cleanedPrevious
      ? {
          ...base,
          farms: cleanedPrevious.farms.length > 0 ? [...cleanedPrevious.farms, plot] : [plot],
          activeFarmId: plot.id,
          outcomes: cleanedPrevious.outcomes,
          diseaseHistory: cleanedPrevious.diseaseHistory,
          waterPlans: cleanedPrevious.waterPlans,
          communityReports: cleanedPrevious.communityReports,
          alertPrefs: cleanedPrevious.alertPrefs,
          waterSaved: cleanedPrevious.waterSaved,
          electricitySaved: cleanedPrevious.electricitySaved,
          yieldImprovement: cleanedPrevious.yieldImprovement,
          carbonReduction: cleanedPrevious.carbonReduction,
          pendingSync: cleanedPrevious.pendingSync,
          lastSyncAt: cleanedPrevious.lastSyncAt,
          sensors: cleanedPrevious.sensors,
          notifications: cleanedPrevious.notifications.filter((n) => !n.id.startsWith('welcome-')).length > 0
            ? cleanedPrevious.notifications.filter((n) => !n.id.startsWith('welcome-'))
            : base.notifications
        }
      : base;

    saveUserLocation(uid, details);
    applyScopedDataState(merged);
    setLocationDetails(details);
    setLocationStatus('ready');
    setLocationError(null);
    setLanguageState(input.language);
    localStorage.setItem('kisan_language', input.language);
    setUser(updatedProfile);
    saveProfileForUid(uid, updatedProfile);
    setActiveView('dashboard');
  };

  const switchPersona = (personaId: string) => {
    const persona = DEMO_PERSONAS.find((p) => p.id === personaId);
    if (!persona) return;
    setLanguageState(persona.profile.language);
    localStorage.removeItem('kisan_language_explicit');
    const demoUser: UserProfile = { ...persona.profile, isDemo: true, demoPersonaId: persona.id };
    const scoped = getInitialScopedState(demoUser);
    applyScopedDataState(scoped);
    setUser(demoUser);
    setLocationDetails(persona.locationDetails);
    setLocationStatus('ready');
    setLocationError(null);
    setActiveView('dashboard');
    triggerNotification('Demo Profile Changed', `Switched to ${persona.profile.name} (${persona.locationDetails.display}).`, 'info');
  };

  const logout = () => {
    setUser(null);
    setLocationDetails(null);
    setLocationStatus('needs_permission');
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('kisan_language', lang);
    localStorage.setItem('kisan_language_explicit', '1');
    if (user) {
      const updated = { ...user, language: lang };
      setUser(updated);
      if (!updated.isDemo && updated.uid) {
        saveProfileForUid(updated.uid, updated);
      }
    }
  };

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    if (user) {
      const updated = { ...user, ...profile };
      setUser(updated);
      if (!updated.isDemo && updated.uid) {
        saveProfileForUid(updated.uid, updated);
      }
      queueOrMarkSynced('profile', 'Updated farm profile');
    }
  };

  const registerFarm = (plot: Omit<FarmPlot, 'id'>) => {
    const newPlot: FarmPlot = { ...plot, id: `plot-${Date.now()}` };
    setFarms((prev) => [...prev, newPlot]);
    setActiveFarmId(newPlot.id);
    if (user) {
      const updated = {
        ...user,
        cropType: plot.cropType,
        farmSize: plot.farmSize,
        growthStage: plot.growthStage,
        location: plot.location || user.location,
        district: plot.district || user.district
      };
      setUser(updated);
      if (!updated.isDemo && updated.uid) {
        saveProfileForUid(updated.uid, updated);
      }
    }
    triggerNotification('New Field Added', `${plot.farmName} (${plot.cropType}) added.`, 'success');
  };

  const switchFarm = (farmId: string) => {
    const found = farms.find((f) => f.id === farmId);
    if (!found) return;
    setActiveFarmId(farmId);
    if (user) {
      setUser({
        ...user,
        cropType: found.cropType,
        farmSize: found.farmSize,
        growthStage: found.growthStage
      });
    }
    triggerNotification('Field Switched', `Now viewing ${found.farmName}.`, 'info');
  };

  const logFarmerOutcome = (actionTaken: string, outcome: string) => {
    const entry: OutcomeEntry = {
      id: Date.now().toString(),
      actionTaken,
      outcome,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setOutcomes((prev) => [entry, ...prev]);
    setSensors((prev) => ({
      ...prev,
      healthScore: Math.min(100, prev.healthScore + 2)
    }));
    queueOrMarkSynced('outcome', actionTaken);
    triggerNotification('Field Update Saved', `Saved "${actionTaken}".`, 'success');
  };

  const saveWaterPlan = (plan: Omit<SavedWaterPlan, 'id' | 'createdAt' | 'syncStatus'>): SavedWaterPlan => {
    const syncStatus = queueOrMarkSynced('water_plan', `${plan.crop} (${plan.farmSizeAcres} acres)`);
    const created: SavedWaterPlan = {
      ...plan,
      id: `wp-${Date.now()}`,
      createdAt: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
      syncStatus
    };
    setWaterPlans((prev) => [created, ...prev.slice(0, 9)]);
    return created;
  };

  const addCommunityReport = (report: Omit<CommunityAlertReport, 'id' | 'createdAt' | 'syncStatus'>) => {
    const syncStatus = queueOrMarkSynced('community_alert', `${report.disease} (${report.crop})`);
    const entry: CommunityAlertReport = {
      ...report,
      id: `comm-${Date.now()}`,
      createdAt: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
      syncStatus
    };
    setCommunityReports((prev) => [entry, ...prev]);
  };

  const updateAlertPrefs = (prefs: Partial<AlertDeliveryPreferences>) => {
    setAlertPrefs((prev) => ({
      ...prev,
      ...prefs,
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }));
    queueOrMarkSynced('alert_prefs', 'Updated alert consent preferences');
  };

  const archiveNotifications = () => {
    setNotifications([]);
  };

  const addDiseaseRecord = (record: Omit<DiseaseRecord, 'id' | 'date'>) => {
    const newRecord: DiseaseRecord = {
      ...record,
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    setDiseaseHistory((prev) => [newRecord, ...prev]);
  };

  const incrementSavings = (water: number, electricity: number) => {
    setWaterSaved((w) => w + water);
    setElectricitySaved((e) => Number((e + electricity).toFixed(1)));
    setCarbonReduction((c) => c + Math.round(electricity * 0.75));
  };

  const resetSimulationData = () => {
    if (!user) return;
    if (user.isDemo) {
      const freshDemo = createDemoScopedData();
      applyScopedDataState(freshDemo);
      const persona = DEMO_PERSONAS.find((p) => p.id === user.demoPersonaId) || DEMO_PERSONAS[0];
      setLocationDetails(persona.locationDetails);
      setLocationStatus('ready');
      triggerNotification('Demo Reset Complete', 'Demo farm sample data reset.', 'info');
    } else {
      const freshReal = createFreshRealUserData(user);
      applyScopedDataState(freshReal);
      triggerNotification('Workspace Refreshed', 'Your farm counters were cleared cleanly.', 'info');
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isDemoSession,
        needsOnboarding,
        language,
        locationDetails,
        locationStatus,
        locationError,
        isOnline,
        lastSyncAt,
        pendingSyncCount: pendingSync.length,
        syncPendingRecords,
        farms,
        activeFarmId,
        outcomes,
        activeView,
        sensors,
        notifications,
        diseaseHistory,
        waterPlans,
        communityReports,
        alertPrefs,
        pubSubActive,
        waterSaved,
        electricitySaved,
        yieldImprovement,
        carbonReduction,
        darkMode,
        toggleDarkMode,
        searchQuery,
        setSearchQuery,
        login,
        loginWithAccount,
        completeOnboarding,
        switchPersona,
        logout,
        setActiveView,
        setLanguage,
        updateUserProfile,
        requestGpsLocation,
        setManualLocation,
        registerFarm,
        switchFarm,
        logFarmerOutcome,
        saveWaterPlan,
        addCommunityReport,
        updateAlertPrefs,
        setPubSubActive,
        triggerNotification,
        archiveNotifications,
        addDiseaseRecord,
        resetSimulationData,
        incrementSavings
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
