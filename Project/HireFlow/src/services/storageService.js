/**
 * Dedicated LocalStorage persistence layer.
 * In a future phase, methods here can be replaced with REST API calls
 * without changing UI components.
 */

const PREFIX = 'hireflow_saas_v2_';

export const STORAGE_KEYS = {
  COMPANIES: `${PREFIX}companies`,
  USERS: `${PREFIX}users`,
  JOBS: `${PREFIX}jobs`,
  CANDIDATES: `${PREFIX}candidates`,
  INTERVIEWS: `${PREFIX}interviews`,
  ACTIVITIES: `${PREFIX}activities`,
  NOTIFICATIONS: `${PREFIX}notifications`,
  PREFERENCES: `${PREFIX}preferences`,
  SESSION: `${PREFIX}session`,
};

export function loadItem(key, fallbackValue) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallbackValue;
    const parsed = JSON.parse(raw);
    return parsed ?? fallbackValue;
  } catch (error) {
    console.warn(`Storage read error for "${key}":`, error);
    return fallbackValue;
  }
}

export function saveItem(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`Storage write error for "${key}":`, error);
    return false;
  }
}

export function removeItem(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.warn(`Storage remove error for "${key}":`, error);
    return false;
  }
}

export function clearAllSaaSStorage() {
  Object.values(STORAGE_KEYS).forEach((key) => removeItem(key));
}
