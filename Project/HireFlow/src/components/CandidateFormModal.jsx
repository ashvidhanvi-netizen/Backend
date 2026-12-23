import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { PIPELINE_STAGES } from '../data/constants';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  location: '',
  jobId: '',
  appliedPosition: '',
  skills: '',
  experienceYears: '',
  education: '',
  applicationDate: '',
  status: 'Applied',
  source: 'LinkedIn',
  summary: '',
};

export default function CandidateFormModal({
  isOpen,
  initialData,
  jobs,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    if (initialData) {
      setForm({
        name: initialData.name || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        location: initialData.location || '',
        jobId: initialData.jobId || '',
        appliedPosition: initialData.appliedPosition || '',
        skills: Array.isArray(initialData.skills)
          ? initialData.skills.join(', ')
          : initialData.skills || '',
        experienceYears:
          initialData.experienceYears !== undefined
            ? String(initialData.experienceYears)
            : '',
        education: initialData.education || '',
        applicationDate: initialData.applicationDate || '',
        status: initialData.status || 'Applied',
        source: initialData.source || 'LinkedIn',
        summary: initialData.summary || '',
      });
    } else {
      const today = new Date().toISOString().slice(0, 10);
      const firstOpenJob = jobs.find((j) => j.status === 'Open') || jobs[0];
      setForm({
        ...EMPTY_FORM,
        jobId: firstOpenJob ? firstOpenJob.id : '',
        appliedPosition: firstOpenJob ? firstOpenJob.title : '',
        applicationDate: today,
      });
    }
    setErrors({});
  }, [isOpen, initialData, jobs]);

  if (!isOpen) return null;

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  }

  function handleJobSelect(jobId) {
    const selected = jobs.find((j) => j.id === jobId);
    setForm((prev) => ({
      ...prev,
      jobId,
      appliedPosition: selected ? selected.title : '',
    }));
    if (errors.appliedPosition) {
      setErrors((prev) => ({ ...prev, appliedPosition: '' }));
    }
  }

  function validate() {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Full name must be at least 2 characters.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Location is required.';
    }
    if (!form.jobId && !form.appliedPosition.trim()) {
      nextErrors.appliedPosition = 'Please select an applied job within this company.';
    }
    if (!form.skills.trim()) {
      nextErrors.skills = 'Enter at least one skill (comma-separated).';
    }
    const exp = Number(form.experienceYears);
    if (form.experienceYears === '' || Number.isNaN(exp) || exp < 0 || exp > 45) {
      nextErrors.experienceYears = 'Experience must be between 0 and 45 years.';
    }
    if (!form.applicationDate) {
      nextErrors.applicationDate = 'Application date is required.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      experienceYears: Number(form.experienceYears),
    });
  }

  return (
    <div
      className="hf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="candidate-modal-title"
    >
      <div className="hf-modal hf-modal-lg">
        <div className="hf-modal-header">
          <div>
            <h3 id="candidate-modal-title">
              {initialData ? `Edit Candidate · ${initialData.id}` : 'Add New Candidate'}
            </h3>
            <p className="hf-modal-subtitle">
              {initialData
                ? 'Update candidate profile details and recruitment stage.'
                : 'Add an applicant to a valid job opening in this company workspace.'}
            </p>
          </div>
          <button
            type="button"
            className="hf-icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="hf-modal-body hf-form-grid">
            <div className="hf-field">
              <label htmlFor="cand-name">
                Full Name <span className="hf-req">*</span>
              </label>
              <input
                id="cand-name"
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="e.g. Karthik Ramanathan"
                className={errors.name ? 'hf-input-error' : ''}
              />
              {errors.name && <span className="hf-error-msg">{errors.name}</span>}
            </div>

            <div className="hf-field">
              <label htmlFor="cand-email">
                Email Address <span className="hf-req">*</span>
              </label>
              <input
                id="cand-email"
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="e.g. karthik.r@example.in"
                className={errors.email ? 'hf-input-error' : ''}
              />
              {errors.email && <span className="hf-error-msg">{errors.email}</span>}
            </div>

            <div className="hf-field">
              <label htmlFor="cand-phone">
                Phone Number <span className="hf-req">*</span>
              </label>
              <input
                id="cand-phone"
                type="text"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+91 98401 23456"
                className={errors.phone ? 'hf-input-error' : ''}
              />
              {errors.phone && <span className="hf-error-msg">{errors.phone}</span>}
            </div>

            <div className="hf-field">
              <label htmlFor="cand-location">
                Location <span className="hf-req">*</span>
              </label>
              <input
                id="cand-location"
                type="text"
                value={form.location}
                onChange={(e) => handleChange('location', e.target.value)}
                placeholder="e.g. Chennai, TN"
                className={errors.location ? 'hf-input-error' : ''}
              />
              {errors.location && (
                <span className="hf-error-msg">{errors.location}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="cand-job">
                Applied Job <span className="hf-req">*</span>
              </label>
              <select
                id="cand-job"
                value={form.jobId}
                onChange={(e) => handleJobSelect(e.target.value)}
                className={errors.appliedPosition ? 'hf-input-error' : ''}
              >
                <option value="">Select company job opening...</option>
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title} ({job.status})
                  </option>
                ))}
              </select>
              {errors.appliedPosition && (
                <span className="hf-error-msg">{errors.appliedPosition}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="cand-status">Application Status</label>
              <select
                id="cand-status"
                value={form.status}
                onChange={(e) => handleChange('status', e.target.value)}
              >
                {PIPELINE_STAGES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="hf-field">
              <label htmlFor="cand-exp">
                Years of Experience <span className="hf-req">*</span>
              </label>
              <input
                id="cand-exp"
                type="number"
                min="0"
                max="45"
                value={form.experienceYears}
                onChange={(e) => handleChange('experienceYears', e.target.value)}
                placeholder="e.g. 4"
                className={errors.experienceYears ? 'hf-input-error' : ''}
              />
              {errors.experienceYears && (
                <span className="hf-error-msg">{errors.experienceYears}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="cand-date">
                Application Date <span className="hf-req">*</span>
              </label>
              <input
                id="cand-date"
                type="date"
                value={form.applicationDate}
                onChange={(e) => handleChange('applicationDate', e.target.value)}
                className={errors.applicationDate ? 'hf-input-error' : ''}
              />
              {errors.applicationDate && (
                <span className="hf-error-msg">{errors.applicationDate}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="cand-edu">Education</label>
              <input
                id="cand-edu"
                type="text"
                value={form.education}
                onChange={(e) => handleChange('education', e.target.value)}
                placeholder="e.g. B.E. Computer Science, Anna University"
              />
            </div>

            <div className="hf-field">
              <label htmlFor="cand-source">Source</label>
              <select
                id="cand-source"
                value={form.source}
                onChange={(e) => handleChange('source', e.target.value)}
              >
                <option value="LinkedIn">LinkedIn</option>
                <option value="Naukri">Naukri</option>
                <option value="Careers Page">Careers Page</option>
                <option value="Referral">Referral</option>
                <option value="Direct Entry">Direct Entry</option>
              </select>
            </div>

            <div className="hf-field hf-field-full">
              <label htmlFor="cand-skills">
                Skills (comma-separated) <span className="hf-req">*</span>
              </label>
              <input
                id="cand-skills"
                type="text"
                value={form.skills}
                onChange={(e) => handleChange('skills', e.target.value)}
                placeholder="React, JavaScript, TypeScript, CSS3"
                className={errors.skills ? 'hf-input-error' : ''}
              />
              {errors.skills && <span className="hf-error-msg">{errors.skills}</span>}
            </div>

            <div className="hf-field hf-field-full">
              <label htmlFor="cand-summary">Profile Summary</label>
              <textarea
                id="cand-summary"
                rows={3}
                value={form.summary}
                onChange={(e) => handleChange('summary', e.target.value)}
                placeholder="Brief summary of candidate background and strengths..."
              />
            </div>
          </div>

          <div className="hf-modal-footer">
            <button type="button" className="hf-btn hf-btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="hf-btn hf-btn-primary">
              {initialData ? 'Save Changes' : 'Add Candidate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
