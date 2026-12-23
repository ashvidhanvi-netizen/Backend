import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  Sparkles,
  Bookmark,
  Clock,
  ShieldCheck,
  Info,
  Compass,
  MapPin,
  X,
} from 'lucide-react';
import { SAMPLE_PLACES, getUniqueCities, getCategoryCountsForCity } from '../data/places';
import { CATEGORIES, ACCESSIBILITY_FEATURES } from '../data/categories';
import { cityMatchesQuery, normalizeCityName } from '../data/cities';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import { getMatchesPreferenceScore, countAvailableFeatures } from '../utils/accessibility';
import PlaceCard from '../components/PlaceCard';
import IconMapper from '../components/IconMapper';
import LocationSearchBar from '../components/LocationSearchBar';

export default function DashboardPage() {
  const { user } = useAuth();
  const { savedIds, recentIds, preferences, updatePreferences } = useAppData();
  const navigate = useNavigate();

  const [selectedCity, setSelectedCity] = useState(
    preferences?.selectedLocation || preferences?.preferredCity || ''
  );
  const [searchTerm, setSearchTerm] = useState('');

  const cities = useMemo(() => getUniqueCities(), []);

  const handleCityChange = (nextCity) => {
    const normalized = normalizeCityName(nextCity);
    setSelectedCity(normalized);
    updatePreferences({ selectedLocation: normalized });
  };

  const handleCitySubmit = (nextCity) => {
    const normalized = normalizeCityName(nextCity);
    setSelectedCity(normalized);
    updatePreferences({ selectedLocation: normalized });
  };

  const cityScopedPlaces = useMemo(() => {
    if (!selectedCity) return SAMPLE_PLACES;
    return SAMPLE_PLACES.filter((p) => cityMatchesQuery(p.city, selectedCity));
  }, [selectedCity]);

  const categoryCounts = useMemo(
    () => getCategoryCountsForCity(selectedCity),
    [selectedCity]
  );

  const stats = useMemo(() => {
    const withInfo = cityScopedPlaces.filter((p) => p.confirmationStatus === 'available').length;
    const needingConfirm = cityScopedPlaces.filter(
      (p) => p.confirmationStatus === 'needed' || p.confirmationStatus === 'partial'
    ).length;
    return {
      total: cityScopedPlaces.length,
      allTotal: SAMPLE_PLACES.length,
      cities: cities.length,
      withInfo,
      needingConfirm,
    };
  }, [cityScopedPlaces, cities]);

  const recommendedPlaces = useMemo(() => {
    const prefKeys = preferences?.preferredFeatures || [];
    const pool = cityScopedPlaces;
    const scored = [...pool].map((p) => ({
      place: p,
      score:
        getMatchesPreferenceScore(p, prefKeys) * 3 +
        (p.featured ? 4 : 0) +
        (p.confirmationStatus === 'available' ? 2 : 0) +
        countAvailableFeatures(p) * 0.25,
    }));
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((item) => item.place);
  }, [cityScopedPlaces, preferences]);

  const recentPlaces = useMemo(() => {
    return recentIds
      .map((id) => SAMPLE_PLACES.find((p) => p.id === id))
      .filter(Boolean)
      .slice(0, 3);
  }, [recentIds]);

  const savedPlaces = useMemo(() => {
    return savedIds
      .map((id) => SAMPLE_PLACES.find((p) => p.id === id))
      .filter(Boolean)
      .slice(0, 3);
  }, [savedIds]);

  const featureHighlights = useMemo(() => {
    const featuredKeys = [
      'wheelchairAccessible',
      'rampAvailability',
      'liftAvailability',
      'accessibleWashrooms',
    ];
    return featuredKeys.map((key, idx) => {
      const meta = ACCESSIBILITY_FEATURES.find((f) => f.key === key);
      const count = cityScopedPlaces.filter((p) => p.facilities?.[key] === 'yes').length;
      return { ...meta, count, pink: idx % 2 === 1 };
    });
  }, [cityScopedPlaces]);

  const handlePlaceSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedCity) params.set('city', selectedCity);
    if (searchTerm.trim()) params.set('q', searchTerm.trim());
    navigate(`/explore${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const buildExploreLink = (extra = {}) => {
    const params = new URLSearchParams();
    if (selectedCity) params.set('city', selectedCity);
    Object.entries(extra).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    return `/explore${params.toString() ? `?${params.toString()}` : ''}`;
  };

  return (
    <div>
      {/* Hero Section with Prominent Location Search */}
      <section className="dash-hero">
        <div className="container dash-hero__grid">
          <div>
            <span className="dash-hero__eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              Welcome back, {user?.fullName?.split(' ')[0] || 'Explorer'}
            </span>
            <h1 className="dash-hero__title">
              Explore Freely. <span>Access Confidently.</span>
            </h1>
            <p className="dash-hero__subtitle">
              Choose your city first, then explore accessible hotels, hospitals, restaurants,
              malls, stations, airports, parks and public facilities.
            </p>

            {/* Primary Location Search Bar */}
            <div style={{ marginTop: 22 }}>
              <LocationSearchBar
                value={selectedCity}
                onChange={handleCityChange}
                onSubmit={handleCitySubmit}
                showSuggestionsHint
                submitLabel="Set City"
              />
            </div>

            {/* Secondary Search Within Selected City */}
            <form className="hero-search hero-search--secondary" onSubmit={handlePlaceSearch} role="search">
              <Search size={18} className="hero-search__icon" aria-hidden="true" />
              <label htmlFor="dash-global-search" className="sr-only">
                Search places within selected city
              </label>
              <input
                id="dash-global-search"
                type="search"
                className="hero-search__input"
                placeholder={
                  selectedCity
                    ? `Search hotels, ramps, hospitals, cafés in ${selectedCity}…`
                    : 'Search by place name, category, or facility (ramp, lift, parking)…'
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="btn btn--secondary btn--sm">
                <span>Search</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </form>
          </div>

          <aside className="dash-stats-card" aria-label="Location discovery snapshot">
            <div className="dash-stats-card__top">
              <h2 className="dash-stats-card__title">
                <Compass size={18} color="#6C43B5" aria-hidden="true" />
                {selectedCity ? `${selectedCity} Snapshot` : 'All Cities Snapshot'}
              </h2>
              {selectedCity && (
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => handleCityChange('')}
                  style={{ padding: '4px 10px' }}
                >
                  <X size={13} aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {selectedCity && (
              <div className="selected-loc-pill">
                <MapPin size={14} aria-hidden="true" />
                <span>
                  Filtering results to <strong>{selectedCity}</strong>
                </span>
              </div>
            )}

            <div className="dash-stats-grid">
              <div className="dash-stat dash-stat--violet">
                <div className="dash-stat__value">{stats.total}</div>
                <div className="dash-stat__label">
                  {selectedCity ? 'Places in City' : 'Total Sample Places'}
                </div>
              </div>
              <div className="dash-stat dash-stat--pink">
                <div className="dash-stat__value">{CATEGORIES.length}</div>
                <div className="dash-stat__label">Categories</div>
              </div>
              <div className="dash-stat">
                <div className="dash-stat__value">{stats.withInfo}</div>
                <div className="dash-stat__label">Detailed Profiles</div>
              </div>
              <div className="dash-stat">
                <div className="dash-stat__value">{savedIds.length}</div>
                <div className="dash-stat__label">Saved by You</div>
              </div>
            </div>
            <p className="field__hint" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Info size={14} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>
                {selectedCity
                  ? `${stats.needingConfirm} records in ${selectedCity} are partial or need enquiry.`
                  : `${stats.allTotal} sample records across ${stats.cities} major Indian cities.`}
              </span>
            </p>
          </aside>
        </div>
      </section>

      <div className="container">
        <div className="sample-banner" style={{ marginTop: 22 }} role="note">
          <Info size={17} aria-hidden="true" />
          <span>
            <strong>Local Demonstration Dataset:</strong> {SAMPLE_PLACES.length} illustrative sample
            entries across {cities.length} major Indian cities. None represent live databases or
            officially verified accessibility audits.
          </span>
        </div>

        {/* All 10 Clickable Categories */}
        <section className="section-block" aria-labelledby="categories-heading">
          <div className="section-header">
            <div>
              <h2 id="categories-heading" className="section-title">
                {selectedCity ? `Explore categories in ${selectedCity}` : 'Popular categories'}
              </h2>
              <p className="section-subtitle">
                {selectedCity
                  ? `Showing exact sample counts for ${selectedCity}. Click any category to browse all matching places.`
                  : 'Select a category to browse accessible sample listings across India.'}
              </p>
            </div>
            <Link to={buildExploreLink()} className="section-link">
              <span>{selectedCity ? `View all in ${selectedCity}` : 'Explore all places'}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="categories-grid categories-grid--five">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={buildExploreLink({ category: cat.id })}
                className="category-tile"
              >
                <span
                  className="category-tile__icon"
                  style={{ backgroundColor: cat.bg, color: cat.accent }}
                >
                  <IconMapper name={cat.icon} size={20} />
                </span>
                <div>
                  <div className="category-tile__title">{cat.label}</div>
                  <div className="category-tile__meta">
                    {categoryCounts[cat.id] || 0}{' '}
                    {selectedCity ? `in ${selectedCity}` : 'sample listings'}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Accessibility Highlights */}
        <section className="section-block" aria-labelledby="highlights-heading">
          <div className="section-header">
            <div>
              <h2 id="highlights-heading" className="section-title">
                {selectedCity
                  ? `Accessibility highlights in ${selectedCity}`
                  : 'Accessibility highlights'}
              </h2>
              <p className="section-subtitle">
                Jump directly into listings matching essential accessibility features.
              </p>
            </div>
          </div>

          <div className="highlights-grid">
            {featureHighlights.map((feat) => (
              <Link
                key={feat.key}
                to={buildExploreLink({ features: feat.key })}
                className={`highlight-card ${feat.pink ? 'highlight-card--pink' : ''}`}
              >
                <span className="highlight-card__icon">
                  <IconMapper name={feat.icon} size={20} />
                </span>
                <div className="highlight-card__title">{feat.label}</div>
                <p className="highlight-card__desc">{feat.description}</p>
                <span className="highlight-card__stat">
                  {feat.count} {selectedCity ? `in ${selectedCity}` : 'sample places'} →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Recommended Places */}
        <section className="section-block" aria-labelledby="recommended-heading">
          <div className="section-header">
            <div>
              <h2 id="recommended-heading" className="section-title">
                {selectedCity
                  ? `Recommended in ${selectedCity}`
                  : 'Recommended places'}
              </h2>
              <p className="section-subtitle">
                {selectedCity
                  ? cityScopedPlaces.length > 0
                    ? `Top sample picks inside ${selectedCity} (${cityScopedPlaces.length} total available).`
                    : `No sample listings found yet for "${selectedCity}". Try a major city below.`
                  : preferences?.preferredFeatures?.length > 0
                    ? 'Prioritised using your selected accessibility preferences.'
                    : 'Curated sample locations across major Indian cities.'}
              </p>
            </div>
            <Link to={buildExploreLink()} className="section-link">
              <span>
                View all {cityScopedPlaces.length}
                {selectedCity ? ` in ${selectedCity}` : ''}
              </span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {recommendedPlaces.length > 0 ? (
            <div className="places-grid">
              {recommendedPlaces.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state__icon">
                <MapPin size={26} aria-hidden="true" />
              </div>
              <h3 className="empty-state__title">
                No local sample records for “{selectedCity}”
              </h3>
              <p className="empty-state__desc">
                AccessAble is a frontend demonstration with sample data for Chennai, Bangalore,
                Hyderabad, Mumbai, Coimbatore, Delhi, Pune, Kochi, Kolkata, and Jaipur.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => handleCityChange('Chennai')}
                >
                  Explore Chennai
                </button>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => handleCityChange('')}
                >
                  Show All Cities
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Recently Viewed */}
        <section className="section-block" aria-labelledby="recent-heading">
          <div className="section-header">
            <div>
              <h2
                id="recent-heading"
                className="section-title"
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <Clock size={20} color="#6C43B5" aria-hidden="true" />
                Recently viewed places
              </h2>
              <p className="section-subtitle">Pick up right where you left off.</p>
            </div>
          </div>

          {recentPlaces.length > 0 ? (
            <div className="places-grid">
              {recentPlaces.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          ) : (
            <div className="mini-list-card">
              <div>
                <h3 style={{ fontSize: '1.08rem', color: 'var(--color-primary-deep)' }}>
                  No places viewed yet
                </h3>
                <p className="section-subtitle">
                  Open any place card to inspect its facilities, confirmation status, and sample
                  reviews.
                </p>
              </div>
              <Link to={buildExploreLink()} className="btn btn--primary">
                <span>Browse Explore Places</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>

        {/* Saved Places Preview */}
        <section className="section-block" aria-labelledby="saved-preview-heading">
          <div className="section-header">
            <div>
              <h2
                id="saved-preview-heading"
                className="section-title"
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <Bookmark size={20} color="#B85784" aria-hidden="true" />
                Saved places
              </h2>
              <p className="section-subtitle">
                Bookmarked places stored locally in your browser for quick access.
              </p>
            </div>
            <Link to="/saved" className="section-link">
              <span>Manage saved ({savedIds.length})</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {savedPlaces.length > 0 ? (
            <div className="places-grid">
              {savedPlaces.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          ) : (
            <div className="mini-list-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span className="highlight-card__icon" style={{ background: '#FFFFFF' }}>
                  <ShieldCheck size={20} color="#6C43B5" aria-hidden="true" />
                </span>
                <div>
                  <h3 style={{ fontSize: '1.06rem', color: 'var(--color-primary-deep)' }}>
                    Build your accessible shortlist
                  </h3>
                  <p className="section-subtitle">
                    Click the bookmark icon on any place card to save it here for future trips.
                  </p>
                </div>
              </div>
              <Link to="/profile" className="btn btn--secondary">
                Set Accessibility Preferences
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
