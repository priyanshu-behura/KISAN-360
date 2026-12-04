import React, { useState, useEffect } from 'react';
import { User, Phone, Leaf, Landmark, Save, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';
import { LocationCard } from './LocationCard';
import { cleanMobileDigits, isValidIndianMobile } from '../utils/authStore';

export const FarmerProfile: React.FC = () => {
  const { user, language, locationDetails, updateUserProfile, triggerNotification } = useApp();
  const t = useTranslations(language);

  const normalizeStoredPhone = (raw?: string) => {
    const digits = (raw || '').replace(/\D/g, '');
    return digits.length >= 10 ? digits.slice(-10) : digits;
  };

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: normalizeStoredPhone(user?.phone),
    cropType: user?.cropType || 'Paddy (Swarna)',
    farmSize: user?.farmSize || '2.5 Acres',
    location: locationDetails?.display || user?.location || ''
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      name: user?.name || prev.name,
      phone: user?.phone ? normalizeStoredPhone(user.phone) : prev.phone,
      cropType: user?.cropType || prev.cropType,
      farmSize: user?.farmSize || prev.farmSize,
      location: locationDetails?.display || user?.location || prev.location
    }));
  }, [user, locationDetails]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidIndianMobile(formData.phone)) {
      triggerNotification('Invalid Mobile Number', 'Mobile number must be 10 digits starting with 6, 7, 8, or 9.', 'warning');
      return;
    }
    updateUserProfile(formData);
    triggerNotification('Details Saved', 'Your farming details have been updated.', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-soft-rise">
      {/* Header Banner */}
      <div
        className="rounded-3xl p-6 sm:p-7 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md"
        style={{ background: 'linear-gradient(135deg, var(--bg-hero) 0%, var(--bg-hero-soft) 100%)' }}
      >
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center font-extrabold text-2xl shrink-0 shadow-sm">
            {formData.name.charAt(0) || 'K'}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold font-display">{t.profile_title}</h1>
            <p className="text-sm text-emerald-100 mt-0.5">{t.profile_subtitle}</p>
          </div>
        </div>
        <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white/15 text-amber-200 self-start sm:self-center">
          {formData.cropType}
        </span>
      </div>

      {/* Real Location Card ("Aapki Jagah") */}
      <LocationCard />

      <form onSubmit={handleSave} className="agri-card p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: t.profile_name, key: 'name', icon: User },
            { label: t.profile_phone, key: 'phone', icon: Phone },
            { label: t.profile_crop, key: 'cropType', icon: Leaf },
            { label: t.profile_farm_size, key: 'farmSize', icon: Landmark }
          ].map(({ label, key, icon: Icon }) => (
            <div key={key} className="space-y-1.5">
              <label className="text-xs font-bold block" style={{ color: 'var(--text-secondary)' }}>
                {label}
              </label>
              <div className="relative">
                <Icon className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--brand-primary)' }} />
                <input
                  type={key === 'phone' ? 'tel' : 'text'}
                  inputMode={key === 'phone' ? 'numeric' : undefined}
                  maxLength={key === 'phone' ? 10 : undefined}
                  value={(formData as any)[key]}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      [key]: key === 'phone' ? cleanMobileDigits(e.target.value) : e.target.value
                    })
                  }
                  className="w-full border rounded-2xl py-3 pl-10 pr-4 text-sm font-medium focus:outline-none"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                  required
                />
              </div>
            </div>
          ))}
        </div>

        <div className="agri-clay p-4 flex items-start gap-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--brand-primary)' }} />
          <div>
            <strong style={{ color: 'var(--text-primary)' }}>Privacy Promise: </strong>
            Your details stay safe and are used only with your permission to show local weather, crop care, and scheme eligibility.
          </div>
        </div>

        <div className="pt-3 border-t flex justify-end" style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            type="submit"
            className="agri-pill-btn text-white font-bold text-sm py-3 px-6"
            style={{ background: 'var(--bg-hero)' }}
          >
            <Save className="w-4 h-4" />
            {t.profile_save}
          </button>
        </div>
      </form>
    </div>
  );
};
