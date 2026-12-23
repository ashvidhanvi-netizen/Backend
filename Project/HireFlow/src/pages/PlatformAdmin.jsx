import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Users,
  Briefcase,
  CalendarClock,
  ArrowRight,
  Power,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';

export default function PlatformAdmin() {
  const navigate = useNavigate();
  const {
    companies,
    users,
    allJobs,
    allCandidates,
    allInterviews,
    activeCompanyId,
    switchActiveCompany,
    toggleCompanyStatus,
  } = useApp();

  return (
    <div className="hf-page-stack">
      <section className="hf-stats-grid" aria-label="Platform-wide statistics">
        <StatCard
          title="Registered Companies"
          value={companies.length}
          subtitle={`${companies.filter((c) => c.status === 'Active').length} active tenants`}
          icon={Building2}
          tone="cyan"
        />
        <StatCard
          title="Platform Job Openings"
          value={allJobs.length}
          subtitle={`${allJobs.filter((j) => j.status === 'Open').length} open across tenants`}
          icon={Briefcase}
          tone="ocean"
        />
        <StatCard
          title="Platform Candidates"
          value={allCandidates.length}
          subtitle="Isolated per company ID"
          icon={Users}
          tone="ice"
        />
        <StatCard
          title="Scheduled & Logged Interviews"
          value={allInterviews.length}
          subtitle="Across all workspaces"
          icon={CalendarClock}
          tone="steel"
        />
      </section>

      <section className="hf-card">
        <div className="hf-card-header">
          <div>
            <h2 className="hf-card-title">Registered Demo Companies</h2>
            <p className="hf-card-subtitle">
              Platform Admin view: inspect tenant workspaces or activate/suspend
              demonstration accounts.
            </p>
          </div>
        </div>

        <div className="hf-table-wrap">
          <table className="hf-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Industry & Location</th>
                <th>HR Admin</th>
                <th>Users</th>
                <th>Jobs</th>
                <th>Candidates</th>
                <th>Status</th>
                <th className="hf-th-actions">Workspace Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((comp) => {
                const userCount = users.filter(
                  (u) => u.companyId === comp.id
                ).length;
                const jobCount = allJobs.filter(
                  (j) => j.companyId === comp.id
                ).length;
                const candCount = allCandidates.filter(
                  (c) => c.companyId === comp.id
                ).length;
                const isCurrent = comp.id === activeCompanyId;

                return (
                  <tr key={comp.id}>
                    <td>
                      <div className="hf-candidate-cell">
                        <span className="hf-font-medium">
                          {comp.name}{' '}
                          {isCurrent && (
                            <span className="hf-mono-pill">Active</span>
                          )}
                        </span>
                        <span className="hf-candidate-email">{comp.id}</span>
                      </div>
                    </td>
                    <td>
                      <div className="hf-candidate-cell">
                        <span>{comp.industry}</span>
                        <span className="hf-candidate-email">{comp.location}</span>
                      </div>
                    </td>
                    <td>
                      <div className="hf-candidate-cell">
                        <span>{comp.adminName}</span>
                        <span className="hf-candidate-email">{comp.adminEmail}</span>
                      </div>
                    </td>
                    <td>{userCount}</td>
                    <td>{jobCount}</td>
                    <td>{candCount}</td>
                    <td>
                      <StatusBadge status={comp.status} />
                    </td>
                    <td>
                      <div className="hf-row-actions">
                        <button
                          type="button"
                          className="hf-btn hf-btn-secondary hf-btn-sm"
                          onClick={() => {
                            switchActiveCompany(comp.id);
                            navigate('/app/dashboard');
                          }}
                        >
                          Inspect <ArrowRight size={13} />
                        </button>
                        <button
                          type="button"
                          className="hf-action-btn"
                          onClick={() => toggleCompanyStatus(comp.id)}
                          title={
                            comp.status === 'Active'
                              ? 'Suspend company'
                              : 'Activate company'
                          }
                          aria-label={`Toggle ${comp.name} status`}
                        >
                          <Power size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
