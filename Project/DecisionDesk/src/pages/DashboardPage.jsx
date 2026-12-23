import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Clock,
  Info,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { CategoryIcon } from '../components/CategoryIcon';
import { CategoryArtwork } from '../components/CategoryArtwork';
import { CATEGORIES, TRENDING_SEARCHES, getCategoryById } from '../data/categories';
import { getAvailableLocations, getCatalogStats, getSearchSuggestions } from '../data/datasets';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

function formatShortDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  } catch {
    return '';
  }
}

export function DashboardPage() {
  const { user } = useAuth();
  const { savedComparisons, history, loadComparisonSet, resolveItemById } = useApp();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [selectedLoc, setSelectedLoc] = useState('all');
  const [suggestOpen, setSuggestOpen] = useState(false);

  const catalogStats = useMemo(() => getCatalogStats(), []);
  const availableLocations = useMemo(() => getAvailableLocations(selectedCat), [selectedCat]);
  const suggestions = useMemo(
    () => getSearchSuggestions(query, selectedCat),
    [query, selectedCat]
  );

  const displayName = (user?.displayName || user?.email?.split('@')[0] || 'Member').split(' ')[0];

  const runSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (selectedCat !== 'all') params.set('category', selectedCat);
    if (selectedLoc !== 'all') params.set('location', selectedLoc);
    const qs = params.toString();
    navigate(qs ? `/search?${qs}` : '/search');
  };

  const launchTrending = (presetParams) => {
    const params = new URLSearchParams(presetParams);
    navigate(`/search?${params.toString()}`);
  };

  const reopenComparison = (categoryId, itemIds) => {
    loadComparisonSet(categoryId, itemIds);
    navigate('/compare');
  };

  const recommendedCategories = useMemo(() => {
    const usedIds = new Set(history.map((h) => h.categoryId));
    const fresh = CATEGORIES.filter((c) => !usedIds.has(c.id));
    return (fresh.length >= 3 ? fresh : CATEGORIES).slice(0, 3);
  }, [history]);

  return (
    <AppShell title="Dashboard">
      {/* Global Search Hero */}
      <section className="dash-welcome dash-search-hero">
        <div style={{ width: '100%' }}>
          <div className="dash-hero-top">
            <div>
              <h1>Welcome, {displayName}</h1>
              <p>
                Search {catalogStats.total}+ curated records across Tamil Nadu, India &amp; globally —
                plus live open-web lookup for <strong>any</strong> college, company, city, or product.
              </p>
            </div>
            <Link to="/compare" className="btn btn-primary">
              Open Compare Engine
              <ArrowRight size={16} />
            </Link>
          </div>

          <form className="dash-global-search" onSubmit={runSearch}>
            <div className="search-autocomplete-wrap" style={{ flex: 1 }}>
              <div className="input-wrap">
                <Search size={18} className="input-icon" />
                <input
                  type="search"
                  className="input has-icon"
                  placeholder="Search companies, colleges, roles, laptops, Kyoto…"
                  value={query}
                  onFocus={() => setSuggestOpen(true)}
                  onBlur={() => window.setTimeout(() => setSuggestOpen(false), 160)}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Global DecisionDesk search"
                />
              </div>

              {suggestOpen && suggestions.length > 0 && (
                <div className="search-suggestions-dropdown" role="listbox">
                  <div className="suggestions-label">
                    {query.trim() ? 'Suggestions' : 'Try Searching'}
                  </div>
                  {suggestions.slice(0, 5).map((s, idx) => (
                    <button
                      key={`${s.label}-${idx}`}
                      type="button"
                      className="suggestion-item"
                      onMouseDown={() => launchTrending(s.payload)}
                    >
                      <Search size={14} className="text-secondary" />
                      <span className="suggestion-main">{s.label}</span>
                      <span className="suggestion-meta">{s.meta}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <select
              className="select"
              value={selectedCat}
              onChange={(e) => {
                setSelectedCat(e.target.value);
                setSelectedLoc('all');
              }}
              aria-label="Search category"
            >
              <option value="all">All Categories ({catalogStats.total})</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({catalogStats.counts[c.id] || 0})
                </option>
              ))}
            </select>

            <div className="input-wrap">
              <MapPin size={15} className="input-icon" />
              <select
                className="select"
                style={{ paddingLeft: 36 }}
                value={selectedLoc}
                onChange={(e) => setSelectedLoc(e.target.value)}
                aria-label="Search location"
              >
                <option value="all">Any Location</option>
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

          {/* Trending Searches */}
          <div className="trending-row">
            <span className="trending-label">
              <TrendingUp size={14} />
              Trending:
            </span>
            {TRENDING_SEARCHES.map((item) => (
              <button
                key={item.label}
                type="button"
                className="trending-chip"
                onClick={() => launchTrending(item.params)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog Honesty Strip */}
      <div className="data-transparency-bar" style={{ marginTop: 18 }}>
        <Info size={16} style={{ flexShrink: 0 }} />
        <span>
          <strong>Data Transparency:</strong> Showing {catalogStats.total} curated sample records
          across 6 categories (each labeled by category count below), plus live open-web Wikipedia
          lookup &amp; custom entries so you can search and compare anything worldwide.
        </span>
      </div>

      {/* Popular Categories */}
      <section className="dash-section">
        <div className="dash-section-head">
          <h2>Popular Categories</h2>
          <Link to="/search" className="auth-link" style={{ fontSize: 13.5 }}>
            Search all {catalogStats.total} options →
          </Link>
        </div>

        <div className="dash-cat-grid">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/search?category=${category.id}`}
              className="dash-cat-card"
            >
              <div className="dash-cat-media">
                <CategoryArtwork
                  categoryId={category.id}
                  alt={`${category.name} 3D visual`}
                />
              </div>
              <div className="dash-cat-body">
                <div className="dash-cat-top">
                  <div className="dash-cat-icon">
                    <CategoryIcon name={category.iconName} size={20} />
                  </div>
                  <span className="badge badge-sage">
                    {catalogStats.counts[category.id] || 0} records
                  </span>
                </div>
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recently Compared & Saved Comparisons */}
      <section className="dash-section dash-two-col">
        <div className="card mini-list-card">
          <div className="dash-section-head" style={{ marginBottom: 4 }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={18} className="text-secondary" />
              Recently Compared Items
            </h2>
            <Link to="/saved?tab=recent" className="auth-link" style={{ fontSize: 13 }}>
              View all
            </Link>
          </div>

          {history.length > 0 ? (
            history.slice(0, 4).map((entry) => {
              const cat = getCategoryById(entry.categoryId);
              const names = entry.itemIds
                .map((id) => resolveItemById(id)?.name)
                .filter(Boolean)
                .join(' vs ');
              return (
                <button
                  key={entry.id}
                  type="button"
                  className="mini-list-item"
                  style={{ width: '100%', textAlign: 'left' }}
                  onClick={() => reopenComparison(entry.categoryId, entry.itemIds)}
                >
                  <div className="mini-list-meta">
                    <h4>{names || 'Comparison set'}</h4>
                    <p>
                      {cat.name} • {formatShortDate(entry.viewedAt)}
                    </p>
                  </div>
                  <ArrowRight size={16} className="text-secondary" style={{ flexShrink: 0 }} />
                </button>
              );
            })
          ) : (
            <div className="dash-empty-inline">
              No comparisons viewed yet. Search and pick two options to start comparing.
            </div>
          )}
        </div>

        <div className="card mini-list-card">
          <div className="dash-section-head" style={{ marginBottom: 4 }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Bookmark size={18} className="text-secondary" />
              Saved Comparisons
            </h2>
            <Link to="/saved" className="auth-link" style={{ fontSize: 13 }}>
              Manage
            </Link>
          </div>

          {savedComparisons.length > 0 ? (
            savedComparisons.slice(0, 4).map((saved) => {
              const cat = getCategoryById(saved.categoryId);
              return (
                <button
                  key={saved.id}
                  type="button"
                  className="mini-list-item"
                  style={{ width: '100%', textAlign: 'left' }}
                  onClick={() => reopenComparison(saved.categoryId, saved.itemIds)}
                >
                  <div className="mini-list-meta">
                    <h4>{saved.title}</h4>
                    <p>
                      {cat.name} • {saved.itemIds.length} options saved
                    </p>
                  </div>
                  <ArrowRight size={16} className="text-secondary" style={{ flexShrink: 0 }} />
                </button>
              );
            })
          ) : (
            <div className="dash-empty-inline">
              Nothing saved yet. Click &ldquo;Save Comparison&rdquo; on any side-by-side matrix.
            </div>
          )}
        </div>
      </section>

      {/* Recommended Categories */}
      <section className="dash-section">
        <div className="dash-section-head">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} className="text-secondary" />
            Recommended Categories to Explore
          </h2>
        </div>

        <div className="rec-grid">
          {recommendedCategories.map((cat) => (
            <div key={cat.id} className="rec-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-mint">{cat.shortName}</span>
                <CategoryIcon name={cat.iconName} size={18} className="text-secondary" />
              </div>
              <h4>{cat.name}</h4>
              <p>{cat.description}</p>
              <Link
                to={`/search?category=${cat.id}`}
                className="btn btn-sage btn-sm"
                style={{ alignSelf: 'flex-start' }}
              >
                Explore {cat.shortName}
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
