import type { UserProfile } from '../context/AppContext';

export interface StoredAccountRecord {
  uid: string;
  phone: string;
  email: string;
  name: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
  profile: UserProfile;
}

const ACCOUNTS_KEY = 'kisan_accounts_v2';
const LEGACY_ACCOUNTS_KEY = 'kisan_accounts_v1';
const PROFILES_KEY = 'kisan_account_profiles_v1';

function getFirebaseApiKey(): string {
  return (import.meta.env.VITE_FIREBASE_API_KEY as string | undefined)?.trim() || '';
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function cleanMobileDigits(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 10);
}

export function isValidIndianMobile(mobile: string): boolean {
  return /^[6-9]\d{9}$/.test(mobile.trim());
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

async function hashPasswordWithSalt(password: string, salt: string): Promise<string> {
  const input = new TextEncoder().encode(`${salt}:${password}`);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', input);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input[i];
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

function createSalt(): string {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const arr = new Uint8Array(12);
    crypto.getRandomValues(arr);
    return Array.from(arr)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function loadAccounts(): Record<string, StoredAccountRecord> {
  try {
    const current = localStorage.getItem(ACCOUNTS_KEY);
    if (current) {
      return JSON.parse(current) as Record<string, StoredAccountRecord>;
    }
    const legacy = localStorage.getItem(LEGACY_ACCOUNTS_KEY);
    if (legacy) {
      const legacyParsed = JSON.parse(legacy) as Record<string, StoredAccountRecord>;
      const migrated: Record<string, StoredAccountRecord> = {};
      Object.values(legacyParsed).forEach((rec) => {
        const key = isValidIndianMobile(rec.phone) ? rec.phone : rec.email;
        if (key) migrated[key] = rec;
      });
      return migrated;
    }
    return {};
  } catch {
    return {};
  }
}

function saveAccounts(accounts: Record<string, StoredAccountRecord>): void {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function loadSavedProfileByUid(uid: string): UserProfile | null {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, UserProfile>;
    return map[uid] || null;
  } catch {
    return null;
  }
}

export function saveProfileForUid(uid: string, profile: UserProfile): void {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, UserProfile>) : {};
    map[uid] = profile;
    localStorage.setItem(PROFILES_KEY, JSON.stringify(map));

    const accounts = loadAccounts();
    const phoneKey = profile.phone ? profile.phone.trim() : '';
    if (phoneKey && accounts[phoneKey]) {
      accounts[phoneKey] = {
        ...accounts[phoneKey],
        name: profile.name,
        email: profile.email || accounts[phoneKey].email,
        profile
      };
      saveAccounts(accounts);
    }
  } catch {
    // ignore storage errors
  }
}

export type AuthActionResult =
  | { ok: true; uid: string; profile: UserProfile; provider: 'firebase' | 'local' }
  | {
      ok: false;
      code:
        | 'invalid_phone'
        | 'invalid_email'
        | 'weak_password'
        | 'duplicate_phone'
        | 'duplicate_email'
        | 'user_not_found'
        | 'wrong_password'
        | 'network_error';
      message: string;
    };

function mapFirebaseError(errorMsg: string): AuthActionResult {
  const upper = errorMsg.toUpperCase();
  if (upper.includes('EMAIL_EXISTS')) {
    return { ok: false, code: 'duplicate_email', message: 'An account with this email already exists. Please Sign In instead.' };
  }
  if (upper.includes('EMAIL_NOT_FOUND')) {
    return { ok: false, code: 'user_not_found', message: 'No account found with this email. Please Create Account first.' };
  }
  if (upper.includes('INVALID_PASSWORD') || upper.includes('INVALID_LOGIN_CREDENTIALS')) {
    return { ok: false, code: 'wrong_password', message: 'Incorrect login credentials or password. Please check and try again.' };
  }
  if (upper.includes('WEAK_PASSWORD')) {
    return { ok: false, code: 'weak_password', message: 'Password must be at least 6 characters long.' };
  }
  if (upper.includes('INVALID_EMAIL')) {
    return { ok: false, code: 'invalid_email', message: 'Please enter a valid email address.' };
  }
  return { ok: false, code: 'network_error', message: `Authentication failed: ${errorMsg}` };
}

export async function signUpAccount(params: {
  name: string;
  phone: string;
  email?: string;
  password: string;
  language: UserProfile['language'];
}): Promise<AuthActionResult> {
  const name = params.name.trim();
  const phone = params.phone.trim();
  const email = params.email ? normalizeEmail(params.email) : '';

  if (!isValidIndianMobile(phone)) {
    return {
      ok: false,
      code: 'invalid_phone',
      message: 'Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.'
    };
  }

  if (email && !isValidEmail(email)) {
    return { ok: false, code: 'invalid_email', message: 'Please enter a valid email address or leave email blank.' };
  }

  if (params.password.length < 6) {
    return { ok: false, code: 'weak_password', message: 'Password must be at least 6 characters long.' };
  }

  const accounts = loadAccounts();
  if (accounts[phone]) {
    return {
      ok: false,
      code: 'duplicate_phone',
      message: 'This mobile number is already registered. Please Sign In instead.'
    };
  }

  if (email && Object.values(accounts).some((a) => a.email && normalizeEmail(a.email) === email)) {
    return {
      ok: false,
      code: 'duplicate_email',
      message: 'An account with this email already exists. Please Sign In instead.'
    };
  }

  const firebaseKey = getFirebaseApiKey();
  if (firebaseKey && email) {
    try {
      const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${encodeURIComponent(firebaseKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: params.password, returnSecureToken: true })
      });
      const data = (await res.json()) as { localId?: string; error?: { message?: string } };
      if (!res.ok || !data.localId) {
        return mapFirebaseError(data.error?.message || 'SIGNUP_FAILED');
      }
      const profile: UserProfile = {
        uid: data.localId,
        phone,
        email,
        name,
        onboardingCompleted: false,
        cropType: '',
        farmSize: '',
        growthStage: '',
        location: '',
        district: '',
        language: params.language,
        roleLabel: 'Farmer'
      };
      const salt = createSalt();
      const passwordHash = await hashPasswordWithSalt(params.password, salt);
      accounts[phone] = { uid: data.localId, phone, email, name, salt, passwordHash, createdAt: new Date().toISOString(), profile };
      saveAccounts(accounts);
      saveProfileForUid(data.localId, profile);
      return { ok: true, uid: data.localId, profile, provider: 'firebase' };
    } catch {
      return { ok: false, code: 'network_error', message: 'Could not reach authentication server. Please check internet connection.' };
    }
  }

  const uid = `usr_${phone}_${Date.now().toString(36)}`;
  const salt = createSalt();
  const passwordHash = await hashPasswordWithSalt(params.password, salt);
  const profile: UserProfile = {
    uid,
    phone,
    ...(email ? { email } : {}),
    name,
    onboardingCompleted: false,
    cropType: '',
    farmSize: '',
    growthStage: '',
    location: '',
    district: '',
    language: params.language,
    roleLabel: 'Farmer'
  };

  accounts[phone] = {
    uid,
    phone,
    email,
    name,
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
    profile
  };
  saveAccounts(accounts);
  saveProfileForUid(uid, profile);

  return { ok: true, uid, profile, provider: 'local' };
}

export async function signInAccount(params: {
  identifier: string;
  password: string;
}): Promise<AuthActionResult> {
  const rawId = params.identifier.trim();

  if (!rawId || !params.password) {
    return { ok: false, code: 'wrong_password', message: 'Please enter your mobile number (or email) and password.' };
  }

  const looksLikeEmail = rawId.includes('@');
  if (looksLikeEmail) {
    if (!isValidEmail(rawId)) {
      return { ok: false, code: 'invalid_email', message: 'Please enter a valid email address.' };
    }
  } else if (!isValidIndianMobile(rawId)) {
    return {
      ok: false,
      code: 'invalid_phone',
      message: 'Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.'
    };
  }

  const firebaseKey = getFirebaseApiKey();
  if (firebaseKey && looksLikeEmail) {
    const email = normalizeEmail(rawId);
    try {
      const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(firebaseKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: params.password, returnSecureToken: true })
      });
      const data = (await res.json()) as { localId?: string; error?: { message?: string } };
      if (!res.ok || !data.localId) {
        return mapFirebaseError(data.error?.message || 'INVALID_LOGIN_CREDENTIALS');
      }
      const existingProfile = loadSavedProfileByUid(data.localId);
      const profile: UserProfile = existingProfile || {
        uid: data.localId,
        email,
        name: email.split('@')[0] || 'Farmer',
        phone: '',
        onboardingCompleted: false,
        cropType: '',
        farmSize: '',
        growthStage: '',
        location: '',
        district: '',
        language: 'English',
        roleLabel: 'Farmer'
      };
      return { ok: true, uid: data.localId, profile, provider: 'firebase' };
    } catch {
      return { ok: false, code: 'network_error', message: 'Could not reach authentication server. Please check internet connection.' };
    }
  }

  const accounts = loadAccounts();
  let matchedRecord: StoredAccountRecord | undefined;

  if (looksLikeEmail) {
    const targetEmail = normalizeEmail(rawId);
    matchedRecord = Object.values(accounts).find((acc) => acc.email && normalizeEmail(acc.email) === targetEmail);
  } else {
    matchedRecord = accounts[rawId] || Object.values(accounts).find((acc) => acc.phone === rawId);
  }

  if (!matchedRecord) {
    return {
      ok: false,
      code: 'user_not_found',
      message: 'No registered account matches this mobile number or email. Please Create Account first.'
    };
  }

  const attemptedHash = await hashPasswordWithSalt(params.password, matchedRecord.salt);
  if (attemptedHash !== matchedRecord.passwordHash) {
    return { ok: false, code: 'wrong_password', message: 'Incorrect password. Please try again or use Forgot Password.' };
  }

  const latestProfile = loadSavedProfileByUid(matchedRecord.uid) || matchedRecord.profile;
  return {
    ok: true,
    uid: matchedRecord.uid,
    profile: latestProfile,
    provider: 'local'
  };
}

export async function resetAccountPassword(params: {
  identifier: string;
  newPassword?: string;
}): Promise<{ ok: true; mode: 'firebase_email' | 'local_updated'; message: string } | { ok: false; message: string }> {
  const rawId = params.identifier.trim();
  const looksLikeEmail = rawId.includes('@');

  if (looksLikeEmail) {
    if (!isValidEmail(rawId)) {
      return { ok: false, message: 'Please enter a valid registered email address.' };
    }
  } else if (!isValidIndianMobile(rawId)) {
    return { ok: false, message: 'Please enter a valid 10-digit registered mobile number starting with 6–9.' };
  }

  const firebaseKey = getFirebaseApiKey();
  if (firebaseKey && looksLikeEmail) {
    const email = normalizeEmail(rawId);
    try {
      const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${encodeURIComponent(firebaseKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestType: 'PASSWORD_RESET', email })
      });
      const data = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        const mapped = mapFirebaseError(data.error?.message || 'RESET_FAILED');
        return { ok: false, message: mapped.ok ? 'Could not reset password.' : mapped.message };
      }
      return { ok: true, mode: 'firebase_email', message: `Password reset instructions sent to ${email}.` };
    } catch {
      return { ok: false, message: 'Could not reach server to send reset email.' };
    }
  }

  const accounts = loadAccounts();
  let matchedKey = '';
  if (looksLikeEmail) {
    const targetEmail = normalizeEmail(rawId);
    const found = Object.entries(accounts).find(([, acc]) => acc.email && normalizeEmail(acc.email) === targetEmail);
    if (found) matchedKey = found[0];
  } else if (accounts[rawId]) {
    matchedKey = rawId;
  } else {
    const found = Object.entries(accounts).find(([, acc]) => acc.phone === rawId);
    if (found) matchedKey = found[0];
  }

  if (!matchedKey) {
    return { ok: false, message: 'No registered account found for that mobile number or email.' };
  }

  if (!params.newPassword || params.newPassword.length < 6) {
    return { ok: false, message: 'Please enter a new password of at least 6 characters.' };
  }

  const salt = createSalt();
  const passwordHash = await hashPasswordWithSalt(params.newPassword, salt);
  accounts[matchedKey] = { ...accounts[matchedKey], salt, passwordHash };
  saveAccounts(accounts);
  return { ok: true, mode: 'local_updated', message: 'Password updated! You can now Sign In with your new password.' };
}
