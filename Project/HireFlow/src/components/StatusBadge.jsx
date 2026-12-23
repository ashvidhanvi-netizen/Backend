import React from 'react';

const STATUS_CLASS_MAP = {
  // 8 Pipeline Stages
  Applied: 'badge-applied',
  Screening: 'badge-screening',
  Shortlisted: 'badge-shortlisted',
  'Interview Scheduled': 'badge-interview-scheduled',
  'Interview Attended': 'badge-interview-attended',
  Selected: 'badge-selected',
  'Waiting List': 'badge-waiting',
  Rejected: 'badge-rejected',
  // Job Statuses
  Open: 'badge-open',
  Paused: 'badge-paused',
  Closed: 'badge-closed',
  // Interview Statuses
  Scheduled: 'badge-interview-scheduled',
  Attended: 'badge-interview-attended',
  Completed: 'badge-selected',
  'Not Attended': 'badge-rejected',
  Rescheduled: 'badge-screening',
  Cancelled: 'badge-closed',
  // Account / Company Statuses
  Active: 'badge-open',
  Inactive: 'badge-closed',
  Suspended: 'badge-rejected',
};

export default function StatusBadge({ status, size = 'md' }) {
  const cls = STATUS_CLASS_MAP[status] || 'badge-applied';
  return (
    <span className={`hf-badge ${cls} hf-badge-${size}`}>
      <span className="hf-badge-dot" aria-hidden="true" />
      {status}
    </span>
  );
}
