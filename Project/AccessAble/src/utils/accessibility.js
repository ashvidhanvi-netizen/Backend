import { ACCESSIBILITY_FEATURES } from '../data/categories';

export function countAvailableFeatures(place) {
  if (!place?.facilities) return 0;
  return ACCESSIBILITY_FEATURES.reduce((count, feat) => {
    return count + (place.facilities[feat.key] === 'yes' ? 1 : 0);
  }, 0);
}

export function countKnownFeatures(place) {
  if (!place?.facilities) return 0;
  return ACCESSIBILITY_FEATURES.reduce((count, feat) => {
    return count + (place.facilities[feat.key] !== 'unknown' ? 1 : 0);
  }, 0);
}

export function getMatchesPreferenceScore(place, preferredKeys = []) {
  if (!preferredKeys.length) return 0;
  return preferredKeys.reduce((score, key) => {
    if (place.facilities?.[key] === 'yes') return score + 2;
    if (place.facilities?.[key] === 'limited') return score + 0.5;
    return score;
  }, 0);
}

export function formatDisplayDate(dateStr) {
  if (!dateStr) return 'Not listed';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getAverageRating(reviews = []) {
  if (!reviews.length) return null;
  const sum = reviews.reduce((acc, r) => acc + (Number(r.rating) || 0), 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function getUserInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'AA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
