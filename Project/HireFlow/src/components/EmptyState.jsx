import React from 'react';
import { Inbox } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'No records found',
  description = 'Try adjusting your search or filter criteria.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="hf-empty-state">
      <div className="hf-empty-icon">
        <Icon size={28} strokeWidth={1.75} />
      </div>
      <h4 className="hf-empty-title">{title}</h4>
      <p className="hf-empty-desc">{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="hf-btn hf-btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
