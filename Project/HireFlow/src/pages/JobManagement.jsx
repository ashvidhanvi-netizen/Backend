import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Briefcase,
  MapPin,
  IndianRupee,
  Users,
  Eye,
  Pencil,
  Trash2,
  X,
  Clock,
  AlertTriangle,
  Calendar,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { JOB_DEPARTMENTS, JOB_STATUSES } from '../data/constants';
import SearchBar from '../components/SearchBar';
import StatusBadge from '../components/StatusBadge';
import JobFormModal from '../components/JobFormModal';
import EmptyState from '../components/EmptyState';

export default function JobManagement() {
  const { activeCompany, jobs, candidates, addJob, updateJob, deleteJob } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [formOpen, setFormOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [viewingJob, setViewingJob] = useState(null);
  const [deletingJob, setDeletingJob] = useState(null);
  const [reassignJobId, setReassignJobId] = useState('');

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.id.toLowerCase().includes(q);
      const matchesDept =
        deptFilter === 'All' || job.department === deptFilter;
      const matchesStatus =
        statusFilter === 'All' || job.status === statusFilter;
      return matchesSearch && matchesDept && matchesStatus;
    });
  }, [jobs, searchQuery, deptFilter, statusFilter]);

  const viewingJobApplicants = useMemo(() => {
    if (!viewingJob) return [];
    return candidates.filter(
      (c) =>
        (c.jobId && c.jobId === viewingJob.id) ||
        c.appliedPosition === viewingJob.title
    );
  }, [viewingJob, candidates]);

  const linkedCandidatesForDelete = useMemo(() => {
    if (!deletingJob) return [];
    return candidates.filter(
      (c) =>
        (c.jobId && c.jobId === deletingJob.id) ||
        (!c.jobId && c.appliedPosition === deletingJob.title)
    );
  }, [deletingJob, candidates]);

  const alternativeJobs = useMemo(() => {
    if (!deletingJob) return [];
    return jobs.filter((j) => j.id !== deletingJob.id);
  }, [deletingJob, jobs]);

  function handleFormSubmit(formData) {
    if (editingJob) {
      updateJob(editingJob.id, formData);
    } else {
      addJob(formData);
    }
    setFormOpen(false);
    setEditingJob(null);
  }

  function handleOpenDelete(job) {
    setReassignJobId('');
    setDeletingJob(job);
  }

  function handleConfirmDelete() {
    if (!deletingJob) return;
    deleteJob(deletingJob.id, reassignJobId);
    setDeletingJob(null);
    setReassignJobId('');
  }

  function handleClear() {
    setSearchQuery('');
    setDeptFilter('All');
    setStatusFilter('All');
  }

  return (
    <div className="hf-page-stack">
      <div className="hf-page-actions-bar">
        <div className="hf-summary-pills">
          <span className="hf-summary-pill">
            <strong>{activeCompany?.name}</strong>:
          </span>
          <span className="hf-summary-pill">
            <strong>{jobs.filter((j) => j.status === 'Open').length}</strong> Open
          </span>
          <span className="hf-summary-pill">
            <strong>{jobs.filter((j) => j.status === 'Paused').length}</strong> Paused
          </span>
          <span className="hf-summary-pill">
            <strong>{jobs.filter((j) => j.status === 'Closed').length}</strong> Closed
          </span>
        </div>

        <button
          type="button"
          className="hf-btn hf-btn-primary"
          onClick={() => {
            setEditingJob(null);
            setFormOpen(true);
          }}
        >
          <Plus size={16} /> Add New Job
        </button>
      </div>

      <div className="hf-card">
        <div className="hf-toolbar">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by job title, department, or Indian city..."
            ariaLabel="Search job openings"
            className="hf-toolbar-search"
          />

          <div className="hf-toolbar-filters">
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              aria-label="Filter by department"
              className="hf-select"
            >
              <option value="All">All Departments</option>
              {JOB_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by job status"
              className="hf-select"
            >
              <option value="All">All Statuses</option>
              {JOB_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            {(searchQuery || deptFilter !== 'All' || statusFilter !== 'All') && (
              <button
                type="button"
                className="hf-btn hf-btn-ghost"
                onClick={handleClear}
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title="No job openings found"
            description="Adjust your filters or publish a new requisition for this company."
            actionLabel="Add New Job"
            onAction={() => {
              setEditingJob(null);
              setFormOpen(true);
            }}
          />
        ) : (
          <div className="hf-table-wrap">
            <table className="hf-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Department</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Salary Range</th>
                  <th>Openings</th>
                  <th>Applicants</th>
                  <th>Posted / Closing</th>
                  <th>Status</th>
                  <th className="hf-th-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <div className="hf-candidate-cell">
                        <button
                          type="button"
                          className="hf-table-link-btn"
                          onClick={() => setViewingJob(job)}
                        >
                          {job.title}
                        </button>
                        <span className="hf-candidate-email">{job.id}</span>
                      </div>
                    </td>
                    <td>{job.department}</td>
                    <td>{job.location}</td>
                    <td className="hf-nowrap-cell">{job.employmentType}</td>
                    <td className="hf-salary-cell">{job.salaryRange}</td>
                    <td className="hf-nowrap-cell">{job.openings}</td>
                    <td>
                      <span className="hf-count-pill">
                        <Users size={13} /> {job.applicantsCount}
                      </span>
                    </td>
                    <td className="hf-nowrap-cell">
                      <div>{job.postedDate}</div>
                      <span className="hf-candidate-email">
                        Closes: {job.closingDate || 'Open'}
                      </span>
                    </td>
                    <td>
                      <select
                        value={job.status}
                        onChange={(e) =>
                          updateJob(job.id, { status: e.target.value })
                        }
                        aria-label={`Change status for ${job.title}`}
                        className="hf-stage-select"
                      >
                        {JOB_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <div className="hf-row-actions">
                        <button
                          type="button"
                          className="hf-action-btn"
                          onClick={() => setViewingJob(job)}
                          title="View job details"
                          aria-label={`View ${job.title}`}
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          className="hf-action-btn"
                          onClick={() => {
                            setEditingJob(job);
                            setFormOpen(true);
                          }}
                          title="Edit job"
                          aria-label={`Edit ${job.title}`}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="hf-action-btn hf-action-danger"
                          onClick={() => handleOpenDelete(job)}
                          title="Delete job"
                          aria-label={`Delete ${job.title}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* View Job Details Modal */}
      {viewingJob && (
        <div
          className="hf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="view-job-title"
        >
          <div className="hf-modal hf-modal-lg">
            <div className="hf-modal-header">
              <div>
                <div className="hf-job-modal-top">
                  <h3 id="view-job-title">{viewingJob.title}</h3>
                  <StatusBadge status={viewingJob.status} />
                </div>
                <p className="hf-modal-subtitle">
                  {activeCompany?.name} · {viewingJob.id} · {viewingJob.department} ·{' '}
                  {viewingJob.openings}{' '}
                  {viewingJob.openings === 1 ? 'Opening' : 'Openings'}
                </p>
              </div>
              <button
                type="button"
                className="hf-icon-btn"
                onClick={() => setViewingJob(null)}
                aria-label="Close job details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="hf-modal-body hf-job-detail-body">
              <div className="hf-job-meta-grid">
                <div className="hf-job-meta-item">
                  <MapPin size={15} />
                  <span>{viewingJob.location}</span>
                </div>
                <div className="hf-job-meta-item">
                  <Briefcase size={15} />
                  <span>{viewingJob.employmentType}</span>
                </div>
                <div className="hf-job-meta-item">
                  <Clock size={15} />
                  <span>{viewingJob.experienceRequired}</span>
                </div>
                <div className="hf-job-meta-item">
                  <IndianRupee size={15} />
                  <span>{viewingJob.salaryRange}</span>
                </div>
                <div className="hf-job-meta-item">
                  <Calendar size={15} />
                  <span>Posted: {viewingJob.postedDate}</span>
                </div>
                <div className="hf-job-meta-item">
                  <Calendar size={15} />
                  <span>Closing: {viewingJob.closingDate || 'Open'}</span>
                </div>
              </div>

              {viewingJob.description && (
                <div className="hf-job-detail-section">
                  <h4>Job Description</h4>
                  <p>{viewingJob.description}</p>
                </div>
              )}

              {viewingJob.requiredSkills?.length > 0 && (
                <div className="hf-job-detail-section">
                  <h4>Required Skills</h4>
                  <div className="hf-skills-wrap">
                    {viewingJob.requiredSkills.map((skill) => (
                      <span key={skill} className="hf-skill-chip hf-skill-chip-lg">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="hf-job-detail-section">
                <h4>Linked Candidates ({viewingJobApplicants.length})</h4>
                {viewingJobApplicants.length === 0 ? (
                  <p className="hf-muted-text">
                    No candidates have applied to this position yet.
                  </p>
                ) : (
                  <ul className="hf-mini-applicant-list">
                    {viewingJobApplicants.map((cand) => (
                      <li key={cand.id} className="hf-mini-applicant-row">
                        <div>
                          <Link
                            to={`/app/candidates/${cand.id}`}
                            className="hf-candidate-name-link"
                            onClick={() => setViewingJob(null)}
                          >
                            {cand.name}
                          </Link>
                          <span className="hf-mini-exp">
                            {' '}
                            · {cand.location} · {cand.experienceYears} yrs exp
                          </span>
                        </div>
                        <StatusBadge status={cand.status} size="sm" />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="hf-modal-footer">
              <button
                type="button"
                className="hf-btn hf-btn-secondary"
                onClick={() => {
                  const jobToEdit = viewingJob;
                  setViewingJob(null);
                  setEditingJob(jobToEdit);
                  setFormOpen(true);
                }}
              >
                <Pencil size={15} /> Edit Job
              </button>
              <button
                type="button"
                className="hf-btn hf-btn-primary"
                onClick={() => setViewingJob(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <JobFormModal
        isOpen={formOpen}
        initialData={editingJob}
        onClose={() => {
          setFormOpen(false);
          setEditingJob(null);
        }}
        onSubmit={handleFormSubmit}
      />

      {/* Safe Job Deletion Modal */}
      {deletingJob && (
        <div
          className="hf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-job-title"
        >
          <div className="hf-modal hf-modal-sm">
            <div className="hf-modal-header">
              <div className="hf-confirm-heading">
                <span className="hf-confirm-icon hf-confirm-danger">
                  <AlertTriangle size={18} />
                </span>
                <h3 id="delete-job-title">Delete Job Opening</h3>
              </div>
              <button
                type="button"
                className="hf-icon-btn"
                onClick={() => setDeletingJob(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="hf-modal-body hf-delete-job-body">
              <p className="hf-confirm-text">
                Are you sure you want to delete{' '}
                <strong>{deletingJob.title}</strong> ({deletingJob.id})?
              </p>

              {linkedCandidatesForDelete.length > 0 && (
                <div className="hf-reassign-box">
                  <p className="hf-reassign-note">
                    <strong>{linkedCandidatesForDelete.length}</strong>{' '}
                    {linkedCandidatesForDelete.length === 1
                      ? 'candidate is'
                      : 'candidates are'}{' '}
                    linked to this job. Choose how to handle their job reference:
                  </p>
                  <div className="hf-field">
                    <label htmlFor="reassign-job-select">
                      Reassign Linked Candidates
                    </label>
                    <select
                      id="reassign-job-select"
                      value={reassignJobId}
                      onChange={(e) => setReassignJobId(e.target.value)}
                      className="hf-select hf-select-full"
                    >
                      <option value="">
                        Mark as Unassigned (detach job reference safely)
                      </option>
                      {alternativeJobs.map((alt) => (
                        <option key={alt.id} value={alt.id}>
                          Reassign to: {alt.title} ({alt.status})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div className="hf-modal-footer">
              <button
                type="button"
                className="hf-btn hf-btn-secondary"
                onClick={() => setDeletingJob(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="hf-btn hf-btn-danger"
                onClick={handleConfirmDelete}
              >
                Delete Job
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
