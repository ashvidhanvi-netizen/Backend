/* ==========================================================================
   User-Scoped LocalStorage Persistence Layer
   Stores saved comparisons, history, and UI preferences per local demo user ID
   so each registered demo account has isolated workspace data in this browser.
   ========================================================================== */

const PREFIX = 'decisiondesk_v2';

function keyFor(uid, slice) {
  return `${PREFIX}_${uid}_${slice}`;
}

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Gracefully ignore storage quota issues
  }
}

export const storage = {
  getSavedComparisons: (uid) => safeRead(keyFor(uid, 'saved'), []),
  setSavedComparisons: (uid, items) => safeWrite(keyFor(uid, 'saved'), items),

  getHistory: (uid) => safeRead(keyFor(uid, 'history'), []),
  setHistory: (uid, items) => safeWrite(keyFor(uid, 'history'), items),

  getActiveSelection: (uid) =>
    safeRead(keyFor(uid, 'selection'), { categoryId: 'companies', itemIds: [] }),
  setActiveSelection: (uid, sel) => safeWrite(keyFor(uid, 'selection'), sel),

  getPreferences: (uid) =>
    safeRead(keyFor(uid, 'prefs'), { highlightDifferences: true }),
  setPreferences: (uid, prefs) => safeWrite(keyFor(uid, 'prefs'), prefs),

  getDynamicItems: (uid) => safeRead(keyFor(uid, 'dynamic_items'), []),
  setDynamicItems: (uid, items) => safeWrite(keyFor(uid, 'dynamic_items'), items),
};
