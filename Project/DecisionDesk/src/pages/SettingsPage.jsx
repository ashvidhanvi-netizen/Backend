import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Eye,
  LogOut,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

export function SettingsPage() {
  const {
    preferences,
    updatePreferences,
    savedComparisons,
    history,
    dynamicItems,
    clearHistory,
    clearCompareSelection,
    showToast,
  } = useApp();
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const [clearedNotice, setClearedNotice] = useState('');

  const handleToggleHighlight = (e) => {
    updatePreferences({ highlightDifferences: e.target.checked });
    showToast('Comparison display preference saved.', 'success');
  };

  const handleClearHistory = () => {
    clearHistory();
    setClearedNotice('Comparison history has been cleared from this browser.');
  };

  const handleClearTray = () => {
    clearCompareSelection();
    showToast('Active comparison tray cleared.', 'info');
  };

  const handleSignOut = () => {
    signOut();
    showToast('Signed out of DecisionDesk.', 'info');
    navigate('/login', { replace: true });
  };

  return (
    <AppShell title="Settings">
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Customize your comparison preferences and manage locally stored workspace data.</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 780 }}>
        {/* Comparison Display Preferences */}
        <section className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div className="landing-cat-icon" style={{ marginBottom: 0, width: 40, height: 40 }}>
              <SlidersHorizontal size={19} />
            </div>
            <div>
              <h2 style={{ fontSize: 17.5, color: 'var(--color-deep)' }}>Comparison Preferences</h2>
              <p className="field-hint">Control how differences are displayed inside the comparison table.</p>
            </div>
          </div>

          <label className="settings-toggle-row">
            <div>
              <strong>Highlight specification differences</strong>
              <p className="field-hint">
                Subtly tint rows in Soft Lavender wherever selected options differ from one another.
              </p>
            </div>
            <input
              type="checkbox"
              checked={Boolean(preferences.highlightDifferences)}
              onChange={handleToggleHighlight}
              style={{ width: 18, height: 18, accentColor: 'var(--color-primary)', cursor: 'pointer' }}
            />
          </label>
        </section>

        {/* Local Data Management */}
        <section className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div className="landing-cat-icon" style={{ marginBottom: 0, width: 40, height: 40 }}>
              <Eye size={19} />
            </div>
            <div>
              <h2 style={{ fontSize: 17.5, color: 'var(--color-deep)' }}>Local Storage Management</h2>
              <p className="field-hint">
                {savedComparisons.length} saved • {history.length} history • {dynamicItems.length} custom/live items
              </p>
            </div>
          </div>

          {clearedNotice && (
            <div className="alert alert-success" style={{ marginBottom: 14 }}>
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{clearedNotice}</span>
            </div>
          )}

          <div className="settings-action-row">
            <div>
              <strong>Clear active comparison tray</strong>
              <p className="field-hint">Removes currently selected items waiting in Compare.</p>
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleClearTray}>
              <RotateCcw size={14} />
              Clear Tray
            </button>
          </div>

          <div className="settings-action-row" style={{ borderTop: '1px solid var(--color-border)', paddingTop: 14, marginTop: 14 }}>
            <div>
              <strong>Clear comparison history</strong>
              <p className="field-hint">Deletes recently viewed pairings without affecting saved shortlists.</p>
            </div>
            <button
              type="button"
              className="btn btn-danger-ghost btn-sm"
              disabled={history.length === 0}
              onClick={handleClearHistory}
            >
              <Trash2 size={14} />
              Clear History
            </button>
          </div>
        </section>

        {/* Session */}
        <section className="card" style={{ padding: 24 }}>
          <div className="settings-action-row">
            <div>
              <strong style={{ color: 'var(--color-deep)' }}>Sign out of this session</strong>
              <p className="field-hint">
                Clears your active local demo session and returns you to the Sign In screen.
              </p>
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleSignOut}>
              <LogOut size={14} />
              Log Out
            </button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
