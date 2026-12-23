import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Check,
  ExternalLink,
  Eye,
  GitCompareArrows,
  Globe,
  Info,
  MapPin,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { CategoryIcon } from '../components/CategoryIcon';
import { OptionVisual } from '../components/OptionVisual';
import { CustomItemModal } from '../components/CustomItemModal';
import { CATEGORIES, getCategoryById } from '../data/categories';
import {
  getAllItems,
  getAvailableFacets,
  getItemsByCategory,
  searchCatalog,
} from '../data/datasets';
import { useApp } from '../context/AppContext';

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { activeSelection, toggleCompareItem, loadComparisonSet } = useApp();

  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || 'all');
  const [facetFilter, setFacetFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [previewItem, setPreviewItem] = useState(null);
  const [customModalOpen, setCustomModalOpen] = useState(false);

  useEffect(() => {
    setCategoryFilter(searchParams.get('category') || 'all');
    setFacetFilter('all');
    const q = searchParams.get('q');
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  const activeCategoryMeta = categoryFilter === 'all' ? null : getCategoryById(categoryFilter);
  const availableFacets = useMemo(
    () => (categoryFilter === 'all' ? [] : getAvailableFacets(categoryFilter)),
    [categoryFilter]
  );

  const handleCategoryChange = (catId) => {
    setCategoryFilter(catId);
    setFacetFilter('all');
    const next = {};
    if (catId !== 'all') next.category = catId;
    if (searchQuery.trim()) next.q = searchQuery.trim();
    setSearchParams(next, { replace: true });
  };

  const filteredItems = useMemo(
    () =>
      searchCatalog({
        query: searchQuery,
        category: categoryFilter,
        facet: facetFilter,
      }),
    [searchQuery, categoryFilter, facetFilter]
  );

  const handleQuickCompareWith = (item) => {
    const siblings = getItemsByCategory(item.categoryId).filter((s) => s.id !== item.id);
    loadComparisonSet(item.categoryId, siblings.length > 0 ? [item.id, siblings[0].id] : [item.id]);
    navigate('/compare');
  };

  return (
    <AppShell title="Browse Categories">
      <div className="page-header">
        <div>
          <h1>{activeCategoryMeta ? activeCategoryMeta.name : 'Browse Categories'}</h1>
          <p>
            {activeCategoryMeta
              ? activeCategoryMeta.description
              : 'Explore all 6 DecisionDesk categories with clearly labeled sample records and source links.'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-sage btn-sm"
            onClick={() => setCustomModalOpen(true)}
          >
            <Plus size={15} />
            Add Custom
          </button>
          <Link
            to={categoryFilter === 'all' ? '/search' : `/search?category=${categoryFilter}`}
            className="btn btn-outline btn-sm"
          >
            <SlidersHorizontal size={15} />
            Search Any Name Online
          </Link>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => navigate('/compare')}
          >
            <GitCompareArrows size={16} />
            Compare ({activeSelection.itemIds.length})
          </button>
        </div>
      </div>

      <div className="data-transparency-bar" style={{ marginBottom: 18 }}>
        <Info size={16} style={{ flexShrink: 0 }} />
        <span>
          Showing{' '}
          <strong>
            {filteredItems.length} of{' '}
            {categoryFilter === 'all'
              ? getAllItems().length
              : getItemsByCategory(categoryFilter).length}{' '}
            curated {activeCategoryMeta ? activeCategoryMeta.name.toLowerCase() : 'records'}
          </strong>
          . Want a college, company, city, or product not listed? Use{' '}
          <Link
            to={
              searchQuery.trim()
                ? `/search?category=${categoryFilter}&q=${encodeURIComponent(searchQuery.trim())}`
                : `/search?category=${categoryFilter}`
            }
            className="auth-link"
          >
            Live Open-Web Search
          </Link>{' '}
          or add a custom option!
        </span>
      </div>

      {/* Category Switch Tabs */}
      <div className="category-tabs" role="tablist" aria-label="Filter by category">
        <button
          type="button"
          role="tab"
          aria-selected={categoryFilter === 'all'}
          className={`cat-tab ${categoryFilter === 'all' ? 'is-active' : ''}`}
          onClick={() => handleCategoryChange('all')}
        >
          All Categories ({getAllItems().length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={categoryFilter === cat.id}
            className={`cat-tab ${categoryFilter === cat.id ? 'is-active' : ''}`}
            onClick={() => handleCategoryChange(cat.id)}
          >
            <CategoryIcon name={cat.iconName} size={15} />
            {cat.shortName} ({getItemsByCategory(cat.id).length})
          </button>
        ))}
      </div>

      {/* Search & Facet Toolbar */}
      <div className="explore-toolbar">
        <div className="input-wrap explore-search">
          <Search size={17} className="input-icon" />
          <input
            type="search"
            className="input has-icon"
            placeholder="Filter by name, city, industry, brand, course…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Filter category options"
          />
        </div>

        {availableFacets.length > 0 && (
          <div className="subtype-pills" role="group" aria-label="Filter by type">
            <button
              type="button"
              className={`pill-btn ${facetFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFacetFilter('all')}
            >
              All
            </button>
            {availableFacets.map((sub) => (
              <button
                key={sub}
                type="button"
                className={`pill-btn ${facetFilter === sub ? 'is-active' : ''}`}
                onClick={() => setFacetFilter(sub)}
              >
                {sub}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Grid */}
      {filteredItems.length > 0 ? (
        <div className="options-grid">
          {filteredItems.map((item) => {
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
                    <span className="badge badge-sage">{cat.shortName}</span>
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
                      aria-label={`Quick view ${item.name}`}
                      onClick={() => setPreviewItem(item)}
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
        <div className="empty-state">
          <div className="empty-state-icon">
            <Search size={24} />
          </div>
          <h3>No local match found</h3>
          <p>
            Search Wikipedia live for &ldquo;{searchQuery.trim() || 'any option'}&rdquo; or add it as
            a custom option to compare right away.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link
              to={`/search?${new URLSearchParams({
                ...(categoryFilter !== 'all' ? { category: categoryFilter } : {}),
                ...(searchQuery.trim() ? { q: searchQuery.trim() } : {}),
              }).toString()}`}
              className="btn btn-primary"
            >
              <Globe size={16} />
              Search Live Web
            </Link>
            <button type="button" className="btn btn-sage" onClick={() => setCustomModalOpen(true)}>
              <Plus size={16} />
              Add Custom Option
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setSearchQuery('');
                setFacetFilter('all');
                handleCategoryChange('all');
              }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}

      <CustomItemModal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        defaultCategory={categoryFilter === 'all' ? 'colleges' : categoryFilter}
        defaultName={searchQuery.trim()}
        onCreate={(item) => toggleCompareItem(item.categoryId, item)}
      />

      {/* Preview Modal */}
      {previewItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewItem.name} specification summary`}
          onClick={() => setPreviewItem(null)}
        >
          <div className="modal-panel" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
              <div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span className="badge badge-sage">
                    {getCategoryById(previewItem.categoryId).name}
                  </span>
                  <span className="badge badge-warning">Sample Estimate</span>
                </div>
                <h2 style={{ fontSize: 20, color: 'var(--color-primary)' }}>{previewItem.name}</h2>
                <p className="field-hint">{previewItem.subtitle}</p>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close preview"
                onClick={() => setPreviewItem(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ borderRadius: 12, overflow: 'hidden', height: 128, marginBottom: 14, border: '1px solid var(--color-border)' }}>
              <OptionVisual item={previewItem} />
            </div>

            <div className="detail-spec-list">
              {getCategoryById(previewItem.categoryId).fields.map((field) => (
                <div key={field.key} className="detail-spec-row">
                  <span className="detail-spec-key">{field.label}</span>
                  <span className="detail-spec-val">{previewItem.specs[field.key] || '—'}</span>
                </div>
              ))}
            </div>

            {previewItem.sourceUrl && (
              <div className="detail-source-box">
                <Sparkles size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  {previewItem.sourceNote}{' '}
                  <a
                    href={previewItem.sourceUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="auth-link"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  >
                    {previewItem.sourceLabel} <ExternalLink size={12} />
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
                  toggleCompareItem(previewItem.categoryId, previewItem.id);
                  setPreviewItem(null);
                }}
              >
                Add to Comparison
              </button>
              <button
                type="button"
                className="btn btn-sage"
                onClick={() => handleQuickCompareWith(previewItem)}
              >
                Compare Now
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
