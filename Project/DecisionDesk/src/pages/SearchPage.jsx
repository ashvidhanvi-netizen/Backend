import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowUpDown,
  Check,
  ExternalLink,
  Eye,
  Filter,
  Globe,
  Info,
  Loader2,
  MapPin,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { CategoryIcon } from '../components/CategoryIcon';
import { OptionVisual } from '../components/OptionVisual';
import { CustomItemModal } from '../components/CustomItemModal';
import { CATEGORIES, TRENDING_SEARCHES, getCategoryById } from '../data/categories';
import {
  getAvailableFacets,
  getAvailableLocations,
  getAvailableSecondaryFacets,
  getCatalogStats,
  getItemsByCategory,
  getSearchSuggestions,
  searchCatalog,
} from '../data/datasets';
import { searchLiveWeb } from '../utils/liveSearch';
import { useApp } from '../context/AppContext';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { activeSelection, toggleCompareItem, loadComparisonSet, registerDynamicItem } = useApp();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [location, setLocation] = useState(searchParams.get('location') || 'all');
  const [facet, setFacet] = useState(searchParams.get('facet') || 'all');
  const [secondaryFacet, setSecondaryFacet] = useState(searchParams.get('secondary') || 'all');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance');

  const [suggestOpen, setSuggestOpen] = useState(false);
  const [detailItem, setDetailItem] = useState(null);
  const [customModalOpen, setCustomModalOpen] = useState(false);

  // Live Wikipedia Open Search state
  const [liveResults, setLiveResults] = useState([]);
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveError, setLiveError] = useState('');
  const [liveQueryLabel, setLiveQueryLabel] = useState('');

  const searchBoxRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setCategory(searchParams.get('category') || 'all');
    setLocation(searchParams.get('location') || 'all');
    setFacet(searchParams.get('facet') || 'all');
    setSecondaryFacet(searchParams.get('secondary') || 'all');
    setSortBy(searchParams.get('sort') || 'relevance');
  }, [searchParams]);

  useEffect(() => {
    const onOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSuggestOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const syncUrl = (next) => {
    const merged = {
      q: query,
      category,
      location,
      facet,
      secondary: secondaryFacet,
      sort: sortBy,
      ...next,
    };
    const out = {};
    if (merged.q?.trim()) out.q = merged.q.trim();
    if (merged.category && merged.category !== 'all') out.category = merged.category;
    if (merged.location && merged.location !== 'all') out.location = merged.location;
    if (merged.facet && merged.facet !== 'all') out.facet = merged.facet;
    if (merged.secondary && merged.secondary !== 'all') out.secondary = merged.secondary;
    if (merged.sort && merged.sort !== 'relevance') out.sort = merged.sort;
    setSearchParams(out, { replace: true });
  };

  const categoryMeta = category === 'all' ? null : getCategoryById(category);
  const catalogStats = useMemo(() => getCatalogStats(), []);
  const availableLocations = useMemo(() => getAvailableLocations(category), [category]);
  const availableFacets = useMemo(() => getAvailableFacets(category), [category]);
  const availableSecondary = useMemo(() => getAvailableSecondaryFacets(category), [category]);

  const suggestions = useMemo(
    () => getSearchSuggestions(query, category),
    [query, category]
  );

  const results = useMemo(
    () =>
      searchCatalog({
        query,
        category,
        location,
        facet,
        secondaryFacet,
        sortBy,
      }),
    [query, category, location, facet, secondaryFacet, sortBy]
  );

  // Automatic debounced live web lookup whenever the user types 2+ characters
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setLiveResults([]);
      setLiveError('');
      setLiveLoading(false);
      setLiveQueryLabel('');
      return undefined;
    }

    const timer = window.setTimeout(async () => {
      if (abortRef.current) abortRef.current.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLiveLoading(true);
      setLiveError('');
      setLiveQueryLabel(q);
      try {
        const fetched = await searchLiveWeb({
          query: q,
          categoryId: category === 'all' ? 'colleges' : category,
          location,
          limit: 6,
          signal: controller.signal,
        });
        // Avoid duplicating items already shown by exact name in local results
        const localNames = new Set(results.map((r) => r.name.toLowerCase()));
        setLiveResults(fetched.filter((item) => !localNames.has(item.name.toLowerCase())));
      } catch (err) {
        if (err.name !== 'AbortError') {
          setLiveError('Live web search is unavailable offline — local catalog and custom options remain active.');
          setLiveResults([]);
        }
      } finally {
        if (!controller.signal.aborted) setLiveLoading(false);
      }
    }, 420);

    return () => window.clearTimeout(timer);
  }, [query, category, location]);

  const runManualWebSearch = async () => {
    const q = query.trim();
    if (q.length < 2) return;
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLiveLoading(true);
    setLiveError('');
    setLiveQueryLabel(q);
    try {
      const fetched = await searchLiveWeb({
        query: q,
        categoryId: category === 'all' ? 'colleges' : category,
        location,
        limit: 8,
        signal: controller.signal,
      });
      setLiveResults(fetched);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setLiveError('Could not reach Wikipedia right now. You can still add any custom option below.');
      }
    } finally {
      setLiveLoading(false);
    }
  };

  const sortOptions = categoryMeta
    ? categoryMeta.sortOptions
    : [
        { id: 'relevance', label: 'Relevance' },
        { id: 'name-asc', label: 'Name (A–Z)' },
        { id: 'metric-low', label: 'Cost / Metric (Low to High)' },
        { id: 'metric-high', label: 'Cost / Metric (High to Low)' },
      ];

  const handleCategoryChange = (nextCat) => {
    setCategory(nextCat);
    setLocation('all');
    setFacet('all');
    setSecondaryFacet('all');
    setSortBy('relevance');
    syncUrl({
      category: nextCat,
      location: 'all',
      facet: 'all',
      secondary: 'all',
      sort: 'relevance',
    });
  };

  const applyPreset = (params) => {
    const nextQ = params.q ?? '';
    const nextCat = params.category || 'all';
    const nextLoc = params.location || 'all';
    const nextFacet = params.facet || 'all';
    setQuery(nextQ);
    setCategory(nextCat);
    setLocation(nextLoc);
    setFacet(nextFacet);
    setSecondaryFacet('all');
    setSuggestOpen(false);
    syncUrl({
      q: nextQ,
      category: nextCat,
      location: nextLoc,
      facet: nextFacet,
      secondary: 'all',
    });
  };

  const resetAllFilters = () => {
    setQuery('');
    setCategory('all');
    setLocation('all');
    setFacet('all');
    setSecondaryFacet('all');
    setSortBy('relevance');
    setLiveResults([]);
    setSearchParams({}, { replace: true });
  };

  const handleCompareQuickPair = (item) => {
    if (item.dataType === 'live' || item.dataType === 'custom') {
      registerDynamicItem(item);
    }
    const sameCategoryPeers = results.filter(
      (r) => r.categoryId === item.categoryId && r.id !== item.id
    );
    const fallbackPeers = getItemsByCategory(item.categoryId).filter((r) => r.id !== item.id);
    const peer = sameCategoryPeers[0] || fallbackPeers[0];
    loadComparisonSet(item.categoryId, peer ? [item.id, peer.id] : [item.id]);
    navigate('/compare');
  };

  const hasActiveFilters =
    query.trim() !== '' ||
    category !== 'all' ||
    location !== 'all' ||
    facet !== 'all' ||
    secondaryFacet !== 'all';

  const activeTotalInScope = category === 'all' ? catalogStats.total : catalogStats.counts[category] || 0;

  return (
    <AppShell title="Global Search">
      {/* Transparent Data Notice */}
      <div className="data-transparency-bar">
        <Info size={16} style={{ flexShrink: 0 }} />
        <span>
          <strong>
            {categoryMeta
              ? `${categoryMeta.name}: ${activeTotalInScope} curated records`
              : `${catalogStats.total} curated records across 6 categories`}
            {' '}+ Live Open-Web Search:
          </strong>{' '}
          Type <strong>any</strong> college (IIT Bombay, MIT, Oxford), company, city, product,
          subscription, or course to search Wikipedia live or add a custom entry to compare.
        </span>
      </div>

      {/* Central Search Hero Panel */}
      <section className="card search-hub-card">
        <div className="search-hub-head">
          <div>
            <h1>Search &amp; Filter DecisionDesk</h1>
            <p>
              Filter curated Tamil Nadu, India &amp; global records — or type any name worldwide
              to fetch live info and compare side by side.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-sage btn-sm"
              onClick={() => setCustomModalOpen(true)}
            >
              <Plus size={14} />
              Add Custom Option
            </button>
            {hasActiveFilters && (
              <button type="button" className="btn btn-outline btn-sm" onClick={resetAllFilters}>
                <RotateCcw size={14} />
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Search Input with Live Autocomplete + Category + Location */}
        <form
          className="search-primary-grid"
          onSubmit={(e) => {
            e.preventDefault();
            setSuggestOpen(false);
            syncUrl({ q: query });
            runManualWebSearch();
          }}
        >
          <div className="search-autocomplete-wrap" ref={searchBoxRef}>
            <div className="input-wrap">
              <Search size={18} className="input-icon" />
              <input
                type="search"
                className="input has-icon"
                placeholder="Type any college, city, company, product, or plan…"
                value={query}
                onFocus={() => setSuggestOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSuggestOpen(true);
                  syncUrl({ q: e.target.value });
                }}
                aria-label="Global search query"
              />
            </div>

            {suggestOpen && suggestions.length > 0 && (
              <div className="search-suggestions-dropdown" role="listbox" aria-label="Search suggestions">
                <div className="suggestions-label">
                  {query.trim() ? 'Matching Suggestions' : 'Popular Searches'}
                </div>
                {suggestions.map((s, idx) => (
                  <button
                    key={`${s.label}-${idx}`}
                    type="button"
                    className="suggestion-item"
                    onClick={() => applyPreset(s.payload)}
                  >
                    <Search size={14} className="text-secondary" />
                    <span className="suggestion-main">{s.label}</span>
                    <span className="suggestion-meta">{s.meta}</span>
                  </button>
                ))}
                {query.trim().length >= 2 && (
                  <button
                    type="button"
                    className="suggestion-item"
                    onClick={() => {
                      setSuggestOpen(false);
                      runManualWebSearch();
                    }}
                  >
                    <Globe size={14} className="text-secondary" />
                    <span className="suggestion-main">Search web for &ldquo;{query.trim()}&rdquo;</span>
                    <span className="suggestion-meta">Live</span>
                  </button>
                )}
              </div>
            )}
          </div>

          <select
            className="select"
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            aria-label="Select category"
          >
            <option value="all">All Categories ({catalogStats.total})</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name} ({catalogStats.counts[cat.id] || 0})
              </option>
            ))}
          </select>

          <div className="input-wrap">
            <MapPin size={16} className="input-icon" />
            <select
              className="select"
              style={{ paddingLeft: 38 }}
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                syncUrl({ location: e.target.value });
              }}
              aria-label="Filter by location"
            >
              <option value="all">
                {categoryMeta ? `All ${categoryMeta.locationLabel}s` : 'All Locations'}
              </option>
              {availableLocations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>

        {/* Secondary Dynamic Category Filters & Sorting */}
        <div className="search-filters-bar">
          <div className="search-filters-left">
            <span className="filters-tag">
              <Filter size={14} />
              Filters
            </span>

            {availableFacets.length > 0 && (
              <select
                className="select filter-select"
                value={facet}
                onChange={(e) => {
                  setFacet(e.target.value);
                  syncUrl({ facet: e.target.value });
                }}
                aria-label={categoryMeta?.facetLabel || 'Primary filter'}
              >
                <option value="all">All {categoryMeta?.facetLabel || 'Types'}</option>
                {availableFacets.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            )}

            {availableSecondary.length > 0 && (
              <select
                className="select filter-select"
                value={secondaryFacet}
                onChange={(e) => {
                  setSecondaryFacet(e.target.value);
                  syncUrl({ secondary: e.target.value });
                }}
                aria-label={categoryMeta?.secondaryFacetLabel || 'Secondary filter'}
              >
                <option value="all">
                  All {categoryMeta?.secondaryFacetLabel || 'Attributes'}
                </option>
                {availableSecondary.map((sf) => (
                  <option key={sf} value={sf}>
                    {sf}
                  </option>
                ))}
              </select>
            )}

            {category === 'all' && (
              <div className="quick-preset-row">
                {TRENDING_SEARCHES.slice(0, 4).map((t) => (
                  <button
                    key={t.label}
                    type="button"
                    className="pill-btn"
                    onClick={() => applyPreset(t.params)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="search-sort-wrap">
            <ArrowUpDown size={14} className="text-subtle" />
            <select
              className="select filter-select"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                syncUrl({ sort: e.target.value });
              }}
              aria-label="Sort results"
            >
              {sortOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  Sort: {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="active-chips-row">
            <span className="field-hint">Active filters:</span>
            {categoryMeta && (
              <button type="button" className="active-filter-chip" onClick={() => handleCategoryChange('all')}>
                Category: {categoryMeta.shortName} <X size={12} />
              </button>
            )}
            {location !== 'all' && (
              <button
                type="button"
                className="active-filter-chip"
                onClick={() => {
                  setLocation('all');
                  syncUrl({ location: 'all' });
                }}
              >
                Location: {location} <X size={12} />
              </button>
            )}
            {facet !== 'all' && (
              <button
                type="button"
                className="active-filter-chip"
                onClick={() => {
                  setFacet('all');
                  syncUrl({ facet: 'all' });
                }}
              >
                {categoryMeta?.facetLabel || 'Type'}: {facet} <X size={12} />
              </button>
            )}
            {secondaryFacet !== 'all' && (
              <button
                type="button"
                className="active-filter-chip"
                onClick={() => {
                  setSecondaryFacet('all');
                  syncUrl({ secondary: 'all' });
                }}
              >
                {categoryMeta?.secondaryFacetLabel || 'Filter'}: {secondaryFacet} <X size={12} />
              </button>
            )}
            {query.trim() && (
              <button
                type="button"
                className="active-filter-chip"
                onClick={() => {
                  setQuery('');
                  syncUrl({ q: '' });
                }}
              >
                Query: &ldquo;{query.trim()}&rdquo; <X size={12} />
              </button>
            )}
          </div>
        )}
      </section>

      {/* Curated Results Header */}
      <div className="results-summary-row">
        <div>
          Showing <strong>{results.length}</strong> of <strong>{activeTotalInScope}</strong> curated
          {categoryMeta ? ` ${categoryMeta.name.toLowerCase()}` : ' records'}
          {location !== 'all' ? ` in ${location}` : ''}
        </div>
        <span className="badge badge-neutral">
          {location !== 'all' ? `Strict Filter: ${location}` : 'Curated + Live Web Ready'}
        </span>
      </div>

      {/* Curated Results Grid */}
      {results.length > 0 ? (
        <div className="options-grid">
          {results.map((item) => {
            const cat = getCategoryById(item.categoryId);
            const isSelected =
              activeSelection.categoryId === item.categoryId &&
              activeSelection.itemIds.includes(item.id);

            return (
              <article
                key={item.id}
                className={`option-card ${isSelected ? 'is-selected' : ''}`}
              >
                <div className="option-visual-box">
                  <OptionVisual item={item} />
                  <span className="visual-sample-tag">Sample Data</span>
                </div>

                <div className="option-body">
                  <div className="option-meta-row">
                    <span className="badge badge-sage">
                      <CategoryIcon name={cat.iconName} size={11} />
                      {cat.shortName}
                    </span>
                    <span className="badge badge-mint">{item.facet}</span>
                  </div>

                  <h3>{item.name}</h3>
                  <div className="option-subtitle">
                    <MapPin size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 3 }} />
                    {item.primaryLocation} • {item.badge}
                  </div>
                  <p className="option-summary">{item.summary}</p>

                  <div className="option-metrics">
                    <span className="option-metric-main">{item.headlineMetric}</span>
                    <span className="option-metric-sub">{item.secondaryMetric}</span>
                  </div>

                  <div className="option-actions">
                    <button
                      type="button"
                      className={`btn btn-sm ${isSelected ? 'btn-secondary' : 'btn-primary'}`}
                      style={{ flex: 1 }}
                      onClick={() => toggleCompareItem(item.categoryId, item.id)}
                    >
                      {isSelected ? <Check size={15} /> : <Plus size={15} />}
                      {isSelected ? 'In Compare' : 'Add to Compare'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      aria-label={`View details for ${item.name}`}
                      onClick={() => setDetailItem(item)}
                    >
                      <Eye size={15} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state" style={{ padding: '40px 24px' }}>
          <div className="empty-state-icon">
            <Search size={24} />
          </div>
          <h3>No curated match for &ldquo;{query.trim() || location}&rdquo;</h3>
          <p>
            Checking live open-web results below — or add your own custom entry to compare
            immediately.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button type="button" className="btn btn-primary" onClick={() => setCustomModalOpen(true)}>
              <Plus size={16} />
              Add &ldquo;{query.trim() || 'Custom Option'}&rdquo;
            </button>
            <button type="button" className="btn btn-outline" onClick={resetAllFilters}>
              Clear Filters
            </button>
          </div>
        </div>
      )}

      {/* Live Open-Web Search Results Section (Wikipedia) */}
      {(query.trim().length >= 2 || liveResults.length > 0 || liveLoading) && (
        <section className="live-search-section" aria-label="Live open web search results">
          <div className="live-search-head">
            <div>
              <h2>
                <Globe size={18} className="text-secondary" />
                Live Open-Web Results {liveQueryLabel ? `for “${liveQueryLabel}”` : ''}
              </h2>
              <p>
                Real-time lookup powered by public Wikipedia so you can compare any college,
                city, company, or product worldwide.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setCustomModalOpen(true)}
            >
              <Plus size={14} />
              Add Custom Entry
            </button>
          </div>

          {liveLoading ? (
            <div className="live-loading-bar">
              <Loader2 size={16} className="spin" />
              Searching open web for &ldquo;{query.trim()}&rdquo;…
            </div>
          ) : liveError ? (
            <div className="alert alert-warning">{liveError}</div>
          ) : liveResults.length > 0 ? (
            <div className="options-grid">
              {liveResults.map((item) => {
                const isSelected =
                  activeSelection.categoryId === item.categoryId &&
                  activeSelection.itemIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className={`option-card ${isSelected ? 'is-selected' : ''}`}
                  >
                    <div className="option-visual-box">
                      <OptionVisual item={item} />
                      <span className="visual-sample-tag is-live">Live Web</span>
                    </div>
                    <div className="option-body">
                      <div className="option-meta-row">
                        <span className="badge badge-info">Wikipedia</span>
                        <span className="badge badge-sage">{getCategoryById(item.categoryId).shortName}</span>
                      </div>
                      <h3>{item.name}</h3>
                      <div className="option-subtitle">{item.subtitle}</div>
                      <p className="option-summary">{item.summary}</p>
                      <div className="option-actions">
                        <button
                          type="button"
                          className={`btn btn-sm ${isSelected ? 'btn-secondary' : 'btn-primary'}`}
                          style={{ flex: 1 }}
                          onClick={() => toggleCompareItem(item.categoryId, item)}
                        >
                          {isSelected ? <Check size={15} /> : <Plus size={15} />}
                          {isSelected ? 'In Compare' : 'Add to Compare'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          aria-label={`View details for ${item.name}`}
                          onClick={() => setDetailItem(item)}
                        >
                          <Eye size={15} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="field-hint">
              No additional open-web entries found. Click &ldquo;Add Custom Entry&rdquo; to compare
              anything with your own notes and figures.
            </p>
          )}
        </section>
      )}

      {/* Result Details Modal */}
      {detailItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${detailItem.name} details`}
          onClick={() => setDetailItem(null)}
        >
          <div className="modal-panel" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                  <span className="badge badge-sage">
                    {getCategoryById(detailItem.categoryId).name}
                  </span>
                  <span className={`badge ${detailItem.dataType === 'live' ? 'badge-info' : 'badge-warning'}`}>
                    {detailItem.dataType === 'live' ? 'Live Web Result' : detailItem.dataType === 'custom' ? 'Custom Entry' : 'Sample Estimate'}
                  </span>
                </div>
                <h2 style={{ fontSize: 21, color: 'var(--color-primary)' }}>{detailItem.name}</h2>
                <p className="field-hint">{detailItem.subtitle}</p>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close details"
                onClick={() => setDetailItem(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ borderRadius: 12, overflow: 'hidden', height: 140, marginBottom: 14, border: '1px solid var(--color-border)' }}>
              <OptionVisual item={detailItem} />
            </div>

            <p style={{ fontSize: 13.5, color: 'var(--color-text-muted)', marginBottom: 14 }}>
              {detailItem.summary}
            </p>

            <div className="detail-spec-list">
              {getCategoryById(detailItem.categoryId).fields.map((field) => (
                <div key={field.key} className="detail-spec-row">
                  <span className="detail-spec-key">{field.label}</span>
                  <span className="detail-spec-val">{detailItem.specs[field.key] || '—'}</span>
                </div>
              ))}
            </div>

            {detailItem.sourceUrl && (
              <div className="detail-source-box">
                <Sparkles size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Source &amp; Verification:</strong> {detailItem.sourceNote}{' '}
                  <a
                    href={detailItem.sourceUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="auth-link"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  >
                    {detailItem.sourceLabel}
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  toggleCompareItem(
                    detailItem.categoryId,
                    detailItem.dataType === 'live' || detailItem.dataType === 'custom'
                      ? detailItem
                      : detailItem.id
                  );
                  setDetailItem(null);
                }}
              >
                Add to Comparison
              </button>
              <button
                type="button"
                className="btn btn-sage"
                onClick={() => handleCompareQuickPair(detailItem)}
              >
                Quick Compare
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Option Modal */}
      <CustomItemModal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        defaultCategory={category === 'all' ? 'colleges' : category}
        defaultName={query.trim()}
        defaultLocation={location === 'all' ? '' : location}
        onCreate={(item) => toggleCompareItem(item.categoryId, item)}
      />
    </AppShell>
  );
}
