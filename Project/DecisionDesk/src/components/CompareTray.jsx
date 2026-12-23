import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getCategoryById } from '../data/categories';

export function CompareTray() {
  const { activeSelection, removeCompareItem, clearCompareSelection, resolveItemById } = useApp();
  const navigate = useNavigate();

  if (!activeSelection.itemIds.length) return null;

  const category = getCategoryById(activeSelection.categoryId);
  const selectedItems = activeSelection.itemIds.map(resolveItemById).filter(Boolean);

  return (
    <div className="compare-tray" role="region" aria-label="Active comparison tray">
      <div className="tray-items">
        <span style={{ fontSize: '12px', fontWeight: 700, color: '#F3E4E8', marginRight: '4px' }}>
          {category.shortName} ({selectedItems.length}/4):
        </span>
        {selectedItems.map((item) => (
          <span key={item.id} className="tray-chip">
            {item.name}
            <button
              type="button"
              aria-label={`Remove ${item.name}`}
              onClick={() => removeCompareItem(item.id)}
            >
              <X size={13} />
            </button>
          </span>
        ))}
      </div>

      <div className="tray-actions">
        <button
          type="button"
          className="btn btn-sm"
          style={{ color: '#FCEEF2', background: 'rgba(255,255,255,0.14)' }}
          onClick={clearCompareSelection}
        >
          Clear
        </button>
        <button
          type="button"
          className="btn btn-sm btn-cta-light"
          onClick={() => navigate('/compare')}
        >
          Compare Now
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
