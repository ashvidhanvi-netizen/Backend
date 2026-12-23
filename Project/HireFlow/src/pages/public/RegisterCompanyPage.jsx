import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, ArrowRight, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COMPANY_INDUSTRIES } from '../../data/constants';
import { validateCompanyRegistration } from '../../services/authService';

export default function RegisterCompanyPage() {
  const navigate = useNavigate();
  const { companies, users, registerCompany } = useApp();

  const [form, setForm] = useState({
    companyName: '',
    companyEmail: '',
    industry: COMPANY_INDUSTRIES[0],
    companyWebsite: '',
    companyLocation: '',
    adminName: '',
    adminEmail: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateCompanyRegistration(
      form,
      companies,
      users
    );
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const result = registerCompany(form);
    if (result.ok) {
      navigate('/app/dashboard');
    }
  }

  return (
    <section className="hf-pub-section">
      <div className="hf-pub-container hf-auth-wrap">
        <div className="hf-card hf-auth-card hf-auth-card-wide">
          <div className="hf-auth-head">
            <span className="hf-hero-pill">
              <Building2 size={14} /> Company Workspace Registration
            </span>
            <h1>Register Your Company on HireFlow</h1>
            <p>
              Create an isolated recruitment workspace for your HR team in this
              frontend demonstration.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="hf-form-grid" noValidate>
            <div className="hf-field">
              <label htmlFor="reg-comp-name">
                Company Name <span className="hf-req">*</span>
              </label>
              <input
                id="reg-comp-name"
                type="text"
                value={form.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                placeholder="e.g. Apex Software Pvt Ltd"
                className={errors.companyName ? 'hf-input-error' : ''}
              />
              {errors.companyName && (
                <span className="hf-error-msg">{errors.companyName}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="reg-comp-email">
                Company Email <span className="hf-req">*</span>
              </label>
              <input
                id="reg-comp-email"
                type="email"
                value={form.companyEmail}
                onChange={(e) => handleChange('companyEmail', e.target.value)}
                placeholder="careers@apexsoftware.in"
                className={errors.companyEmail ? 'hf-input-error' : ''}
              />
              {errors.companyEmail && (
                <span className="hf-error-msg">{errors.companyEmail}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="reg-industry">
                Industry <span className="hf-req">*</span>
              </label>
              <select
                id="reg-industry"
                value={form.industry}
                onChange={(e) => handleChange('industry', e.target.value)}
                className={errors.industry ? 'hf-input-error' : ''}
              >
                {COMPANY_INDUSTRIES.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
              {errors.industry && (
                <span className="hf-error-msg">{errors.industry}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="reg-website">Company Website</label>
              <input
                id="reg-website"
                type="url"
                value={form.companyWebsite}
                onChange={(e) => handleChange('companyWebsite', e.target.value)}
                placeholder="https://apexsoftware.in"
              />
            </div>

            <div className="hf-field hf-field-full">
              <label htmlFor="reg-location">
                Company Location <span className="hf-req">*</span>
              </label>
              <input
                id="reg-location"
                type="text"
                value={form.companyLocation}
                onChange={(e) => handleChange('companyLocation', e.target.value)}
                placeholder="e.g. Chennai, India"
                className={errors.companyLocation ? 'hf-input-error' : ''}
              />
              {errors.companyLocation && (
                <span className="hf-error-msg">{errors.companyLocation}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="reg-admin-name">
                HR Administrator Name <span className="hf-req">*</span>
              </label>
              <input
                id="reg-admin-name"
                type="text"
                value={form.adminName}
                onChange={(e) => handleChange('adminName', e.target.value)}
                placeholder="e.g. Priya Dharshini"
                className={errors.adminName ? 'hf-input-error' : ''}
              />
              {errors.adminName && (
                <span className="hf-error-msg">{errors.adminName}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="reg-admin-email">
                Administrator Email <span className="hf-req">*</span>
              </label>
              <input
                id="reg-admin-email"
                type="email"
                value={form.adminEmail}
                onChange={(e) => handleChange('adminEmail', e.target.value)}
                placeholder="priya@apexsoftware.in"
                className={errors.adminEmail ? 'hf-input-error' : ''}
              />
              {errors.adminEmail && (
                <span className="hf-error-msg">{errors.adminEmail}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="reg-password">
                Password <span className="hf-req">*</span>
              </label>
              <input
                id="reg-password"
                type="password"
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="Minimum 6 characters"
                className={errors.password ? 'hf-input-error' : ''}
              />
              {errors.password && (
                <span className="hf-error-msg">{errors.password}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="reg-confirm">
                Confirm Password <span className="hf-req">*</span>
              </label>
              <input
                id="reg-confirm"
                type="password"
                value={form.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                placeholder="Re-enter password"
                className={errors.confirmPassword ? 'hf-input-error' : ''}
              />
              {errors.confirmPassword && (
                <span className="hf-error-msg">{errors.confirmPassword}</span>
              )}
            </div>

            <div className="hf-field-full hf-info-strip">
              <Info size={15} />
              <span>
                Demo persistence: Registration data is saved locally in your
                browser&apos;s LocalStorage for demonstration purposes.
              </span>
            </div>

            <div className="hf-field-full hf-auth-submit-row">
              <button type="submit" className="hf-btn hf-btn-icy hf-btn-lg">
                Create Company Workspace <ArrowRight size={16} />
              </button>
              <span className="hf-auth-alt-link">
                Already registered? <Link to="/login">Sign in here</Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
