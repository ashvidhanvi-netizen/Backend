import React from 'react';
import { ShieldCheck, AlertCircle, HelpCircle, MinusCircle } from 'lucide-react';
import { CONFIRMATION_STATUSES } from '../data/categories';

const STATUS_ICONS = {
  available: ShieldCheck,
  partial: AlertCircle,
  needed: HelpCircle,
  unknown: MinusCircle,
};

export default function StatusBadge({ status, compact = false, className = '' }) {
  const meta = CONFIRMATION_STATUSES[status] || CONFIRMATION_STATUSES.unknown;
  const Icon = STATUS_ICONS[status] || MinusCircle;

  return (
    <span
      className={`badge ${meta.className} ${className}`.trim()}
      title={meta.description}
    >
      <Icon size={13} strokeWidth={2.2} aria-hidden="true" />
      <span>{compact ? meta.shortLabel : meta.label}</span>
    </span>
  );
}
