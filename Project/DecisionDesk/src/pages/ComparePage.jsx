import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookmarkPlus,
  Check,
  Copy,
  ExternalLink,
  GitCompareArrows,
  Globe,
  Info,
  Loader2,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { CategoryIcon } from '../components/CategoryIcon';
import { OptionVisual } from '../components/OptionVisual';
import { SmartInsightsPanel } from '../components/SmartInsightsPanel';
import { CustomItemModal } from '../components/CustomItemModal';
import { CATEGORIES, getCategoryById } from '../data/categories';
import { getItemsByCategory } from '../data/datasets';
import { searchLiveWeb } from '../utils/liveSearch';
import { useApp } from '../context/AppContext';
import { evaluateDecisionInsights } from '../utils/insights';

export function ComparePage() {
  const {
    activeSelection,
    loadComparisonSet,
    toggleCompareItem,
    removeCompareItem,
    clearCompareSelection,
    recordHistoryView,
    saveComparison,
    preferences,
    updatePreferences,
    maxCompareItems,
    resolveItemById,
    dynamicItems,
    showToast,
  } = useApp();

  const category = getCategoryById(activeSelection.categoryId);
  const categoryItems = useMemo(
    () => [
      ...getItemsByCategory(category.id),
      ...dynamicItems.filter((d) => d.categoryId === category.id),
    ],
    [category.id, dynamicItems]
  );

  const selectedItems = useMemo(
    () =>
      activeSelection.itemIds
        .map(resolveItemById)
        .filter((item) => item && item.categoryId === category.id),
    [activeSelection.itemIds, category.id, resolveItemById]
  );

  const [pickerQuery, setPickerQuery] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerLive, setPickerLive] = useState([]);
  const [pickerLoading, setPickerLoading] = useState(false);
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const [selectedPriorities, setSelectedPriorities] = useState(() =>
    category.priorities.slice(0, 2).map((p) => p.id)
  );
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [saveTitle, setSaveTitle] = useState('');
  const [saveNote, setSaveNote] = useState('');
  const [saveError, setSaveError] = useState('');

  const pickerRef = useRef(null);

  useEffect(() => {
    setSelectedPriorities(category.priorities.slice(0, 2).map((p) => p.id));
  }, [category.id]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const selectedIdKey = selectedItems.map((i) => i.id).join('|');
  useEffect(() => {
    if (selectedItems.length >= 2) {
      recordHistoryView(category.id, selectedItems.map((i) => i.id));
    }
  }, [category.id, selectedIdKey]);

  const availablePickerItems = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    return categoryItems.filter((item) => {
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.facet.toLowerCase().includes(q) ||
        (item.locations || []).some((l) => l.toLowerCase().includes(q)) ||
        item.subtitle.toLowerCase().includes(q)
      );
    });
  }, [categoryItems, pickerQuery]);

  // Live Wikipedia search directly inside the Compare option picker
  useEffect(() => {
    const q = pickerQuery.trim();
    if (!pickerOpen || q.length < 2) {
      setPickerLive([]);
      setPickerLoading(false);
      return undefined;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setPickerLoading(true);
      try {
        const fetched = await searchLiveWeb({
          query: q,
          categoryId: category.id,
          limit: 4,
          signal: controller.signal,
        });
        const existingNames = new Set(categoryItems.map((i) => i.name.toLowerCase()));
        setPickerLive(fetched.filter((f) => !existingNames.has(f.name.toLowerCase())));
      } catch {
        setPickerLive([]);
      } finally {
        if (!controller.signal.aborted) setPickerLoading(false);
      }
    }, 360);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [pickerQuery, pickerOpen, category.id, categoryItems]);

  const handleCategorySwitch = (nextCatId) => {
    if (nextCatId === category.id) return;
    const items = getItemsByCategory(nextCatId);
    loadComparisonSet(
      nextCatId,
      items.slice(0, 2).map((i) => i.id)
    );
  };

  const handleTogglePriority = (priorityId) => {
    setSelectedPriorities((prev) => {
      if (prev.includes(priorityId)) {
        if (prev.length === 1) return prev;
        return prev.filter((id) => id !== priorityId);
      }
      return [...prev, priorityId];
    });
  };

  const insights = useMemo(
    () => evaluateDecisionInsights(selectedItems, selectedPriorities, category),
    [selectedItems, selectedPriorities, category]
  );

  const specRows = useMemo(() => {
    return category.fields.map((field) => {
      const values = selectedItems.map((item) => item.specs[field.key] ?? '—');
      const normalized = values.map((v) => String(v).trim().toLowerCase());
      const hasDifference = selectedItems.length >= 2 && new Set(normalized).size > 1;
      return {
        field,
        values,
        hasDifference,
      };
    });
  }, [category.fields, selectedItems]);

  const visibleRows = onlyDifferences ? specRows.filter((r) => r.hasDifference) : specRows;
  const diffCount = specRows.filter((r) => r.hasDifference).length;
  const sameCount = specRows.length - diffCount;

  const handleCopySummary = async () => {
    if (selectedItems.length < 2) return;
    const lines = [
      `DecisionDesk Comparison (${category.name})`,
      `Options: ${selectedItems.map((i) => i.name).join(' vs ')}`,
      '',
      ...category.fields.map((f) => {
        const vals = selectedItems.map((i) => `${i.name}: ${i.specs[f.key] || '—'}`).join(' | ');
        return `- ${f.label}: ${vals}`;
      }),
      '',
      'Note: Sample estimates only — verify through official sources.',
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      showToast('Copied side-by-side summary to clipboard.', 'success');
    } catch {
      showToast('Could not copy automatically — please check browser clipboard permissions.', 'warning');
    }
  };

  const openSaveModal = () => {
    const defaultTitle =
      selectedItems.length >= 2
        ? `${selectedItems[0].name} vs ${selectedItems[1].name}${selectedItems.length > 2 ? ` +${selectedItems.length - 2}` : ''}`
        : `${category.name} Shortlist`;
    setSaveTitle(defaultTitle);
    setSaveNote('');
    setSaveError('');
    setSaveModalOpen(true);
  };

  const handleConfirmSave = (e) => {
    e.preventDefault();
    if (!saveTitle.trim()) {
      setSaveError('Please give this comparison a short title.');
      return;
    }
    saveComparison({
      title: saveTitle,
      categoryId: category.id,
      itemIds: selectedItems.map((i) => i.id),
      priorities: selectedPriorities,
      note: saveNote,
    });
    setSaveModalOpen(false);
  };

  return (
    <AppShell title="Compare Engine" showCompareTray={false}>
      <div className="page-header">
        <div>
          <h1>{category.name} Comparison Engine</h1>
          <p>
            Fields adapt automatically to <strong>{category.name}</strong>. Compare up to{' '}
            {maxCompareItems} items side by side with difference detection and official verification links.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Link to={`/search?category=${category.id}`} className="btn btn-outline btn-sm">
            <Search size={15} />
            Search {category.shortName}
          </Link>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            disabled={selectedItems.length < 2}
            onClick={handleCopySummary}
          >
            <Copy size={15} />
            Copy Summary
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            disabled={selectedItems.length === 0}
            onClick={clearCompareSelection}
          >
            <Trash2 size={15} />
            Clear
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={selectedItems.length < 2}
            onClick={openSaveModal}
          >
            <BookmarkPlus size={15} />
            Save
          </button>
        </div>
      </div>

      <div className="data-transparency-bar" style={{ marginBottom: 18 }}>
        <Info size={16} style={{ flexShrink: 0 }} />
        <span>
          <strong>Category-Adaptive Matrix ({category.fields.length} tailored fields):</strong>{' '}
          Numeric ranges shown below are illustrative sample estimates. Verify official figures via
          the source links in the bottom row.
        </span>
      </div>

      {/* Category & Option Picker */}
      <section className="card compare-controls-card">
        <div className="compare-controls-top">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }} role="tablist" aria-label="Comparison category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={cat.id === category.id}
                className={`pill-btn ${cat.id === category.id ? 'is-active' : ''}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 13px' }}
                onClick={() => handleCategorySwitch(cat.id)}
              >
                <CategoryIcon name={cat.iconName} size={14} />
                {cat.shortName}
              </button>
            ))}
          </div>

          <span className="badge badge-sage">
            {selectedItems.length} of {maxCompareItems} selected
          </span>
        </div>

        <div className="compare-selector-row">
          <div className="compare-picker" ref={pickerRef}>
            <div className="input-wrap">
              <Search size={16} className="input-icon" />
              <input
                type="text"
                className="input has-icon"
                placeholder={`Search ${category.shortName.toLowerCase()} by name, city, type…`}
                value={pickerQuery}
                onFocus={() => setPickerOpen(true)}
                onChange={(e) => {
                  setPickerQuery(e.target.value);
                  setPickerOpen(true);
                }}
                aria-label="Search options to add to comparison"
              />
            </div>

            {pickerOpen && (
              <div className="compare-dropdown" role="listbox">
                {availablePickerItems.length > 0 &&
                  availablePickerItems.map((item) => {
                    const alreadyAdded = selectedItems.some((s) => s.id === item.id);
                    const isFull = !alreadyAdded && selectedItems.length >= maxCompareItems;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className="compare-dropdown-item"
                        disabled={isFull}
                        onClick={() => {
                          toggleCompareItem(category.id, item.id);
                          setPickerQuery('');
                          setPickerOpen(false);
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                            {item.name}
                          </div>
                          <div style={{ fontSize: 12, color: 'var(--color-text-subtle)' }}>
                            {item.primaryLocation} • {item.facet} • {item.headlineMetric}
                          </div>
                        </div>
                        {alreadyAdded ? (
                          <span className="badge badge-mint">
                            <Check size={12} /> Added
                          </span>
                        ) : (
                          <span className="badge badge-sage">
                            <Plus size={12} /> Add
                          </span>
                        )}
                      </button>
                    );
                  })}

                {pickerLoading && (
                  <div style={{ padding: '9px 11px', fontSize: 12.5, color: 'var(--color-text-subtle)', display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Loader2 size={13} className="spin" />
                    Searching live web for &ldquo;{pickerQuery.trim()}&rdquo;…
                  </div>
                )}

                {pickerLive.length > 0 && (
                  <>
                    <div className="suggestions-label" style={{ marginTop: 4 }}>
                      <Globe size={11} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4 }} />
                      Live Open-Web Results (Wikipedia)
                    </div>
                    {pickerLive.map((item) => {
                      const alreadyAdded = selectedItems.some((s) => s.id === item.id);
                      const isFull = !alreadyAdded && selectedItems.length >= maxCompareItems;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className="compare-dropdown-item"
                          disabled={isFull}
                          onClick={() => {
                            toggleCompareItem(category.id, item);
                            setPickerQuery('');
                            setPickerOpen(false);
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                              {item.name}
                            </div>
                            <div style={{ fontSize: 12, color: 'var(--color-text-subtle)' }}>
                              Wikipedia • Open Web Lookup
                            </div>
                          </div>
                          <span className="badge badge-info">
                            <Plus size={12} /> Add
                          </span>
                        </button>
                      );
                    })}
                  </>
                )}

                {availablePickerItems.length === 0 && !pickerLoading && pickerLive.length === 0 && (
                  <div style={{ padding: '9px 11px', fontSize: 13, color: 'var(--color-text-subtle)' }}>
                    No catalog match in {category.name}.
                  </div>
                )}

                <button
                  type="button"
                  className="compare-dropdown-item"
                  style={{ borderTop: '1px solid var(--color-border)', borderRadius: '0 0 8px 8px', marginTop: 4 }}
                  onClick={() => {
                    setPickerOpen(false);
                    setCustomModalOpen(true);
                  }}
                >
                  <div style={{ fontWeight: 600, color: 'var(--color-secondary)' }}>
                    + Add custom {pickerQuery.trim() ? `“${pickerQuery.trim()}”` : category.shortName.toLowerCase()}
                  </div>
                  <span className="badge badge-sage">Custom</span>
                </button>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {selectedItems.map((item) => (
              <span
                key={item.id}
                className="badge badge-mint"
                style={{ padding: '7px 10px', fontSize: 12.5 }}
              >
                {item.name}
                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeCompareItem(item.id)}
                  style={{ display: 'inline-flex', marginLeft: 4, color: 'var(--color-primary)' }}
                >
                  <X size={13} />
                </button>
              </span>
            ))}
          </div>
        </div>
      </section>

      {selectedItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <GitCompareArrows size={24} />
          </div>
          <h3>Select options to compare</h3>
          <p>
            Search above to add {category.shortName.toLowerCase()}, head to Global Search for
            location filtering, or load a starter pairing.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() =>
                loadComparisonSet(
                  category.id,
                  categoryItems.slice(0, 2).map((i) => i.id)
                )
              }
            >
              Load Sample {category.shortName} Pair
            </button>
            <Link to={`/search?category=${category.id}`} className="btn btn-outline">
              Search {category.shortName}
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Highlight Cards */}
          <section className="compare-cards-grid" aria-label="Selected option highlight cards">
            {selectedItems.map((item) => {
              const isLeader =
                selectedItems.length >= 2 && insights?.leader?.item.id === item.id;
              return (
                <article
                  key={item.id}
                  className={`card compare-summary-card ${isLeader ? 'is-leader' : ''}`}
                >
                  <div className="option-visual-box" style={{ height: 120 }}>
                    <OptionVisual item={item} />
                    <span className={`visual-sample-tag ${item.dataType === 'live' ? 'is-live' : ''}`}>
                      {item.dataType === 'live' ? 'Live Web' : item.dataType === 'custom' ? 'Custom' : 'Sample'}
                    </span>
                  </div>
                  <div className="compare-summary-body">
                    <div className="compare-summary-head">
                      <span className={`badge ${isLeader ? 'badge-primary' : 'badge-sage'}`}>
                        {isLeader ? (
                          <>
                            <Sparkles size={11} /> Priority Match
                          </>
                        ) : (
                          item.badge
                        )}
                      </span>
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ width: 28, height: 28 }}
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeCompareItem(item.id)}
                      >
                        <X size={15} />
                      </button>
                    </div>
                    <h3>{item.name}</h3>
                    <div className="field-hint">{item.subtitle}</div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '8px 10px',
                        background: 'var(--color-bg)',
                        borderRadius: 8,
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                    >
                      <span className="text-primary">{item.headlineMetric}</span>
                      <span className="text-muted">{item.secondaryMetric}</span>
                    </div>
                    <ul className="compare-highlights-list">
                      {item.highlights.map((h) => (
                        <li key={h}>
                          <Check size={14} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Adaptive Specification Matrix */}
          <section className="card compare-table-card">
            <div className="compare-table-head">
              <div>
                <h2>{category.name} Specification Matrix</h2>
                <div className="field-hint">
                  {selectedItems.length >= 2
                    ? `${diffCount} difference${diffCount === 1 ? '' : 's'} • ${sameCount} matching`
                    : 'Add one more option to highlight differences.'}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
                <label className="checkbox-label" style={{ fontSize: 13 }}>
                  <input
                    type="checkbox"
                    checked={preferences.highlightDifferences}
                    onChange={(e) =>
                      updatePreferences({ highlightDifferences: e.target.checked })
                    }
                  />
                  Highlight differences
                </label>
                <label className="checkbox-label" style={{ fontSize: 13 }}>
                  <input
                    type="checkbox"
                    checked={onlyDifferences}
                    onChange={(e) => setOnlyDifferences(e.target.checked)}
                  />
                  Show differences only
                </label>
              </div>
            </div>

            <div className="compare-table-scroll">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th className="spec-label-col">Category Field</th>
                    {selectedItems.map((item) => (
                      <th key={item.id}>
                        <div>{item.name}</div>
                        <div style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--color-text-subtle)', marginTop: 2 }}>
                          {item.primaryLocation} • {item.facet}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.length > 0 ? (
                    visibleRows.map(({ field, values, hasDifference }) => (
                      <tr
                        key={field.key}
                        className={
                          hasDifference && preferences.highlightDifferences ? 'is-diff-row' : ''
                        }
                      >
                        <td className="spec-label-col">
                          <span className="spec-group-tag">{field.group}</span>
                          {field.label}
                          {selectedItems.length >= 2 && (
                            <span className={hasDifference ? 'diff-pill' : 'same-pill'}>
                              {hasDifference ? 'Differs' : 'Same'}
                            </span>
                          )}
                        </td>
                        {values.map((val, idx) => (
                          <td key={`${field.key}-${selectedItems[idx].id}`}>{val}</td>
                        ))}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={selectedItems.length + 1} style={{ textAlign: 'center', padding: 28 }}>
                        All visible specifications match across the selected options.
                      </td>
                    </tr>
                  )}

                  {/* Source Verification Row */}
                  <tr>
                    <td className="spec-label-col">
                      <span className="spec-group-tag">Transparency</span>
                      Official Source Link
                    </td>
                    {selectedItems.map((item) => (
                      <td key={`src-${item.id}`}>
                        {item.sourceUrl ? (
                          <a
                            href={item.sourceUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="auth-link"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13 }}
                          >
                            {item.sourceLabel}
                            <ExternalLink size={12} />
                          </a>
                        ) : (
                          <span className="text-subtle">Sample record</span>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Smart Decision Insights */}
          <SmartInsightsPanel
            items={selectedItems}
            category={category}
            selectedPriorities={selectedPriorities}
            onTogglePriority={handleTogglePriority}
          />
        </>
      )}

      {/* Save Comparison Modal */}
      {saveModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Save comparison"
          onClick={() => setSaveModalOpen(false)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h2 style={{ fontSize: 19, color: 'var(--color-primary)' }}>Save Comparison</h2>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close save dialog"
                onClick={() => setSaveModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form className="auth-form" onSubmit={handleConfirmSave}>
              <div className="field">
                <label className="field-label" htmlFor="save-title">Title</label>
                <input
                  id="save-title"
                  type="text"
                  className={`input ${saveError ? 'is-error' : ''}`}
                  value={saveTitle}
                  onChange={(e) => {
                    setSaveTitle(e.target.value);
                    setSaveError('');
                  }}
                  placeholder="e.g. Chennai IT Companies Shortlist"
                />
                {saveError && <span className="field-error">{saveError}</span>}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="save-note">Decision note (optional)</label>
                <textarea
                  id="save-note"
                  rows={3}
                  className="textarea"
                  style={{ height: 'auto', padding: '10px 14px', resize: 'vertical' }}
                  value={saveNote}
                  onChange={(e) => setSaveNote(e.target.value)}
                  placeholder="Add context about your priorities or next steps…"
                />
              </div>

              <div className="field-hint">
                Saved privately to your authenticated account&apos;s workspace in this browser.
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setSaveModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  <BookmarkPlus size={15} />
                  Save Comparison
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Custom Option Modal */}
      <CustomItemModal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        defaultCategory={category.id}
        defaultName={pickerQuery.trim()}
        onCreate={(item) => toggleCompareItem(item.categoryId, item)}
      />
    </AppShell>
  );
}
