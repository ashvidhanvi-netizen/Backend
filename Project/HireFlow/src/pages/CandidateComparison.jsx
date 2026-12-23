import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  Check,
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  ExternalLink,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';

export default function CandidateComparison() {
  const { candidates, jobs, activeCompany } = useApp();
  const [searchParams] = useSearchParams();

  const firstParam = searchParams.get('first');

  const [firstId, setFirstId] = useState(
    () => firstParam || candidates[0]?.id || ''
  );
  const [secondId, setSecondId] = useState(() => {
    const second = candidates.find((c) => c.id !== (firstParam || candidates[0]?.id));
    return second?.id || candidates[0]?.id || '';
  });

  useEffect(() => {
    if (firstParam && candidates.some((c) => c.id === firstParam)) {
      setFirstId(firstParam);
    } else if (!candidates.some((c) => c.id === firstId)) {
      setFirstId(candidates[0]?.id || '');
    }
    if (!candidates.some((c) => c.id === secondId)) {
      const alt = candidates.find((c) => c.id !== firstId) || candidates[0];
      setSecondId(alt?.id || '');
    }
  }, [firstParam, candidates, firstId, secondId]);

  const firstCand = useMemo(
    () => candidates.find((c) => c.id === firstId) || null,
    [candidates, firstId]
  );
  const secondCand = useMemo(
    () => candidates.find((c) => c.id === secondId) || null,
    [candidates, secondId]
  );

  const comparisonSummary = useMemo(() => {
    if (!firstCand || !secondCand) return null;

    const skillsA = new Set(firstCand.skills.map((s) => s.toLowerCase()));
    const skillsB = new Set(secondCand.skills.map((s) => s.toLowerCase()));

    const sharedSkills = firstCand.skills.filter((s) =>
      skillsB.has(s.toLowerCase())
    );
    const uniqueA = firstCand.skills.filter((s) => !skillsB.has(s.toLowerCase()));
    const uniqueB = secondCand.skills.filter((s) => !skillsA.has(s.toLowerCase()));

    const jobA = jobs.find(
      (j) =>
        (firstCand.jobId && j.id === firstCand.jobId) ||
        j.title === firstCand.appliedPosition
    );
    const jobB = jobs.find(
      (j) =>
        (secondCand.jobId && j.id === secondCand.jobId) ||
        j.title === secondCand.appliedPosition
    );

    const reqMatchA = jobA?.requiredSkills?.length
      ? jobA.requiredSkills.filter((req) => skillsA.has(req.toLowerCase())).length
      : 0;
    const reqMatchB = jobB?.requiredSkills?.length
      ? jobB.requiredSkills.filter((req) => skillsB.has(req.toLowerCase())).length
      : 0;

    return {
      sharedSkills,
      uniqueA,
      uniqueB,
      skillsBSet: skillsB,
      skillsASet: skillsA,
      reqMatchA,
      reqTotalA: jobA?.requiredSkills?.length || 0,
      reqMatchB,
      reqTotalB: jobB?.requiredSkills?.length || 0,
    };
  }, [firstCand, secondCand, jobs]);

  function handleSwap() {
    setFirstId(secondId);
    setSecondId(firstId);
  }

  if (candidates.length < 2) {
    return (
      <div className="hf-card">
        <EmptyState
          title="Need at least two candidates"
          description={`Add at least two candidates inside ${activeCompany?.name} to compare profiles side-by-side.`}
        />
      </div>
    );
  }

  return (
    <div className="hf-page-stack">
      <section className="hf-card hf-compare-selector-card">
        <div className="hf-compare-selectors">
          <div className="hf-field">
            <label htmlFor="compare-first">Candidate A ({activeCompany?.name})</label>
            <select
              id="compare-first"
              value={firstId}
              onChange={(e) => setFirstId(e.target.value)}
              className="hf-select hf-select-full"
            >
              {candidates.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} — {c.appliedPosition} ({c.id})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="hf-btn hf-btn-secondary hf-swap-btn"
            onClick={handleSwap}
            title="Swap candidates"
            aria-label="Swap Candidate A and Candidate B"
          >
            <ArrowLeftRight size={16} /> Swap
          </button>

          <div className="hf-field">
            <label htmlFor="compare-second">Candidate B ({activeCompany?.name})</label>
            <select
              id="compare-second"
              value={secondId}
              onChange={(e) => setSecondId(e.target.value)}
              className="hf-select hf-select-full"
            >
              {candidates.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} — {c.appliedPosition} ({c.id})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="hf-compare-disclaimer">
          <Info size={15} />
          <span>
            Side-by-side factual profile comparison within {activeCompany?.name}.
            Attributes are presented neutrally without automated ranking.
          </span>
        </div>
      </section>

      {firstCand && secondCand && comparisonSummary && (
        <>
          {firstCand.id === secondCand.id && (
            <div className="hf-inline-banner">
              You selected the same candidate twice. Choose two distinct candidates
              for a meaningful comparison.
            </div>
          )}

          <section className="hf-compare-grid">
            {[
              {
                cand: firstCand,
                reqMatch: comparisonSummary.reqMatchA,
                reqTotal: comparisonSummary.reqTotalA,
                otherSkillsSet: comparisonSummary.skillsBSet,
                slot: 'Candidate A',
              },
              {
                cand: secondCand,
                reqMatch: comparisonSummary.reqMatchB,
                reqTotal: comparisonSummary.reqTotalB,
                otherSkillsSet: comparisonSummary.skillsASet,
                slot: 'Candidate B',
              },
            ].map(({ cand, reqMatch, reqTotal, otherSkillsSet, slot }) => (
              <article key={slot} className="hf-card hf-compare-col">
                <div className="hf-compare-col-head">
                  <span className="hf-slot-label">{slot}</span>
                  <Link
                    to={`/app/candidates/${cand.id}`}
                    className="hf-inline-link"
                  >
                    View Profile <ExternalLink size={13} />
                  </Link>
                </div>

                <div className="hf-compare-identity">
                  <div className="hf-profile-avatar hf-avatar-md">
                    {cand.name
                      .split(' ')
                      .slice(0, 2)
                      .map((p) => p[0])
                      .join('')
                      .toUpperCase()}
                  </div>
                  <div>
                    <h3 className="hf-compare-name">{cand.name}</h3>
                    <p className="hf-compare-id">
                      {cand.id} · {cand.location}
                    </p>
                  </div>
                </div>

                <div className="hf-compare-rows">
                  <div className="hf-compare-row">
                    <span className="hf-compare-label">
                      <Briefcase size={14} /> Applied Job
                    </span>
                    <span className="hf-compare-val">{cand.appliedPosition}</span>
                  </div>

                  <div className="hf-compare-row">
                    <span className="hf-compare-label">Application Status</span>
                    <StatusBadge status={cand.status} />
                  </div>

                  <div className="hf-compare-row">
                    <span className="hf-compare-label">Experience</span>
                    <span className="hf-compare-val">
                      {cand.experienceYears}{' '}
                      {cand.experienceYears === 1 ? 'year' : 'years'}
                    </span>
                  </div>

                  <div className="hf-compare-row">
                    <span className="hf-compare-label">
                      <GraduationCap size={14} /> Education
                    </span>
                    <span className="hf-compare-val">{cand.education}</span>
                  </div>

                  <div className="hf-compare-row">
                    <span className="hf-compare-label">
                      <MapPin size={14} /> Location
                    </span>
                    <span className="hf-compare-val">{cand.location}</span>
                  </div>

                  <div className="hf-compare-row">
                    <span className="hf-compare-label">
                      <Calendar size={14} /> Application Date
                    </span>
                    <span className="hf-compare-val">{cand.applicationDate}</span>
                  </div>

                  <div className="hf-compare-row">
                    <span className="hf-compare-label">Role Skills Match</span>
                    <span className="hf-compare-val">
                      {reqTotal > 0
                        ? `${reqMatch} of ${reqTotal} listed job skills`
                        : `${cand.skills.length} skills listed`}
                    </span>
                  </div>
                </div>

                <div className="hf-compare-skills-block">
                  <div className="hf-compare-label">
                    Skills ({cand.skills.length})
                  </div>
                  <div className="hf-skills-wrap">
                    {cand.skills.map((skill) => {
                      const isShared = otherSkillsSet.has(skill.toLowerCase());
                      return (
                        <span
                          key={skill}
                          className={`hf-skill-chip hf-skill-chip-lg ${
                            isShared ? 'hf-skill-shared' : ''
                          }`}
                        >
                          {isShared && <Check size={12} />} {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section className="hf-card">
            <h3 className="hf-section-heading">Structured Comparison Matrix</h3>
            <div className="hf-table-wrap">
              <table className="hf-table hf-table-compact">
                <thead>
                  <tr>
                    <th>Attribute</th>
                    <th>{firstCand.name} (A)</th>
                    <th>{secondCand.name} (B)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="hf-font-medium">Applied Job</td>
                    <td>{firstCand.appliedPosition}</td>
                    <td>{secondCand.appliedPosition}</td>
                  </tr>
                  <tr>
                    <td className="hf-font-medium">Application Status</td>
                    <td>
                      <StatusBadge status={firstCand.status} size="sm" />
                    </td>
                    <td>
                      <StatusBadge status={secondCand.status} size="sm" />
                    </td>
                  </tr>
                  <tr>
                    <td className="hf-font-medium">Experience</td>
                    <td>{firstCand.experienceYears} years</td>
                    <td>{secondCand.experienceYears} years</td>
                  </tr>
                  <tr>
                    <td className="hf-font-medium">Education</td>
                    <td>{firstCand.education}</td>
                    <td>{secondCand.education}</td>
                  </tr>
                  <tr>
                    <td className="hf-font-medium">Location</td>
                    <td>{firstCand.location}</td>
                    <td>{secondCand.location}</td>
                  </tr>
                  <tr>
                    <td className="hf-font-medium">Shared Skills</td>
                    <td colSpan={2}>
                      {comparisonSummary.sharedSkills.length > 0
                        ? comparisonSummary.sharedSkills.join(', ')
                        : 'No overlapping skills listed'}
                    </td>
                  </tr>
                  <tr>
                    <td className="hf-font-medium">Distinct Skills</td>
                    <td>
                      {comparisonSummary.uniqueA.length > 0
                        ? comparisonSummary.uniqueA.join(', ')
                        : 'None'}
                    </td>
                    <td>
                      {comparisonSummary.uniqueB.length > 0
                        ? comparisonSummary.uniqueB.join(', ')
                        : 'None'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
