import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  Calendar,
  Pencil,
  Trash2,
  GitCompare,
  Send,
  Clock,
  CheckCircle2,
  CalendarClock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PIPELINE_STAGES } from '../data/constants';
import StatusBadge from '../components/StatusBadge';
import CandidateFormModal from '../components/CandidateFormModal';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';

export default function CandidateDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    candidates,
    jobs,
    interviews,
    activeCompany,
    updateCandidate,
    moveCandidateStage,
    addCandidateNote,
    deleteCandidate,
  } = useApp();

  const candidate = candidates.find((c) => c.id === id);

  const candidateInterviews = useMemo(
    () => interviews.filter((i) => i.candidateId === id),
    [interviews, id]
  );

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');

  if (!candidate) {
    return (
      <div className="hf-card">
        <EmptyState
          title="Candidate not found"
          description={`No candidate profile was found for ID "${id}" inside ${activeCompany?.name}.`}
          actionLabel="Back to Candidates"
          onAction={() => navigate('/app/candidates')}
        />
      </div>
    );
  }

  function handleAddNote(e) {
    e.preventDefault();
    if (!noteText.trim()) return;
    addCandidateNote(candidate.id, noteText);
    setNoteText('');
  }

  function handleConfirmDelete() {
    deleteCandidate(candidate.id);
    setDeleteOpen(false);
    navigate('/app/candidates');
  }

  return (
    <div className="hf-page-stack">
      <div className="hf-details-topbar">
        <Link to="/app/candidates" className="hf-back-link">
          <ArrowLeft size={16} /> Back to Candidates
        </Link>

        <div className="hf-btn-group">
          <button
            type="button"
            className="hf-btn hf-btn-secondary"
            onClick={() => navigate(`/app/compare?first=${candidate.id}`)}
          >
            <GitCompare size={15} /> Compare
          </button>
          <button
            type="button"
            className="hf-btn hf-btn-secondary"
            onClick={() => setEditOpen(true)}
          >
            <Pencil size={15} /> Edit Profile
          </button>
          <button
            type="button"
            className="hf-btn hf-btn-danger-outline"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>

      {/* Candidate Hero Card */}
      <section className="hf-card hf-profile-hero">
        <div className="hf-profile-hero-left">
          <div className="hf-profile-avatar">
            {candidate.name
              .split(' ')
              .slice(0, 2)
              .map((p) => p[0])
              .join('')
              .toUpperCase()}
          </div>
          <div>
            <div className="hf-profile-name-row">
              <h2 className="hf-profile-name">{candidate.name}</h2>
              <span className="hf-mono-pill">{candidate.id}</span>
              <StatusBadge status={candidate.status} />
            </div>
            <p className="hf-profile-role">
              Applied for <strong>{candidate.appliedPosition}</strong> at{' '}
              <strong>{activeCompany?.name}</strong> ·{' '}
              {candidate.experienceYears} years experience · Source: {candidate.source}
            </p>
            <p className="hf-profile-summary">{candidate.summary}</p>
          </div>
        </div>

        <div className="hf-profile-stage-box">
          <label htmlFor="detail-status-select" className="hf-stage-label">
            Update Recruitment Stage
          </label>
          <select
            id="detail-status-select"
            value={candidate.status}
            onChange={(e) => moveCandidateStage(candidate.id, e.target.value)}
            className="hf-select hf-select-full"
          >
            {PIPELINE_STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
          <div className="hf-stage-quick-pills">
            {PIPELINE_STAGES.map((st) => (
              <button
                key={st}
                type="button"
                disabled={candidate.status === st}
                className={`hf-mini-stage-btn ${
                  candidate.status === st ? 'hf-mini-stage-active' : ''
                }`}
                onClick={() => moveCandidateStage(candidate.id, st)}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="hf-grid-1-2">
        {/* Left column */}
        <div className="hf-page-stack">
          <section className="hf-card">
            <h3 className="hf-section-heading">Personal & Contact Details</h3>
            <ul className="hf-info-list">
              <li>
                <Mail size={16} className="hf-muted-icon" />
                <div>
                  <span className="hf-info-label">Email</span>
                  <span className="hf-info-value">{candidate.email}</span>
                </div>
              </li>
              <li>
                <Phone size={16} className="hf-muted-icon" />
                <div>
                  <span className="hf-info-label">Phone</span>
                  <span className="hf-info-value">{candidate.phone}</span>
                </div>
              </li>
              <li>
                <MapPin size={16} className="hf-muted-icon" />
                <div>
                  <span className="hf-info-label">Location</span>
                  <span className="hf-info-value">{candidate.location}</span>
                </div>
              </li>
              <li>
                <GraduationCap size={16} className="hf-muted-icon" />
                <div>
                  <span className="hf-info-label">Education</span>
                  <span className="hf-info-value">{candidate.education}</span>
                </div>
              </li>
              <li>
                <Briefcase size={16} className="hf-muted-icon" />
                <div>
                  <span className="hf-info-label">Experience</span>
                  <span className="hf-info-value">
                    {candidate.experienceYears} years
                  </span>
                </div>
              </li>
              <li>
                <Calendar size={16} className="hf-muted-icon" />
                <div>
                  <span className="hf-info-label">Applied Date</span>
                  <span className="hf-info-value">{candidate.applicationDate}</span>
                </div>
              </li>
            </ul>
          </section>

          <section className="hf-card">
            <h3 className="hf-section-heading">Skills</h3>
            <div className="hf-skills-wrap">
              {candidate.skills.map((skill) => (
                <span key={skill} className="hf-skill-chip hf-skill-chip-lg">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Right column */}
        <div className="hf-page-stack">
          <section className="hf-card">
            <div className="hf-card-header">
              <h3 className="hf-section-heading">Interview History & Feedback</h3>
              <Link to="/app/interviews" className="hf-inline-link">
                <CalendarClock size={14} /> Manage Interviews
              </Link>
            </div>

            {candidateInterviews.length === 0 ? (
              <p className="hf-muted-text">
                No interviews recorded yet for this candidate.
              </p>
            ) : (
              <div className="hf-history-list">
                {candidateInterviews.map((intv) => (
                  <div key={intv.id} className="hf-history-item">
                    <div className="hf-history-marker">
                      <CalendarClock size={16} />
                    </div>
                    <div className="hf-history-body">
                      <div className="hf-history-top">
                        <span className="hf-font-medium">
                          {intv.round} · {intv.interviewerName}
                        </span>
                        <StatusBadge status={intv.status} size="sm" />
                      </div>
                      <div className="hf-history-date">
                        {intv.date} at {intv.time} ({intv.mode})
                      </div>
                      {intv.feedback && (
                        <p className="hf-history-note">
                          <strong>Feedback:</strong> {intv.feedback}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="hf-card">
            <h3 className="hf-section-heading">Application History</h3>
            <div className="hf-history-list">
              {(candidate.applicationHistory || []).map((entry, idx) => (
                <div key={idx} className="hf-history-item">
                  <div className="hf-history-marker">
                    <CheckCircle2 size={16} />
                  </div>
                  <div className="hf-history-body">
                    <div className="hf-history-top">
                      <StatusBadge status={entry.stage} size="sm" />
                      <span className="hf-history-date">{entry.date}</span>
                    </div>
                    <p className="hf-history-note">{entry.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="hf-card">
            <h3 className="hf-section-heading">Recruitment Activity Timeline</h3>

            <form className="hf-note-form" onSubmit={handleAddNote}>
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add interview feedback or recruiter note..."
                aria-label="Add recruiter note"
                className="hf-note-input"
              />
              <button
                type="submit"
                className="hf-btn hf-btn-primary"
                disabled={!noteText.trim()}
              >
                <Send size={14} /> Log Note
              </button>
            </form>

            <ul className="hf-activity-feed">
              {(candidate.activityTimeline || []).map((item) => (
                <li key={item.id} className="hf-activity-item">
                  <div className="hf-activity-dot" aria-hidden="true" />
                  <div className="hf-activity-content">
                    <div className="hf-activity-title">{item.action}</div>
                    <div className="hf-activity-time">
                      <Clock size={11} /> {item.date} · By {item.actor}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <CandidateFormModal
        isOpen={editOpen}
        initialData={candidate}
        jobs={jobs}
        onClose={() => setEditOpen(false)}
        onSubmit={(formData) => {
          updateCandidate(candidate.id, formData);
          setEditOpen(false);
        }}
      />

      <ConfirmModal
        isOpen={deleteOpen}
        title="Delete Candidate"
        message={`Remove ${candidate.name} (${candidate.id}) permanently from ${activeCompany?.name}?`}
        confirmText="Delete Candidate"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </div>
  );
}
