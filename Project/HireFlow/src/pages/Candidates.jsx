import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, GitCompare, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PIPELINE_STAGES } from '../data/constants';
import SearchBar from '../components/SearchBar';
import CandidateTable from '../components/CandidateTable';
import CandidateFormModal from '../components/CandidateFormModal';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';

export default function Candidates() {
  const navigate = useNavigate();
  const {
    activeCompany,
    candidates,
    jobs,
    preferences,
    addCandidate,
    updateCandidate,
    deleteCandidate,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [positionFilter, setPositionFilter] = useState('All');
  const [experienceFilter, setExperienceFilter] = useState('All');
  const [sortField, setSortField] = useState('applicationDate');
  const [sortOrder, setSortOrder] = useState('desc');

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState(null);
  const [deletingCandidate, setDeletingCandidate] = useState(null);

  const uniquePositions = useMemo(() => {
    const set = new Set([
      ...jobs.map((j) => j.title),
      ...candidates.map((c) => c.appliedPosition),
    ]);
    return Array.from(set).sort();
  }, [jobs, candidates]);

  const filteredCandidates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = candidates.filter((c) => {
      const matchesNameOrSkill =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q));

      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      const matchesPosition =
        positionFilter === 'All' || c.appliedPosition === positionFilter;

      let matchesExp = true;
      const exp = Number(c.experienceYears) || 0;
      if (experienceFilter === '0-2') matchesExp = exp <= 2;
      else if (experienceFilter === '3-5') matchesExp = exp >= 3 && exp <= 5;
      else if (experienceFilter === '6+') matchesExp = exp >= 6;

      return matchesNameOrSkill && matchesStatus && matchesPosition && matchesExp;
    });

    return filtered.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      if (sortField === 'experienceYears') {
        valA = Number(valA) || 0;
        valB = Number(valB) || 0;
      } else {
        valA = String(valA || '').toLowerCase();
        valB = String(valB || '').toLowerCase();
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [
    candidates,
    searchQuery,
    statusFilter,
    positionFilter,
    experienceFilter,
    sortField,
    sortOrder,
  ]);

  function handleSort(field) {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  }

  function handleOpenCreate() {
    setEditingCandidate(null);
    setFormModalOpen(true);
  }

  function handleOpenEdit(candidate) {
    setEditingCandidate(candidate);
    setFormModalOpen(true);
  }

  function handleFormSubmit(formData) {
    if (editingCandidate) {
      updateCandidate(editingCandidate.id, formData);
    } else {
      addCandidate(formData);
    }
    setFormModalOpen(false);
    setEditingCandidate(null);
  }

  function handleConfirmDelete() {
    if (deletingCandidate) {
      deleteCandidate(deletingCandidate.id);
      setDeletingCandidate(null);
    }
  }

  function handleClearFilters() {
    setSearchQuery('');
    setStatusFilter('All');
    setPositionFilter('All');
    setExperienceFilter('All');
  }

  return (
    <div className="hf-page-stack">
      <div className="hf-page-actions-bar">
        <div className="hf-summary-pills">
          <span className="hf-summary-pill">
            Showing <strong>{filteredCandidates.length}</strong> of{' '}
            <strong>{candidates.length}</strong> candidates in{' '}
            <strong>{activeCompany?.name}</strong>
          </span>
        </div>

        <div className="hf-btn-group">
          <button
            type="button"
            className="hf-btn hf-btn-secondary"
            onClick={() => navigate('/app/compare')}
          >
            <GitCompare size={16} /> Compare Candidates
          </button>
          <button
            type="button"
            className="hf-btn hf-btn-primary"
            onClick={handleOpenCreate}
          >
            <Plus size={16} /> Add Candidate
          </button>
        </div>
      </div>

      <div className="hf-summary-pills">
        {PIPELINE_STAGES.map((st) => {
          const count = candidates.filter((c) => c.status === st).length;
          return (
            <button
              key={st}
              type="button"
              className={`hf-filter-chip ${
                statusFilter === st ? 'hf-filter-chip-active' : ''
              }`}
              onClick={() => setStatusFilter((prev) => (prev === st ? 'All' : st))}
            >
              {st} ({count})
            </button>
          );
        })}
      </div>

      <div className="hf-card">
        <div className="hf-toolbar">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by candidate name, ID, city, or skill..."
            ariaLabel="Search candidates"
            className="hf-toolbar-search"
          />

          <div className="hf-toolbar-filters">
            <div className="hf-select-wrap">
              <Filter size={14} className="hf-select-icon" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by application status"
                className="hf-select"
              >
                <option value="All">All Statuses</option>
                {PIPELINE_STAGES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={positionFilter}
              onChange={(e) => setPositionFilter(e.target.value)}
              aria-label="Filter by job position"
              className="hf-select"
            >
              <option value="All">All Jobs</option>
              {uniquePositions.map((pos) => (
                <option key={pos} value={pos}>
                  {pos}
                </option>
              ))}
            </select>

            <select
              value={experienceFilter}
              onChange={(e) => setExperienceFilter(e.target.value)}
              aria-label="Filter by experience"
              className="hf-select"
            >
              <option value="All">All Experience</option>
              <option value="0-2">0–2 years</option>
              <option value="3-5">3–5 years</option>
              <option value="6+">6+ years</option>
            </select>

            {(searchQuery ||
              statusFilter !== 'All' ||
              positionFilter !== 'All' ||
              experienceFilter !== 'All') && (
              <button
                type="button"
                className="hf-btn hf-btn-ghost"
                onClick={handleClearFilters}
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {filteredCandidates.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No matching candidates"
            description="No candidates match your search or filter settings in this company workspace."
            actionLabel="Reset Filters"
            onAction={handleClearFilters}
          />
        ) : (
          <CandidateTable
            candidates={filteredCandidates}
            companyName={activeCompany?.name}
            sortField={sortField}
            sortOrder={sortOrder}
            onSort={handleSort}
            onEdit={handleOpenEdit}
            onDelete={(cand) => setDeletingCandidate(cand)}
            onCompare={(cand) => navigate(`/app/compare?first=${cand.id}`)}
            compact={preferences.compactTables}
          />
        )}
      </div>

      <CandidateFormModal
        isOpen={formModalOpen}
        initialData={editingCandidate}
        jobs={jobs}
        onClose={() => {
          setFormModalOpen(false);
          setEditingCandidate(null);
        }}
        onSubmit={handleFormSubmit}
      />

      <ConfirmModal
        isOpen={Boolean(deletingCandidate)}
        title="Delete Candidate"
        message={
          deletingCandidate
            ? `Delete ${deletingCandidate.name} (${deletingCandidate.id}) from ${activeCompany?.name}? Any linked interview records for this candidate will also be removed.`
            : ''
        }
        confirmText="Delete Candidate"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingCandidate(null)}
      />
    </div>
  );
}
