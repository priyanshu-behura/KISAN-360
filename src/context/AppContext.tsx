import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  detectLocationViaGPS,
  formatReadableLocation,
  loadSavedLocation,
  saveUserLocation,
  type GpsErrorCode,
  type LocationDetails
} from '../utils/location';

import { loadSavedProfileByUid, saveProfileForUid } from '../utils/authStore';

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
      block: 'Tihidi',
      district: 'Bhadrak',
      state: 'Odisha',
      display: 'Tihidi, Bhadrak, Odisha',
      source: 'demo',
      updatedAt: 'Demo profile'
    }
  },
  {
    id: 'sabita',
    badge: 'Women SHG Farmer (Odia)',
    description: 'Woman farmer (1.8 Acres) using Odia voice help for paddy care',
    profile: {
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
      block: 'Soro',
      district: 'Balasore',
      state: 'Odisha',
      display: 'Soro, Balasore, Odisha',
      source: 'demo',
      updatedAt: 'Demo profile'
    }
  },
  {
    id: 'bikash',
    badge: 'Kisan Mitra Helper',
    description: 'Village helper assisting 50 farmers across 2 villages in Cuttack',
    profile: {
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
      block: 'Salipur',
      district: 'Cuttack',
      state: 'Odisha',
      display: 'Salipur, Cuttack, Odisha',
      source: 'demo',
      updatedAt: 'Demo profile'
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
  language: Language;
  locationDetails: LocationDetails | null;
  locationStatus: LocationStatus;
  locationError: GpsErrorCode | null;
  farms: FarmPlot[];
  activeFarmId: string;
  outcomes: OutcomeEntry[];
  activeView: ViewType;
  sensors: SensorData;
  notifications: AppNotification[];
  diseaseHistory: DiseaseRecord[];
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
  switchPersona: (personaId: string) => void;
  logout: () => void;
  setActiveView: (view: ViewType) => void;
  setLanguage: (lang: Language) => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  requestGpsLocation: () => Promise<void>;
  setManualLocation: (input: { village: string; block: string; district: string; state: string }) => void;
  registerFarm: (plot: Omit<FarmPlot, 'id'>) => void;
  switchFarm: (farmId: string) => void;
  logFarmerOutcome: (actionTaken: string, outcome: string) => void;
  setPubSubActive: (active: boolean) => void;
  triggerNotification: (title: string, description: string, type: AppNotification['type']) => void;
  archiveNotifications: () => void;
  addDiseaseRecord: (record: Omit<DiseaseRecord, 'id' | 'date'>) => void;
  resetSimulationData: () => void;
  incrementSavings: (water: number, electricity: number) => void;
}

const defaultFarms: FarmPlot[] = [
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

const initialSensors: SensorData = {
  moisture: 38,
  temperature: 31,
  humidity: 72,
  nitrogen: 128,
  phosphorus: 42,
  potassium: 195,
  waterLevel: 65,
  healthScore: 82
};

const initialOutcomes: OutcomeEntry[] = [
  {
    id: 'out-1',
    actionTaken: 'Stopped evening pump before light rain',
    outcome: 'Saved 1,800 L water; crop remained healthy',
    timestamp: 'Yesterday 06:30 PM'
  }
];

const initialDiseaseHistory: DiseaseRecord[] = [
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

const initialNotifications: AppNotification[] = [
  {
    id: '1',
    title: 'Nearby Crop Disease Alert (3.2 km away)',
    description: 'Neighbor Harish Das reported Brown Spot on paddy leaves nearby. Please check your lower leaves tomorrow morning.',
    time: '45 mins ago',
    type: 'alert',
    read: false
  },
  {
    id: '2',
    title: 'Light Rain Expected Tomorrow',
    description: 'Light rain (8 mm) is expected tomorrow afternoon. You can skip evening irrigation to save water.',
    time: '2 hours ago',
    type: 'info',
    read: false
  },
  {
    id: '3',
    title: 'Government Scheme Reminder',
    description: 'Check your PM-KISAN and Odisha CM-KISAN / KALIA status on the official portal.',
    time: '5 hours ago',
    type: 'info',
    read: false
  },
  {
    id: '4',
    title: 'Good Time for Morning Spray',
    description: 'Wind is calm tomorrow morning (6 AM – 9 AM). Best time for safe leaf spray if needed.',
    time: '1 day ago',
    type: 'warning',
    read: true
  },
  {
    id: '5',
    title: 'Water Saved Today',
    description: 'Saved 2,400 Liters of water by stopping the pump 30 minutes early.',
    time: '1 day ago',
    type: 'success',
    read: true
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

function getInitialLanguage(): Language {
  const stored = localStorage.getItem('kisan_language');
  if (stored === 'English' || stored === 'Hindi' || stored === 'Odia') return stored;
  return 'English';
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem('kisan_user');
    if (!stored) return null;
    const parsed = JSON.parse(stored) as UserProfile;
    const savedLang = getInitialLanguage();
    return { ...parsed, language: savedLang };
  });

  const [locationDetails, setLocationDetails] = useState<LocationDetails | null>(() => {
    const storedUser = localStorage.getItem('kisan_user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser) as UserProfile;
      const saved = loadSavedLocation(parsed.uid || parsed.email || parsed.phone || parsed.name);
      if (saved) return saved;
    }
    const storedLoc = localStorage.getItem('kisan_active_location');
    return storedLoc ? (JSON.parse(storedLoc) as LocationDetails) : null;
  });

  const [locationStatus, setLocationStatus] = useState<LocationStatus>(() => {
    const storedLoc = localStorage.getItem('kisan_active_location');
    return storedLoc ? 'ready' : 'needs_permission';
  });
  const [locationError, setLocationError] = useState<GpsErrorCode | null>(null);

  const [farms, setFarms] = useState<FarmPlot[]>(() => {
    const stored = localStorage.getItem('kisan_farms');
    return stored ? JSON.parse(stored) : defaultFarms;
  });

  const [activeFarmId, setActiveFarmId] = useState<string>('plot-1');
  const [outcomes, setOutcomes] = useState<OutcomeEntry[]>(initialOutcomes);
  const [activeView, setActiveView] = useState<ViewType>('dashboard');

  const [sensors, setSensors] = useState<SensorData>(() => {
    const stored = localStorage.getItem('kisan_sensors');
    return stored ? JSON.parse(stored) : initialSensors;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const stored = localStorage.getItem('kisan_notifications');
    return stored ? JSON.parse(stored) : initialNotifications;
  });

  const [diseaseHistory, setDiseaseHistory] = useState<DiseaseRecord[]>(() => {
    const stored = localStorage.getItem('kisan_diseases');
    return stored ? JSON.parse(stored) : initialDiseaseHistory;
  });

  const [pubSubActive, setPubSubActive] = useState<boolean>(true);
  const [waterSaved, setWaterSaved] = useState<number>(34200);
  const [electricitySaved, setElectricitySaved] = useState<number>(245);
  const [yieldImprovement, setYieldImprovement] = useState<number>(14);
  const [carbonReduction, setCarbonReduction] = useState<number>(185);

  // Farmer-friendly clean Light Mode by default
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const stored = localStorage.getItem('kisan_theme_mode');
    return stored === 'dark';
  });
  const [searchQuery, setSearchQuery] = useState<string>('');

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

  useEffect(() => {
    if (locationDetails) {
      localStorage.setItem('kisan_active_location', JSON.stringify(locationDetails));
    } else {
      localStorage.removeItem('kisan_active_location');
    }
  }, [locationDetails]);

  useEffect(() => {
    localStorage.setItem('kisan_farms', JSON.stringify(farms));
  }, [farms]);

  useEffect(() => {
    localStorage.setItem('kisan_sensors', JSON.stringify(sensors));
  }, [sensors]);

  useEffect(() => {
    localStorage.setItem('kisan_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('kisan_diseases', JSON.stringify(diseaseHistory));
  }, [diseaseHistory]);

  // Simulate gentle field sensor updates
  useEffect(() => {
    if (!pubSubActive) return;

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

      setWaterSaved((w) => w + Math.round(Math.random() * 5));
      setElectricitySaved((e) => Number((e + Math.random() * 0.05).toFixed(2)));
    }, 4000);

    return () => clearInterval(interval);
  }, [pubSubActive]);

  const triggerNotification = useCallback((title: string, description: string, type: AppNotification['type']) => {
    const newNotif: AppNotification = {
      id: Date.now().toString(),
      title,
      description,
      time: 'Just Now',
      type,
      read: false
    };
    setNotifications((prev) => [newNotif, ...prev]);
  }, []);

  const applyLocationToUser = useCallback((details: LocationDetails) => {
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
      saveUserLocation(prev.uid || prev.email || prev.phone || prev.name, details);
      if (prev.uid) {
        saveProfileForUid(prev.uid, updated);
      }
      return updated;
    });
  }, []);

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
    (input: { village: string; block: string; district: string; state: string }) => {
      const display = formatReadableLocation(input);
      const details: LocationDetails = {
        village: input.village.trim(),
        block: input.block.trim(),
        district: input.district.trim(),
        state: input.state.trim(),
        display,
        source: 'manual',
        updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      applyLocationToUser(details);
      triggerNotification('Location Saved', `Your location is updated to ${display}.`, 'success');
    },
    [applyLocationToUser, triggerNotification]
  );

  // Ask once after login if user has no saved location yet (never loop on every render)
  useEffect(() => {
    if (!user) return;
    if (locationDetails) return;
    const promptKey = `kisan_gps_asked_${user.uid || user.email || user.phone || user.name}`;
    if (sessionStorage.getItem(promptKey)) return;
    sessionStorage.setItem(promptKey, '1');
    void requestGpsLocation();
  }, [user, locationDetails, requestGpsLocation]);

  const login = (name: string, phone: string, demo = false, personaId?: string) => {
    const activeLang = getInitialLanguage();

    if (personaId) {
      const persona = DEMO_PERSONAS.find((p) => p.id === personaId);
      if (persona) {
        const chosenLang = localStorage.getItem('kisan_language_explicit') ? activeLang : persona.profile.language;
        setLanguageState(chosenLang);
        setUser({ ...persona.profile, language: chosenLang });
        const savedLoc = loadSavedLocation(persona.profile.phone);
        if (savedLoc) {
          setLocationDetails(savedLoc);
          setLocationStatus('ready');
        } else {
          setLocationDetails(persona.locationDetails);
          setLocationStatus('ready');
        }
        triggerNotification(
          `Welcome, ${persona.profile.name}`,
          `${persona.badge} profile loaded.`,
          'success'
        );
        return;
      }
    }

    if (demo) {
      const persona = DEMO_PERSONAS[0];
      setUser({ ...persona.profile, language: activeLang });
      const savedLoc = loadSavedLocation(persona.profile.phone);
      setLocationDetails(savedLoc || persona.locationDetails);
      setLocationStatus('ready');
      triggerNotification('Welcome to Kisan Alert 360°', `Signed in as ${persona.profile.name}.`, 'success');
      return;
    }

    // Standard Phone / Google login: restore saved location if present, never hardcode fake location
    const savedLoc = loadSavedLocation(phone || name);
    setLocationDetails(savedLoc);
    setLocationStatus(savedLoc ? 'ready' : 'needs_permission');
    setLocationError(null);

    setUser({
      name,
      phone,
      cropType: 'Paddy (Rice)',
      farmSize: '2.0 Acres',
      growthStage: 'Growing Stage',
      location: savedLoc?.display || '',
      district: savedLoc?.district || '',
      language: activeLang,
      roleLabel: 'Farmer'
    });
    triggerNotification('Welcome to Kisan Alert 360°', `Signed in as ${name}.`, 'success');
  };

  const loginWithAccount = (incomingProfile: UserProfile) => {
    const activeLang = getInitialLanguage();
    const uid = incomingProfile.uid || incomingProfile.email || incomingProfile.phone || incomingProfile.name;
    const savedProfile = loadSavedProfileByUid(uid);
    const mergedProfile: UserProfile = {
      ...(savedProfile || incomingProfile),
      language: activeLang
    };

    const savedLoc = loadSavedLocation(uid) || (mergedProfile.phone ? loadSavedLocation(mergedProfile.phone) : null);
    if (savedLoc) {
      mergedProfile.location = savedLoc.display;
      mergedProfile.district = savedLoc.district || mergedProfile.district;
    }

    setLocationDetails(savedLoc);
    setLocationStatus(savedLoc ? 'ready' : 'needs_permission');
    setLocationError(null);
    setUser(mergedProfile);
    if (mergedProfile.uid) {
      saveProfileForUid(mergedProfile.uid, mergedProfile);
    }
    triggerNotification('Welcome to Kisan Alert 360°', `Signed in as ${mergedProfile.name}.`, 'success');
  };

  const switchPersona = (personaId: string) => {
    const persona = DEMO_PERSONAS.find((p) => p.id === personaId);
    if (!persona) return;
    setLanguageState(persona.profile.language);
    localStorage.removeItem('kisan_language_explicit');
    setUser(persona.profile);
    setLocationDetails(persona.locationDetails);
    setLocationStatus('ready');
    setLocationError(null);
    triggerNotification(
      'Demo Profile Changed',
      `Switched to ${persona.profile.name} (${persona.locationDetails.display}).`,
      'info'
    );
  };

  const logout = () => {
    setUser(null);
    // Keep kisan_language & kisan_saved_location_* intact for next login!
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('kisan_language', lang);
    localStorage.setItem('kisan_language_explicit', '1');
    if (user) {
      setUser({ ...user, language: lang });
    }
  };

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    if (user) {
      const updated = { ...user, ...profile };
      setUser(updated);
      if (updated.uid) {
        saveProfileForUid(updated.uid, updated);
      }
    }
  };

  const registerFarm = (plot: Omit<FarmPlot, 'id'>) => {
    const newPlot: FarmPlot = { ...plot, id: `plot-${Date.now()}` };
    setFarms((prev) => [...prev, newPlot]);
    setActiveFarmId(newPlot.id);
    if (user) {
      setUser({
        ...user,
        cropType: plot.cropType,
        farmSize: plot.farmSize,
        growthStage: plot.growthStage,
        location: plot.location || user.location,
        district: plot.district || user.district
      });
    }
    triggerNotification('New Field Added', `${plot.farmName} (${plot.cropType}) added to Mera Khet.`, 'success');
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
    triggerNotification('Field Update Saved', `Saved "${actionTaken}" — your advice will improve.`, 'success');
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
    setElectricitySaved((e) => e + electricity);
    setCarbonReduction((c) => c + Math.round(electricity * 0.75));
  };

  const resetSimulationData = () => {
    setSensors(initialSensors);
    setNotifications(initialNotifications);
    setDiseaseHistory(initialDiseaseHistory);
    setFarms(defaultFarms);
    setActiveFarmId('plot-1');
    setOutcomes(initialOutcomes);
    setWaterSaved(34200);
    setElectricitySaved(245);
    setYieldImprovement(14);
    setCarbonReduction(185);
    const persona = DEMO_PERSONAS[0];
    setUser({ ...persona.profile, language });
    setLocationDetails(persona.locationDetails);
    setLocationStatus('ready');
    triggerNotification('Reset Complete', 'Sample field numbers have been reset.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        language,
        locationDetails,
        locationStatus,
        locationError,
        farms,
        activeFarmId,
        outcomes,
        activeView,
        sensors,
        notifications,
        diseaseHistory,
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
