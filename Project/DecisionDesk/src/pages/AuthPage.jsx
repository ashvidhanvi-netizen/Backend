import React, { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { HeroVisual } from '../components/HeroVisual';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { evaluatePasswordStrength, isValidEmail } from '../utils/demoAuth';

export function AuthPage({ mode = 'login' }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useApp();
  const { isAuthenticated, login, register, requestPasswordResetDemo } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const destination = location.state?.from?.pathname || '/dashboard';

  // Reset transient state when switching between Login, Register, and Forgot Password
  useEffect(() => {
    setErrors({});
    setShowPassword(false);
    setShowConfirm(false);
    setPassword('');
    setConfirmPassword('');

    if (mode === 'login' && location.state?.registeredEmail) {
      setEmail(location.state.registeredEmail);
      setFeedback({
        type: 'success',
        text: 'Demo account created successfully! Sign in below with your email and password.',
      });
    } else {
      setFeedback(null);
    }
  }, [mode, location.state]);

  // Redirect already authenticated users to their workspace
  if (isAuthenticated && mode !== 'forgot') {
    return <Navigate to={destination} replace />;
  }

  const strength = evaluatePasswordStrength(password);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!email.trim()) next.email = 'Email address is required.';
    else if (!isValidEmail(email)) next.email = 'Please enter a valid email address.';
    if (!password) next.password = 'Password is required.';
    setErrors(next);
    setFeedback(null);
    if (Object.keys(next).length) return;

    try {
      const signedIn = login({ email, password, remember: rememberMe });
      showToast(`Welcome back, ${signedIn.displayName}!`, 'success');
      navigate(destination, { replace: true });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!fullName.trim()) next.fullName = 'Full name is required.';
    else if (fullName.trim().length < 2) next.fullName = 'Enter at least 2 characters.';

    if (!email.trim()) next.email = 'Email address is required.';
    else if (!isValidEmail(email)) next.email = 'Please enter a valid email address.';

    if (!password) next.password = 'Password is required.';
    else if (!strength.isAcceptable) {
      next.password = 'Use at least 8 characters with uppercase, lowercase, and a number.';
    }

    if (!confirmPassword) next.confirmPassword = 'Please confirm your password.';
    else if (confirmPassword !== password) next.confirmPassword = 'Passwords do not match.';

    setErrors(next);
    setFeedback(null);
    if (Object.keys(next).length) return;

    try {
      const created = register({ fullName, email, password });
      showToast('Demo account created locally.', 'success');
      navigate('/login', {
        replace: true,
        state: { registeredEmail: created.email },
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!email.trim()) next.email = 'Email address is required.';
    else if (!isValidEmail(email)) next.email = 'Please enter a valid email address.';
    setErrors(next);
    setFeedback(null);
    if (Object.keys(next).length) return;

    try {
      const result = requestPasswordResetDemo(email);
      setFeedback({
        type: 'info',
        text: result.foundLocally
          ? `Frontend demonstration only: "${result.email}" matches a local demo account, but no actual password-reset email has been sent because this app has no backend or email server. You can register a new demo account anytime.`
          : `Frontend demonstration only: No actual password-reset email has been sent because DecisionDesk runs strictly in your browser. No local demo account was found for "${result.email}".`,
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    }
  };

  return (
    <div className="auth-page">
      {/* Left Brand Showcase */}
      <aside className="auth-brand-panel auth-brand-showcase">
        <div style={{ position: 'relative', zIndex: 2 }}>
          <BrandLogo inverted size="lg" />
        </div>

        <div className="auth-brand-content" style={{ maxWidth: 520 }}>
          <span className="auth-hero-pill">Compare Smarter. Choose Better.</span>
          <h1>Structured comparisons for every major decision.</h1>
          <p>
            Search and evaluate companies, colleges, travel destinations, electronics,
            subscription plans, and courses side by side inside one calm workspace.
          </p>
          <div className="auth-laptop-preview">
            <HeroVisual compact />
          </div>
        </div>

        <div className="auth-brand-foot">
          DecisionDesk • Strictly Frontend-Only Demonstration (LocalStorage)
        </div>
      </aside>

      {/* Right Authentication Card */}
      <main className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-card-logo">
            <BrandLogo size="md" />
          </div>

          {mode === 'login' && (
            <>
              <h2>Welcome Back!</h2>
              <p className="auth-card-sub">
                Sign in with your local demo account to access DecisionDesk.
              </p>

              {feedback && (
                <div className={`alert alert-${feedback.type}`} style={{ marginBottom: 16 }}>
                  {feedback.type === 'success' ? (
                    <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <form className="auth-form" onSubmit={handleLoginSubmit} noValidate>
                <div className="field">
                  <label className="field-label" htmlFor="login-email">Email address</label>
                  <div className="input-wrap">
                    <Mail size={16} className="input-icon" />
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      className={`input has-icon ${errors.email ? 'is-error' : ''}`}
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="login-password">Password</label>
                  <div className="input-wrap">
                    <Lock size={16} className="input-icon" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      className={`input has-icon has-action ${errors.password ? 'is-error' : ''}`}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="input-action"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.password && <span className="field-error">{errors.password}</span>}
                </div>

                <div className="auth-row-between">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    Remember me
                  </label>
                  <Link to="/forgot-password" className="auth-link">
                    Forgot password?
                  </Link>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Sign In
                </button>
              </form>

              <div className="auth-footer-switch">
                Don&apos;t have an account?{' '}
                <Link to="/register" className="auth-link">Create Account</Link>
              </div>

              <div className="auth-demo-note">
                <Info size={13} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  <strong>Frontend Demonstration:</strong> Accounts and sessions are stored locally
                  in your browser&apos;s storage. Register first if you are visiting for the first time.
                </span>
              </div>
            </>
          )}

          {mode === 'register' && (
            <>
              <h2>Create Account</h2>
              <p className="auth-card-sub">
                Register a local demonstration account to explore DecisionDesk.
              </p>

              {feedback && (
                <div className={`alert alert-${feedback.type}`} style={{ marginBottom: 16 }}>
                  {feedback.type === 'success' ? (
                    <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <form className="auth-form" onSubmit={handleRegisterSubmit} noValidate>
                <div className="field">
                  <label className="field-label" htmlFor="reg-name">Full name</label>
                  <div className="input-wrap">
                    <User size={16} className="input-icon" />
                    <input
                      id="reg-name"
                      type="text"
                      autoComplete="name"
                      className={`input has-icon ${errors.fullName ? 'is-error' : ''}`}
                      placeholder="Your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="reg-email">Email address</label>
                  <div className="input-wrap">
                    <Mail size={16} className="input-icon" />
                    <input
                      id="reg-email"
                      type="email"
                      autoComplete="email"
                      className={`input has-icon ${errors.email ? 'is-error' : ''}`}
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="reg-password">Password</label>
                  <div className="input-wrap">
                    <Lock size={16} className="input-icon" />
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      className={`input has-icon has-action ${errors.password ? 'is-error' : ''}`}
                      placeholder="Create a strong password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="input-action"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>

                  {password.length > 0 && (
                    <div className="pw-strength-wrap" aria-live="polite">
                      <div className="pw-strength-head">
                        <span>Password strength</span>
                        <span className={`pw-strength-label tone-${strength.tone}`}>
                          {strength.label}
                        </span>
                      </div>
                      <div className="pw-strength-bars">
                        {[1, 2, 3, 4].map((step) => (
                          <span
                            key={step}
                            className={`pw-strength-seg ${
                              strength.level >= step ? `is-filled tone-${strength.tone}` : ''
                            }`}
                          />
                        ))}
                      </div>
                      <ul className="pw-rules" aria-label="Password requirements">
                        {strength.checks.map((rule) => (
                          <li key={rule.id} className={rule.ok ? 'is-met' : ''}>
                            <Check size={12} />
                            <span>{rule.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {errors.password && <span className="field-error">{errors.password}</span>}
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="reg-confirm">Confirm password</label>
                  <div className="input-wrap">
                    <Lock size={16} className="input-icon" />
                    <input
                      id="reg-confirm"
                      type={showConfirm ? 'text' : 'password'}
                      autoComplete="new-password"
                      className={`input has-icon has-action ${errors.confirmPassword ? 'is-error' : ''}`}
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="input-action"
                      aria-label={showConfirm ? 'Hide password' : 'Show password'}
                      onClick={() => setShowConfirm((prev) => !prev)}
                    >
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Create Account
                </button>
              </form>

              <div className="auth-footer-switch">
                Already have an account?{' '}
                <Link to="/login" className="auth-link">Sign In</Link>
              </div>

              <div className="auth-demo-note">
                <Info size={13} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  <strong>Frontend Demo Only:</strong> Registration saves a demonstration profile
                  in LocalStorage. No backend or real email verification is used.
                </span>
              </div>
            </>
          )}

          {mode === 'forgot' && (
            <>
              <Link
                to="/login"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--color-secondary)',
                  marginBottom: 14,
                }}
              >
                <ArrowLeft size={15} />
                Back to Sign In
              </Link>
              <h2>Forgot Password</h2>
              <p className="auth-card-sub">
                Enter your email address to see demonstration password-recovery guidance.
              </p>

              {feedback && (
                <div className={`alert alert-${feedback.type}`} style={{ marginBottom: 16 }}>
                  <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{feedback.text}</span>
                </div>
              )}

              <form className="auth-form" onSubmit={handleForgotSubmit} noValidate>
                <div className="field">
                  <label className="field-label" htmlFor="forgot-email">Email address</label>
                  <div className="input-wrap">
                    <Mail size={16} className="input-icon" />
                    <input
                      id="forgot-email"
                      type="email"
                      autoComplete="email"
                      className={`input has-icon ${errors.email ? 'is-error' : ''}`}
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Request Reset Help
                </button>
              </form>

              <div className="auth-footer-switch">
                Need a fresh account?{' '}
                <Link to="/register" className="auth-link">Create Account</Link>
              </div>

              <div className="auth-demo-note">
                <Info size={13} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  <strong>No Email Sent:</strong> This is a strictly frontend-only demonstration
                  without an email server or backend API.
                </span>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
