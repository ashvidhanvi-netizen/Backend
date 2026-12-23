import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, KanbanSquare, CalendarClock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PIPELINE_STAGES } from '../data/constants';
import SearchBar from '../components/SearchBar';
import CandidateCard from '../components/CandidateCard';
import CandidateFormModal from '../components/CandidateFormModal';

const STAGE_META = {
  Applied: { accent: '#7DD3FC', hint: 'New applications' },
  Screening: { accent: '#60A5FA', hint: 'Initial screening' },
  Shortlisted: { accent: '#38BDF8', hint: 'Ready for interview' },
  'Interview Scheduled': { accent: '#0EA5E9', hint: 'Session booked' },
  'Interview Attended': { accent: '#0284C7', hint: 'Attendance recorded' },
  Selected: { accent: '#E0F2FE', hint: 'Offer approved' },
  'Waiting List': { accent: '#3B82F6', hint: 'On hold / backup' },
  Rejected: { accent: '#1E3A8A', hint: 'Closed applications' },
};

export default function RecruitmentPipeline() {
  const { candidates, jobs, moveCandidateStage, addCandidate } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [positionFilter, setPositionFilter] = useState('All');
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const uniquePositions = useMemo(() => {
    const set = new Set([
      ...jobs.map((j) => j.title),
      ...candidates.map((c) => c.appliedPosition),
    ]);
    return Array.from(set).sort();
  }, [jobs, candidates]);

  const filteredCandidates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return candidates.filter((c) => {
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.appliedPosition.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q));
      const matchesPosition =
        positionFilter === 'All' || c.appliedPosition === positionFilter;
      return matchesSearch && matchesPosition;
    });
  }, [candidates, searchQuery, positionFilter]);

  const columns = useMemo(() => {
    return PIPELINE_STAGES.map((stage) => ({
      stage,
      items: filteredCandidates.filter((c) => c.status === stage),
    }));
  }, [filteredCandidates]);

  function handleDragStart(e, candidateId) {
    setDraggedId(candidateId);
    e.dataTransfer.setData('text/plain', candidateId);
    e.dataTransfer.effectAllowed = 'move';
  }

  function handleDragOver(e, stage) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverStage !== stage) {
      setDragOverStage(stage);
    }
  }

  function handleDrop(e, targetStage) {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggedId;
    if (id) {
      moveCandidateStage(id, targetStage);
    }
    setDraggedId(null);
    setDragOverStage(null);
  }

  function handleDragEnd() {
    setDraggedId(null);
    setDragOverStage(null);
  }

  return (
    <div className="hf-page-stack">
      <div className="hf-card hf-pipeline-toolbar">
        <div className="hf-pipeline-toolbar-left">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Filter pipeline by candidate, skill, or city..."
            ariaLabel="Filter pipeline"
            className="hf-toolbar-search"
          />

          <select
            value={positionFilter}
            onChange={(e) => setPositionFilter(e.target.value)}
            aria-label="Filter pipeline by position"
            className="hf-select"
          >
            <option value="All">All Positions</option>
            {uniquePositions.map((pos) => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
        </div>

        <div className="hf-pipeline-toolbar-right">
          <span className="hf-pipeline-tip">
            <KanbanSquare size={15} /> Moving to Interview Attended requires recorded
            attendance in{' '}
            <Link to="/app/interviews" className="hf-inline-link">
              <CalendarClock size={13} /> Interviews
            </Link>
          </span>
          <button
            type="button"
            className="hf-btn hf-btn-primary"
            onClick={() => setAddModalOpen(true)}
          >
            <Plus size={16} /> Add Candidate
          </button>
        </div>
      </div>

      <div className="hf-kanban-scroll">
        <section
          className="hf-kanban-board hf-kanban-board-8"
          aria-label="8-Stage Recruitment Kanban Pipeline"
          onDragEnd={handleDragEnd}
        >
        {columns.map(({ stage, items }) => {
          const meta = STAGE_META[stage] || { accent: '#38BDF8', hint: '' };
          const isDropActive = dragOverStage === stage;

          return (
            <div
              key={stage}
              className={`hf-kanban-col ${
                isDropActive ? 'hf-kanban-col-drop' : ''
              }`}
              onDragOver={(e) => handleDragOver(e, stage)}
              onDragLeave={(e) => {
                if (
                  !e.currentTarget.contains(e.relatedTarget) &&
                  dragOverStage === stage
                ) {
                  setDragOverStage(null);
                }
              }}
              onDrop={(e) => handleDrop(e, stage)}
            >
              <div
                className="hf-kanban-col-header"
                style={{ borderTopColor: meta.accent }}
              >
                <div className="hf-kanban-col-title-row">
                  <span className="hf-kanban-col-title">{stage}</span>
                  <span className="hf-kanban-count">{items.length}</span>
                </div>
                <p className="hf-kanban-col-hint">{meta.hint}</p>
              </div>

              <div className="hf-kanban-col-body">
                {items.length === 0 ? (
                  <div className="hf-kanban-empty">
                    Drop candidate here or use stage selector
                  </div>
                ) : (
                  items.map((cand) => (
                    <CandidateCard
                      key={cand.id}
                      candidate={cand}
                      onStatusChange={moveCandidateStage}
                      onDragStart={handleDragStart}
                      isDragging={draggedId === cand.id}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
        </section>
      </div>

      <CandidateFormModal
        isOpen={addModalOpen}
        initialData={null}
        jobs={jobs}
        onClose={() => setAddModalOpen(false)}
        onSubmit={(formData) => {
          addCandidate(formData);
          setAddModalOpen(false);
        }}
      />
    </div>
  );
}
