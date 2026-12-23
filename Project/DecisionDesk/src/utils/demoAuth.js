/* ==========================================================================
   Frontend-Only Demo Authentication Utility (LocalStorage / SessionStorage)
   IMPORTANT: This is strictly a client-side demonstration.
   - No backend, API, Firebase, or external authentication service is used.
   - Passwords are NOT protected by real server-side security.
   - No real verification or password-reset emails are ever sent.
   ========================================================================== */

export const DEMO_USERS_KEY = 'decisiondesk_demo_users_v1';
export const DEMO_SESSION_KEY = 'decisiondesk_demo_session_v1';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_RE.test(String(email || '').trim());
}

/**
 * Evaluates password strength for registration UX feedback.
 */
export function evaluatePasswordStrength(password) {
  const value = String(password || '');
  const checks = [
    { id: 'len', label: 'At least 8 characters', ok: value.length >= 8 },
    { id: 'upper', label: 'One uppercase letter', ok: /[A-Z]/.test(value) },
    { id: 'lower', label: 'One lowercase letter', ok: /[a-z]/.test(value) },
    { id: 'num', label: 'One number', ok: /\d/.test(value) },
  ];

  const metCount = checks.filter((c) => c.ok).length;
  const hasSymbol = /[^A-Za-z0-9]/.test(value);

  let level = 0;
  let label = 'Too weak';
  let tone = 'weak';

  if (value.length === 0) {
    level = 0;
    label = '';
    tone = 'empty';
  } else if (metCount <= 1 || value.length < 6) {
    level = 1;
    label = 'Weak';
    tone = 'weak';
  } else if (metCount === 2 || (metCount === 3 && value.length < 8)) {
    level = 2;
    label = 'Fair';
    tone = 'fair';
  } else if (metCount === 3 || (metCount === 4 && !hasSymbol && value.length < 12)) {
    level = 3;
    label = 'Good';
    tone = 'good';
  } else {
    level = 4;
    label = 'Strong';
    tone = 'strong';
  }

  return {
    level,
    label,
    tone,
    checks,
    isAcceptable: checks.every((c) => c.ok),
  };
}

/**
 * Simple deterministic non-plaintext encoding so raw passwords are not
 * displayed directly in DevTools LocalStorage inspection.
 * NOTE: Not real cryptographic security — frontend demonstration only.
 */
export function encodeDemoSecret(input) {
  const str = `dd_demo::${String(input || '')}`;
  let h1 = 0xdeadbeef ^ str.length;
  let h2 = 0x41c6ce57 ^ str.length;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `demo_${(h2 >>> 0).toString(16).padStart(8, '0')}${(h1 >>> 0).toString(16).padStart(8, '0')}`;
}

function getDefaultStores() {
  return {
    local: window.localStorage,
    session: window.sessionStorage,
  };
}

function readJson(store, key, fallback) {
  try {
    const raw = store.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(store, key, value) {
  try {
    store.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

function removeKey(store, key) {
  try {
    store.removeItem(key);
  } catch {
    // ignore
  }
}

export function getDemoUsers(stores = getDefaultStores()) {
  const list = readJson(stores.local, DEMO_USERS_KEY, []);
  return Array.isArray(list) ? list : [];
}

export function registerDemoUser({ fullName, email, password }, stores = getDefaultStores()) {
  const cleanName = String(fullName || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();

  if (cleanName.length < 2) {
    throw new Error('Please enter your full name (at least 2 characters).');
  }
  if (!isValidEmail(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  const strength = evaluatePasswordStrength(password);
  if (!strength.isAcceptable) {
    throw new Error('Password must be at least 8 characters and include uppercase, lowercase, and a number.');
  }

  const existing = getDemoUsers(stores);
  if (existing.some((u) => u.email.toLowerCase() === cleanEmail)) {
    throw new Error('A demo account with this email already exists. Please sign in instead.');
  }

  const newUser = {
    uid: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    displayName: cleanName,
    email: cleanEmail,
    passwordCode: encodeDemoSecret(password),
    createdAt: new Date().toISOString(),
  };

  writeJson(stores.local, DEMO_USERS_KEY, [...existing, newUser]);

  return {
    uid: newUser.uid,
    displayName: newUser.displayName,
    email: newUser.email,
    photoURL: null,
    createdAt: newUser.createdAt,
  };
}

export function loginDemoUser({ email, password, remember = true }, stores = getDefaultStores()) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const rawPassword = String(password || '');

  if (!isValidEmail(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (!rawPassword) {
    throw new Error('Please enter your password.');
  }

  const users = getDemoUsers(stores);
  const matched = users.find((u) => u.email.toLowerCase() === cleanEmail);

  if (!matched || matched.passwordCode !== encodeDemoSecret(rawPassword)) {
    throw new Error('Incorrect email or password. Please check your credentials or create a demo account.');
  }

  const sessionUser = {
    uid: matched.uid,
    displayName: matched.displayName,
    email: matched.email,
    photoURL: null,
    remember: Boolean(remember),
    signedInAt: new Date().toISOString(),
  };

  // Clear opposite store so Remember Me toggles cleanly
  removeKey(stores.local, DEMO_SESSION_KEY);
  removeKey(stores.session, DEMO_SESSION_KEY);
  writeJson(remember ? stores.local : stores.session, DEMO_SESSION_KEY, sessionUser);

  return sessionUser;
}

export function getStoredDemoSession(stores = getDefaultStores()) {
  const localSession = readJson(stores.local, DEMO_SESSION_KEY, null);
  if (localSession && localSession.uid && localSession.email) return localSession;

  const tabSession = readJson(stores.session, DEMO_SESSION_KEY, null);
  if (tabSession && tabSession.uid && tabSession.email) return tabSession;

  return null;
}

export function clearDemoSession(stores = getDefaultStores()) {
  removeKey(stores.local, DEMO_SESSION_KEY);
  removeKey(stores.session, DEMO_SESSION_KEY);
}

export function checkDemoResetRequest(email, stores = getDefaultStores()) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!isValidEmail(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }

  const exists = getDemoUsers(stores).some((u) => u.email.toLowerCase() === cleanEmail);
  return {
    email: cleanEmail,
    foundLocally: exists,
  };
}
