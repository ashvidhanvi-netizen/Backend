/* ==========================================================================
   Unified Catalog Index, Strict Location-Aware Search, Facet Filtering,
   Sorting & Autocomplete Suggestions (70 Sourced Sample Records)
   ========================================================================== */

import { COMPANIES_DATA } from './catalog/companies.js';
import { COLLEGES_DATA } from './catalog/colleges.js';
import { EXTRA_COLLEGES } from './catalog/collegesExtra.js';
import { TRAVEL_DATA } from './catalog/travel.js';
import { EXTRA_TRAVEL } from './catalog/travelExtra.js';
import { ELECTRONICS_DATA } from './catalog/electronics.js';
import { SUBSCRIPTIONS_DATA } from './catalog/subscriptions.js';
import { COURSES_DATA } from './catalog/courses.js';

export const DATASET = {
  companies: COMPANIES_DATA,
  colleges: [...COLLEGES_DATA, ...EXTRA_COLLEGES],
  travel: [...TRAVEL_DATA, ...EXTRA_TRAVEL],
  electronics: ELECTRONICS_DATA,
  subscriptions: SUBSCRIPTIONS_DATA,
  courses: COURSES_DATA,
};

export function getItemsByCategory(categoryId) {
  return DATASET[categoryId] || [];
}

export function getAllItems() {
  return Object.values(DATASET).flat();
}

export function getItemById(id) {
  return getAllItems().find((item) => item.id === id) || null;
}

export function getCatalogStats() {
  const counts = {};
  let total = 0;
  for (const [key, list] of Object.entries(DATASET)) {
    counts[key] = list.length;
    total += list.length;
  }
  return { counts, total };
}

/**
 * Dynamically extracts unique locations for the selected category (or all).
 */
export function getAvailableLocations(categoryId = 'all') {
  const items = categoryId === 'all' ? getAllItems() : getItemsByCategory(categoryId);
  const set = new Set();
  items.forEach((item) => {
    (item.locations || []).forEach((loc) => set.add(loc));
  });
  const list = Array.from(set).sort((a, b) => a.localeCompare(b));
  // Float Chennai & Bengaluru to the top for convenience when present
  const priority = ['Chennai', 'Bengaluru', 'Hyderabad', 'Pune', 'Mumbai', 'Coimbatore'];
  return list.sort((a, b) => {
    const ia = priority.indexOf(a);
    const ib = priority.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b);
  });
}

export function getAvailableFacets(categoryId = 'all') {
  if (categoryId === 'all') return [];
  const items = getItemsByCategory(categoryId);
  return Array.from(new Set(items.map((i) => i.facet).filter(Boolean))).sort();
}

export function getAvailableSecondaryFacets(categoryId = 'all') {
  if (categoryId === 'all') return [];
  const items = getItemsByCategory(categoryId);
  return Array.from(new Set(items.map((i) => i.secondaryFacet).filter(Boolean))).sort();
}

/**
 * Strict, multi-facet, location-aware search + sort engine.
 * When a location (e.g., "Chennai") is selected, ONLY items whose `locations`
 * array genuinely contains that location are returned.
 */
export function searchCatalog({
  query = '',
  category = 'all',
  location = 'all',
  facet = 'all',
  secondaryFacet = 'all',
  sortBy = 'relevance',
} = {}) {
  const base = category === 'all' ? getAllItems() : getItemsByCategory(category);
  const q = query.trim().toLowerCase();
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
  const locLower = location !== 'all' ? location.toLowerCase() : null;

  const scored = [];

  for (const item of base) {
    // 1. Strict location filtering
    if (locLower) {
      const hasLoc = (item.locations || []).some((l) => l.toLowerCase() === locLower);
      if (!hasLoc) continue;
    }

    // 2. Primary facet filtering (Industry, College Type, Device Type, Trip Style, etc.)
    if (facet !== 'all' && item.facet !== facet) continue;

    // 3. Secondary facet filtering (Brand, Fresher Hiring, Specialisation, etc.)
    if (secondaryFacet !== 'all' && item.secondaryFacet !== secondaryFacet) continue;

    // 4. Tokenized relevance search across name, subtitle, tags, roles, courses, locations & specs
    let score = 1;
    if (tokens.length > 0) {
      const searchable = [
        item.name,
        item.subtitle,
        item.summary,
        item.facet,
        item.secondaryFacet,
        ...(item.locations || []),
        ...(item.tags || []),
        ...(item.roles || []),
        ...(item.courses || []),
        ...Object.values(item.specs || {}),
      ]
        .join(' ')
        .toLowerCase();

      const allMatch = tokens.every((tok) => searchable.includes(tok));
      if (!allMatch) continue;

      const nameLower = item.name.toLowerCase();
      score = 0;
      for (const tok of tokens) {
        if (nameLower.startsWith(tok)) score += 10;
        else if (nameLower.includes(tok)) score += 6;
        else if ((item.tags || []).some((t) => t.toLowerCase().includes(tok))) score += 4;
        else if ((item.locations || []).some((l) => l.toLowerCase().includes(tok))) score += 3;
        else score += 1;
      }
    }

    scored.push({ item, score });
  }

  // 5. Sorting
  scored.sort((a, b) => {
    if (sortBy === 'name-asc') return a.item.name.localeCompare(b.item.name);
    if (sortBy === 'metric-low') return (a.item.sortMetric ?? 0) - (b.item.sortMetric ?? 0);
    if (sortBy === 'metric-high') return (b.item.sortMetric ?? 0) - (a.item.sortMetric ?? 0);
    // Default relevance
    if (b.score !== a.score) return b.score - a.score;
    return a.item.name.localeCompare(b.item.name);
  });

  return scored.map((entry) => entry.item);
}

/**
 * Generates live search suggestions for autocomplete dropdowns.
 */
export function getSearchSuggestions(query = '', category = 'all') {
  const q = query.trim().toLowerCase();
  const base = category === 'all' ? getAllItems() : getItemsByCategory(category);
  const suggestions = [];
  const seen = new Set();

  const push = (label, meta, type, payload) => {
    const key = `${type}:${label.toLowerCase()}`;
    if (seen.has(key) || suggestions.length >= 7) return;
    seen.add(key);
    suggestions.push({ label, meta, type, payload });
  };

  if (!q) {
    push('IT & Technology in Chennai', 'Companies • Filtered', 'preset', {
      category: 'companies',
      facet: 'IT & Technology',
      location: 'Chennai',
      q: '',
    });
    push('Colleges in Chennai', 'Colleges • Location', 'preset', {
      category: 'colleges',
      location: 'Chennai',
      q: '',
    });
    push('Laptops', 'Electronics • Category', 'preset', {
      category: 'electronics',
      facet: 'Laptops',
      q: '',
    });
    push('Free Courses', 'Courses • Query', 'preset', {
      category: 'courses',
      q: 'free',
    });
    push('Tamil Nadu Travel', 'Travel • Region', 'preset', {
      category: 'travel',
      location: 'Tamil Nadu',
      q: '',
    });
    return suggestions;
  }

  // Item name matches first
  for (const item of base) {
    if (item.name.toLowerCase().includes(q)) {
      push(item.name, `${item.categoryId} • ${item.primaryLocation}`, 'item', {
        category: item.categoryId,
        q: item.name,
      });
    }
  }

  // Matching locations
  for (const loc of getAvailableLocations(category)) {
    if (loc.toLowerCase().includes(q)) {
      push(`Results in ${loc}`, 'Location filter', 'location', {
        category,
        location: loc,
        q: '',
      });
    }
  }

  // Matching roles / facets
  for (const item of base) {
    if (item.facet && item.facet.toLowerCase().includes(q)) {
      push(item.facet, `Filter • ${item.categoryId}`, 'facet', {
        category: item.categoryId,
        facet: item.facet,
        q: '',
      });
    }
    for (const role of item.roles || []) {
      if (role.toLowerCase().includes(q)) {
        push(role, 'Job role search', 'query', {
          category: 'companies',
          q: role,
        });
      }
    }
  }

  return suggestions;
}
