// Namespaced LocalStorage / SessionStorage helpers for AccessAble (frontend-only demo)

export const STORAGE_KEYS = {
  users: 'accessable_demo_users',
  session: 'accessable_demo_session',
  saved: 'accessable_saved_places',
  recent: 'accessable_recent_places',
  reviews: 'accessable_demo_reviews',
  enquiries: 'accessable_demo_enquiries',
  preferences: 'accessable_user_preferences',
};

function safeRead(storage, key, fallback) {
  try {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWrite(storage, key, value) {
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

// Users (local demonstration accounts)
export function getDemoUsers() {
  return safeRead(localStorage, STORAGE_KEYS.users, []);
}

export function saveDemoUsers(users) {
  return safeWrite(localStorage, STORAGE_KEYS.users, users);
}

// Session (localStorage if Remember Me is enabled, else sessionStorage)
export function getStoredSession() {
  const local = safeRead(localStorage, STORAGE_KEYS.session, null);
  if (local?.userId) return { ...local, rememberMe: true };
  const temp = safeRead(sessionStorage, STORAGE_KEYS.session, null);
  if (temp?.userId) return { ...temp, rememberMe: false };
  return null;
}

export function setStoredSession(session, rememberMe) {
  localStorage.removeItem(STORAGE_KEYS.session);
  sessionStorage.removeItem(STORAGE_KEYS.session);
  const target = rememberMe ? localStorage : sessionStorage;
  return safeWrite(target, STORAGE_KEYS.session, session);
}

export function clearStoredSession() {
  localStorage.removeItem(STORAGE_KEYS.session);
  sessionStorage.removeItem(STORAGE_KEYS.session);
}

// Per-user data helpers
function readUserMap(key) {
  return safeRead(localStorage, key, {});
}

function writeUserMap(key, userId, value) {
  const map = readUserMap(key);
  map[userId] = value;
  return safeWrite(localStorage, key, map);
}

export function getSavedPlaceIds(userId) {
  if (!userId) return [];
  const map = readUserMap(STORAGE_KEYS.saved);
  return Array.isArray(map[userId]) ? map[userId] : [];
}

export function setSavedPlaceIds(userId, ids) {
  if (!userId) return false;
  return writeUserMap(STORAGE_KEYS.saved, userId, ids);
}

export function getRecentPlaceIds(userId) {
  if (!userId) return [];
  const map = readUserMap(STORAGE_KEYS.recent);
  return Array.isArray(map[userId]) ? map[userId] : [];
}

export function setRecentPlaceIds(userId, ids) {
  if (!userId) return false;
  return writeUserMap(STORAGE_KEYS.recent, userId, ids);
}

export function getUserPreferences(userId) {
  const defaults = {
    preferredFeatures: [],
    preferredCity: '',
    selectedLocation: '',
    mobilityNotes: '',
    reducedMotionNote: false,
    bio: '',
  };
  if (!userId) return defaults;
  const map = readUserMap(STORAGE_KEYS.preferences);
  return { ...defaults, ...(map[userId] || {}) };
}

export function setUserPreferences(userId, prefs) {
  if (!userId) return false;
  return writeUserMap(STORAGE_KEYS.preferences, userId, prefs);
}

// Reviews (merged with initial sample reviews)
export function getUserSubmittedReviews() {
  return safeRead(localStorage, STORAGE_KEYS.reviews, []);
}

export function saveUserSubmittedReviews(reviews) {
  return safeWrite(localStorage, STORAGE_KEYS.reviews, reviews);
}

// Enquiries (prepared locally — never transmitted)
export function getUserEnquiries(userId) {
  if (!userId) return [];
  const map = readUserMap(STORAGE_KEYS.enquiries);
  return Array.isArray(map[userId]) ? map[userId] : [];
}

export function setUserEnquiries(userId, list) {
  if (!userId) return false;
  return writeUserMap(STORAGE_KEYS.enquiries, userId, list);
}
