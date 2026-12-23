import React, { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { CATEGORIES, getCategoryById } from '../data/categories';
import { createCustomItem } from '../utils/liveSearch';

const METRIC_LABELS = {
  colleges: 'Tuition / Fee (e.g. ₹2.2L / yr)',
  companies: 'Salary Range (e.g. ₹8–15 LPA)',
  travel: 'Estimated Budget (e.g. ₹25,000)',
  electronics: 'Price (e.g. ₹64,999)',
  subscriptions: 'Monthly Price (e.g. ₹499 / mo)',
  courses: 'Course Fee (e.g. ₹15,000 or Free)',
};

export function CustomItemModal({
  open,
  onClose,
  defaultCategory = 'colleges',
  defaultName = '',
  defaultLocation = '',
  onCreate,
}) {
  const [categoryId, setCategoryId] = useState(defaultCategory === 'all' ? 'colleges' : defaultCategory);
  const [name, setName] = useState(defaultName);
  const [location, setLocation] = useState(defaultLocation === 'all' ? '' : defaultLocation);
  const [metric, setMetric] = useState('');
  const [summary, setSummary] = useState('');
  const [notes, setNotes] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setCategoryId(defaultCategory === 'all' ? 'colleges' : defaultCategory);
      setName(defaultName || '');
      setLocation(defaultLocation === 'all' ? '' : defaultLocation || '');
      setMetric('');
      setSummary('');
      setNotes('');
      setSourceUrl('');
      setError('');
    }
  }, [open, defaultCategory, defaultName, defaultLocation]);

  if (!open) return null;

  const categoryMeta = getCategoryById(categoryId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a name for this option.');
      return;
    }
    try {
      const item = createCustomItem({
        categoryId,
        name,
        location,
        metric,
        summary,
        notes,
        sourceUrl,
      });
      onCreate(item);
      onClose();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Add custom option to compare"
      onClick={onClose}
    >
      <div className="modal-panel" style={{ maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
          <div>
            <h2 style={{ fontSize: 19, color: 'var(--color-primary)' }}>Add Custom Option</h2>
            <p className="field-hint">
              Add any college, company, city, product, plan, or course and compare it side by side.
            </p>
          </div>
          <button type="button" className="icon-btn" aria-label="Close modal" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="field">
              <label className="field-label" htmlFor="custom-cat">Category</label>
              <select
                id="custom-cat"
                className="select"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="custom-loc">City / Location</label>
              <input
                id="custom-loc"
                type="text"
                className="input"
                placeholder="e.g. Chennai, Tamil Nadu"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="custom-name">Name *</label>
            <input
              id="custom-name"
              type="text"
              className={`input ${error ? 'is-error' : ''}`}
              placeholder={`e.g. Enter any ${categoryMeta.shortName.toLowerCase()} name…`}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
            />
            {error && <span className="field-error">{error}</span>}
          </div>

          <div className="field">
            <label className="field-label" htmlFor="custom-metric">
              {METRIC_LABELS[categoryId] || 'Headline Cost / Metric'}
            </label>
            <input
              id="custom-metric"
              type="text"
              className="input"
              placeholder="Optional — leave blank to fill later"
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="custom-summary">Short summary / key notes</label>
            <textarea
              id="custom-summary"
              rows={2}
              className="textarea"
              style={{ height: 'auto', padding: '10px 14px', resize: 'vertical' }}
              placeholder="Why are you considering this option?"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="custom-notes">Extra comparison notes (optional)</label>
            <input
              id="custom-notes"
              type="text"
              className="input"
              placeholder="e.g. Facilities, pros/cons, placement note"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="custom-url">Official URL (optional)</label>
            <input
              id="custom-url"
              type="url"
              className="input"
              placeholder="https://..."
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={15} />
              Add to Compare
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
