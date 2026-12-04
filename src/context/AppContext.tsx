import React, { createContext, useContext, useState, useEffect } from 'react';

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
}

export const DEMO_PERSONAS: DemoPersona[] = [
  {
    id: 'ramesh',
    badge: 'Small Farmer (~1.0 ha)',
    description: 'Kharif paddy cultivator in Bhadrak using irrigation alerts & scheme tracking',
    profile: {
      name: 'Ramesh Patel',
      phone: '+91 98765 43210',
      cropType: 'Rice (Swarna / Basmati)',
      farmSize: '2.5 Acres (1.0 ha)',
      growthStage: 'Vegetative Stage',
      location: 'Bhadrak, Odisha',
      district: 'Bhadrak',
      language: 'English',
      roleLabel: 'Small Paddy Farmer'
    }
  },
  {
    id: 'sabita',
    badge: 'SHG Woman Farmer (Odia)',
    description: 'Marginal woman farmer (1.8 Acres) using Odia voice-first crop & scheme guidance',
    profile: {
      name: 'Sabita Devi',
      phone: '+91 94371 22890',
      cropType: 'Paddy (Lalat) + Mustard',
      farmSize: '1.8 Acres (0.73 ha)',
      growthStage: 'Tillering Stage',
      location: 'Balasore, Odisha',
      district: 'Balasore',
      language: 'Odia',
      roleLabel: 'SHG Woman Farmer'
    }
  },
  {
    id: 'bikash',
    badge: 'Kisan Mitra Agent (Planned)',
    description: 'Rural youth village agent supporting 50 farmers across 2 Odisha pilot villages',
    profile: {
      name: 'Bikash Jena',
      phone: '+91 99370 55104',
      cropType: 'Community Paddy Cluster',
      farmSize: '50 Farmers (2 Villages)',
      growthStage: 'Flowering / Panicle Stage',
      location: 'Cuttack, Odisha',
      district: 'Cuttack',
      language: 'Hindi',
      roleLabel: 'Kisan Mitra Village Agent'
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

interface AppContextType {
  user: UserProfile | null;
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
  switchPersona: (personaId: string) => void;
  logout: () => void;
  setActiveView: (view: ViewType) => void;
  setLanguage: (lang: Language) => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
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

const defaultUser: UserProfile = DEMO_PERSONAS[0].profile;

const defaultFarms: FarmPlot[] = [
  {
    id: 'plot-1',
    farmName: 'Plot A — Main Paddy Field',
    cropType: 'Rice (Swarna / Basmati)',
    farmSize: '2.5 Acres (1.0 ha)',
    growthStage: 'Vegetative Stage',
    location: 'Bhadrak, Odisha',
    district: 'Bhadrak'
  },
  {
    id: 'plot-2',
    farmName: 'Plot B — Canal Lowland Rice',
    cropType: 'Paddy (Pooja)',
    farmSize: '1.2 Acres',
    growthStage: 'Tillering Stage',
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
    actionTaken: 'Skipped Evening Pump Before 8mm Rain',
    outcome: 'Saved 1,800L water; zero root waterlogging',
    timestamp: 'Yesterday 06:30 PM'
  }
];

const initialDiseaseHistory: DiseaseRecord[] = [
  {
    id: 'dh-1',
    date: '02-Jul-2026',
    crop: 'Rice (Swarna)',
    diseaseName: 'Brown Spot (Early Stage)',
    confidence: 91,
    cause: 'Potash deficiency combined with high coastal humidity.',
    treatment: 'Applied Mancozeb 75% WP (2.5 g/L) + MOP correction.',
    prevention: 'Seed treatment and balanced NPK application.',
    weatherImpact: '72% humidity increased spore germination.',
    imageUrl: ''
  }
];

const initialNotifications: AppNotification[] = [
  {
    id: '1',
    title: 'Community Blast Alert (3.2 km South)',
    description: 'Neighbor Harish Das & 2 nearby plots reported Rice Blast / Brown Spot within 5 km. Inspect lower paddy leaves early morning.',
    time: '45 mins ago',
    type: 'alert',
    read: false
  },
  {
    id: '2',
    title: 'Rain Forecast & Pump Skip Advisory',
    description: 'Light rain (8mm) predicted in Bhadrak tomorrow afternoon. Skipping evening pump saves ~1,400 Liters.',
    time: '2 hours ago',
    type: 'info',
    read: false
  },
  {
    id: '3',
    title: 'CM-KISAN / KALIA & PM-KISAN Window',
    description: 'Check eligibility and e-KYC status for Kharif support on cmkisan.odisha.gov.in and pmkisan.gov.in.',
    time: '5 hours ago',
    type: 'info',
    read: false
  },
  {
    id: '4',
    title: 'KVK Bhadrak Spray Window Advisory',
    description: 'Low wind speed (11–14 km/h) tomorrow 06:00–09:00 AM is ideal for preventive Neem / Copper spray.',
    time: '1 day ago',
    type: 'warning',
    read: true
  },
  {
    id: '5',
    title: 'Smart Irrigation Completed',
    description: 'Saved 2,400 Liters of water by stopping pump 30 minutes early based on simulated root-zone moisture thresholds.',
    time: '1 day ago',
    type: 'success',
    read: true
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem('kisan_user');
    return stored ? JSON.parse(stored) : null;
  });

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

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const stored = localStorage.getItem('kisan_dark_mode');
    return stored ? stored === 'true' : true;
  });
  const [searchQuery, setSearchQuery] = useState<string>('');

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('kisan_dark_mode', String(next));
      return next;
    });
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  useEffect(() => {
    if (user) localStorage.setItem('kisan_user', JSON.stringify(user));
    else localStorage.removeItem('kisan_user');
  }, [user]);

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

  // Simulate Telemetry Stream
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

  const login = (name: string, phone: string, demo = false, personaId?: string) => {
    if (personaId) {
      const persona = DEMO_PERSONAS.find((p) => p.id === personaId);
      if (persona) {
        setUser(persona.profile);
        triggerNotification(
          `Demo Persona: ${persona.profile.name}`,
          `${persona.badge} loaded in ${persona.profile.language} mode.`,
          'success'
        );
        return;
      }
    }

    if (demo) {
      setUser(defaultUser);
    } else {
      setUser({
        name,
        phone,
        cropType: 'Rice (Swarna / Basmati)',
        farmSize: '2.5 Acres (1.0 ha)',
        growthStage: 'Vegetative Stage',
        location: 'Bhadrak, Odisha',
        district: 'Bhadrak',
        language: 'English',
        roleLabel: 'Small Paddy Farmer'
      });
    }
    triggerNotification('Welcome to Kisan Alert 360°', `Logged in as ${name}. Farm Digital Twin synced.`, 'success');
  };

  const switchPersona = (personaId: string) => {
    const persona = DEMO_PERSONAS.find((p) => p.id === personaId);
    if (!persona) return;
    setUser(persona.profile);
    triggerNotification(
      'Demo Persona Switched',
      `Viewing as ${persona.profile.name} (${persona.badge}) · ${persona.profile.location} · ${persona.profile.language} Mode.`,
      'info'
    );
  };

  const logout = () => {
    setUser(null);
  };

  const setLanguage = (lang: Language) => {
    if (user) {
      setUser({ ...user, language: lang });
    }
  };

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...profile });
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
        location: plot.location,
        district: plot.district
      });
    }
    triggerNotification('New Farm Registered', `${plot.farmName} (${plot.cropType}, ${plot.farmSize}) added to your Digital Twin.`, 'success');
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
        growthStage: found.growthStage,
        location: found.location,
        district: found.district
      });
    }
    triggerNotification('Farm Plot Switched', `Active Digital Twin switched to ${found.farmName}.`, 'info');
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
    triggerNotification(
      'Digital Twin Updated',
      `Recorded "${actionTaken}" → "${outcome}". Farm Digital Twin model calibrated from field feedback.`,
      'success'
    );
  };

  const triggerNotification = (title: string, description: string, type: AppNotification['type']) => {
    const newNotif: AppNotification = {
      id: Date.now().toString(),
      title,
      description,
      time: 'Just Now',
      type,
      read: false
    };
    setNotifications((prev) => [newNotif, ...prev]);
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
    setUser(defaultUser);
    triggerNotification('System Reset', 'Simulation reset to baseline Odisha Kharif demo values.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        user,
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
        switchPersona,
        logout,
        setActiveView,
        setLanguage,
        updateUserProfile,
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
