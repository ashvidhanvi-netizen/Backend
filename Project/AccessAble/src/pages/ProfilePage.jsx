import React, { useState, useEffect } from 'react';
import { Save, ShieldCheck, User, LogOut, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ACCESSIBILITY_FEATURES } from '../data/categories';
import { getUniqueCities } from '../data/places';
import { getUserInitials, formatDisplayDate } from '../utils/accessibility';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import IconMapper from '../components/IconMapper';
import ConfirmModal from '../components/ConfirmModal';

export default function ProfilePage() {
  const { user, updateProfile, logout, remembered } = useAuth();
  const { savedIds, userReviews, enquiries, preferences, updatePreferences } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [bio, setBio] = useState(preferences?.bio || '');
  const [preferredCity, setPreferredCity] = useState(preferences?.preferredCity || '');
  const [mobilityNotes, setMobilityNotes] = useState(preferences?.mobilityNotes || '');
  const [preferredFeatures, setPreferredFeatures] = useState(preferences?.preferredFeatures || []);
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');
  const [prefsSuccess, setPrefsSuccess] = useState('');
  const [confirmLogout, setConfirmLogout] = useState(false);

  const cities = getUniqueCities();
  const myReviewsCount = userReviews.filter((r) => r.authorId === user?.id).length;

  useEffect(() => {
    setFullName(user?.fullName || '');
    setEmail(user?.email || '');
  }, [user]);

  useEffect(() => {
    setBio(preferences?.bio || '');
    setPreferredCity(preferences?.preferredCity || '');
    setMobilityNotes(preferences?.mobilityNotes || '');
    setPreferredFeatures(preferences?.preferredFeatures || []);
  }, [preferences]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfileError('');
    setProfileSuccess('');

    const res = updateProfile({ fullName, email });
    if (!res.ok) {
      setProfileError(res.error);
      return;
    }
    updatePreferences({ bio: bio.trim() });
    setProfileSuccess('Your demonstration profile information has been saved.');
    showToast('Profile updated locally.', 'success');
  };

  const togglePref = (key) => {
    setPreferredFeatures((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleSavePreferences = (e) => {
    e.preventDefault();
    setPrefsSuccess('');
    updatePreferences({
      preferredFeatures,
      preferredCity,
      mobilityNotes: mobilityNotes.trim(),
    });
    setPrefsSuccess(
      'Accessibility preferences saved! Recommendations on your dashboard will reflect these priorities.'
    );
    showToast('Accessibility preferences updated.', 'success');
  };

  const handleLogout = () => {
    setConfirmLogout(false);
    logout();
    showToast('Signed out successfully.', 'info');
    navigate('/login', { replace: true });
  };

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1 className="page-header__title">Profile &amp; Accessibility Preferences</h1>
          <p className="page-header__subtitle">
            Manage your local demonstration account details and highlight the facilities that
            matter most when you explore.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="profile-grid">
          <aside className="profile-sidebar">
            <div className="profile-avatar" aria-hidden="true">
              {getUserInitials(user?.fullName)}
            </div>
            <h2 style={{ fontSize: '1.22rem', color: 'var(--color-primary-deep)' }}>
              {user?.fullName}
            </h2>
            <p className="field__hint" style={{ wordBreak: 'break-word' }}>
              {user?.email}
            </p>
            <span className="badge badge--demo">
              {remembered ? 'Remembered session' : 'Tab session'} · Local Demo
            </span>
            {user?.createdAt && (
              <p className="field__hint">Joined {formatDisplayDate(user.createdAt)}</p>
            )}

            <div className="profile-stats">
              <div>
                <strong>{savedIds.length}</strong>
                <span>Saved</span>
              </div>
              <div>
                <strong>{myReviewsCount}</strong>
                <span>Reviews</span>
              </div>
              <div>
                <strong>{enquiries.length}</strong>
                <span>Drafts</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn--outline btn--sm btn--block"
              style={{ marginTop: 12 }}
              onClick={() => setConfirmLogout(true)}
            >
              <LogOut size={15} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </aside>

          <div className="profile-forms">
            {/* Account Information */}
            <section className="detail-panel" aria-labelledby="account-heading">
              <h2 id="account-heading" className="detail-panel__title">
                <User size={20} color="#6C43B5" aria-hidden="true" />
                Account information
              </h2>
              <p className="detail-panel__subtitle">
                Updates are stored only inside this browser’s LocalStorage.
              </p>

              {profileError && (
                <div className="alert alert--error" style={{ marginTop: 14 }} role="alert">
                  <AlertCircle size={17} aria-hidden="true" />
                  <span>{profileError}</span>
                </div>
              )}
              {profileSuccess && (
                <div className="alert alert--success" style={{ marginTop: 14 }} role="status">
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{profileSuccess}</span>
                </div>
              )}

              <form className="auth-form" onSubmit={handleSaveProfile} noValidate>
                <div className="form-two-col">
                  <div className="field">
                    <label htmlFor="profile-name" className="field__label">
                      Full name
                    </label>
                    <input
                      id="profile-name"
                      type="text"
                      className="input"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="profile-email" className="field__label">
                      Email address
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      className="input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="profile-bio" className="field__label">
                    Short bio (optional)
                  </label>
                  <textarea
                    id="profile-bio"
                    className="textarea"
                    style={{ minHeight: 76 }}
                    placeholder="Share a quick note about places you like exploring…"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>

                <div>
                  <button type="submit" className="btn btn--primary">
                    <Save size={16} aria-hidden="true" />
                    <span>Save Profile</span>
                  </button>
                </div>
              </form>
            </section>

            {/* Accessibility Preferences */}
            <section className="detail-panel" aria-labelledby="prefs-heading">
              <h2 id="prefs-heading" className="detail-panel__title">
                <ShieldCheck size={20} color="#B85784" aria-hidden="true" />
                Accessibility preferences
              </h2>
              <p className="detail-panel__subtitle">
                Choose the facilities you care about most so dashboard recommendations stay
                relevant.
              </p>

              {prefsSuccess && (
                <div className="alert alert--success" style={{ marginTop: 14 }} role="status">
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{prefsSuccess}</span>
                </div>
              )}

              <form className="auth-form" onSubmit={handleSavePreferences}>
                <div className="pref-grid">
                  {ACCESSIBILITY_FEATURES.map((feat) => {
                    const checked = preferredFeatures.includes(feat.key);
                    return (
                      <label
                        key={feat.key}
                        className={`pref-toggle ${checked ? 'is-checked' : ''}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => togglePref(feat.key)}
                        />
                        <IconMapper name={feat.icon} size={16} />
                        <span>{feat.label}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="form-two-col">
                  <div className="field">
                    <label htmlFor="pref-city" className="field__label">
                      Preferred city (optional)
                    </label>
                    <select
                      id="pref-city"
                      className="select"
                      value={preferredCity}
                      onChange={(e) => setPreferredCity(e.target.value)}
                    >
                      <option value="">No specific city</option>
                      {cities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="pref-notes" className="field__label">
                    Personal accessibility notes (optional)
                  </label>
                  <textarea
                    id="pref-notes"
                    className="textarea"
                    style={{ minHeight: 76 }}
                    placeholder="e.g., Prefer step-free drop-off zones and quiet seating areas…"
                    value={mobilityNotes}
                    onChange={(e) => setMobilityNotes(e.target.value)}
                  />
                </div>

                <div>
                  <button type="submit" className="btn btn--secondary">
                    <Save size={16} aria-hidden="true" />
                    <span>Save Preferences</span>
                  </button>
                </div>
              </form>
            </section>
          </div>
        </div>
      </div>

      <ConfirmModal
        open={confirmLogout}
        title="Sign out of AccessAble?"
        description="You can sign back in anytime using your locally registered demonstration email and password."
        confirmLabel="Sign Out"
        onConfirm={handleLogout}
        onCancel={() => setConfirmLogout(false)}
      />
    </div>
  );
}
