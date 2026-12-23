import React, { useState, useEffect } from 'react';
import { Building2, Globe, Mail, MapPin, Save, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMPANY_INDUSTRIES, USER_ROLES } from '../data/constants';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';

export default function CompanyProfile() {
  const { activeCompany, currentUser, updateCompanyProfile, jobs, candidates, employees } =
    useApp();

  const canEdit =
    currentUser?.role === USER_ROLES.COMPANY_ADMIN ||
    currentUser?.role === USER_ROLES.PLATFORM_ADMIN;

  const [form, setForm] = useState({
    name: '',
    industry: '',
    email: '',
    website: '',
    location: '',
    description: '',
    adminName: '',
    adminEmail: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (activeCompany) {
      setForm({
        name: activeCompany.name || '',
        industry: activeCompany.industry || COMPANY_INDUSTRIES[0],
        email: activeCompany.email || '',
        website: activeCompany.website || '',
        location: activeCompany.location || '',
        description: activeCompany.description || '',
        adminName: activeCompany.adminName || '',
        adminEmail: activeCompany.adminEmail || '',
      });
    }
  }, [activeCompany]);

  if (!activeCompany) {
    return (
      <div className="hf-card">
        <EmptyState
          icon={Building2}
          title="No active company selected"
          description="Select a company workspace to view its profile."
        />
      </div>
    );
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!canEdit) return;

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Company name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Valid company email is required.';
    }
    if (!form.location.trim()) nextErrors.location = 'Location is required.';
    if (!form.adminName.trim()) nextErrors.adminName = 'HR Admin name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.adminEmail.trim())) {
      nextErrors.adminEmail = 'Valid HR Admin email is required.';
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    updateCompanyProfile(activeCompany.id, form);
  }

  return (
    <div className="hf-page-stack">
      <section className="hf-card hf-profile-hero">
        <div className="hf-profile-hero-left">
          <div className="hf-profile-avatar">
            {activeCompany.name
              .split(' ')
              .slice(0, 2)
              .map((w) => w[0])
              .join('')
              .toUpperCase()}
          </div>
          <div>
            <div className="hf-profile-name-row">
              <h2 className="hf-profile-name">{activeCompany.name}</h2>
              <span className="hf-mono-pill">{activeCompany.id}</span>
              <StatusBadge status={activeCompany.status} />
            </div>
            <p className="hf-profile-role">
              {activeCompany.industry} · {activeCompany.location} · Plan:{' '}
              <strong>{activeCompany.plan}</strong>
            </p>
            <p className="hf-profile-summary">{activeCompany.description}</p>
          </div>
        </div>

        <div className="hf-company-quick-counts">
          <div className="hf-preview-stat">
            <span>Jobs</span>
            <strong>{jobs.length}</strong>
          </div>
          <div className="hf-preview-stat">
            <span>Candidates</span>
            <strong>{candidates.length}</strong>
          </div>
          <div className="hf-preview-stat">
            <span>HR Team</span>
            <strong>{employees.length}</strong>
          </div>
        </div>
      </section>

      <div className="hf-grid-1-2">
        <section className="hf-card">
          <h3 className="hf-section-heading">Organization Summary</h3>
          <ul className="hf-info-list">
            <li>
              <Mail size={16} className="hf-muted-icon" />
              <div>
                <span className="hf-info-label">Company Email</span>
                <span className="hf-info-value">{activeCompany.email}</span>
              </div>
            </li>
            <li>
              <Globe size={16} className="hf-muted-icon" />
              <div>
                <span className="hf-info-label">Website</span>
                <span className="hf-info-value">
                  {activeCompany.website || 'Not specified'}
                </span>
              </div>
            </li>
            <li>
              <MapPin size={16} className="hf-muted-icon" />
              <div>
                <span className="hf-info-label">Location</span>
                <span className="hf-info-value">{activeCompany.location}</span>
              </div>
            </li>
            <li>
              <UserCheck size={16} className="hf-muted-icon" />
              <div>
                <span className="hf-info-label">HR Administrator</span>
                <span className="hf-info-value">
                  {activeCompany.adminName} ({activeCompany.adminEmail})
                </span>
              </div>
            </li>
          </ul>
        </section>

        <section className="hf-card">
          <div className="hf-card-header">
            <div>
              <h3 className="hf-card-title">Edit Company Profile</h3>
              <p className="hf-card-subtitle">
                {canEdit
                  ? 'Changes apply immediately to this company workspace.'
                  : 'Only Company Admins can modify organization details.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="hf-form-grid" noValidate>
            <div className="hf-field">
              <label htmlFor="cp-name">Company Name</label>
              <input
                id="cp-name"
                type="text"
                disabled={!canEdit}
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className={errors.name ? 'hf-input-error' : ''}
              />
              {errors.name && <span className="hf-error-msg">{errors.name}</span>}
            </div>

            <div className="hf-field">
              <label htmlFor="cp-industry">Industry</label>
              <select
                id="cp-industry"
                disabled={!canEdit}
                value={form.industry}
                onChange={(e) => handleChange('industry', e.target.value)}
              >
                {COMPANY_INDUSTRIES.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            <div className="hf-field">
              <label htmlFor="cp-email">Company Email</label>
              <input
                id="cp-email"
                type="email"
                disabled={!canEdit}
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className={errors.email ? 'hf-input-error' : ''}
              />
              {errors.email && <span className="hf-error-msg">{errors.email}</span>}
            </div>

            <div className="hf-field">
              <label htmlFor="cp-website">Website</label>
              <input
                id="cp-website"
                type="url"
                disabled={!canEdit}
                value={form.website}
                onChange={(e) => handleChange('website', e.target.value)}
              />
            </div>

            <div className="hf-field hf-field-full">
              <label htmlFor="cp-location">Location</label>
              <input
                id="cp-location"
                type="text"
                disabled={!canEdit}
                value={form.location}
                onChange={(e) => handleChange('location', e.target.value)}
                className={errors.location ? 'hf-input-error' : ''}
              />
              {errors.location && (
                <span className="hf-error-msg">{errors.location}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="cp-admin-name">HR Admin Name</label>
              <input
                id="cp-admin-name"
                type="text"
                disabled={!canEdit}
                value={form.adminName}
                onChange={(e) => handleChange('adminName', e.target.value)}
                className={errors.adminName ? 'hf-input-error' : ''}
              />
              {errors.adminName && (
                <span className="hf-error-msg">{errors.adminName}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="cp-admin-email">HR Admin Email</label>
              <input
                id="cp-admin-email"
                type="email"
                disabled={!canEdit}
                value={form.adminEmail}
                onChange={(e) => handleChange('adminEmail', e.target.value)}
                className={errors.adminEmail ? 'hf-input-error' : ''}
              />
              {errors.adminEmail && (
                <span className="hf-error-msg">{errors.adminEmail}</span>
              )}
            </div>

            <div className="hf-field hf-field-full">
              <label htmlFor="cp-desc">Company Description</label>
              <textarea
                id="cp-desc"
                rows={3}
                disabled={!canEdit}
                value={form.description}
                onChange={(e) => handleChange('description', e.target.value)}
              />
            </div>

            {canEdit && (
              <div className="hf-field-full">
                <button type="submit" className="hf-btn hf-btn-primary">
                  <Save size={15} /> Save Company Profile
                </button>
              </div>
            )}
          </form>
        </section>
      </div>
    </div>
  );
}
