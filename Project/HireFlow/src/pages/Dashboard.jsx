import React, { useMemo, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Users,
  Briefcase,
  UserCheck,
  CalendarClock,
  CheckCircle2,
  Award,
  Hourglass,
  XCircle,
  ArrowRight,
  Clock,
  Plus,
  UserPlus,
  ArrowRightLeft,
  FileText,
  Trash2,
  Building2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import DashboardSkeleton from '../components/SkeletonLoader';
import {
  ApplicationTrendsChart,
  StatusDistributionChart,
  RecruitmentFunnelChart,
  InterviewAttendanceChart,
  JobPerformanceChart,
} from '../components/Charts';
import {
  buildMonthlyTrends,
  buildStatusDistribution,
  buildRecruitmentFunnel,
  buildInterviewAttendanceChart,
  buildJobPerformance,
} from '../utils/analytics';
import oceanWaves from '../assets/ocean-waves.jpg';

function getInitials(name) {
  return String(name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

function getActivityIcon(type) {
  switch (type) {
    case 'candidate':
      return UserPlus;
    case 'status':
      return ArrowRightLeft;
    case 'interview':
      return CalendarClock;
    case 'job':
      return Briefcase;
    case 'delete':
      return Trash2;
    default:
      return FileText;
  }
}

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    currentUser,
    activeCompany,
    candidates,
    jobs,
    interviews,
    activities,
    dashboardStats,
  } = useApp();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 140);
    return () => clearTimeout(timer);
  }, [activeCompany?.id]);

  const monthlyTrends = useMemo(() => buildMonthlyTrends(candidates), [candidates]);
  const statusDistribution = useMemo(
    () => buildStatusDistribution(candidates),
    [candidates]
  );
  const funnelData = useMemo(() => buildRecruitmentFunnel(candidates), [candidates]);
  const attendanceData = useMemo(
    () => buildInterviewAttendanceChart(interviews),
    [interviews]
  );
  const jobStats = useMemo(
    () => buildJobPerformance(jobs, candidates).slice(0, 6),
    [jobs, candidates]
  );

  const recentCandidates = useMemo(
    () =>
      [...candidates]
        .sort((a, b) => b.applicationDate.localeCompare(a.applicationDate))
        .slice(0, 5),
    [candidates]
  );

  const upcomingInterviews = useMemo(
    () =>
      interviews
        .filter((i) => i.status === 'Scheduled' || i.status === 'Rescheduled')
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 5),
    [interviews]
  );

  const firstName = currentUser?.name?.split(' ')[0] || 'Recruiter';

  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="hf-page-stack">
      {/* Company-Specific Executive Welcome Banner */}
      <section className="hf-welcome-banner" aria-label="Company workspace banner">
        <img
          src={oceanWaves}
          alt=""
          className="hf-welcome-wave-bg"
          aria-hidden="true"
        />
        <div className="hf-welcome-content">
          <span className="hf-welcome-eyebrow">
            <Building2 size={13} /> {activeCompany?.name || 'Workspace'} ·{' '}
            {activeCompany?.location || 'India'}
          </span>
          <h2 className="hf-welcome-title hf-serif-heading">
            Welcome, {firstName}!
          </h2>
          <p className="hf-welcome-desc">
            <strong>{activeCompany?.name}</strong> currently tracks{' '}
            <strong>{dashboardStats.activeJobOpenings} active job openings</strong>{' '}
            ({dashboardStats.totalOpenSeats} seats),{' '}
            <strong>{dashboardStats.interviewsScheduled} upcoming interviews</strong>,
            and <strong>{dashboardStats.selectedCandidates} selected candidates</strong>.
          </p>
          <div className="hf-btn-group">
            <button
              type="button"
              className="hf-btn hf-btn-icy"
              onClick={() => navigate('/app/pipeline')}
            >
              Open Recruitment Pipeline
            </button>
            <button
              type="button"
              className="hf-btn hf-btn-secondary"
              onClick={() => navigate('/app/interviews')}
            >
              <CalendarClock size={15} /> Manage Interviews
            </button>
            <button
              type="button"
              className="hf-btn hf-btn-secondary"
              onClick={() => navigate('/app/candidates')}
            >
              <Plus size={15} /> Candidates
            </button>
          </div>
        </div>

        {/* Crystal Facet Accent Emblem (non-diagram) */}
        <div className="hf-welcome-crystal-emblem" aria-hidden="true">
          <svg
            viewBox="0 0 180 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="hf-welcome-svg"
          >
            <polygon
              points="90,10 146,42 146,98 90,130 34,98 34,42"
              fill="rgba(14, 165, 233, 0.08)"
              stroke="#38BDF8"
              strokeOpacity="0.45"
              strokeWidth="1.3"
            />
            <polygon
              points="90,26 130,49 130,91 90,114 50,91 50,49"
              fill="rgba(186, 230, 253, 0.06)"
              stroke="#BAE6FD"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <polygon
              points="90,10 90,70 146,42"
              fill="rgba(56, 189, 248, 0.14)"
            />
            <polygon
              points="90,70 146,98 90,130"
              fill="rgba(2, 132, 199, 0.18)"
            />
            <circle cx="90" cy="70" r="7" fill="#E0F2FE" fillOpacity="0.9" />
            <circle cx="90" cy="70" r="14" stroke="#38BDF8" strokeOpacity="0.45" />
          </svg>
        </div>
      </section>

      {/* 8 Company-Specific Recruitment KPI Cards */}
      <section className="hf-stats-grid" aria-label="Company recruitment metrics">
        <StatCard
          title="Total Applications"
          value={dashboardStats.totalApplications}
          subtitle={`${dashboardStats.screeningCandidates} in screening`}
          sparkline={monthlyTrends.map((m) => m.applications)}
          icon={Users}
          tone="cyan"
          onClick={() => navigate('/app/candidates')}
        />
        <StatCard
          title="Active Jobs"
          value={dashboardStats.activeJobOpenings}
          subtitle={`${dashboardStats.totalOpenSeats} total open seats`}
          icon={Briefcase}
          tone="ocean"
          onClick={() => navigate('/app/jobs')}
        />
        <StatCard
          title="Shortlisted Candidates"
          value={dashboardStats.shortlistedCandidates}
          subtitle="Ready for interview scheduling"
          sparkline={monthlyTrends.map((m) => m.shortlisted)}
          icon={UserCheck}
          tone="ice"
          onClick={() => navigate('/app/pipeline')}
        />
        <StatCard
          title="Interviews Scheduled"
          value={dashboardStats.interviewsScheduled}
          subtitle="Upcoming & rescheduled"
          icon={CalendarClock}
          tone="cyan"
          onClick={() => navigate('/app/interviews')}
        />
        <StatCard
          title="Interviews Attended"
          value={dashboardStats.interviewsAttended}
          subtitle={`${dashboardStats.interviewAttendanceRate}% attendance rate`}
          icon={CheckCircle2}
          tone="ice"
          onClick={() => navigate('/app/interviews')}
        />
        <StatCard
          title="Selected Candidates"
          value={dashboardStats.selectedCandidates}
          subtitle={`${dashboardStats.selectionRate}% selection rate`}
          sparkline={monthlyTrends.map((m) => m.selected)}
          icon={Award}
          tone="cyan"
          onClick={() => navigate('/app/candidates')}
        />
        <StatCard
          title="Waiting List"
          value={dashboardStats.waitingListCandidates}
          subtitle="On hold for offer/budget"
          icon={Hourglass}
          tone="steel"
          onClick={() => navigate('/app/pipeline')}
        />
        <StatCard
          title="Rejected Candidates"
          value={dashboardStats.rejectedCandidates}
          subtitle="Closed applications"
          icon={XCircle}
          tone="ocean"
          onClick={() => navigate('/app/candidates')}
        />
      </section>

      {/* Trends & Funnel Charts */}
      <section className="hf-grid-2-1">
        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Monthly Application & Selection Trends</h2>
              <p className="hf-card-subtitle">
                Calculated from {activeCompany?.name} applicant dates
              </p>
            </div>
          </div>
          <ApplicationTrendsChart data={monthlyTrends} height={270} />
        </div>

        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Candidate Status Distribution</h2>
              <p className="hf-card-subtitle">Current candidate count across all 8 statuses</p>
            </div>
          </div>
          <RecruitmentFunnelChart data={funnelData} height={270} />
        </div>
      </section>

      {/* Interview Attendance & Status Distribution */}
      <section className="hf-grid-2">
        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Interview Attendance Statistics</h2>
              <p className="hf-card-subtitle">
                Scheduled vs Attended vs Not Attended
              </p>
            </div>
            <Link to="/app/interviews" className="hf-inline-link">
              View Schedule <ArrowRight size={14} />
            </Link>
          </div>
          <InterviewAttendanceChart data={attendanceData} height={250} />
        </div>

        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Status Share Breakdown</h2>
              <p className="hf-card-subtitle">Proportion across active statuses</p>
            </div>
          </div>
          <StatusDistributionChart data={statusDistribution} height={250} />
        </div>
      </section>

      {/* Recent Applications, Upcoming Interviews & Recent Activities */}
      <section className="hf-grid-3-dash">
        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Recent Applications</h2>
              <p className="hf-card-subtitle">Latest applicants</p>
            </div>
            <Link to="/app/candidates" className="hf-inline-link">
              All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="hf-recent-app-list">
            {recentCandidates.length === 0 ? (
              <p className="hf-muted-text">No applications recorded yet.</p>
            ) : (
              recentCandidates.map((c) => (
                <Link
                  key={c.id}
                  to={`/app/candidates/${c.id}`}
                  className="hf-recent-app-row"
                >
                  <div className="hf-recent-app-left">
                    <span className="hf-mini-avatar hf-mini-avatar-icy">
                      {getInitials(c.name)}
                    </span>
                    <div className="hf-recent-app-info">
                      <span className="hf-recent-app-name">{c.name}</span>
                      <span className="hf-recent-app-role">
                        {c.appliedPosition}
                      </span>
                    </div>
                  </div>
                  <div className="hf-recent-app-right">
                    <span className="hf-recent-app-date">{c.applicationDate}</span>
                    <StatusBadge status={c.status} size="sm" />
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Upcoming Interviews</h2>
              <p className="hf-card-subtitle">Scheduled sessions</p>
            </div>
            <Link to="/app/interviews" className="hf-inline-link">
              Manage <ArrowRight size={14} />
            </Link>
          </div>

          <div className="hf-recent-app-list">
            {upcomingInterviews.length === 0 ? (
              <p className="hf-muted-text">No upcoming interviews scheduled.</p>
            ) : (
              upcomingInterviews.map((intv) => (
                <Link
                  key={intv.id}
                  to="/app/interviews"
                  className="hf-recent-app-row"
                >
                  <div className="hf-recent-app-left">
                    <div className="hf-activity-icon-wrap">
                      <CalendarClock size={14} />
                    </div>
                    <div className="hf-recent-app-info">
                      <span className="hf-recent-app-name">
                        {intv.candidateName}
                      </span>
                      <span className="hf-recent-app-role">
                        {intv.round} · {intv.interviewerName}
                      </span>
                    </div>
                  </div>
                  <div className="hf-recent-app-right">
                    <span className="hf-recent-app-date">
                      {intv.date} · {intv.time}
                    </span>
                    <StatusBadge status={intv.status} size="sm" />
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Recent Activities</h2>
              <p className="hf-card-subtitle">Workspace activity log</p>
            </div>
          </div>

          <ul className="hf-activity-feed">
            {activities.length === 0 ? (
              <li className="hf-muted-text">No recent activities yet.</li>
            ) : (
              activities.slice(0, 5).map((act) => {
                const ActIcon = getActivityIcon(act.type);
                return (
                  <li key={act.id} className="hf-activity-item">
                    <div className="hf-activity-icon-wrap" aria-hidden="true">
                      <ActIcon size={14} />
                    </div>
                    <div className="hf-activity-content">
                      <div className="hf-activity-title">
                        {act.candidateId ? (
                          <Link
                            to={`/app/candidates/${act.candidateId}`}
                            className="hf-activity-link"
                          >
                            {act.title}
                          </Link>
                        ) : (
                          act.title
                        )}
                      </div>
                      <div className="hf-activity-detail">{act.detail}</div>
                      <div className="hf-activity-time">
                        <Clock size={11} /> {act.timestamp}
                      </div>
                    </div>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      </section>

      {/* Job-wise Application Statistics */}
      <section className="hf-card">
        <div className="hf-card-header">
          <div>
            <h2 className="hf-card-title">Job-wise Application Statistics</h2>
            <p className="hf-card-subtitle">
              Applicant volume and stage progression across {activeCompany?.name} roles
            </p>
          </div>
          <Link to="/app/jobs" className="hf-inline-link">
            Manage Jobs <ArrowRight size={14} />
          </Link>
        </div>

        <div className="hf-grid-2">
          <JobPerformanceChart data={jobStats} height={260} />

          <div className="hf-job-stats-stack">
            {jobStats.map((job) => {
              const progressPct = job.total
                ? Math.round(((job.shortlisted + job.selected) / job.total) * 100)
                : 0;
              return (
                <Link
                  key={job.id}
                  to="/app/jobs"
                  className="hf-job-stat-tile hf-job-stat-tile-link"
                >
                  <div className="hf-job-stat-top">
                    <div>
                      <div className="hf-job-stat-title">{job.title}</div>
                      <div className="hf-job-stat-dept">
                        {job.department} · {job.openings}{' '}
                        {job.openings === 1 ? 'opening' : 'openings'}
                      </div>
                    </div>
                    <StatusBadge status={job.status} size="sm" />
                  </div>

                  <div className="hf-job-stat-nums">
                    <span>
                      <strong>{job.total}</strong> applicants
                    </span>
                    <span>
                      <strong>{job.shortlisted}</strong> active
                    </span>
                    <span>
                      <strong>{job.selected}</strong> selected
                    </span>
                  </div>

                  <div className="hf-progress-track">
                    <div
                      className="hf-progress-fill"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
