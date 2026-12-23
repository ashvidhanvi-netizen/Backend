import React from 'react';
import { Check, X } from 'lucide-react';
import { evaluatePasswordStrength } from '../utils/auth';

export default function PasswordStrength({ password }) {
  const result = evaluatePasswordStrength(password);
  if (!password) return null;

  const segments = [1, 2, 3, 4, 5];
  const requirements = [
    { key: 'length', label: '8+ characters' },
    { key: 'upper', label: 'Uppercase letter' },
    { key: 'lower', label: 'Lowercase letter' },
    { key: 'number', label: 'Number' },
    { key: 'symbol', label: 'Symbol' },
  ];

  return (
    <div className="pw-strength" aria-live="polite">
      <div className="pw-strength__bar" aria-hidden="true">
        {segments.map((seg) => (
          <span
            key={seg}
            className={`pw-strength__seg ${
              seg <= result.score ? `pw-strength__seg--${result.tone}` : ''
            }`}
          />
        ))}
      </div>
      <div className="pw-strength__meta">
        <span>Password strength:</span>
        <strong className={`pw-strength__label--${result.tone}`}>{result.label}</strong>
      </div>
      <ul className="pw-strength__rules">
        {requirements.map((req) => {
          const met = result.checks[req.key];
          return (
            <li key={req.key} className={met ? 'is-met' : ''}>
              {met ? <Check size={12} aria-hidden="true" /> : <X size={12} aria-hidden="true" />}
              <span>{req.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
