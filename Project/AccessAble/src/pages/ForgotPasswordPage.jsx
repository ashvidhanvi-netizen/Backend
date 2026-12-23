import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowLeft, CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import Logo from '../components/Logo';
import AuthIllustration from '../components/AuthIllustration';
import PasswordStrength from '../components/PasswordStrength';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateEmail } from '../utils/auth';

export default function ForgotPasswordPage() {
  const { checkDemoEmailExists, resetPasswordDemo } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState('lookup'); // 'lookup' | 'reset' | 'done'
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLookup = (e) => {
    e.preventDefault();
    setError('');
    const err = validateEmail(email);
    if (err) {
      setError(err);
      return;
    }
    if (!checkDemoEmailExists(email)) {
      setError(
        'No demonstration account was found with this email in this browser. Please create an account first.'
      );
      return;
    }
    setStep('reset');
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    const res = await resetPasswordDemo({ email, newPassword });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setStep('done');
    showToast('Demonstration password updated locally.', 'success');
  };

  return (
    <div className="auth-page">
      <main className="auth-form-side">
        <section className="auth-card" aria-labelledby="forgot-heading">
          <div className="auth-card__brand">
            <Logo size={42} showTagline />
          </div>

          <h1 id="forgot-heading" className="auth-card__title">
            Reset password
          </h1>
          <p className="auth-card__subtitle">
            Frontend demonstration flow — updates your local browser account without sending any
            real email.
          </p>

          {error && (
            <div className="alert alert--error" style={{ marginTop: 16 }} role="alert">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {step === 'lookup' && (
            <form className="auth-form" onSubmit={handleLookup} noValidate>
              <div className="alert alert--info">
                <span>
                  Enter the email address you registered in this browser to update its demo
                  password directly.
                </span>
              </div>
              <div className="field">
                <label htmlFor="forgot-email" className="field__label">
                  Registered email address
                </label>
                <div className="input-wrap">
                  <span className="input-wrap__icon">
                    <Mail size={17} aria-hidden="true" />
                  </span>
                  <input
                    id="forgot-email"
                    type="email"
                    className="input input--with-icon"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn--primary btn--lg btn--block">
                Continue to Local Reset
              </button>
            </form>
          )}

          {step === 'reset' && (
            <form className="auth-form" onSubmit={handleReset} noValidate>
              <div className="alert alert--info">
                <span>
                  Updating demonstration password for <strong>{email.trim().toLowerCase()}</strong>.
                </span>
              </div>
              <div className="field">
                <label htmlFor="new-pw" className="field__label">
                  New password
                </label>
                <div className="input-wrap">
                  <span className="input-wrap__icon">
                    <Lock size={17} aria-hidden="true" />
                  </span>
                  <input
                    id="new-pw"
                    type={showNew ? 'text' : 'password'}
                    className="input input--with-icon input--with-action"
                    placeholder="Create a new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="input-wrap__action"
                    onClick={() => setShowNew((p) => !p)}
                    aria-label={showNew ? 'Hide password' : 'Show password'}
                  >
                    {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <PasswordStrength password={newPassword} />
              </div>
              <div className="field">
                <label htmlFor="confirm-new-pw" className="field__label">
                  Confirm new password
                </label>
                <div className="input-wrap">
                  <span className="input-wrap__icon">
                    <Lock size={17} aria-hidden="true" />
                  </span>
                  <input
                    id="confirm-new-pw"
                    type={showNew ? 'text' : 'password'}
                    className="input input--with-icon"
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
              <button
                type="submit"
                className="btn btn--primary btn--lg btn--block"
                disabled={submitting}
              >
                {submitting ? 'Updating…' : 'Update Password'}
              </button>
            </form>
          )}

          {step === 'done' && (
            <div className="auth-form">
              <div className="alert alert--success" role="status">
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <span>
                  Your demonstration password has been updated locally. You can now sign in.
                </span>
              </div>
              <button
                type="button"
                className="btn btn--primary btn--lg btn--block"
                onClick={() =>
                  navigate('/login', {
                    state: { registeredEmail: email.trim().toLowerCase() },
                  })
                }
              >
                Return to Sign In
              </button>
            </div>
          )}

          <p className="auth-switch">
            <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Sign In
            </Link>
          </p>
        </section>
      </main>

      <AuthIllustration variant="login" />
    </div>
  );
}
