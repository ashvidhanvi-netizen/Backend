import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Save,
  RotateCcw,
  Download,
  ShieldCheck,
  Building2,
  UserCog,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { USER_ROLES } from '../data/constants';
import ConfirmModal from '../components/ConfirmModal';

export default function Settings() {
  const {
    currentUser,
    activeCompany,
    candidates,
    jobs,
    interviews,
    employees,
    preferences,
    updateCurrentUserProfile,
    updatePreferences,
    resetDemoData,
    addToast,
  } = useApp();

  const [userForm, setUserForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    department: currentUser?.department || '',
  });
  const [prefForm, setPrefForm] = useState(preferences);
  const [errors, setErrors] = useState({});
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  useEffect(() => {
    setUserForm({
      name: currentUser?.name || '',
      email: currentUser?.email || '',
      department: currentUser?.department || '',
    });
  }, [currentUser]);

  useEffect(() => {
    setPrefForm(preferences);
  }, [preferences]);

  function handleSaveUser(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!userForm.name.trim()) nextErrors.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userForm.email.trim())) {
      nextErrors.email = 'Valid work email is required.';
    }
    if (!userForm.department.trim()) {
      nextErrors.department = 'Department is required.';
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    updateCurrentUserProfile({
      name: userForm.name.trim(),
      email: userForm.email.trim(),
      department: userForm.department.trim(),
    });
  }

  function handleExportCompanyData() {
    const payload = {
      exportedAt: new Date().toISOString(),
      application: 'HireFlow Multi-Company Recruitment SaaS',
      company: activeCompany,
      exportedBy: currentUser?.email,
      jobs,
      candidates,
      interviews,
      teamMembers: employees.map(({ password, ...safe }) => safe),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const slug = (activeCompany?.id || 'workspace').toLowerCase();
    link.download = `hireflow-${slug}-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    addToast(`Exported ${activeCompany?.name || 'company'} JSON backup.`, 'success');
  }

  const canManageCompany =
    currentUser?.role === USER_ROLES.COMPANY_ADMIN ||
    currentUser?.role === USER_ROLES.PLATFORM_ADMIN;

  return (
    <div className="hf-page-stack">
      <div className="hf-grid-2">
        {/* User Profile */}
        <section className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">User Profile</h2>
              <p className="hf-card-subtitle">
                Signed in as <strong>{currentUser?.role}</strong> (
                {currentUser?.email})
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveUser} className="hf-settings-form" noValidate>
            <div className="hf-field">
              <label htmlFor="set-user-name">Full Name</label>
              <input
                id="set-user-name"
                type="text"
                value={userForm.name}
                onChange={(e) => {
                  setUserForm((p) => ({ ...p, name: e.target.value }));
                  if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                }}
                className={errors.name ? 'hf-input-error' : ''}
              />
              {errors.name && <span className="hf-error-msg">{errors.name}</span>}
            </div>

            <div className="hf-field">
              <label htmlFor="set-user-email">Work Email</label>
              <input
                id="set-user-email"
                type="email"
                value={userForm.email}
                onChange={(e) => {
                  setUserForm((p) => ({ ...p, email: e.target.value }));
                  if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                }}
                className={errors.email ? 'hf-input-error' : ''}
              />
              {errors.email && (
                <span className="hf-error-msg">{errors.email}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="set-user-dept">Department</label>
              <input
                id="set-user-dept"
                type="text"
                value={userForm.department}
                onChange={(e) => {
                  setUserForm((p) => ({ ...p, department: e.target.value }));
                  if (errors.department)
                    setErrors((p) => ({ ...p, department: '' }));
                }}
                className={errors.department ? 'hf-input-error' : ''}
              />
              {errors.department && (
                <span className="hf-error-msg">{errors.department}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="set-user-role">Assigned Role</label>
              <input
                id="set-user-role"
                type="text"
                value={currentUser?.role || ''}
                disabled
              />
            </div>

            <div className="hf-settings-actions">
              <button type="submit" className="hf-btn hf-btn-primary">
                <Save size={15} /> Save User Profile
              </button>
            </div>
          </form>
        </section>

        {/* Workspace & Notification Preferences */}
        <div className="hf-page-stack">
          <section className="hf-card">
            <div className="hf-card-header">
              <div>
                <h2 className="hf-card-title">
                  Notification & Workspace Preferences
                </h2>
                <p className="hf-card-subtitle">
                  Stored locally in your browser via LocalStorage
                </p>
              </div>
            </div>

            <div className="hf-toggle-list">
              <label className="hf-toggle-row">
                <div>
                  <div className="hf-toggle-title">Compact Candidate Tables</div>
                  <div className="hf-toggle-desc">
                    Reduce table cell padding for higher information density
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={prefForm.compactTables}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setPrefForm((p) => ({ ...p, compactTables: checked }));
                    updatePreferences({ compactTables: checked });
                  }}
                />
              </label>

              <label className="hf-toggle-row">
                <div>
                  <div className="hf-toggle-title">
                    Pipeline & Interview Notifications
                  </div>
                  <div className="hf-toggle-desc">
                    Log bell alerts for candidate moves and scheduled interviews
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={prefForm.pipelineAlerts}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setPrefForm((p) => ({ ...p, pipelineAlerts: checked }));
                    updatePreferences({ pipelineAlerts: checked });
                  }}
                />
              </label>

              <label className="hf-toggle-row">
                <div>
                  <div className="hf-toggle-title">Collapsed Sidebar by Default</div>
                  <div className="hf-toggle-desc">
                    Keep the left navigation compact on desktop load
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={prefForm.sidebarCollapsed}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setPrefForm((p) => ({ ...p, sidebarCollapsed: checked }));
                    updatePreferences({ sidebarCollapsed: checked });
                  }}
                />
              </label>
            </div>
          </section>

          {canManageCompany && (
            <section className="hf-card">
              <div className="hf-card-header">
                <div>
                  <h2 className="hf-card-title">Company & Team Settings</h2>
                  <p className="hf-card-subtitle">
                    Quick shortcuts for {activeCompany?.name} administrators
                  </p>
                </div>
              </div>
              <div className="hf-data-actions">
                <Link to="/app/company" className="hf-btn hf-btn-secondary">
                  <Building2 size={15} /> Company Profile <ArrowRight size={14} />
                </Link>
                <Link to="/app/team" className="hf-btn hf-btn-secondary">
                  <UserCog size={15} /> HR Team ({employees.length}){' '}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </section>
          )}

          <section className="hf-card">
            <div className="hf-card-header">
              <div>
                <h2 className="hf-card-title">Export & Demo Data Management</h2>
                <p className="hf-card-subtitle">
                  {activeCompany?.name}: {candidates.length} candidates ·{' '}
                  {jobs.length} jobs · {interviews.length} interviews
                </p>
              </div>
              <ShieldCheck size={20} className="hf-muted-icon" />
            </div>

            <div className="hf-data-actions">
              <button
                type="button"
                className="hf-btn hf-btn-secondary"
                onClick={handleExportCompanyData}
              >
                <Download size={15} /> Export Company JSON
              </button>
              <button
                type="button"
                className="hf-btn hf-btn-danger-outline"
                onClick={() => setResetConfirmOpen(true)}
              >
                <RotateCcw size={15} /> Reset Demo Data
              </button>
            </div>
          </section>
        </div>
      </div>

      <ConfirmModal
        isOpen={resetConfirmOpen}
        title="Reset Multi-Company Demo Data"
        message="This will restore all demo companies (ABC Technologies, XYZ Solutions, Bright Tech), users, jobs, candidates, and interviews to their initial state and sign you out."
        confirmText="Reset All Demo Data"
        onConfirm={() => {
          resetDemoData();
          setResetConfirmOpen(false);
        }}
        onCancel={() => setResetConfirmOpen(false)}
      />
    </div>
  );
}
