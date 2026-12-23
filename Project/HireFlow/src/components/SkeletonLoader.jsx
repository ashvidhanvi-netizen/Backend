import React from 'react';

export function SkeletonCard() {
  return (
    <div className="hf-card hf-skeleton-card" aria-hidden="true">
      <div className="hf-skeleton hf-skeleton-line-sm" />
      <div className="hf-skeleton hf-skeleton-line-lg" />
      <div className="hf-skeleton hf-skeleton-line-md" />
    </div>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="hf-card" aria-hidden="true">
      <div className="hf-skeleton-rows">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="hf-skeleton-row">
            <div className="hf-skeleton hf-skeleton-avatar" />
            <div className="hf-skeleton hf-skeleton-cell-lg" />
            <div className="hf-skeleton hf-skeleton-cell-md" />
            <div className="hf-skeleton hf-skeleton-cell-sm" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardSkeleton() {
  return (
    <div className="hf-page-stack">
      <div className="hf-stats-grid">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <SkeletonTable rows={4} />
    </div>
  );
}
