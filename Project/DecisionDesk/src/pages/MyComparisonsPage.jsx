import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Clock,
  History,
  Trash2,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { CategoryIcon } from '../components/CategoryIcon';
import { getCategoryById } from '../data/categories';
import { useApp } from '../context/AppContext';

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function MyComparisonsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'saved';
  const [activeTab, setActiveTab] = useState(initialTab);

  const navigate = useNavigate();
  const {
    savedComparisons,
    history,
    loadComparisonSet,
    deleteSavedComparison,
    removeHistoryItem,
    clearHistory,
    resolveItemById,
  } = useApp();

  useEffect(() => {
    const t = searchParams.get('tab') || 'saved';
    setActiveTab(t);
  }, [searchParams]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSearchParams(tab === 'saved' ? {} : { tab });
  };

  const reopenComparison = (categoryId, itemIds) => {
    loadComparisonSet(categoryId, itemIds);
    navigate('/compare');
  };

  const recentViewed = history.slice(0, 6);

  return (
    <AppShell title="My Comparisons">
      <div className="page-header">
        <div>
          <h1>My Comparisons</h1>
          <p>
            Revisit saved shortlists, browse recently viewed pairings, and manage your
            local comparison history.
          </p>
        </div>
        {activeTab === 'history' && history.length > 0 && (
          <button type="button" className="btn btn-outline btn-sm" onClick={clearHistory}>
            <Trash2 size={15} />
            Clear History
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="underline-tabs" role="tablist" aria-label="Comparison collections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'saved'}
          className={`underline-tab ${activeTab === 'saved' ? 'is-active' : ''}`}
          onClick={() => switchTab('saved')}
        >
          <Bookmark size={16} />
          Saved Comparisons ({savedComparisons.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'recent'}
          className={`underline-tab ${activeTab === 'recent' ? 'is-active' : ''}`}
          onClick={() => switchTab('recent')}
        >
          <Clock size={16} />
          Recently Viewed ({recentViewed.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'history'}
          className={`underline-tab ${activeTab === 'history' ? 'is-active' : ''}`}
          onClick={() => switchTab('history')}
        >
          <History size={16} />
          Comparison History ({history.length})
        </button>
      </div>

      {/* Saved Tab */}
      {activeTab === 'saved' &&
        (savedComparisons.length > 0 ? (
          <div className="saved-grid">
            {savedComparisons.map((entry) => {
              const cat = getCategoryById(entry.categoryId);
              const items = entry.itemIds.map(resolveItemById).filter(Boolean);
              return (
                <article key={entry.id} className="card saved-card">
                  <div className="saved-card-head">
                    <div>
                      <span className="badge badge-sage" style={{ marginBottom: 8 }}>
                        <CategoryIcon name={cat.iconName} size={12} />
                        {cat.name}
                      </span>
                      <h3>{entry.title}</h3>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Delete ${entry.title}`}
                      onClick={() => deleteSavedComparison(entry.id)}
                    >
                      <Trash2 size={17} style={{ color: 'var(--color-danger)' }} />
                    </button>
                  </div>

                  {entry.note && <p className="saved-note">{entry.note}</p>}

                  <div className="saved-items-chips">
                    {items.map((item) => (
                      <span key={item.id} className="badge badge-neutral">
                        {item.name}
                      </span>
                    ))}
                  </div>

                  <div className="saved-card-foot">
                    <span className="saved-date">Saved {formatDate(entry.createdAt)}</span>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => reopenComparison(entry.categoryId, entry.itemIds)}
                    >
                      Reopen Comparison
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Bookmark size={24} />
            </div>
            <h3>No saved comparisons yet</h3>
            <p>
              Open the comparison workspace, choose two or more options, and click Save
              Comparison to keep it here.
            </p>
            <button type="button" className="btn btn-primary" onClick={() => navigate('/compare')}>
              Start a Comparison
            </button>
          </div>
        ))}

      {/* Recently Viewed Tab */}
      {activeTab === 'recent' &&
        (recentViewed.length > 0 ? (
          <div className="saved-grid">
            {recentViewed.map((entry) => {
              const cat = getCategoryById(entry.categoryId);
              const items = entry.itemIds.map(resolveItemById).filter(Boolean);
              const title = items.map((i) => i.name).join(' vs ') || 'Comparison set';
              return (
                <article key={entry.id} className="card saved-card">
                  <div className="saved-card-head">
                    <div>
                      <span className="badge badge-mint" style={{ marginBottom: 8 }}>
                        <CategoryIcon name={cat.iconName} size={12} />
                        {cat.name}
                      </span>
                      <h3>{title}</h3>
                    </div>
                  </div>
                  <div className="saved-card-foot">
                    <span className="saved-date">Viewed {formatDate(entry.viewedAt)}</span>
                    <button
                      type="button"
                      className="btn btn-sage btn-sm"
                      onClick={() => reopenComparison(entry.categoryId, entry.itemIds)}
                    >
                      Open Again
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Clock size={24} />
            </div>
            <h3>Nothing recently viewed</h3>
            <p>Comparisons you view side by side will show up here automatically.</p>
            <button type="button" className="btn btn-primary" onClick={() => navigate('/search')}>
              Search Options
            </button>
          </div>
        ))}

      {/* History Tab */}
      {activeTab === 'history' &&
        (history.length > 0 ? (
          <div className="card mini-list-card">
            {history.map((entry) => {
              const cat = getCategoryById(entry.categoryId);
              const items = entry.itemIds.map(resolveItemById).filter(Boolean);
              const label = items.map((i) => i.name).join(' vs ') || 'Comparison set';
              return (
                <div key={entry.id} className="mini-list-item">
                  <div className="mini-list-meta" style={{ minWidth: 0, flex: 1 }}>
                    <h4>{label}</h4>
                    <p>
                      {cat.name} • {items.length} options • Viewed {formatDate(entry.viewedAt)}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => reopenComparison(entry.categoryId, entry.itemIds)}
                    >
                      Revisit
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label="Remove history entry"
                      onClick={() => removeHistoryItem(entry.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <History size={24} />
            </div>
            <h3>Your comparison history is empty</h3>
            <p>Start comparing options across any category to build a local activity log.</p>
            <button type="button" className="btn btn-primary" onClick={() => navigate('/compare')}>
              Go to Compare
            </button>
          </div>
        ))}
    </AppShell>
  );
}
