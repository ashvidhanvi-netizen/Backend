import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  CalendarClock,
  CheckCircle2,
  XCircle,
  Clock,
  Pencil,
  Trash2,
  UserCheck,
  Video,
  MapPin,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INTERVIEW_ROUNDS, INTERVIEW_STATUSES } from '../data/constants';
import StatCard from '../components/StatCard';
import SearchBar from '../components/SearchBar';
import StatusBadge from '../components/StatusBadge';
import InterviewFormModal from '../components/InterviewFormModal';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';

export default function Interviews() {
  const {
    interviews,
    candidates,
    employees,
    scheduleInterview,
    updateInterview,
    deleteInterview,
  } = useApp();

  const [tab, setTab] = useState('all'); // 'all' | 'upcoming' | 'completed'
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [roundFilter, setRoundFilter] = useState('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingInterview, setEditingInterview] = useState(null);
  const [deletingInterview, setDeletingInterview] = useState(null);

  const stats = useMemo(() => {
    const scheduled = interviews.filter(
      (i) => i.status === 'Scheduled' || i.status === 'Rescheduled'
    ).length;
    const attended = interviews.filter(
      (i) => i.status === 'Attended' || i.status === 'Completed'
    ).length;
    const notAttended = interviews.filter(
      (i) => i.status === 'Not Attended'
    ).length;
    const total = interviews.length;
    const rate =
      attended + notAttended > 0
        ? Math.round((attended / (attended + notAttended)) * 100)
        : attended > 0
        ? 100
        : 0;
    return { total, scheduled, attended, notAttended, rate };
  }, [interviews]);

  const filteredInterviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return interviews
      .filter((item) => {
        if (tab === 'upcoming') {
          if (!['Scheduled', 'Rescheduled'].includes(item.status)) return false;
        } else if (tab === 'completed') {
          if (
            !['Attended', 'Completed', 'Not Attended', 'Cancelled'].includes(
              item.status
            )
          ) {
            return false;
          }
        }

        const matchesSearch =
          !q ||
          item.candidateName.toLowerCase().includes(q) ||
          item.jobTitle.toLowerCase().includes(q) ||
          item.interviewerName.toLowerCase().includes(q);
        const matchesStatus =
          statusFilter === 'All' || item.status === statusFilter;
        const matchesRound = roundFilter === 'All' || item.round === roundFilter;

        return matchesSearch && matchesStatus && matchesRound;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [interviews, tab, searchQuery, statusFilter, roundFilter]);

  function handleSubmit(formData) {
    if (editingInterview) {
      updateInterview(editingInterview.id, formData);
    } else {
      scheduleInterview(formData);
    }
    setModalOpen(false);
    setEditingInterview(null);
  }

  return (
    <div className="hf-page-stack">
      <div className="hf-page-actions-bar">
        <div className="hf-summary-pills">
          {[
            { id: 'all', label: `All (${interviews.length})` },
            { id: 'upcoming', label: `Upcoming (${stats.scheduled})` },
            {
              id: 'completed',
              label: `Past & Recorded (${interviews.length - stats.scheduled})`,
            },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`hf-filter-chip ${
                tab === t.id ? 'hf-filter-chip-active' : ''
              }`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="hf-btn hf-btn-primary"
          disabled={candidates.length === 0}
          onClick={() => {
            setEditingInterview(null);
            setModalOpen(true);
          }}
        >
          <Plus size={16} /> Schedule Interview
        </button>
      </div>

      <section className="hf-stats-grid" aria-label="Interview statistics">
        <StatCard
          title="Total Interviews"
          value={stats.total}
          subtitle="Company interview records"
          icon={CalendarClock}
          tone="cyan"
        />
        <StatCard
          title="Upcoming Scheduled"
          value={stats.scheduled}
          subtitle="Scheduled or Rescheduled"
          icon={Clock}
          tone="ice"
        />
        <StatCard
          title="Interviews Attended"
          value={stats.attended}
          subtitle={`${stats.rate}% attendance rate`}
          icon={UserCheck}
          tone="ocean"
        />
        <StatCard
          title="Not Attended"
          value={stats.notAttended}
          subtitle="No-shows tracked separately"
          icon={XCircle}
          tone="steel"
        />
      </section>

      <div className="hf-card">
        <div className="hf-toolbar">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by candidate, role, or interviewer..."
            ariaLabel="Search interviews"
            className="hf-toolbar-search"
          />

          <div className="hf-toolbar-filters">
            <select
              value={roundFilter}
              onChange={(e) => setRoundFilter(e.target.value)}
              aria-label="Filter by interview round"
              className="hf-select"
            >
              <option value="All">All Rounds</option>
              {INTERVIEW_ROUNDS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by interview status"
              className="hf-select"
            >
              <option value="All">All Statuses</option>
              {INTERVIEW_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredInterviews.length === 0 ? (
          <EmptyState
            icon={CalendarClock}
            title="No interview records found"
            description="Schedule an interview or adjust your active filters."
            actionLabel={candidates.length > 0 ? 'Schedule Interview' : undefined}
            onAction={
              candidates.length > 0
                ? () => {
                    setEditingInterview(null);
                    setModalOpen(true);
                  }
                : undefined
            }
          />
        ) : (
          <div className="hf-table-wrap">
            <table className="hf-table">
              <thead>
                <tr>
                  <th>Candidate & Role</th>
                  <th>Round & Mode</th>
                  <th>Date & Time</th>
                  <th>Interviewer</th>
                  <th>Status</th>
                  <th>Quick Attendance</th>
                  <th className="hf-th-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInterviews.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="hf-candidate-cell">
                        <Link
                          to={`/app/candidates/${item.candidateId}`}
                          className="hf-candidate-name-link"
                        >
                          {item.candidateName}
                        </Link>
                        <span className="hf-candidate-email">{item.jobTitle}</span>
                      </div>
                    </td>
                    <td>
                      <div className="hf-candidate-cell">
                        <span className="hf-font-medium">{item.round}</span>
                        <span className="hf-candidate-email hf-inline-meta">
                          {item.mode === 'Video Call' ? (
                            <Video size={11} />
                          ) : (
                            <MapPin size={11} />
                          )}{' '}
                          {item.mode}
                        </span>
                      </div>
                    </td>
                    <td className="hf-nowrap-cell">
                      <div>{item.date}</div>
                      <span className="hf-candidate-email">{item.time}</span>
                    </td>
                    <td>{item.interviewerName}</td>
                    <td>
                      <StatusBadge status={item.status} />
                    </td>
                    <td>
                      <div className="hf-attendance-btns">
                        <button
                          type="button"
                          className="hf-mini-stage-btn"
                          disabled={item.status === 'Attended'}
                          onClick={() =>
                            updateInterview(item.id, { status: 'Attended' })
                          }
                          title="Record Attendance: Attended"
                        >
                          <CheckCircle2 size={12} /> Attended
                        </button>
                        <button
                          type="button"
                          className="hf-mini-stage-btn"
                          disabled={item.status === 'Not Attended'}
                          onClick={() =>
                            updateInterview(item.id, { status: 'Not Attended' })
                          }
                          title="Record Attendance: Not Attended"
                        >
                          No-show
                        </button>
                      </div>
                    </td>
                    <td>
                      <div className="hf-row-actions">
                        <button
                          type="button"
                          className="hf-action-btn"
                          onClick={() => {
                            setEditingInterview(item);
                            setModalOpen(true);
                          }}
                          title="Edit / Add Feedback"
                          aria-label={`Edit interview for ${item.candidateName}`}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="hf-action-btn hf-action-danger"
                          onClick={() => setDeletingInterview(item)}
                          title="Delete interview"
                          aria-label={`Delete interview ${item.id}`}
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

      <InterviewFormModal
        isOpen={modalOpen}
        initialData={editingInterview}
        candidates={candidates}
        employees={employees}
        onClose={() => {
          setModalOpen(false);
          setEditingInterview(null);
        }}
        onSubmit={handleSubmit}
      />

      <ConfirmModal
        isOpen={Boolean(deletingInterview)}
        title="Delete Interview Record"
        message={
          deletingInterview
            ? `Remove the ${deletingInterview.round} record for ${deletingInterview.candidateName}?`
            : ''
        }
        confirmText="Delete Interview"
        onConfirm={() => {
          if (deletingInterview) {
            deleteInterview(deletingInterview.id);
            setDeletingInterview(null);
          }
        }}
        onCancel={() => setDeletingInterview(null)}
      />
    </div>
  );
}
