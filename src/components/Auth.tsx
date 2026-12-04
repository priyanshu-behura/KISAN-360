import React, { useState } from 'react';
import {
  Sprout,
  Phone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  User,
  Users,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { DEMO_PERSONAS, useApp, type Language } from '../context/AppContext';
import {
  cleanMobileDigits,
  isValidEmail,
  isValidIndianMobile,
  resetAccountPassword,
  signInAccount,
  signUpAccount
} from '../utils/authStore';

type AuthMode = 'signin' | 'signup' | 'forgot';

export const Auth: React.FC = () => {
  const { login, loginWithAccount, language, setLanguage } = useApp();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [optionalEmail, setOptionalEmail] = useState('');
  const [signInIdentifier, setSignInIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showDemoList, setShowDemoList] = useState(false);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setErrorMsg('');
    setSuccessMsg('');
  };

  const invalidMobileText =
    language === 'Hindi'
      ? 'कृपया 6, 7, 8 या 9 से शुरू होने वाला सही 10 अंकों का मोबाइल नंबर डालें।'
      : language === 'Odia'
        ? 'ଦୟାକରି 6, 7, 8 କିମ୍ବା 9 ରୁ ଆରମ୍ଭ ହେଉଥିବା ୧୦ ଅଙ୍କ ବିଶିଷ୍ଟ ସଠିକ୍ ମୋବାଇଲ୍ ନମ୍ବର ଦିଅନ୍ତୁ।'
        : 'Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.';

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const trimmed = signInIdentifier.trim();
    if (!trimmed.includes('@') && !isValidIndianMobile(trimmed)) {
      setErrorMsg(invalidMobileText);
      return;
    }

    setLoading(true);
    try {
      const res = await signInAccount({
        identifier: trimmed,
        password
      });
      if (!res.ok) {
        setErrorMsg(res.message);
        return;
      }
      loginWithAccount(res.profile);
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!fullName.trim()) {
      setErrorMsg(
        language === 'Hindi'
          ? 'कृपया अपना पूरा नाम लिखें।'
          : language === 'Odia'
            ? 'ଦୟାକରି ଆପଣଙ୍କ ସମ୍ପୂର୍ଣ୍ଣ ନାମ ଲେଖନ୍ତୁ।'
            : 'Please enter your full name.'
      );
      return;
    }

    if (!isValidIndianMobile(mobileNumber)) {
      setErrorMsg(invalidMobileText);
      return;
    }

    if (optionalEmail.trim() && !isValidEmail(optionalEmail)) {
      setErrorMsg(
        language === 'Hindi'
          ? 'कृपया सही ईमेल लिखें या इसे खाली छोड़ दें।'
          : language === 'Odia'
            ? 'ଦୟାକରି ସଠିକ୍ ଇମେଲ୍ ଦିଅନ୍ତୁ କିମ୍ବା ଖାଲି ଛାଡ଼ନ୍ତୁ।'
            : 'Please enter a valid email address or leave it blank.'
      );
      return;
    }

    if (password.length < 6) {
      setErrorMsg(
        language === 'Hindi'
          ? 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।'
          : language === 'Odia'
            ? 'ପାସୱାର୍ଡ ଅତି କମରେ ୬ ଅକ୍ଷରର ହେବା ଦରକାର।'
            : 'Password must be at least 6 characters long.'
      );
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg(
        language === 'Hindi'
          ? 'दोनों पासवर्ड एक जैसे नहीं हैं।'
          : language === 'Odia'
            ? 'ଦୁଇଟି ପାସୱାର୍ଡ ସମାନ ନୁହେଁ।'
            : 'Passwords do not match. Please enter the same password.'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await signUpAccount({
        name: fullName,
        phone: mobileNumber,
        email: optionalEmail,
        password,
        language
      });
      if (!res.ok) {
        setErrorMsg(res.message);
        return;
      }
      loginWithAccount(res.profile);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const trimmed = signInIdentifier.trim();
    if (!trimmed.includes('@') && !isValidIndianMobile(trimmed)) {
      setErrorMsg(invalidMobileText);
      return;
    }

    setLoading(true);
    try {
      const res = await resetAccountPassword({
        identifier: trimmed,
        newPassword: password
      });
      if (!res.ok) {
        setErrorMsg(res.message);
        return;
      }
      setSuccessMsg(res.message);
      setPassword('');
      setConfirmPassword('');
      setMode('signin');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestDemo = (personaId?: string) => {
    login('Ramesh Patel', '9876543210', true, personaId);
  };

  const labels = {
    welcome:
      language === 'Hindi'
        ? 'अपने खेती खाते में आएं'
        : language === 'Odia'
          ? 'ଆପଣଙ୍କ ଚାଷ ଖାତା ଖୋଲନ୍ତୁ'
          : 'Welcome to Your Farm Companion',
    signIn: language === 'Hindi' ? 'साइन इन' : language === 'Odia' ? 'ସାଇନ୍ ଇନ୍' : 'Sign In',
    signUp: language === 'Hindi' ? 'नया खाता बनाएं' : language === 'Odia' ? 'ନୂଆ ଖାତା ଖୋଲନ୍ତୁ' : 'Create Account',
    forgot: language === 'Hindi' ? 'पासवर्ड भूल गए?' : language === 'Odia' ? 'ପାସୱାର୍ଡ ଭୁଲିଗଲେ?' : 'Forgot Password?',
    fullName: language === 'Hindi' ? 'पूरा नाम *' : language === 'Odia' ? 'ସମ୍ପୂର୍ଣ୍ଣ ନାମ *' : 'Full Name *',
    mobileRequired:
      language === 'Hindi'
        ? 'मोबाइल नंबर (10 अंक, 6–9 से शुरू) *'
        : language === 'Odia'
          ? 'ମୋବାଇଲ୍ ନମ୍ବର (୧୦ ଅଙ୍କ, 6–9 ରୁ ଆରମ୍ଭ) *'
          : 'Mobile Number (10 digits, starts 6–9) *',
    emailOptional:
      language === 'Hindi'
        ? 'ईमेल पता (वैकल्पिक)'
        : language === 'Odia'
          ? 'ଇମେଲ୍ ଠିକଣା (ଇଚ୍ଛାଧୀନ)'
          : 'Email Address (Optional)',
    mobileOrEmail:
      language === 'Hindi'
        ? 'मोबाइल नंबर (10 अंक) या ईमेल *'
        : language === 'Odia'
          ? 'ମୋବାଇଲ୍ ନମ୍ବର (୧୦ ଅଙ୍କ) କିମ୍ବା ଇମେଲ୍ *'
          : '10-Digit Mobile Number (or Optional Email) *',
    password: language === 'Hindi' ? 'पासवर्ड *' : language === 'Odia' ? 'ପାସୱାର୍ଡ *' : 'Password *',
    confirmPassword:
      language === 'Hindi' ? 'पासवर्ड दोबारा लिखें *' : language === 'Odia' ? 'ପାସୱାର୍ଡ ପୁଣି ଲେଖନ୍ତୁ *' : 'Confirm Password *',
    newPassword: language === 'Hindi' ? 'नया पासवर्ड (6+ अक्षर) *' : language === 'Odia' ? 'ନୂଆ ପାସୱାର୍ଡ (୬+ ଅକ୍ଷର) *' : 'New Password (min 6 chars) *'
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6" style={{ background: 'var(--bg-base)' }}>
      <div
        className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden border shadow-xl"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        {/* Left Deep Forest Green Welcome Panel */}
        <div className="lg:col-span-5 p-7 sm:p-10 text-white flex flex-col justify-between gap-8" style={{ background: 'var(--bg-hero)' }}>
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
              <Sprout className="w-6 h-6 text-amber-300" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight font-display">
              Kisan Alert 360°
            </h1>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              {language === 'Hindi'
                ? 'फसल की सेहत, पानी का प्लान, मौसम और सरकारी योजनाओं का आसान साथी।'
                : language === 'Odia'
                  ? 'ଫସଲ ସ୍ୱାସ୍ଥ୍ୟ, ପାଣି ଯୋଜନା, ପାଗ ଏବଂ ସରକାରୀ ଯୋଜନାର ସହଜ ସାଥୀ।'
                  : 'Simple daily help for crop care, water planning, village alerts, and government schemes.'}
            </p>
          </div>

          <div className="space-y-3 text-sm text-emerald-100">
            {[
              language === 'Hindi'
                ? 'अंग्रेज़ी, हिन्दी और ଓଡ଼ିଆ में उपलब्ध'
                : language === 'Odia'
                  ? 'ଇଂରାଜୀ, ହିନ୍ଦୀ ଏବଂ ଓଡ଼ିଆରେ ଉପଲବ୍ଧ'
                  : 'Full English, हिन्दी & ଓଡ଼ିଆ support',
              language === 'Hindi'
                ? 'अपने 10 अंकों के मोबाइल नंबर से आसान लॉगिन'
                : language === 'Odia'
                  ? 'ଆପଣଙ୍କ ୧୦ ଅଙ୍କ ମୋବାଇଲ୍ ନମ୍ବରରେ ସହଜ ଲଗଇନ୍'
                  : 'Simple login with your 10-digit mobile number',
              language === 'Hindi'
                ? 'आपका खाता व खेत डेटा सुरक्षित रहता है'
                : language === 'Odia'
                  ? 'ଆପଣଙ୍କ ଖାତା ଓ ଜମି ତଥ୍ୟ ସୁରକ୍ଷିତ ରହେ'
                  : 'Your saved profile & farm records stay yours'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sign-In / Sign-Up Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
              {labels.welcome}
            </h2>
            <div className="flex p-1 rounded-xl border gap-1" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              {([
                { id: 'English', label: 'EN' },
                { id: 'Hindi', label: 'हिन्दी' },
                { id: 'Odia', label: 'ଓଡ଼ିଆ' }
              ] as Array<{ id: Language; label: string }>).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    language === opt.id ? 'text-white' : ''
                  }`}
                  style={language === opt.id ? { background: 'var(--bg-hero)' } : { color: 'var(--text-secondary)' }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clear Sign In / Create Account Tabs */}
          <div
            className="grid grid-cols-2 p-1 rounded-2xl border gap-1"
            style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={() => switchMode('signin')}
              className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                mode === 'signin' ? 'text-white shadow-xs' : ''
              }`}
              style={mode === 'signin' ? { background: 'var(--bg-hero)' } : { color: 'var(--text-secondary)' }}
            >
              {labels.signIn}
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                mode === 'signup' ? 'text-white shadow-xs' : ''
              }`}
              style={mode === 'signup' ? { background: 'var(--bg-hero)' } : { color: 'var(--text-secondary)' }}
            >
              {labels.signUp}
            </button>
          </div>

          {/* Error & Success Feedback */}
          {errorMsg && (
            <div className="p-3.5 rounded-xl border border-red-300 bg-red-50 dark:bg-red-500/10 dark:border-red-500/30 flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-red-800 dark:text-red-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 dark:border-emerald-500/30 flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-emerald-900 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* SIGN IN FORM */}
          {mode === 'signin' && (
            <form onSubmit={handleSignIn} className="space-y-3.5">
              <div>
                <label htmlFor="auth-signin-id" className="block text-xs font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  {labels.mobileOrEmail}
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                  <input
                    id="auth-signin-id"
                    type="text"
                    placeholder="9876543210"
                    value={signInIdentifier}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSignInIdentifier(val.includes('@') || /[a-zA-Z]/.test(val) ? val : cleanMobileDigits(val));
                    }}
                    className="w-full border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="auth-signin-pass" className="text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
                    {labels.password}
                  </label>
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    className="text-xs font-bold cursor-pointer hover:underline"
                    style={{ color: 'var(--brand-accent)' }}
                  >
                    {labels.forgot}
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                  <input
                    id="auth-signin-pass"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border rounded-xl py-3 pl-10 pr-10 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 p-0.5 cursor-pointer"
                    style={{ color: 'var(--text-muted)' }}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                style={{ background: 'var(--bg-hero)' }}
              >
                <span>{loading ? 'Signing In...' : labels.signIn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* CREATE ACCOUNT (SIGN UP) FORM */}
          {mode === 'signup' && (
            <form onSubmit={handleSignUp} className="space-y-3">
              <div>
                <label htmlFor="auth-signup-name" className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  {labels.fullName}
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                  <input
                    id="auth-signup-name"
                    type="text"
                    placeholder="e.g. Ramesh Patel"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="auth-signup-phone" className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                    {labels.mobileRequired}
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                    <input
                      id="auth-signup-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="9876543210"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(cleanMobileDigits(e.target.value))}
                      className="w-full border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none"
                      style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="auth-signup-email" className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                    {labels.emailOptional}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                    <input
                      id="auth-signup-email"
                      type="email"
                      placeholder="farmer@example.com"
                      value={optionalEmail}
                      onChange={(e) => setOptionalEmail(e.target.value)}
                      className="w-full border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none"
                      style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="auth-signup-pass" className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                    {labels.password}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                    <input
                      id="auth-signup-pass"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Min 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full border rounded-xl py-3 pl-10 pr-10 text-sm focus:outline-none"
                      style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 p-0.5 cursor-pointer"
                      style={{ color: 'var(--text-muted)' }}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="auth-signup-confirm" className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                    {labels.confirmPassword}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                    <input
                      id="auth-signup-confirm"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Repeat password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none"
                      style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                style={{ background: 'var(--bg-hero)' }}
              >
                <span>{loading ? 'Creating Account...' : labels.signUp}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* FORGOT PASSWORD FORM */}
          {mode === 'forgot' && (
            <form onSubmit={handleForgotSubmit} className="space-y-3.5">
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Enter your registered 10-digit mobile number (or email) to set a new password.
              </p>

              <div>
                <label htmlFor="auth-reset-id" className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  {labels.mobileOrEmail}
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                  <input
                    id="auth-reset-id"
                    type="text"
                    placeholder="9876543210"
                    value={signInIdentifier}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSignInIdentifier(val.includes('@') || /[a-zA-Z]/.test(val) ? val : cleanMobileDigits(val));
                    }}
                    className="w-full border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="auth-reset-pass" className="block text-xs font-bold mb-1" style={{ color: 'var(--text-secondary)' }}>
                  {labels.newPassword}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                  <input
                    id="auth-reset-pass"
                    type="password"
                    placeholder="New password (6+ characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none"
                    style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                  style={{ background: 'var(--bg-hero)' }}
                >
                  {loading ? 'Updating...' : 'Reset Password'}
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('signin')}
                  className="px-4 py-3 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer"
                  style={{ borderColor: 'var(--border-muted)', color: 'var(--text-secondary)' }}
                >
                  Back to Sign In
                </button>
              </div>
            </form>
          )}

          {/* Optional Demo Farm Preview Bar */}
          <div className="pt-3 border-t space-y-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setShowDemoList(!showDemoList)}
                className="text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                style={{ color: 'var(--brand-accent)' }}
              >
                <Users className="w-4 h-4" />
                <span>
                  {language === 'Hindi'
                    ? 'या डेमो खेत देखें (बिना खाता)'
                    : language === 'Odia'
                      ? 'କିମ୍ବା ଡେମୋ ଜମି ଦେଖନ୍ତୁ'
                      : 'Or Preview Sample Demo Farms'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleGuestDemo('ramesh')}
                className="px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
              >
                Quick Demo Preview
              </button>
            </div>

            {showDemoList && (
              <div className="grid grid-cols-1 gap-2 pt-1">
                {DEMO_PERSONAS.map((persona) => (
                  <button
                    key={persona.id}
                    type="button"
                    onClick={() => handleGuestDemo(persona.id)}
                    className="w-full text-left p-3 rounded-xl border hover:border-emerald-700 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                    style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs sm:text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                          {persona.profile.name}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-700/12 text-emerald-800 dark:text-emerald-300 font-bold">
                          {persona.badge}
                        </span>
                      </div>
                      <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-secondary)' }}>
                        {persona.description}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--brand-primary)' }} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
