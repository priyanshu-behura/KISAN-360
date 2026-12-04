import type { UserProfile } from '../context/AppContext';

export interface StoredAccountRecord {
  uid: string;
  email: string;
  name: string;
  phone: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
  profile: UserProfile;
}

const ACCOUNTS_KEY = 'kisan_accounts_v1';
const PROFILES_KEY = 'kisan_account_profiles_v1';

function getFirebaseApiKey(): string {
  return (import.meta.env.VITE_FIREBASE_API_KEY as string | undefined)?.trim() || '';
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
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
  // Deterministic fallback only if WebCrypto is unavailable in older contexts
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
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, StoredAccountRecord>) : {};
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

    // Also update stored account record if local account exists
    const accounts = loadAccounts();
    const emailKey = profile.email ? normalizeEmail(profile.email) : '';
    if (emailKey && accounts[emailKey]) {
      accounts[emailKey] = {
        ...accounts[emailKey],
        name: profile.name,
        phone: profile.phone,
        profile
      };
      saveAccounts(accounts);
    }
  } catch {
    // ignore storage errors
  }
}

export type AuthActionResult =
  | { ok: true; uid: string; email: string; profile: UserProfile; provider: 'firebase' | 'local' }
  | { ok: false; code: 'invalid_email' | 'weak_password' | 'duplicate_email' | 'user_not_found' | 'wrong_password' | 'network_error'; message: string };

function mapFirebaseError(errorMsg: string): AuthActionResult {
  const upper = errorMsg.toUpperCase();
  if (upper.includes('EMAIL_EXISTS')) {
    return { ok: false, code: 'duplicate_email', message: 'An account with this email already exists. Please Sign In instead.' };
  }
  if (upper.includes('EMAIL_NOT_FOUND')) {
    return { ok: false, code: 'user_not_found', message: 'No account found with this email. Please Sign Up first.' };
  }
  if (upper.includes('INVALID_PASSWORD') || upper.includes('INVALID_LOGIN_CREDENTIALS')) {
    return { ok: false, code: 'wrong_password', message: 'Incorrect email or password. Please check and try again.' };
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
  email: string;
  phone: string;
  password: string;
  language: UserProfile['language'];
}): Promise<AuthActionResult> {
  const email = normalizeEmail(params.email);
  const name = params.name.trim();
  const phone = params.phone.trim();

  if (!isValidEmail(email)) {
    return { ok: false, code: 'invalid_email', message: 'Please enter a valid email address.' };
  }
  if (params.password.length < 6) {
    return { ok: false, code: 'weak_password', message: 'Password must be at least 6 characters long.' };
  }

  const firebaseKey = getFirebaseApiKey();
  if (firebaseKey) {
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
        email,
        name,
        phone,
        cropType: 'Paddy (Rice)',
        farmSize: '2.0 Acres',
        growthStage: 'Growing Stage',
        location: '',
        district: '',
        language: params.language,
        roleLabel: 'Farmer'
      };
      saveProfileForUid(data.localId, profile);
      return { ok: true, uid: data.localId, email, profile, provider: 'firebase' };
    } catch {
      return { ok: false, code: 'network_error', message: 'Could not reach authentication server. Please check internet connection.' };
    }
  }

  const accounts = loadAccounts();
  if (accounts[email]) {
    return { ok: false, code: 'duplicate_email', message: 'An account with this email already exists. Please Sign In instead.' };
  }

  const uid = `usr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const salt = createSalt();
  const passwordHash = await hashPasswordWithSalt(params.password, salt);
  const profile: UserProfile = {
    uid,
    email,
    name,
    phone,
    cropType: 'Paddy (Rice)',
    farmSize: '2.0 Acres',
    growthStage: 'Growing Stage',
    location: '',
    district: '',
    language: params.language,
    roleLabel: 'Farmer'
  };

  accounts[email] = {
    uid,
    email,
    name,
    phone,
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
    profile
  };
  saveAccounts(accounts);
  saveProfileForUid(uid, profile);

  return { ok: true, uid, email, profile, provider: 'local' };
}

export async function signInAccount(params: {
  identifier: string;
  password: string;
}): Promise<AuthActionResult> {
  const rawId = params.identifier.trim();
  const email = normalizeEmail(rawId);

  if (!rawId || !params.password) {
    return { ok: false, code: 'wrong_password', message: 'Please enter both your email address and password.' };
  }

  const firebaseKey = getFirebaseApiKey();
  if (firebaseKey) {
    if (!isValidEmail(email)) {
      return { ok: false, code: 'invalid_email', message: 'Please sign in with your registered email address.' };
    }
    try {
      const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(firebaseKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: params.password, returnSecureToken: true })
      });
      const data = (await res.json()) as { localId?: string; email?: string; error?: { message?: string } };
      if (!res.ok || !data.localId) {
        return mapFirebaseError(data.error?.message || 'INVALID_LOGIN_CREDENTIALS');
      }
      const existingProfile = loadSavedProfileByUid(data.localId);
      const profile: UserProfile = existingProfile || {
        uid: data.localId,
        email,
        name: email.split('@')[0] || 'Farmer',
        phone: '',
        cropType: 'Paddy (Rice)',
        farmSize: '2.0 Acres',
        growthStage: 'Growing Stage',
        location: '',
        district: '',
        language: 'English',
        roleLabel: 'Farmer'
      };
      return { ok: true, uid: data.localId, email, profile, provider: 'firebase' };
    } catch {
      return { ok: false, code: 'network_error', message: 'Could not reach authentication server. Please check internet connection.' };
    }
  }

  // Local credential store: check by email OR saved mobile digits
  const accounts = loadAccounts();
  let matchedRecord = accounts[email];

  if (!matchedRecord) {
    const cleanDigits = rawId.replace(/\D/g, '');
    if (cleanDigits.length >= 10) {
      matchedRecord = Object.values(accounts).find(
        (acc) => acc.phone && acc.phone.replace(/\D/g, '').endsWith(cleanDigits.slice(-10))
      ) as StoredAccountRecord;
    }
  }

  if (!matchedRecord) {
    return { ok: false, code: 'user_not_found', message: 'No registered account matches this email or mobile number. Please Sign Up first.' };
  }

  const attemptedHash = await hashPasswordWithSalt(params.password, matchedRecord.salt);
  if (attemptedHash !== matchedRecord.passwordHash) {
    return { ok: false, code: 'wrong_password', message: 'Incorrect password. Please try again or use Forgot Password.' };
  }

  const latestProfile = loadSavedProfileByUid(matchedRecord.uid) || matchedRecord.profile;
  return {
    ok: true,
    uid: matchedRecord.uid,
    email: matchedRecord.email,
    profile: latestProfile,
    provider: 'local'
  };
}

export async function resetAccountPassword(params: {
  email: string;
  newPassword?: string;
}): Promise<{ ok: true; mode: 'firebase_email' | 'local_updated'; message: string } | { ok: false; message: string }> {
  const email = normalizeEmail(params.email);
  if (!isValidEmail(email)) {
    return { ok: false, message: 'Please enter a valid registered email address.' };
  }

  const firebaseKey = getFirebaseApiKey();
  if (firebaseKey) {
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
  const existing = accounts[email];
  if (!existing) {
    return { ok: false, message: 'No account found for that email address.' };
  }
  if (!params.newPassword || params.newPassword.length < 6) {
    return { ok: false, message: 'Please enter a new password of at least 6 characters.' };
  }

  const salt = createSalt();
  const passwordHash = await hashPasswordWithSalt(params.newPassword, salt);
  accounts[email] = { ...existing, salt, passwordHash };
  saveAccounts(accounts);
  return { ok: true, mode: 'local_updated', message: 'Password updated! You can now Sign In with your new password.' };
}
