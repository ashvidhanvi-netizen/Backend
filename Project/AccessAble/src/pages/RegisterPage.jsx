import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import Logo from '../components/Logo';
import AuthIllustration from '../components/AuthIllustration';
import PasswordStrength from '../components/PasswordStrength';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateEmail } from '../utils/auth';

export default function RegisterPage() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const nextErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailErr = validateEmail(email);
    if (emailErr) nextErrors.email = emailErr;

    if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters long.';
    }
    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.';
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const res = await register({ fullName, email, password });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }

    showToast('Demonstration account created! You can now sign in.', 'success');
    navigate('/login', {
      replace: true,
      state: {
        registeredSuccess: true,
        registeredEmail: email.trim().toLowerCase(),
      },
    });
  };

  return (
    <div className="auth-page">
      <main className="auth-form-side">
        <section className="auth-card" aria-labelledby="register-heading">
          <div className="auth-card__brand">
            <Logo size={42} showTagline />
          </div>

          <h1 id="register-heading" className="auth-card__title">
            Create your account
          </h1>
          <p className="auth-card__subtitle">
            Register locally to save accessible places, preferences, and demo reviews.
          </p>

          {error && (
            <div className="alert alert--error" style={{ marginTop: 16 }} role="alert">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="reg-name" className="field__label">
                Full name
              </label>
              <div className="input-wrap">
                <span className="input-wrap__icon">
                  <User size={17} aria-hidden="true" />
                </span>
                <input
                  id="reg-name"
                  type="text"
                  autoComplete="name"
                  className={`input input--with-icon ${fieldErrors.fullName ? 'input--error' : ''}`}
                  placeholder="Alex Rivera"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (fieldErrors.fullName) setFieldErrors((p) => ({ ...p, fullName: '' }));
                  }}
                />
              </div>
              {fieldErrors.fullName && <span className="field__error">{fieldErrors.fullName}</span>}
            </div>

            <div className="field">
              <label htmlFor="reg-email" className="field__label">
                Email address
              </label>
              <div className="input-wrap">
                <span className="input-wrap__icon">
                  <Mail size={17} aria-hidden="true" />
                </span>
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  className={`input input--with-icon ${fieldErrors.email ? 'input--error' : ''}`}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                  }}
                />
              </div>
              {fieldErrors.email && <span className="field__error">{fieldErrors.email}</span>}
            </div>

            <div className="field">
              <label htmlFor="reg-password" className="field__label">
                Password
              </label>
              <div className="input-wrap">
                <span className="input-wrap__icon">
                  <Lock size={17} aria-hidden="true" />
                </span>
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  className={`input input--with-icon input--with-action ${
                    fieldErrors.password ? 'input--error' : ''
                  }`}
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
                  }}
                />
                <button
                  type="button"
                  className="input-wrap__action"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
              {fieldErrors.password && <span className="field__error">{fieldErrors.password}</span>}
              <PasswordStrength password={password} />
            </div>

            <div className="field">
              <label htmlFor="reg-confirm" className="field__label">
                Confirm password
              </label>
              <div className="input-wrap">
                <span className="input-wrap__icon">
                  <Lock size={17} aria-hidden="true" />
                </span>
                <input
                  id="reg-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  className={`input input--with-icon input--with-action ${
                    fieldErrors.confirmPassword ? 'input--error' : ''
                  }`}
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (fieldErrors.confirmPassword) {
                      setFieldErrors((p) => ({ ...p, confirmPassword: '' }));
                    }
                  }}
                />
                <button
                  type="button"
                  className="input-wrap__action"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirm ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
              {fieldErrors.confirmPassword && (
                <span className="field__error">{fieldErrors.confirmPassword}</span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn--primary btn--lg btn--block"
              disabled={submitting}
            >
              <span>{submitting ? 'Creating Account…' : 'Create Account'}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login">Sign In</Link>
          </p>

          <p className="auth-demo-note">
            No real email verification is performed. This is a frontend-only demonstration storing
            account details locally in your browser.
          </p>
        </section>
      </main>

      <AuthIllustration variant="register" />
    </div>
  );
}
