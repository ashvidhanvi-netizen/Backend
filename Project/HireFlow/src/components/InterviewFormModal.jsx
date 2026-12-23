import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import {
  INTERVIEW_ROUNDS,
  INTERVIEW_MODES,
  INTERVIEW_STATUSES,
} from '../data/constants';

const EMPTY_INTERVIEW = {
  candidateId: '',
  jobTitle: '',
  round: 'Technical Round',
  date: '',
  time: '11:00',
  mode: 'Video Call',
  interviewerName: '',
  locationOrLink: '',
  status: 'Scheduled',
  feedback: '',
};

export default function InterviewFormModal({
  isOpen,
  initialData,
  candidates,
  employees,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState(EMPTY_INTERVIEW);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    if (initialData) {
      setForm({
        candidateId: initialData.candidateId || '',
        jobTitle: initialData.jobTitle || '',
        round: initialData.round || 'Technical Round',
        date: initialData.date || '',
        time: initialData.time || '11:00',
        mode: initialData.mode || 'Video Call',
        interviewerName: initialData.interviewerName || '',
        locationOrLink: initialData.locationOrLink || '',
        status: initialData.status || 'Scheduled',
        feedback: initialData.feedback || '',
      });
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const firstCand = candidates[0];
      const firstEmp = employees[0];
      setForm({
        ...EMPTY_INTERVIEW,
        candidateId: firstCand ? firstCand.id : '',
        jobTitle: firstCand ? firstCand.appliedPosition : '',
        date: tomorrow.toISOString().slice(0, 10),
        interviewerName: firstEmp ? firstEmp.name : '',
        locationOrLink: 'https://meet.hireflow.in/session',
      });
    }
    setErrors({});
  }, [isOpen, initialData, candidates, employees]);

  if (!isOpen) return null;

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function handleCandidateChange(candidateId) {
    const cand = candidates.find((c) => c.id === candidateId);
    setForm((prev) => ({
      ...prev,
      candidateId,
      jobTitle: cand ? cand.appliedPosition : prev.jobTitle,
    }));
    if (errors.candidateId) setErrors((prev) => ({ ...prev, candidateId: '' }));
  }

  function validate() {
    const nextErrors = {};
    if (!form.candidateId) nextErrors.candidateId = 'Select a candidate.';
    if (!form.date) nextErrors.date = 'Interview date is required.';
    if (!form.time) nextErrors.time = 'Interview time is required.';
    if (!form.interviewerName.trim()) {
      nextErrors.interviewerName = 'Interviewer name is required.';
    }
    if (!form.locationOrLink.trim()) {
      nextErrors.locationOrLink = 'Meeting link or location is required.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  }

  return (
    <div
      className="hf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="interview-modal-title"
    >
      <div className="hf-modal hf-modal-lg">
        <div className="hf-modal-header">
          <div>
            <h3 id="interview-modal-title">
              {initialData
                ? `Manage Interview · ${initialData.id}`
                : 'Schedule Candidate Interview'}
            </h3>
            <p className="hf-modal-subtitle">
              Scheduling an interview sets status to Scheduled. Record attendance
              separately after the session concludes.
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
              <label htmlFor="int-cand">
                Candidate <span className="hf-req">*</span>
              </label>
              <select
                id="int-cand"
                value={form.candidateId}
                disabled={Boolean(initialData)}
                onChange={(e) => handleCandidateChange(e.target.value)}
                className={errors.candidateId ? 'hf-input-error' : ''}
              >
                <option value="">Select candidate...</option>
                {candidates.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} — {c.appliedPosition}
                  </option>
                ))}
              </select>
              {errors.candidateId && (
                <span className="hf-error-msg">{errors.candidateId}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="int-job">Job Position</label>
              <input
                id="int-job"
                type="text"
                value={form.jobTitle}
                onChange={(e) => handleChange('jobTitle', e.target.value)}
                readOnly
              />
            </div>

            <div className="hf-field">
              <label htmlFor="int-round">Interview Round</label>
              <select
                id="int-round"
                value={form.round}
                onChange={(e) => handleChange('round', e.target.value)}
              >
                {INTERVIEW_ROUNDS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="hf-field">
              <label htmlFor="int-mode">Interview Mode</label>
              <select
                id="int-mode"
                value={form.mode}
                onChange={(e) => handleChange('mode', e.target.value)}
              >
                {INTERVIEW_MODES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div className="hf-field">
              <label htmlFor="int-date">
                Interview Date <span className="hf-req">*</span>
              </label>
              <input
                id="int-date"
                type="date"
                value={form.date}
                onChange={(e) => handleChange('date', e.target.value)}
                className={errors.date ? 'hf-input-error' : ''}
              />
              {errors.date && <span className="hf-error-msg">{errors.date}</span>}
            </div>

            <div className="hf-field">
              <label htmlFor="int-time">
                Interview Time <span className="hf-req">*</span>
              </label>
              <input
                id="int-time"
                type="time"
                value={form.time}
                onChange={(e) => handleChange('time', e.target.value)}
                className={errors.time ? 'hf-input-error' : ''}
              />
              {errors.time && <span className="hf-error-msg">{errors.time}</span>}
            </div>

            <div className="hf-field">
              <label htmlFor="int-interviewer">
                Interviewer Name <span className="hf-req">*</span>
              </label>
              <input
                id="int-interviewer"
                type="text"
                list="company-interviewers-list"
                value={form.interviewerName}
                onChange={(e) => handleChange('interviewerName', e.target.value)}
                placeholder="e.g. Karthik Subramanian"
                className={errors.interviewerName ? 'hf-input-error' : ''}
              />
              <datalist id="company-interviewers-list">
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.name} />
                ))}
              </datalist>
              {errors.interviewerName && (
                <span className="hf-error-msg">{errors.interviewerName}</span>
              )}
            </div>

            <div className="hf-field">
              <label htmlFor="int-status">Interview Status</label>
              <select
                id="int-status"
                value={form.status}
                onChange={(e) => handleChange('status', e.target.value)}
              >
                {INTERVIEW_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="hf-field hf-field-full">
              <label htmlFor="int-link">
                Meeting Link or Office Location <span className="hf-req">*</span>
              </label>
              <input
                id="int-link"
                type="text"
                value={form.locationOrLink}
                onChange={(e) => handleChange('locationOrLink', e.target.value)}
                placeholder="https://meet.hireflow.in/... or Office Room"
                className={errors.locationOrLink ? 'hf-input-error' : ''}
              />
              {errors.locationOrLink && (
                <span className="hf-error-msg">{errors.locationOrLink}</span>
              )}
            </div>

            <div className="hf-field hf-field-full">
              <label htmlFor="int-feedback">Interview Feedback / Notes</label>
              <textarea
                id="int-feedback"
                rows={3}
                value={form.feedback}
                onChange={(e) => handleChange('feedback', e.target.value)}
                placeholder="Record interviewer observations, strengths, or follow-up notes..."
              />
            </div>
          </div>

          <div className="hf-modal-footer">
            <button type="button" className="hf-btn hf-btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="hf-btn hf-btn-primary">
              {initialData ? 'Save Interview Update' : 'Schedule Interview'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
