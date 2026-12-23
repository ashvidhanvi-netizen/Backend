import React, { useMemo } from 'react';
import {
  Users,
  UserCheck,
  CalendarClock,
  CheckCircle2,
  Award,
  Hourglass,
  XCircle,
  TrendingUp,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import {
  ApplicationTrendsChart,
  StatusDistributionChart,
  DepartmentBarChart,
  JobPerformanceChart,
  InterviewAttendanceChart,
  RecruitmentFunnelChart,
} from '../components/Charts';
import {
  buildMonthlyTrends,
  buildStatusDistribution,
  buildDepartmentMetrics,
  buildJobPerformance,
  buildInterviewAttendanceChart,
  buildRecruitmentFunnel,
} from '../utils/analytics';

export default function Analytics() {
  const { activeCompany, candidates, jobs, interviews, dashboardStats } = useApp();

  const monthlyTrends = useMemo(() => buildMonthlyTrends(candidates), [candidates]);
  const statusDistribution = useMemo(
    () => buildStatusDistribution(candidates),
    [candidates]
  );
  const departmentMetrics = useMemo(
    () => buildDepartmentMetrics(jobs, candidates),
    [jobs, candidates]
  );
  const jobPerformance = useMemo(
    () => buildJobPerformance(jobs, candidates),
    [jobs, candidates]
  );
  const attendanceData = useMemo(
    () => buildInterviewAttendanceChart(interviews),
    [interviews]
  );
  const funnelData = useMemo(
    () => buildRecruitmentFunnel(candidates),
    [candidates]
  );

  return (
    <div className="hf-page-stack">
      <div className="hf-info-strip">
        <Info size={15} />
        <span>
          Showing live analytics calculated exclusively from{' '}
          <strong>{activeCompany?.name}</strong> records ({candidates.length}{' '}
          candidates, {jobs.length} jobs, {interviews.length} interviews).
        </span>
      </div>

      {/* 8 KPI Metrics */}
      <section className="hf-stats-grid" aria-label="Company analytics KPIs">
        <StatCard
          title="Total Applications"
          value={dashboardStats.totalApplications}
          subtitle="Company applicants"
          sparkline={monthlyTrends.map((m) => m.applications)}
          icon={Users}
          tone="cyan"
        />
        <StatCard
          title="Shortlisted Candidates"
          value={dashboardStats.shortlistedCandidates}
          subtitle="Shortlisted stage"
          sparkline={monthlyTrends.map((m) => m.shortlisted)}
          icon={UserCheck}
          tone="ice"
        />
        <StatCard
          title="Interviews Scheduled"
          value={dashboardStats.interviewsScheduled}
          subtitle="Scheduled / Rescheduled"
          icon={CalendarClock}
          tone="ocean"
        />
        <StatCard
          title="Interviews Attended"
          value={dashboardStats.interviewsAttended}
          subtitle={`${dashboardStats.interviewAttendanceRate}% attendance rate`}
          icon={CheckCircle2}
          tone="steel"
        />
        <StatCard
          title="Selected Candidates"
          value={dashboardStats.selectedCandidates}
          subtitle={`${dashboardStats.selectionRate}% selection rate`}
          sparkline={monthlyTrends.map((m) => m.selected)}
          icon={Award}
          tone="ice"
        />
        <StatCard
          title="Waiting List"
          value={dashboardStats.waitingListCandidates}
          subtitle="Pending final offer"
          icon={Hourglass}
          tone="cyan"
        />
        <StatCard
          title="Rejected Candidates"
          value={dashboardStats.rejectedCandidates}
          subtitle="Closed applications"
          icon={XCircle}
          tone="steel"
        />
        <StatCard
          title="Pipeline Advancement"
          value={`${dashboardStats.advancementRate}%`}
          subtitle="Shortlisted to Selected ÷ Total"
          icon={TrendingUp}
          tone="ocean"
        />
      </section>

      <section className="hf-grid-2">
        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Monthly Application & Selection Trends</h2>
              <p className="hf-card-subtitle">
                Aggregated from candidate application dates
              </p>
            </div>
          </div>
          <ApplicationTrendsChart data={monthlyTrends} height={280} />
        </div>

        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Candidate Status Distribution</h2>
              <p className="hf-card-subtitle">
                Current candidate count across all 8 statuses
              </p>
            </div>
          </div>
          <RecruitmentFunnelChart data={funnelData} height={280} />
        </div>
      </section>

      <section className="hf-grid-2">
        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Interview Attendance Breakdown</h2>
              <p className="hf-card-subtitle">
                Scheduled vs Attended vs Not Attended
              </p>
            </div>
          </div>
          <InterviewAttendanceChart data={attendanceData} height={280} />
        </div>

        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Department-wise Recruitment</h2>
              <p className="hf-card-subtitle">
                Applications vs open requisitions per department
              </p>
            </div>
          </div>
          <DepartmentBarChart data={departmentMetrics} height={280} />
        </div>
      </section>

      <section className="hf-grid-1-2">
        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Status Share Breakdown</h2>
              <p className="hf-card-subtitle">Proportion across active statuses</p>
            </div>
          </div>
          <StatusDistributionChart data={statusDistribution} height={300} />
        </div>

        <div className="hf-card">
          <div className="hf-card-header">
            <div>
              <h2 className="hf-card-title">Job-wise Applications</h2>
              <p className="hf-card-subtitle">
                Candidate breakdown across {activeCompany?.name} requisitions
              </p>
            </div>
          </div>
          <JobPerformanceChart data={jobPerformance} height={300} />
        </div>
      </section>

      <section className="hf-card">
        <div className="hf-card-header">
          <div>
            <h2 className="hf-card-title">Requisition Funnel Breakdown</h2>
            <p className="hf-card-subtitle">Per-job conversion metrics</p>
          </div>
        </div>

        <div className="hf-table-wrap">
          <table className="hf-table hf-table-compact">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Department</th>
                <th>Status</th>
                <th>Openings</th>
                <th>Total</th>
                <th>Applied / Screen</th>
                <th>Shortlisted / Interview</th>
                <th>Selected</th>
                <th>Rejected</th>
                <th>Conversion</th>
              </tr>
            </thead>
            <tbody>
              {jobPerformance.map((row) => {
                const conv = row.total
                  ? Math.round((row.selected / row.total) * 100)
                  : 0;
                return (
                  <tr key={row.id}>
                    <td className="hf-font-medium">{row.title}</td>
                    <td>{row.department}</td>
                    <td>
                      <StatusBadge status={row.status} size="sm" />
                    </td>
                    <td>{row.openings}</td>
                    <td>{row.total}</td>
                    <td>{row.applied}</td>
                    <td>{row.shortlisted}</td>
                    <td>{row.selected}</td>
                    <td>{row.rejected}</td>
                    <td className="hf-font-medium">{conv}%</td>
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
