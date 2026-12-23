import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import {
  JOB_DEPARTMENTS,
  EMPLOYMENT_TYPES,
  JOB_STATUSES,
} from '../data/constants';

const EMPTY_JOB = {
  title: '',
  department: 'Engineering',
  employmentType: 'Full-Time',
  location: '',
  experienceRequired: '',
  salaryRange: '',
  openings: '1',
  status: 'Open',
  closingDate: '',
  hiringManager: '',
  requiredSkills: '',
  description: '',
};

export default function JobFormModal({ isOpen, initialData, onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY_JOB);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    if (initialData) {
      setForm({
        title: initialData.title || '',
        department: initialData.department || 'Engineering',
        employmentType: initialData.employmentType || 'Full-Time',
        location: initialData.location || '',
        experienceRequired: initialData.experienceRequired || '',
        salaryRange: initialData.salaryRange || '',
        openings: String(initialData.openings || 1),
        status: initialData.status || 'Open',
        closingDate: initialData.closingDate || '',
        hiringManager: initialData.hiringManager || '',
        requiredSkills: Array.isArray(initialData.requiredSkills)
          ? initialData.requiredSkills.join(', ')
          : initialData.requiredSkills || '',
        description: initialData.description || '',
      });
    } else {
      const nextMonth = new Date();
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      setForm({
        ...EMPTY_JOB,
        closingDate: nextMonth.toISOString().slice(0, 10),
      });
    }
    setErrors({});
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  }

  function validate() {
    const nextErrors = {};
    if (!form.title.trim() || form.title.trim().length < 3) {
      nextErrors.title = 'Job title must be at least 3 characters.';
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Location is required.';
    }
    if (!form.experienceRequired.trim()) {
      nextErrors.experienceRequired = 'Experience requirement is required.';
    }
    if (!form.salaryRange.trim()) {
      nextErrors.salaryRange = 'Salary range is required.';
    }
    const openingsNum = Number(form.openings);
    if (!form.openings || Number.isNaN(openingsNum) || openingsNum < 1) {
      nextErrors.openings = 'Openings must be at least 1.';
    }
    if (!form.closingDate) {
      nextErrors.closingDate = 'Closing date is required.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      openings: Number(form.openings),
    });
  }

  return (
    <div
      className="hf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-modal-title"
    >
      <div className="hf-modal hf-modal-lg">
        <div className="hf-modal-header">
          <div>
            <h3 id="job-modal-title">
              {initialData ? `Edit Job · ${initialData.id}` : 'Create New Job Opening'}
            </h3>
            <p className="hf-modal-subtitle">
              {initialData
                ? 'Modify role requirements, compensation, openings, or hiring status.'
                : 'Publish a new position in your company workspace.'}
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
            <div className="hf-field hf-field-full">
              <label htmlFor="job-title">
                Job Title <span className="hf-req">*</span>
              </label>
              <input
                id="job-title"
                type="text"
                value={form.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="e.g. Senior React Developer"
                className={errors.title ? 'hf-input-error' : ''}
              />
              {errors.title && <span className="hf-error-msg">{errors.title}</span>}
            </div>

            <div className="hf-field">
              <label htmlFor="job-dept">Department</label>
              <select
                id="job-dept"
                value={form.department}
                onChange={(e) => handleChange('department', e.target.value)}
              >
                {JOB_DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="hf-field">
              <label htmlFor="job-type">Employment Type</label>
              <select
                id="job-type"
                value={form.employmentType}
                onChange={(e) => handleChange('employmentType', e.target.value)}
              >
                {EMPLOYMENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="hf-field">
              <label htmlFor="job-location">
                Location <span className="hf-req">*</span>
              </label>
              <input
                id="job-location"
                type="text"
                value={form.location}
                onChange={(e) => handleChange('location', e.target.value)}
                placeholder="e.g. Chennai, TN (Hybrid)"
                className={errors.location ? 'hf-input-error' : ''}
              />
              {errors.location && (
                <span className="hf-error-msg">{errors.location}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="job-exp">
                Experience Required <span className="hf-req">*</span>
              </label>
              <input
                id="job-exp"
                type="text"
                value={form.experienceRequired}
                onChange={(e) => handleChange('experienceRequired', e.target.value)}
                placeholder="e.g. 3–5 years"
                className={errors.experienceRequired ? 'hf-input-error' : ''}
              />
              {errors.experienceRequired && (
                <span className="hf-error-msg">{errors.experienceRequired}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="job-salary">
                Salary Range (₹) <span className="hf-req">*</span>
              </label>
              <input
                id="job-salary"
                type="text"
                value={form.salaryRange}
                onChange={(e) => handleChange('salaryRange', e.target.value)}
                placeholder="e.g. ₹14,00,000 – ₹20,00,000"
                className={errors.salaryRange ? 'hf-input-error' : ''}
              />
              {errors.salaryRange && (
                <span className="hf-error-msg">{errors.salaryRange}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="job-openings">
                Number of Openings <span className="hf-req">*</span>
              </label>
              <input
                id="job-openings"
                type="number"
                min="1"
                max="100"
                value={form.openings}
                onChange={(e) => handleChange('openings', e.target.value)}
                className={errors.openings ? 'hf-input-error' : ''}
              />
              {errors.openings && (
                <span className="hf-error-msg">{errors.openings}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="job-status">Job Status</label>
              <select
                id="job-status"
                value={form.status}
                onChange={(e) => handleChange('status', e.target.value)}
              >
                {JOB_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="hf-field">
              <label htmlFor="job-closing">
                Closing Date <span className="hf-req">*</span>
              </label>
              <input
                id="job-closing"
                type="date"
                value={form.closingDate}
                onChange={(e) => handleChange('closingDate', e.target.value)}
                className={errors.closingDate ? 'hf-input-error' : ''}
              />
              {errors.closingDate && (
                <span className="hf-error-msg">{errors.closingDate}</span>
              )}
            </div>

            <div className="hf-field hf-field-full">
              <label htmlFor="job-manager">Hiring Manager</label>
              <input
                id="job-manager"
                type="text"
                value={form.hiringManager}
                onChange={(e) => handleChange('hiringManager', e.target.value)}
                placeholder="e.g. Ashvi Natarajan"
              />
            </div>

            <div className="hf-field hf-field-full">
              <label htmlFor="job-skills">Required Skills (comma-separated)</label>
              <input
                id="job-skills"
                type="text"
                value={form.requiredSkills}
                onChange={(e) => handleChange('requiredSkills', e.target.value)}
                placeholder="React, TypeScript, System Design, Testing"
              />
            </div>

            <div className="hf-field hf-field-full">
              <label htmlFor="job-desc">Job Description</label>
              <textarea
                id="job-desc"
                rows={3}
                value={form.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Describe responsibilities and team impact..."
              />
            </div>
          </div>

          <div className="hf-modal-footer">
            <button type="button" className="hf-btn hf-btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="hf-btn hf-btn-primary">
              {initialData ? 'Save Job Changes' : 'Create Job Opening'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
