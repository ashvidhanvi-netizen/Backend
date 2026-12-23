import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, LogIn, Info, KeyRound } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const DEMO_ACCOUNTS = [
  {
    label: 'ABC Technologies · HR Admin',
    email: 'ashvi@abctech.in',
    password: 'Password@123',
    role: 'Company Admin',
  },
  {
    label: 'ABC Technologies · HR Recruiter',
    email: 'karthik@abctech.in',
    password: 'Password@123',
    role: 'HR Recruiter',
  },
  {
    label: 'XYZ Solutions · HR Admin',
    email: 'raghav@xyzsolutions.in',
    password: 'Password@123',
    role: 'Company Admin',
  },
  {
    label: 'Bright Tech · HR Admin',
    email: 'meera@brighttech.in',
    password: 'Password@123',
    role: 'Company Admin',
  },
  {
    label: 'HireFlow · Platform Admin',
    email: 'admin@hireflow.in',
    password: 'Password@123',
    role: 'Platform Admin',
  },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, addToast } = useApp();

  const [email, setEmail] = useState('ashvi@abctech.in');
  const [password, setPassword] = useState('Password@123');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }
    const res = login(email, password, rememberMe);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate(
      res.user?.role === 'Platform Admin' ? '/app/platform' : '/app/dashboard'
    );
  }

  function handleQuickFill(account) {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
    const res = login(account.email, account.password);
    if (res.ok) {
      navigate(
        res.user?.role === 'Platform Admin' ? '/app/platform' : '/app/dashboard'
      );
    }
  }

  return (
    <section className="hf-pub-section">
      <div className="hf-pub-container hf-login-grid">
        <div className="hf-card hf-auth-card">
          <div className="hf-auth-head">
            <span className="hf-hero-pill">
              <Lock size={14} /> Simulated Workspace Login
            </span>
            <h1>Sign In to HireFlow</h1>
            <p>Access your company&apos;s recruitment workspace or Platform Admin.</p>
          </div>

          {error && <div className="hf-auth-error">{error}</div>}

          <form onSubmit={handleSubmit} className="hf-settings-form" noValidate>
            <div className="hf-field">
              <label htmlFor="login-email">Work Email</label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.in"
              />
            </div>

            <div className="hf-field">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>

            <div className="hf-login-options">
              <label className="hf-remember-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="hf-text-btn"
                onClick={() => setForgotOpen((prev) => !prev)}
              >
                Forgot password?
              </button>
            </div>

            {forgotOpen && (
              <div className="hf-info-strip">
                <KeyRound size={15} />
                <span>
                  Demo password for all seeded accounts is{' '}
                  <strong>Password@123</strong>. You can also reset all demo
                  data from Workspace Settings.
                </span>
              </div>
            )}

            <button type="submit" className="hf-btn hf-btn-icy hf-btn-lg">
              <LogIn size={16} /> Login to Workspace
            </button>
          </form>

          <div className="hf-auth-footer-link">
            New organization?{' '}
            <Link to="/register">Register your company workspace</Link>
          </div>
        </div>

        {/* Demo Account Quick Access */}
        <div className="hf-card hf-demo-accounts-card">
          <h2 className="hf-card-title">Quick Demo Access (Simulated Roles)</h2>
          <p className="hf-card-subtitle">
            Click any role below to inspect tenant isolation between ABC
            Technologies, XYZ Solutions, Bright Tech, and Platform Admin.
          </p>

          <div className="hf-demo-list">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                className="hf-demo-account-btn"
                onClick={() => handleQuickFill(acc)}
              >
                <div>
                  <div className="hf-demo-acc-title">{acc.label}</div>
                  <div className="hf-demo-acc-email">{acc.email}</div>
                </div>
                <span className="hf-demo-role-pill">{acc.role}</span>
              </button>
            ))}
          </div>

          <div className="hf-info-strip">
            <Info size={15} />
            <span>
              Frontend-only demonstration authentication. Production password
              hashing, JWT sessions, and server-side RBAC will be connected in
              the backend phase.
            </span>
          </div>

          <button
            type="button"
            className="hf-btn hf-btn-secondary"
            onClick={() =>
              addToast('All seeded demo accounts use Password@123', 'info')
            }
          >
            Show Demo Password Hint
          </button>
        </div>
      </div>
    </section>
  );
}
