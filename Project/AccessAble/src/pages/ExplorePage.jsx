import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  X,
  Info,
  SearchX,
  Check,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import {
  SAMPLE_PLACES,
  getUniqueCities,
  getCategoryCountsForCity,
} from '../data/places';
import {
  CATEGORIES,
  ACCESSIBILITY_FEATURES,
  CONFIRMATION_STATUSES,
  normalizeCategoryId,
} from '../data/categories';
import { cityMatchesQuery, normalizeCityName, MAJOR_CITIES } from '../data/cities';
import { countAvailableFeatures, getAverageRating } from '../utils/accessibility';
import { useAppData } from '../context/AppDataContext';
import PlaceCard from '../components/PlaceCard';
import IconMapper from '../components/IconMapper';
import LocationSearchBar from '../components/LocationSearchBar';

const PAGE_SIZE = 12;

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { getReviewsForPlace, updatePreferences } = useAppData();

  const initialCity = normalizeCityName(searchParams.get('city') || '');
  const initialCategory = normalizeCategoryId(searchParams.get('category') || 'all');
  const initialFeatures = (searchParams.get('features') || '').split(',').filter(Boolean);
  const initialStatuses = (searchParams.get('status') || '').split(',').filter(Boolean);

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [city, setCity] = useState(initialCity);
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'recommended');

  // Applied vs Draft filters for explicit "Apply Filters" workflow
  const [appliedFeatures, setAppliedFeatures] = useState(initialFeatures);
  const [appliedStatuses, setAppliedStatuses] = useState(initialStatuses);
  const [draftFeatures, setDraftFeatures] = useState(initialFeatures);
  const [draftStatuses, setDraftStatuses] = useState(initialStatuses);

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const lastPushedParams = useRef(searchParams.toString());

  const cities = useMemo(() => getUniqueCities(), []);
  const categoryCounts = useMemo(() => getCategoryCountsForCity(city), [city]);

  // Keep state in sync when externally navigating to /explore with new query params
  useEffect(() => {
    const currentUrlParams = searchParams.toString();
    if (currentUrlParams !== lastPushedParams.current) {
      lastPushedParams.current = currentUrlParams;
      const nextCity = normalizeCityName(searchParams.get('city') || '');
      const nextCat = normalizeCategoryId(searchParams.get('category') || 'all');
      const nextQ = searchParams.get('q') || '';
      const nextSort = searchParams.get('sort') || 'recommended';
      const nextFeats = (searchParams.get('features') || '').split(',').filter(Boolean);
      const nextStatuses = (searchParams.get('status') || '').split(',').filter(Boolean);

      setCity(nextCity);
      setCategory(nextCat);
      setQuery(nextQ);
      setSortBy(nextSort);
      setAppliedFeatures(nextFeats);
      setDraftFeatures(nextFeats);
      setAppliedStatuses(nextStatuses);
      setDraftStatuses(nextStatuses);
    }
  }, [searchParams]);

  // Reset pagination whenever filters/location/category/search change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, city, category, sortBy, appliedFeatures, appliedStatuses]);

  // Sync URL params with applied state
  useEffect(() => {
    const next = new URLSearchParams();
    if (city) next.set('city', city);
    if (category !== 'all') next.set('category', category);
    if (query.trim()) next.set('q', query.trim());
    if (sortBy !== 'recommended') next.set('sort', sortBy);
    if (appliedFeatures.length) next.set('features', appliedFeatures.join(','));
    if (appliedStatuses.length) next.set('status', appliedStatuses.join(','));
    const nextStr = next.toString();
    if (nextStr !== lastPushedParams.current) {
      lastPushedParams.current = nextStr;
      setSearchParams(next, { replace: true });
    }
  }, [city, category, query, sortBy, appliedFeatures, appliedStatuses, setSearchParams]);

  const handleCityChange = (nextCity) => {
    const normalized = normalizeCityName(nextCity);
    setCity(normalized);
    updatePreferences({ selectedLocation: normalized });
  };

  const toggleDraftFeature = (key) => {
    setDraftFeatures((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleDraftStatus = (key) => {
    setDraftStatuses((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleApplyFilters = () => {
    setAppliedFeatures(draftFeatures);
    setAppliedStatuses(draftStatuses);
    setFiltersOpen(false);
  };

  const handleClearFilters = () => {
    setDraftFeatures([]);
    setDraftStatuses([]);
    setAppliedFeatures([]);
    setAppliedStatuses([]);
    setQuery('');
  };

  const handleResetEverything = () => {
    setQuery('');
    setCity('');
    setCategory('all');
    setSortBy('recommended');
    setDraftFeatures([]);
    setDraftStatuses([]);
    setAppliedFeatures([]);
    setAppliedStatuses([]);
    updatePreferences({ selectedLocation: '' });
  };

  const removeAppliedFeature = (key) => {
    setAppliedFeatures((prev) => prev.filter((k) => k !== key));
    setDraftFeatures((prev) => prev.filter((k) => k !== key));
  };

  const removeAppliedStatus = (key) => {
    setAppliedStatuses((prev) => prev.filter((k) => k !== key));
    setDraftStatuses((prev) => prev.filter((k) => k !== key));
  };

  const hasPendingChanges = useMemo(() => {
    const f1 = [...draftFeatures].sort().join(',');
    const f2 = [...appliedFeatures].sort().join(',');
    const s1 = [...draftStatuses].sort().join(',');
    const s2 = [...appliedStatuses].sort().join(',');
    return f1 !== f2 || s1 !== s2;
  }, [draftFeatures, appliedFeatures, draftStatuses, appliedStatuses]);

  const draftCount = draftFeatures.length + draftStatuses.length;
  const appliedCount = appliedFeatures.length + appliedStatuses.length;

  const filteredPlaces = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const list = SAMPLE_PLACES.filter((place) => {
      // Strict location filter: only places matching the selected city
      if (city && !cityMatchesQuery(place.city, city)) return false;

      // Category filter
      if (category !== 'all' && place.category !== category) return false;

      // Search by name, city, neighborhood, category, OR accessibility facility keyword
      if (needle) {
        const catLabel = CATEGORIES.find((c) => c.id === place.category)?.label || '';
        const matchingFeatureLabels = ACCESSIBILITY_FEATURES.filter((feat) => {
          if (place.facilities?.[feat.key] !== 'yes') return false;
          const haystackFeat = [feat.label, feat.shortLabel, ...(feat.keywords || [])]
            .join(' ')
            .toLowerCase();
          return haystackFeat.includes(needle);
        }).map((f) => f.label);

        const haystack = [
          place.name,
          place.city,
          place.state,
          place.country,
          place.neighborhood,
          place.address,
          place.description,
          catLabel,
          ...(place.tags || []),
          ...matchingFeatureLabels,
        ]
          .join(' ')
          .toLowerCase();

        const matchesFacilityKeyword = matchingFeatureLabels.length > 0;
        if (!haystack.includes(needle) && !matchesFacilityKeyword) return false;
      }

      // Multiple accessibility filters (AND logic: must satisfy ALL selected)
      if (appliedFeatures.length > 0) {
        const satisfiesAll = appliedFeatures.every((key) => place.facilities?.[key] === 'yes');
        if (!satisfiesAll) return false;
      }

      // Information status filter
      if (appliedStatuses.length > 0) {
        if (!appliedStatuses.includes(place.confirmationStatus)) return false;
      }

      return true;
    });

    const sorted = [...list];
    const statusRank = { available: 4, partial: 3, needed: 2, unknown: 1 };

    if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'facilities-desc') {
      sorted.sort((a, b) => countAvailableFeatures(b) - countAvailableFeatures(a));
    } else if (sortBy === 'updated-desc') {
      sorted.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
    } else if (sortBy === 'rating-desc') {
      sorted.sort((a, b) => {
        const ra = getAverageRating(getReviewsForPlace(a.id)) || 0;
        const rb = getAverageRating(getReviewsForPlace(b.id)) || 0;
        return rb - ra;
      });
    } else {
      sorted.sort((a, b) => {
        const diff =
          (statusRank[b.confirmationStatus] || 0) - (statusRank[a.confirmationStatus] || 0);
        if (diff !== 0) return diff;
        const facDiff = countAvailableFeatures(b) - countAvailableFeatures(a);
        if (facDiff !== 0) return facDiff;
        return a.name.localeCompare(b.name);
      });
    }

    return sorted;
  }, [city, category, query, sortBy, appliedFeatures, appliedStatuses, getReviewsForPlace]);

  const visiblePlaces = filteredPlaces.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredPlaces.length - visiblePlaces.length);

  const cityTotalCount = useMemo(() => {
    if (!city) return SAMPLE_PLACES.length;
    return SAMPLE_PLACES.filter((p) => cityMatchesQuery(p.city, city)).length;
  }, [city]);

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1 className="page-header__title">
            {city
              ? `Accessible Places in ${city}`
              : 'Explore Accessible Places'}
          </h1>
          <p className="page-header__subtitle">
            {city
              ? `Showing sample listings exclusively in ${city}. Switch cities anytime, pick a category, and combine multiple accessibility filters.`
              : `Browse ${SAMPLE_PLACES.length} sample listings across ${cities.length} major Indian cities and 10 categories.`}
          </p>

          {/* Top Controls: Location Selector + Keyword Search + Sort */}
          <div className="explore-controls explore-controls--loc">
            <LocationSearchBar
              value={city}
              onChange={handleCityChange}
              onSubmit={handleCityChange}
              compact
              placeholder="City (Chennai, Bangalore, Mumbai…)"
            />

            <div className="input-wrap">
              <span className="input-wrap__icon">
                <Search size={17} aria-hidden="true" />
              </span>
              <label htmlFor="explore-search" className="sr-only">
                Search by place name, category, or accessibility facility
              </label>
              <input
                id="explore-search"
                type="search"
                className="input input--with-icon"
                placeholder="Search name, category, or facility (ramp, lift…)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="explore-sort" className="sr-only">
                Sort results
              </label>
              <select
                id="explore-sort"
                className="select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recommended">Sort: Confirmation status</option>
                <option value="facilities-desc">Sort: Most facilities listed</option>
                <option value="rating-desc">Sort: Highest sample rating</option>
                <option value="updated-desc">Sort: Recently updated</option>
                <option value="name-asc">Sort: Name (A–Z)</option>
              </select>
            </div>

            <button
              type="button"
              className="btn btn--secondary mobile-filter-btn"
              onClick={() => setFiltersOpen((prev) => !prev)}
              aria-expanded={filtersOpen}
              aria-controls="accessibility-filter-panel"
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
              <span>Filters {appliedCount > 0 ? `(${appliedCount})` : ''}</span>
            </button>
          </div>

          {/* All 10 Category Pills with City-Scoped Counts */}
          <div className="category-pills" role="group" aria-label="Filter by category">
            <button
              type="button"
              className={`category-pill ${category === 'all' ? 'is-active' : ''}`}
              onClick={() => setCategory('all')}
              aria-pressed={category === 'all'}
            >
              All ({cityTotalCount})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-pill ${category === cat.id ? 'is-active' : ''}`}
                onClick={() => setCategory(cat.id)}
                aria-pressed={category === cat.id}
              >
                <IconMapper name={cat.icon} size={14} />
                <span>{cat.label}</span>
                <span className="category-pill__count">{categoryCounts[cat.id] || 0}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="sample-banner" style={{ marginTop: 18 }} role="note">
          <Info size={16} aria-hidden="true" />
          <span>
            <strong>Local Sample Dataset:</strong> Records are structured demonstration data only —
            not live hotel/hospital APIs or officially verified audits.
            {city && (
              <>
                {' '}
                Showing results strictly matching <strong>{city}</strong>.
              </>
            )}
          </span>
        </div>

        <div className="explore-layout">
          {/* Advanced Multiple Accessibility Filters Sidebar */}
          <aside
            id="accessibility-filter-panel"
            className={`filter-panel ${filtersOpen ? 'is-open' : ''}`}
            aria-label="Accessibility filters"
          >
            <div className="filter-panel__head">
              <span className="filter-panel__title">
                <SlidersHorizontal size={16} aria-hidden="true" />
                Accessibility Filters
              </span>
              <span className="filter-count-pill" aria-live="polite">
                {draftCount} selected
              </span>
            </div>

            <div>
              <h2 className="filter-group__title">Match all selected facilities</h2>
              <div className="filter-checks">
                {ACCESSIBILITY_FEATURES.map((feat) => (
                  <label key={feat.key} className="filter-check">
                    <input
                      type="checkbox"
                      checked={draftFeatures.includes(feat.key)}
                      onChange={() => toggleDraftFeature(feat.key)}
                    />
                    <IconMapper name={feat.icon} size={15} />
                    <span>{feat.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h2 className="filter-group__title">Information status</h2>
              <div className="filter-checks">
                {Object.values(CONFIRMATION_STATUSES).map((st) => (
                  <label key={st.key} className="filter-check">
                    <input
                      type="checkbox"
                      checked={draftStatuses.includes(st.key)}
                      onChange={() => toggleDraftStatus(st.key)}
                    />
                    <span>{st.shortLabel}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-panel__actions">
              <button
                type="button"
                className={`btn btn--primary btn--block ${hasPendingChanges ? 'is-dirty' : ''}`}
                onClick={handleApplyFilters}
              >
                <Check size={16} aria-hidden="true" />
                <span>
                  Apply Filters{draftCount > 0 ? ` (${draftCount})` : ''}
                </span>
              </button>
              <button
                type="button"
                className="btn btn--outline btn--sm btn--block"
                onClick={handleClearFilters}
                disabled={draftCount === 0 && appliedCount === 0 && !query.trim()}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Clear All Filters</span>
              </button>
            </div>
          </aside>

          {/* Results */}
          <section className="explore-results" aria-label="Search results">
            <div className="explore-toolbar">
              <p className="explore-count" aria-live="polite">
                Showing <strong>{visiblePlaces.length}</strong> of{' '}
                <strong>{filteredPlaces.length}</strong> matching sample places
                {city ? (
                  <>
                    {' '}
                    in <strong>{city}</strong>
                  </>
                ) : null}
                {category !== 'all' ? (
                  <>
                    {' '}
                    · <strong>{CATEGORIES.find((c) => c.id === category)?.label}</strong>
                  </>
                ) : null}
              </p>

              {(appliedCount > 0 || query.trim() || city || category !== 'all') && (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {(appliedCount > 0 || query.trim()) && (
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={handleClearFilters}
                    >
                      <RotateCcw size={13} aria-hidden="true" />
                      <span>Clear Filters</span>
                    </button>
                  )}
                  {(city || category !== 'all') && (
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={handleResetEverything}
                    >
                      <span>Reset All</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {hasPendingChanges && (
              <div className="alert alert--info" style={{ marginBottom: 14 }}>
                <span>
                  You have unapplied filter changes ({draftCount} selected). Click{' '}
                  <strong>Apply Filters</strong> to update results.
                </span>
              </div>
            )}

            {(city || category !== 'all' || appliedFeatures.length > 0 || appliedStatuses.length > 0) && (
              <div className="active-filters" aria-label="Active filters">
                {city && (
                  <span className="active-chip active-chip--loc">
                    <MapPin size={12} aria-hidden="true" />
                    {city}
                    <button
                      type="button"
                      onClick={() => handleCityChange('')}
                      aria-label="Clear city filter"
                    >
                      <X size={13} aria-hidden="true" />
                    </button>
                  </span>
                )}
                {category !== 'all' && (
                  <span className="active-chip">
                    {CATEGORIES.find((c) => c.id === category)?.label}
                    <button
                      type="button"
                      onClick={() => setCategory('all')}
                      aria-label="Remove category filter"
                    >
                      <X size={13} aria-hidden="true" />
                    </button>
                  </span>
                )}
                {appliedFeatures.map((key) => {
                  const feat = ACCESSIBILITY_FEATURES.find((f) => f.key === key);
                  return (
                    <span key={key} className="active-chip">
                      {feat?.shortLabel || key}
                      <button
                        type="button"
                        onClick={() => removeAppliedFeature(key)}
                        aria-label={`Remove ${feat?.label} filter`}
                      >
                        <X size={13} aria-hidden="true" />
                      </button>
                    </span>
                  );
                })}
                {appliedStatuses.map((key) => (
                  <span key={key} className="active-chip">
                    {CONFIRMATION_STATUSES[key]?.shortLabel}
                    <button
                      type="button"
                      onClick={() => removeAppliedStatus(key)}
                      aria-label={`Remove ${CONFIRMATION_STATUSES[key]?.label} filter`}
                    >
                      <X size={13} aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {visiblePlaces.length > 0 ? (
              <>
                <div className="places-grid">
                  {visiblePlaces.map((place) => (
                    <PlaceCard key={place.id} place={place} />
                  ))}
                </div>

                {remainingCount > 0 && (
                  <div className="load-more-bar">
                    <span className="field__hint">
                      Showing {visiblePlaces.length} of {filteredPlaces.length} matching places
                    </span>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                      <button
                        type="button"
                        className="btn btn--primary"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                      >
                        <ChevronDown size={17} aria-hidden="true" />
                        <span>
                          Load More ({Math.min(PAGE_SIZE, remainingCount)} more)
                        </span>
                      </button>
                      <button
                        type="button"
                        className="btn btn--secondary"
                        onClick={() => setVisibleCount(filteredPlaces.length)}
                      >
                        Show All ({filteredPlaces.length})
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="empty-state">
                <div className="empty-state__icon">
                  <SearchX size={28} aria-hidden="true" />
                </div>
                <h3 className="empty-state__title">
                  {city && cityTotalCount === 0
                    ? `No sample places yet for “${city}”`
                    : 'No matching sample places found'}
                </h3>
                <p className="empty-state__desc">
                  {city && cityTotalCount === 0
                    ? 'You can browse our sample Indian cities below or clear the location filter to view all listings.'
                    : 'Try clearing one or more accessibility filters, changing category, or picking another city.'}
                </p>
                {city && cityTotalCount === 0 ? (
                  <div className="quick-city-grid">
                    {MAJOR_CITIES.slice(0, 7).map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        className="quick-chip"
                        onClick={() => handleCityChange(c.name)}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                ) : null}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginTop: 4 }}>
                  {(appliedCount > 0 || query.trim()) && (
                    <button type="button" className="btn btn--primary" onClick={handleClearFilters}>
                      <RotateCcw size={15} aria-hidden="true" />
                      <span>Clear Filters</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={handleResetEverything}
                  >
                    <span>Show All Cities</span>
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
