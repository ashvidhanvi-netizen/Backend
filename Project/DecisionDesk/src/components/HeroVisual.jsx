import React from 'react';
import { SlidersHorizontal, BookmarkCheck, Sparkles } from 'lucide-react';

/**
 * Rich 3D burgundy studio laptop comparison visual with layered translucent
 * floating UI cards and smooth perspective depth on hover.
 */
export function HeroVisual({ compact = false }) {
  return (
    <div
      className={`hero-visual-stage ${compact ? 'is-compact' : ''}`}
      aria-label="DecisionDesk 3D side-by-side laptop comparison showcase"
    >
      {!compact && <div className="hero-stage-halo" aria-hidden="true" />}

      {!compact && (
        <div className="float-card float-card-top" aria-hidden="true">
          <span className="float-icon is-solid">
            <SlidersHorizontal size={16} />
          </span>
          <div>
            <div className="float-label">Differences Highlighted</div>
            <div className="float-value">Category-Adaptive Fields</div>
          </div>
        </div>
      )}

      <div className="hero-3d-img-frame">
        <img
          src="/images/hero-laptop-3d.jpg"
          alt="3D floating laptop showing a side-by-side burgundy comparison workspace"
        />
        <div className="hero-3d-gloss" aria-hidden="true" />
      </div>

      {!compact && (
        <div className="float-card float-card-bottom" aria-hidden="true">
          <span className="float-icon">
            <BookmarkCheck size={16} />
          </span>
          <div>
            <div className="float-label">Smart Insights</div>
            <div className="float-value">
              <Sparkles size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4, color: 'var(--color-primary)' }} />
              Compare &amp; save anytime
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
