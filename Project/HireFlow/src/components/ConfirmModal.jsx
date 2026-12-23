import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({
  isOpen,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="hf-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div className="hf-modal hf-modal-sm">
        <div className="hf-modal-header">
          <div className="hf-confirm-heading">
            <span className={`hf-confirm-icon hf-confirm-${variant}`}>
              <AlertTriangle size={18} />
            </span>
            <h3 id="confirm-title">{title}</h3>
          </div>
          <button
            type="button"
            className="hf-icon-btn"
            onClick={onCancel}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="hf-modal-body">
          <p className="hf-confirm-text">{message}</p>
        </div>

        <div className="hf-modal-footer">
          <button type="button" className="hf-btn hf-btn-secondary" onClick={onCancel}>
            {cancelText}
          </button>
          <button
            type="button"
            className={`hf-btn ${variant === 'danger' ? 'hf-btn-danger' : 'hf-btn-primary'}`}
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
