import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import Logo from '../components/Logo';
import AuthIllustration from '../components/AuthIllustration';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateEmail } from '../utils/auth';

export default function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(location.state?.registeredEmail || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const nextFieldErrors = {};
    const emailErr = validateEmail(email);
    if (emailErr) nextFieldErrors.email = emailErr;
    if (!password) nextFieldErrors.password = 'Please enter your password.';

    setFieldErrors(nextFieldErrors);
    if (Object.keys(nextFieldErrors).length > 0) return;

    setSubmitting(true);
    const res = await login({ email, password, rememberMe });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }

    showToast(`Welcome back, ${res.user.fullName.split(' ')[0]}!`, 'success');
    navigate(from, { replace: true });
  };

  return (
    <div className="auth-page">
      <main className="auth-form-side">
        <section className="auth-card" aria-labelledby="login-heading">
          <div className="auth-card__brand">
            <Logo size={42} showTagline />
          </div>

          <h1 id="login-heading" className="auth-card__title">
            Welcome back
          </h1>
          <p className="auth-card__subtitle">
            Sign in with your AccessAble demonstration account to explore accessible places.
          </p>

          {location.state?.registeredSuccess && (
            <div className="alert alert--success" style={{ marginTop: 16 }} role="status">
              <span>Account created in this browser! Sign in below with your credentials.</span>
            </div>
          )}

          {error && (
            <div className="alert alert--error" style={{ marginTop: 16 }} role="alert">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="login-email" className="field__label">
                Email address
              </label>
              <div className="input-wrap">
                <span className="input-wrap__icon">
                  <Mail size={17} aria-hidden="true" />
                </span>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={`input input--with-icon ${fieldErrors.email ? 'input--error' : ''}`}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                  }}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
                />
              </div>
              {fieldErrors.email && (
                <span id="login-email-error" className="field__error">
                  {fieldErrors.email}
                </span>
              )}
            </div>

            <div className="field">
              <label htmlFor="login-password" className="field__label">
                Password
              </label>
              <div className="input-wrap">
                <span className="input-wrap__icon">
                  <Lock size={17} aria-hidden="true" />
                </span>
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className={`input input--with-icon input--with-action ${
                    fieldErrors.password ? 'input--error' : ''
                  }`}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
                  }}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? 'login-password-error' : undefined}
                />
                <button
                  type="button"
                  className="input-wrap__action"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
              {fieldErrors.password && (
                <span id="login-password-error" className="field__error">
                  {fieldErrors.password}
                </span>
              )}
            </div>

            <div className="auth-row">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember Me</span>
              </label>
              <Link to="/forgot-password" className="auth-link">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="btn btn--primary btn--lg btn--block"
              disabled={submitting}
            >
              <span>{submitting ? 'Signing In…' : 'Sign In'}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>

          <p className="auth-switch">
            New to AccessAble?
            <Link to="/register">Create Account</Link>
          </p>

          <p className="auth-demo-note">
            Demonstration authentication only: accounts are registered and stored locally in your
            browser’s LocalStorage.
          </p>
        </section>
      </main>

      <AuthIllustration variant="login" />
    </div>
  );
}
