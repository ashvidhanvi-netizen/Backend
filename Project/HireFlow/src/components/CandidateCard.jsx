import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Briefcase, GripVertical, ArrowRight } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { PIPELINE_STAGES } from '../data/constants';

export default function CandidateCard({
  candidate,
  onStatusChange,
  onDragStart,
  isDragging = false,
}) {
  return (
    <article
      className={`hf-kanban-card ${isDragging ? 'hf-kanban-card-dragging' : ''}`}
      draggable
      onDragStart={(e) => onDragStart && onDragStart(e, candidate.id)}
    >
      <div className="hf-kanban-card-top">
        <div className="hf-kanban-card-title-wrap">
          <GripVertical size={14} className="hf-drag-handle" aria-hidden="true" />
          <Link to={`/app/candidates/${candidate.id}`} className="hf-kanban-card-name">
            {candidate.name}
          </Link>
        </div>
        <span className="hf-kanban-id">{candidate.id}</span>
      </div>

      <div className="hf-kanban-position">
        <Briefcase size={13} />
        <span>{candidate.appliedPosition}</span>
      </div>

      <div className="hf-kanban-meta">
        <span>
          {candidate.experienceYears}{' '}
          {candidate.experienceYears === 1 ? 'yr' : 'yrs'} exp
        </span>
        <span className="hf-dot-sep">·</span>
        <span className="hf-kanban-date">
          <Calendar size={12} />
          {candidate.applicationDate}
        </span>
      </div>

      <div className="hf-kanban-skills">
        {candidate.skills.slice(0, 3).map((skill) => (
          <span key={skill} className="hf-skill-chip">
            {skill}
          </span>
        ))}
        {candidate.skills.length > 3 && (
          <span className="hf-skill-more">+{candidate.skills.length - 3}</span>
        )}
      </div>

      <div className="hf-kanban-card-footer">
        <StatusBadge status={candidate.status} size="sm" />

        <div className="hf-stage-move-wrap">
          <label htmlFor={`stage-${candidate.id}`} className="sr-only">
            Move {candidate.name} to stage
          </label>
          <select
            id={`stage-${candidate.id}`}
            value={candidate.status}
            onChange={(e) => onStatusChange(candidate.id, e.target.value)}
            className="hf-stage-select"
            aria-label={`Change stage for ${candidate.name}`}
          >
            {PIPELINE_STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
          <Link
            to={`/app/candidates/${candidate.id}`}
            className="hf-kanban-open-link"
            title="Open candidate profile"
            aria-label={`Open ${candidate.name} profile`}
          >
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
