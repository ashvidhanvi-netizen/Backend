import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { SEEDED_REVIEWS } from '../data/reviews';
import {
  getSavedPlaceIds,
  setSavedPlaceIds,
  getRecentPlaceIds,
  setRecentPlaceIds,
  getUserPreferences,
  setUserPreferences,
  getUserSubmittedReviews,
  saveUserSubmittedReviews,
  getUserEnquiries,
  setUserEnquiries,
} from '../services/storage';

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id || null;

  const [savedIds, setSavedIdsState] = useState([]);
  const [recentIds, setRecentIdsState] = useState([]);
  const [preferences, setPreferencesState] = useState({
    preferredFeatures: [],
    preferredCity: '',
    mobilityNotes: '',
    reducedMotionNote: false,
    bio: '',
  });
  const [userReviews, setUserReviewsState] = useState(() => getUserSubmittedReviews());
  const [enquiries, setEnquiriesState] = useState([]);

  useEffect(() => {
    if (!userId) {
      setSavedIdsState([]);
      setRecentIdsState([]);
      setPreferencesState({
        preferredFeatures: [],
        preferredCity: '',
        mobilityNotes: '',
        reducedMotionNote: false,
        bio: '',
      });
      setEnquiriesState([]);
      return;
    }
    setSavedIdsState(getSavedPlaceIds(userId));
    setRecentIdsState(getRecentPlaceIds(userId));
    setPreferencesState(getUserPreferences(userId));
    setEnquiriesState(getUserEnquiries(userId));
  }, [userId]);

  const isPlaceSaved = useCallback((placeId) => savedIds.includes(placeId), [savedIds]);

  const toggleSavePlace = useCallback(
    (placeId) => {
      if (!userId) return false;
      const alreadySaved = savedIds.includes(placeId);
      const next = alreadySaved
        ? savedIds.filter((id) => id !== placeId)
        : [placeId, ...savedIds];
      setSavedIdsState(next);
      setSavedPlaceIds(userId, next);
      return !alreadySaved;
    },
    [userId, savedIds]
  );

  const removeSavedPlace = useCallback(
    (placeId) => {
      if (!userId) return;
      setSavedIdsState((prev) => {
        const next = prev.filter((id) => id !== placeId);
        setSavedPlaceIds(userId, next);
        return next;
      });
    },
    [userId]
  );

  const clearSavedPlaces = useCallback(() => {
    if (!userId) return;
    setSavedIdsState([]);
    setSavedPlaceIds(userId, []);
  }, [userId]);

  const recordPlaceView = useCallback(
    (placeId) => {
      if (!userId || !placeId) return;
      setRecentIdsState((prev) => {
        const next = [placeId, ...prev.filter((id) => id !== placeId)].slice(0, 6);
        setRecentPlaceIds(userId, next);
        return next;
      });
    },
    [userId]
  );

  const updatePreferences = useCallback(
    (partial) => {
      if (!userId) return;
      setPreferencesState((prev) => {
        const next = { ...prev, ...partial };
        setUserPreferences(userId, next);
        return next;
      });
    },
    [userId]
  );

  const allReviews = useMemo(() => {
    return [...userReviews, ...SEEDED_REVIEWS];
  }, [userReviews]);

  const getReviewsForPlace = useCallback(
    (placeId) =>
      allReviews
        .filter((r) => r.placeId === placeId)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [allReviews]
  );

  const addReview = useCallback(
    ({ placeId, rating, visitDate, highlights, comment, tip }) => {
      if (!user) return { ok: false, error: 'Please sign in to submit a demonstration review.' };
      const newReview = {
        id: `local_rev_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        placeId,
        authorId: user.id,
        authorName: user.fullName,
        rating: Number(rating),
        visitDate: visitDate || new Date().toISOString().slice(0, 10),
        createdAt: new Date().toISOString(),
        highlights: Array.isArray(highlights) ? highlights : [],
        comment: String(comment || '').trim(),
        tip: String(tip || '').trim(),
        isDemoSeed: false,
      };
      setUserReviewsState((prev) => {
        const next = [newReview, ...prev];
        saveUserSubmittedReviews(next);
        return next;
      });
      return { ok: true, review: newReview };
    },
    [user]
  );

  const deleteReview = useCallback(
    (reviewId) => {
      if (!user) return;
      setUserReviewsState((prev) => {
        const next = prev.filter((r) => !(r.id === reviewId && r.authorId === user.id));
        saveUserSubmittedReviews(next);
        return next;
      });
    },
    [user]
  );

  const saveEnquiry = useCallback(
    ({ placeId, placeName, topics, message, preferredContact }) => {
      if (!userId) return null;
      const entry = {
        id: `enq_${Date.now()}`,
        placeId,
        placeName,
        topics,
        message,
        preferredContact,
        createdAt: new Date().toISOString(),
        status: 'Draft prepared locally (not sent to venue)',
      };
      setEnquiriesState((prev) => {
        const next = [entry, ...prev];
        setUserEnquiries(userId, next);
        return next;
      });
      return entry;
    },
    [userId]
  );

  const deleteEnquiry = useCallback(
    (enquiryId) => {
      if (!userId) return;
      setEnquiriesState((prev) => {
        const next = prev.filter((e) => e.id !== enquiryId);
        setUserEnquiries(userId, next);
        return next;
      });
    },
    [userId]
  );

  return (
    <AppDataContext.Provider
      value={{
        savedIds,
        recentIds,
        preferences,
        allReviews,
        userReviews,
        enquiries,
        isPlaceSaved,
        toggleSavePlace,
        removeSavedPlace,
        clearSavedPlaces,
        recordPlaceView,
        updatePreferences,
        getReviewsForPlace,
        addReview,
        deleteReview,
        saveEnquiry,
        deleteEnquiry,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
