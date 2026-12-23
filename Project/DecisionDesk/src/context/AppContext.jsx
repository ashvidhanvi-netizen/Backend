import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getItemById } from '../data/datasets';
import { storage } from '../utils/storage';
import { useAuth } from './AuthContext';

const AppContext = createContext(null);
const MAX_COMPARE_ITEMS = 4;

export function AppProvider({ children }) {
  const { user } = useAuth();
  const uid = user?.uid || null;

  const [activeSelection, setActiveSelection] = useState({ categoryId: 'companies', itemIds: [] });
  const [savedComparisons, setSavedComparisons] = useState([]);
  const [history, setHistory] = useState([]);
  const [preferences, setPreferences] = useState({ highlightDifferences: true });
  const [dynamicItems, setDynamicItems] = useState([]);
  const [toasts, setToasts] = useState([]);

  // Load user-scoped workspace data when authenticated user changes
  useEffect(() => {
    if (!uid) {
      setActiveSelection({ categoryId: 'companies', itemIds: [] });
      setSavedComparisons([]);
      setHistory([]);
      setPreferences({ highlightDifferences: true });
      setDynamicItems([]);
      return;
    }
    setActiveSelection(storage.getActiveSelection(uid));
    setSavedComparisons(storage.getSavedComparisons(uid));
    setHistory(storage.getHistory(uid));
    setPreferences(storage.getPreferences(uid));
    setDynamicItems(storage.getDynamicItems(uid));
  }, [uid]);

  // Persist user-scoped workspace data
  useEffect(() => {
    if (uid) storage.setActiveSelection(uid, activeSelection);
  }, [uid, activeSelection]);

  useEffect(() => {
    if (uid) storage.setSavedComparisons(uid, savedComparisons);
  }, [uid, savedComparisons]);

  useEffect(() => {
    if (uid) storage.setHistory(uid, history);
  }, [uid, history]);

  useEffect(() => {
    if (uid) storage.setPreferences(uid, preferences);
  }, [uid, preferences]);

  useEffect(() => {
    if (uid) storage.setDynamicItems(uid, dynamicItems);
  }, [uid, dynamicItems]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, variant = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  /**
   * Registers a live-searched (Wikipedia) or custom user-created item into
   * user-scoped storage so it works everywhere (Compare, Tray, Saved, History).
   */
  const registerDynamicItem = useCallback((item) => {
    if (!item || !item.id) return null;
    setDynamicItems((prev) => {
      if (prev.some((existing) => existing.id === item.id)) {
        return prev.map((existing) => (existing.id === item.id ? item : existing));
      }
      return [item, ...prev].slice(0, 60);
    });
    return item;
  }, []);

  /**
   * Resolves an item ID across both the curated catalog and user-saved live/custom items.
   */
  const resolveItemById = useCallback(
    (id) => {
      if (!id) return null;
      return getItemById(id) || dynamicItems.find((d) => d.id === id) || null;
    },
    [dynamicItems]
  );

  /**
   * Supports BOTH `toggleCompareItem(categoryId, itemIdString)` and
   * `toggleCompareItem(categoryId, fullItemObject)` for live/custom entries.
   */
  const toggleCompareItem = useCallback(
    (categoryId, itemOrId) => {
      const isObj = typeof itemOrId === 'object' && itemOrId !== null;
      const item = isObj ? itemOrId : resolveItemById(itemOrId);
      const itemId = isObj ? itemOrId.id : itemOrId;

      if (isObj) {
        registerDynamicItem(itemOrId);
      }

      setActiveSelection((prev) => {
        if (prev.categoryId !== categoryId) {
          showToast(`Started a new ${categoryId} comparison with ${item?.name || 'option'}.`, 'info');
          return { categoryId, itemIds: [itemId] };
        }
        if (prev.itemIds.includes(itemId)) {
          showToast(`Removed ${item?.name || 'option'} from comparison.`, 'info');
          return {
            ...prev,
            itemIds: prev.itemIds.filter((id) => id !== itemId),
          };
        }
        if (prev.itemIds.length >= MAX_COMPARE_ITEMS) {
          showToast(`You can compare up to ${MAX_COMPARE_ITEMS} options side by side.`, 'warning');
          return prev;
        }
        showToast(`Added ${item?.name || 'option'} to comparison.`, 'success');
        return {
          ...prev,
          itemIds: [...prev.itemIds, itemId],
        };
      });
    },
    [showToast, resolveItemById, registerDynamicItem]
  );

  const removeCompareItem = useCallback((itemId) => {
    setActiveSelection((prev) => ({
      ...prev,
      itemIds: prev.itemIds.filter((id) => id !== itemId),
    }));
  }, []);

  const clearCompareSelection = useCallback(() => {
    setActiveSelection((prev) => ({ ...prev, itemIds: [] }));
  }, []);

  const loadComparisonSet = useCallback((categoryId, itemIds) => {
    setActiveSelection({ categoryId, itemIds: itemIds.slice(0, MAX_COMPARE_ITEMS) });
  }, []);

  const recordHistoryView = useCallback((categoryId, itemIds) => {
    if (!itemIds || itemIds.length < 2) return;
    const signature = [...itemIds].sort().join('|');
    setHistory((prev) => {
      const withoutDup = prev.filter(
        (h) => !(h.categoryId === categoryId && [...h.itemIds].sort().join('|') === signature)
      );
      return [
        {
          id: `hist-${Date.now()}`,
          categoryId,
          itemIds: [...itemIds],
          viewedAt: new Date().toISOString(),
        },
        ...withoutDup,
      ].slice(0, 20);
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    showToast('Comparison history cleared.', 'info');
  }, [showToast]);

  const removeHistoryItem = useCallback((id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const saveComparison = useCallback(
    ({ title, categoryId, itemIds, priorities, note }) => {
      const entry = {
        id: `saved-${Date.now()}`,
        title: title.trim(),
        categoryId,
        itemIds: [...itemIds],
        priorities: priorities ? [...priorities] : [],
        note: (note || '').trim(),
        createdAt: new Date().toISOString(),
      };
      setSavedComparisons((prev) => [entry, ...prev]);
      showToast(`Saved "${entry.title}" to My Comparisons.`, 'success');
      return entry;
    },
    [showToast]
  );

  const deleteSavedComparison = useCallback(
    (id) => {
      setSavedComparisons((prev) => prev.filter((s) => s.id !== id));
      showToast('Deleted saved comparison.', 'info');
    },
    [showToast]
  );

  const updatePreferences = useCallback((partial) => {
    setPreferences((prev) => ({ ...prev, ...partial }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        activeSelection,
        savedComparisons,
        history,
        preferences,
        dynamicItems,
        toasts,
        maxCompareItems: MAX_COMPARE_ITEMS,
        registerDynamicItem,
        resolveItemById,
        toggleCompareItem,
        removeCompareItem,
        clearCompareSelection,
        loadComparisonSet,
        recordHistoryView,
        clearHistory,
        removeHistoryItem,
        saveComparison,
        deleteSavedComparison,
        updatePreferences,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
