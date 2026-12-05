import React, { useMemo, useState } from 'react';
import {
  Sprout,
  User,
  Phone,
  MapPin,
  Leaf,
  Landmark,
  ArrowRight,
  ChevronLeft,
  CheckCircle2,
  AlertCircle,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { useApp, type Language } from '../context/AppContext';
import { LocationCard } from './LocationCard';
import { cleanMobileDigits, isValidIndianMobile } from '../utils/authStore';

const CROP_OPTIONS = [
  'Paddy (Rice)',
  'Paddy (Swarna)',
  'Paddy (Basmati)',
  'Mustard',
  'Cotton',
  'Wheat',
  'Vegetables',
  'Other Crop'
];

const GROWTH_STAGES = ['Sowing / Nursery', 'Growing Stage', 'Flowering Stage', 'Harvest Stage'];

const normalizeStoredPhone = (raw?: string) => {
  const digits = (raw || '').replace(/\D/g, '');
  return digits.length >= 10 ? digits.slice(-10) : digits;
};

export const FarmerOnboarding: React.FC = () => {
  const {
    user,
    language,
    locationDetails,
    completeOnboarding,
    logout,
    setLanguage
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [error, setError] = useState('');

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(normalizeStoredPhone(user?.phone));
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(language);

  const [farmName, setFarmName] = useState(
    user?.name ? `${user.name.split(' ')[0]}'s Field` : 'My Farm Field'
  );
  const [cropType, setCropType] = useState(
    user?.cropType && CROP_OPTIONS.includes(user.cropType) ? user.cropType : 'Paddy (Rice)'
  );
  const [farmSize, setFarmSize] = useState(user?.farmSize || '');
  const [growthStage, setGrowthStage] = useState(
    user?.growthStage && GROWTH_STAGES.includes(user.growthStage) ? user.growthStage : 'Growing Stage'
  );

  const hasVerifiedCoordinates = useMemo(
    () => typeof locationDetails?.lat === 'number' && typeof locationDetails?.lon === 'number',
    [locationDetails?.lat, locationDetails?.lon]
  );

  if (!user) return null;

  const handleLanguage = (next: Language) => {
    setSelectedLanguage(next);
    setLanguage(next);
  };

  const goNext = () => {
    setError('');
    if (step === 1) {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (!isValidIndianMobile(phone)) {
        setError('Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.');
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!locationDetails?.display) {
        setError('Please use GPS or select your state, district, block and village to set your farm location.');
        return;
      }
      if (!hasVerifiedCoordinates) {
        setError(
          'Coordinates for this village could not be verified. Please use GPS, or choose a nearby village so live weather can use your real farm location.'
        );
        return;
      }
      setStep(3);
    }
  };

  const handleSubmit = () => {
    setError('');
    if (!locationDetails || !hasVerifiedCoordinates) {
      setStep(2);
      setError('Please verify your farm location before saving.');
      return;
    }
    const size = Number(farmSize.replace(/[^0-9.]/g, ''));
    if (!cropType.trim()) {
      setError('Please select your main crop.');
      return;
    }
    if (!Number.isFinite(size) || size <= 0) {
      setError('Please enter your field size in acres (greater than 0).');
      return;
    }
    if (!farmName.trim()) {
      setError('Please give your field a short name.');
      return;
    }

    completeOnboarding({
      name: name.trim(),
      phone,
      language: selectedLanguage,
      state: locationDetails.state,
      district: locationDetails.district,
      block: locationDetails.block,
      gramPanchayat: locationDetails.gramPanchayat || '',
      village: locationDetails.village,
      farmName: farmName.trim(),
      cropType: cropType.trim(),
      farmSize: `${size} Acres`,
      growthStage,
      locationDetails
    });
  };

  const stepLabels = ['Your Details', 'Farm Location', 'Crop & Field'];

  return (
    <div className="min-h-screen py-6 sm:py-10 px-4" style={{ background: 'var(--bg-base)' }}>
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-10 h-10 rounded-2xl text-white flex items-center justify-center shrink-0"
              style={{ background: 'var(--bg-hero)' }}
            >
              <Sprout className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-extrabold font-display leading-tight" style={{ color: 'var(--text-primary)' }}>
                Welcome, {user.name || 'Farmer'}
              </h1>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                Let us set up your own farm account. No demo data is used.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-muted)', color: 'var(--text-secondary)' }}
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        {/* Step indicators */}
        <div className="grid grid-cols-3 gap-2">
          {stepLabels.map((label, idx) => {
            const number = (idx + 1) as 1 | 2 | 3;
            const active = step === number;
            const done = step > number;
            return (
              <div
                key={label}
                className="rounded-2xl border p-3 flex items-center gap-2"
                style={
                  active
                    ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                    : done
                      ? { background: 'var(--bg-elevated)', borderColor: 'var(--brand-primary)', color: 'var(--text-primary)' }
                      : { background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }
                }
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0"
                  style={
                    active
                      ? { background: '#fbbf24', color: '#0f172a' }
                      : done
                        ? { background: 'var(--brand-primary)', color: '#ffffff' }
                        : { background: 'var(--bg-elevated)', color: 'var(--text-muted)' }
                  }
                >
                  {done ? <CheckCircle2 className="w-4 h-4" /> : number}
                </span>
                <span className="text-[11px] sm:text-xs font-bold leading-tight">{label}</span>
              </div>
            );
          })}
        </div>

        {error && (
          <div className="p-3.5 rounded-2xl border border-red-300 bg-red-50 dark:bg-red-500/10 dark:border-red-500/30 flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-red-800 dark:text-red-200">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        <div className="agri-card p-5 sm:p-7 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                  Your personal details
                </h2>
                <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                  These details belong only to your account.
                </p>
              </div>

              <div>
                <label htmlFor="onboard-name" className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                  <input
                    id="onboard-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="onboard-phone" className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                    <input
                      id="onboard-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(cleanMobileDigits(e.target.value))}
                      className="w-full border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none"
                      style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="onboard-language" className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                    Preferred Language
                  </label>
                  <select
                    id="onboard-language"
                    value={selectedLanguage}
                    onChange={(e) => handleLanguage(e.target.value as Language)}
                    className="w-full border rounded-xl py-3 px-3.5 text-sm font-semibold"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                  >
                    <option value="English">English</option>
                    <option value="Hindi">हिन्दी</option>
                    <option value="Odia">ଓଡ଼ିଆ</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                  Your farm location
                </h2>
                <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                  Use GPS, or select your state, district, block, Gram Panchayat and village. Live weather only uses
                  your verified farm coordinates.
                </p>
              </div>

              <LocationCard />

              <div
                className="rounded-2xl border p-3.5 flex items-start gap-2.5 text-xs sm:text-sm"
                style={{
                  background: hasVerifiedCoordinates ? 'var(--bg-elevated)' : 'var(--bg-beige)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)'
                }}
              >
                {hasVerifiedCoordinates ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                ) : (
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--brand-accent)' }} />
                )}
                <span>
                  {hasVerifiedCoordinates
                    ? `Verified coordinates: ${locationDetails?.lat?.toFixed(4)}, ${locationDetails?.lon?.toFixed(4)}. Your weather will use this exact farm location.`
                    : 'Coordinates are not verified yet. Tap "Use My Current Location", or choose your village and save. If the village cannot be verified, try a nearby village or use GPS.'}
                </span>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                  Your crop and field
                </h2>
                <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                  This creates your first real farm record under your own account.
                </p>
              </div>

              <div>
                <label htmlFor="onboard-farm-name" className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  Field Name *
                </label>
                <div className="relative">
                  <Landmark className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                  <input
                    id="onboard-farm-name"
                    type="text"
                    value={farmName}
                    onChange={(e) => setFarmName(e.target.value)}
                    placeholder="e.g. East Canal Paddy"
                    className="w-full border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="onboard-crop" className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                    Main Crop *
                  </label>
                  <div className="relative">
                    <Leaf className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                    <select
                      id="onboard-crop"
                      value={cropType}
                      onChange={(e) => setCropType(e.target.value)}
                      className="w-full border rounded-xl py-3 pl-10 pr-3 text-sm font-semibold"
                      style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                    >
                      {CROP_OPTIONS.map((crop) => (
                        <option key={crop} value={crop}>
                          {crop}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="onboard-size" className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                    Field Size (Acres) *
                  </label>
                  <input
                    id="onboard-size"
                    type="text"
                    inputMode="decimal"
                    value={farmSize}
                    onChange={(e) => setFarmSize(e.target.value)}
                    placeholder="e.g. 2.5"
                    className="w-full border rounded-xl py-3 px-3.5 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="onboard-stage" className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  Current Crop Stage
                </label>
                <select
                  id="onboard-stage"
                  value={growthStage}
                  onChange={(e) => setGrowthStage(e.target.value)}
                  className="w-full border rounded-xl py-3 px-3.5 text-sm font-semibold"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                >
                  {GROWTH_STAGES.map((stage) => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-2xl border p-3.5 text-xs sm:text-sm space-y-1" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
                <p>
                  <strong style={{ color: 'var(--text-primary)' }}>Farm: </strong>
                  {locationDetails?.display || 'Not set'}
                </p>
                <p>
                  <strong style={{ color: 'var(--text-primary)' }}>Coordinates: </strong>
                  {hasVerifiedCoordinates ? `${locationDetails?.lat?.toFixed(4)}, ${locationDetails?.lon?.toFixed(4)}` : 'Not verified'}
                </p>
              </div>
            </div>
          )}

          <div className="agri-clay p-3.5 flex items-start gap-2.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--brand-primary)' }} />
            <span>
              Your profile, farm, and weather cache stay under your own account. Demo sample farms are never copied
              into new farmer accounts.
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setStep((prev) => (prev === 3 ? 2 : 1));
                }}
                className="px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                style={{ borderColor: 'var(--border-muted)', color: 'var(--text-secondary)' }}
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={goNext}
                className="px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                style={{ background: 'var(--bg-hero)' }}
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                style={{ background: 'var(--bg-hero)' }}
              >
                <CheckCircle2 className="w-4 h-4" />
                Save & Open Dashboard
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
