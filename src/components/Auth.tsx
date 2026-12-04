import React, { useState } from 'react';
import { Sparkles, Phone, ShieldCheck, Mail, ArrowRight, User, Users } from 'lucide-react';
import { DEMO_PERSONAS, useApp } from '../context/AppContext';

export const Auth: React.FC = () => {
  const { login } = useApp();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 800);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login('Ramesh Patel', phone);
    }, 800);
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login('Ramesh Patel', '+91 98765 43210', true);
    }, 800);
  };

  const handleGuestLogin = (personaId?: string) => {
    login('Ramesh Patel', '+91 98765 43210', true, personaId);
  };

  return (
    <div className="min-h-screen bg-[#070b13] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl -z-10" />

      <div className="w-full max-w-lg glass rounded-3xl p-6 sm:p-8 relative space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto glow-green">
            <Sparkles className="w-6 h-6 text-emerald-400" />
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight font-sans">Kisan Alert 360°</h2>
          <p className="text-xs text-slate-400">Multilingual Odisha Farm Companion · Team CodeXTech</p>
        </div>

        {/* 1-Click Odisha Demo Personas for Judges */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              Instant Demo Personas (Simulated Pilot Profiles)
            </span>
          </div>

          <div className="space-y-2">
            {DEMO_PERSONAS.map((persona) => (
              <button
                key={persona.id}
                onClick={() => handleGuestLogin(persona.id)}
                className="w-full text-left p-3 rounded-2xl bg-emerald-500/5 hover:bg-emerald-500/15 border border-emerald-500/20 hover:border-emerald-500/40 transition-all flex items-center justify-between gap-3 cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-white">{persona.profile.name}</span>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 font-bold">
                      {persona.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 truncate">{persona.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-slate-800" />
          <span className="flex-shrink mx-4 text-[10px] text-slate-500 uppercase font-bold tracking-widest">or sign in with mobile</span>
          <div className="flex-grow border-t border-slate-800" />
        </div>

        {step === 'phone' ? (
          <form onSubmit={handlePhoneSubmit} className="space-y-3">
            <div>
              <label htmlFor="phone-input" className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                Mobile Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  id="phone-input"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-emerald-500/50"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Send OTP Verification
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} className="space-y-3">
            <div>
              <label htmlFor="otp-input" className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                Enter 6-Digit OTP (Demo: any 6 digits)
              </label>
              <div className="relative">
                <ShieldCheck className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  id="otp-input"
                  type="text"
                  maxLength={6}
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-emerald-500/50"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Verify OTP & Sign In
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setStep('phone')}
              className="w-full text-center text-[10px] text-slate-400 hover:text-white cursor-pointer"
            >
              Back to Phone Input
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full py-2.5 bg-slate-900/60 hover:bg-slate-900 border border-slate-800 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Mail className="w-4 h-4 text-slate-400" />
            Continue with Google SSO
          </button>

          <button
            onClick={() => handleGuestLogin('ramesh')}
            className="w-full py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <User className="w-4 h-4" />
            Bypass with Demo Guest Mode
          </button>
        </div>

        <p className="text-[10px] text-slate-500 text-center leading-relaxed">
          Kisan Alert 360° Prototype · Minimal consent-based data aligned with DPDP Act 2023.
        </p>
      </div>
    </div>
  );
};
