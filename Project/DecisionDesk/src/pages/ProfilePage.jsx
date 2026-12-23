import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  Save,
  ShieldCheck,
  User,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export function ProfilePage() {
  const { user, updateDisplayName } = useAuth();
  const { savedComparisons, history, dynamicItems, showToast } = useApp();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState(false);

  const initials = useMemo(() => {
    const label = user?.displayName || user?.email || 'DD';
    return label
      .split(/[\s._@-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join('');
  }, [user]);

  const memberSince = useMemo(() => {
    try {
      if (!user?.signedInAt) return 'Local session';
      return new Date(user.signedInAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return 'Local session';
    }
  }, [user]);

  const handleSave = (e) => {
    e.preventDefault();
    const clean = displayName.trim();
    if (clean.length < 2) {
      setError('Display name must be at least 2 characters.');
      setSavedMsg(false);
      return;
    }
    setError('');
    updateDisplayName(clean);
    setSavedMsg(true);
    showToast('Profile display name updated.', 'success');
  };

  return (
    <AppShell title="Profile">
      <div className="page-header">
        <div>
          <h1>Profile</h1>
          <p>Review your local demonstration account details and workspace activity.</p>
        </div>
        <Link to="/settings" className="btn btn-outline btn-sm">
          Workspace Settings
        </Link>
      </div>

      <div className="dash-two-col">
        {/* Account Card */}
        <section className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22 }}>
            <div
              className="user-avatar"
              style={{ width: 64, height: 64, fontSize: 22, borderRadius: 18 }}
            >
              {initials}
            </div>
            <div>
              <h2 style={{ fontSize: 20, color: 'var(--color-deep)', marginBottom: 4 }}>
                {user?.displayName || 'DecisionDesk Member'}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, color: 'var(--color-text-muted)' }}>
                <Mail size={14} />
                {user?.email}
              </div>
              <span className="badge badge-sage" style={{ marginTop: 8 }}>
                <ShieldCheck size={12} />
                Local Demo Profile
              </span>
            </div>
          </div>

          <form className="auth-form" onSubmit={handleSave} noValidate>
            <div className="field">
              <label className="field-label" htmlFor="profile-name">Display name</label>
              <div className="input-wrap">
                <User size={16} className="input-icon" />
                <input
                  id="profile-name"
                  type="text"
                  className={`input has-icon ${error ? 'is-error' : ''}`}
                  value={displayName}
                  onChange={(e) => {
                    setDisplayName(e.target.value);
                    setError('');
                    setSavedMsg(false);
                  }}
                />
              </div>
              {error && <span className="field-error">{error}</span>}
            </div>

            <div className="field">
              <label className="field-label" htmlFor="profile-email">Email address</label>
              <input
                id="profile-email"
                type="email"
                className="input"
                value={user?.email || ''}
                disabled
                style={{ background: 'var(--color-surface-subtle)', color: 'var(--color-text-muted)' }}
              />
            </div>

            {savedMsg && (
              <div className="alert alert-success">
                <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Your display name has been updated in this browser.</span>
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              <Save size={16} />
              Save Changes
            </button>
          </form>
        </section>

        {/* Activity Summary Card */}
        <section className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 style={{ fontSize: 18, color: 'var(--color-deep)' }}>Workspace Summary</h2>

          <div className="profile-stats-grid">
            <div className="profile-stat-tile">
              <Bookmark size={18} className="text-primary" />
              <strong>{savedComparisons.length}</strong>
              <span>Saved Comparisons</span>
            </div>
            <div className="profile-stat-tile">
              <Clock size={18} className="text-primary" />
              <strong>{history.length}</strong>
              <span>History Entries</span>
            </div>
            <div className="profile-stat-tile">
              <ShieldCheck size={18} className="text-primary" />
              <strong>{dynamicItems.length}</strong>
              <span>Custom / Live Items</span>
            </div>
          </div>

          <div className="detail-spec-list" style={{ marginBottom: 0 }}>
            <div className="detail-spec-row">
              <span className="detail-spec-key">Session Type</span>
              <span className="detail-spec-val">
                {user?.remember ? 'Persistent (LocalStorage)' : 'Tab Only (SessionStorage)'}
              </span>
            </div>
            <div className="detail-spec-row">
              <span className="detail-spec-key">Signed In</span>
              <span className="detail-spec-val">{memberSince}</span>
            </div>
            <div className="detail-spec-row">
              <span className="detail-spec-key">Storage Scope</span>
              <span className="detail-spec-val">Private to this browser</span>
            </div>
          </div>

          <div className="auth-demo-note" style={{ marginTop: 'auto' }}>
            <Info size={14} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong>Frontend-Only Note:</strong> DecisionDesk does not send profile data to any
              server or external authentication provider.
            </span>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
