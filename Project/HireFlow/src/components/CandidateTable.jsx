import React from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  Pencil,
  Trash2,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  GitCompare,
} from 'lucide-react';
import StatusBadge from './StatusBadge';

function getInitials(name) {
  return String(name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export default function CandidateTable({
  candidates,
  companyName,
  sortField,
  sortOrder,
  onSort,
  onEdit,
  onDelete,
  onCompare,
  compact = false,
}) {
  function renderSortIcon(field) {
    if (sortField !== field) {
      return <ArrowUpDown size={13} className="hf-sort-idle" />;
    }
    return sortOrder === 'asc' ? (
      <ArrowUp size={13} className="hf-sort-active" />
    ) : (
      <ArrowDown size={13} className="hf-sort-active" />
    );
  }

  return (
    <div className="hf-table-wrap">
      <table className={`hf-table ${compact ? 'hf-table-compact' : ''}`}>
        <thead>
          <tr>
            <th>
              <button type="button" className="hf-th-sort" onClick={() => onSort('id')}>
                ID {renderSortIcon('id')}
              </button>
            </th>
            <th>
              <button type="button" className="hf-th-sort" onClick={() => onSort('name')}>
                Candidate {renderSortIcon('name')}
              </button>
            </th>
            <th>Location</th>
            <th>Applied Job</th>
            <th>Company</th>
            <th>Skills</th>
            <th>
              <button
                type="button"
                className="hf-th-sort"
                onClick={() => onSort('experienceYears')}
              >
                Exp {renderSortIcon('experienceYears')}
              </button>
            </th>
            <th>
              <button
                type="button"
                className="hf-th-sort"
                onClick={() => onSort('applicationDate')}
              >
                Applied {renderSortIcon('applicationDate')}
              </button>
            </th>
            <th>
              <button type="button" className="hf-th-sort" onClick={() => onSort('status')}>
                Status {renderSortIcon('status')}
              </button>
            </th>
            <th className="hf-th-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((candidate) => (
            <tr key={candidate.id}>
              <td className="hf-mono-cell">{candidate.id}</td>
              <td>
                <div className="hf-candidate-row-profile">
                  <span className="hf-mini-avatar" aria-hidden="true">
                    {getInitials(candidate.name)}
                  </span>
                  <div className="hf-candidate-cell">
                    <Link
                      to={`/app/candidates/${candidate.id}`}
                      className="hf-candidate-name-link"
                    >
                      {candidate.name}
                    </Link>
                    <span className="hf-candidate-email">
                      {candidate.email} · {candidate.phone}
                    </span>
                  </div>
                </div>
              </td>
              <td className="hf-nowrap-cell">{candidate.location}</td>
              <td>
                <span className="hf-position-text">{candidate.appliedPosition}</span>
              </td>
              <td className="hf-nowrap-cell">
                <span className="hf-company-tag">{companyName || candidate.companyId}</span>
              </td>
              <td>
                <div className="hf-skills-row">
                  {candidate.skills.slice(0, 3).map((skill) => (
                    <span key={skill} className="hf-skill-chip">
                      {skill}
                    </span>
                  ))}
                  {candidate.skills.length > 3 && (
                    <span className="hf-skill-more">
                      +{candidate.skills.length - 3}
                    </span>
                  )}
                </div>
              </td>
              <td className="hf-nowrap-cell">
                {candidate.experienceYears}{' '}
                {candidate.experienceYears === 1 ? 'yr' : 'yrs'}
              </td>
              <td className="hf-date-cell">{candidate.applicationDate}</td>
              <td>
                <StatusBadge status={candidate.status} />
              </td>
              <td>
                <div className="hf-row-actions">
                  <Link
                    to={`/app/candidates/${candidate.id}`}
                    className="hf-action-btn"
                    title="View details"
                    aria-label={`View ${candidate.name}`}
                  >
                    <Eye size={15} />
                  </Link>
                  {onCompare && (
                    <button
                      type="button"
                      className="hf-action-btn"
                      onClick={() => onCompare(candidate)}
                      title="Compare candidate"
                      aria-label={`Compare ${candidate.name}`}
                    >
                      <GitCompare size={15} />
                    </button>
                  )}
                  <button
                    type="button"
                    className="hf-action-btn"
                    onClick={() => onEdit(candidate)}
                    title="Edit candidate"
                    aria-label={`Edit ${candidate.name}`}
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    className="hf-action-btn hf-action-danger"
                    onClick={() => onDelete(candidate)}
                    title="Delete candidate"
                    aria-label={`Delete ${candidate.name}`}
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
  );
}
