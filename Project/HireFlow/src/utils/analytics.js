import { PIPELINE_STAGES, INTERVIEW_STATUSES } from '../data/constants';

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatMonthLabel(yyyyMm) {
  const [year, month] = yyyyMm.split('-');
  const idx = parseInt(month, 10) - 1;
  const name = MONTH_NAMES[idx] || month;
  return `${name} ${year.slice(2)}`;
}

export function buildStatusDistribution(candidates) {
  return PIPELINE_STAGES.map((status) => ({
    name: status,
    value: candidates.filter((c) => c.status === status).length,
  })).filter((item) => item.value > 0);
}

export function buildRecruitmentFunnel(candidates) {
  const shortLabels = {
    Applied: 'Applied',
    Screening: 'Screen',
    Shortlisted: 'Shortlist',
    'Interview Scheduled': 'Sched.',
    'Interview Attended': 'Attend',
    Selected: 'Selected',
    'Waiting List': 'Waitlist',
    Rejected: 'Rejected',
  };
  return PIPELINE_STAGES.map((stage) => ({
    stage,
    shortStage: shortLabels[stage] || stage,
    count: candidates.filter((c) => c.status === stage).length,
  }));
}

export function buildInterviewAttendanceChart(interviews) {
  return INTERVIEW_STATUSES.map((status) => ({
    status,
    count: interviews.filter((i) => i.status === status).length,
  })).filter((item) => item.count > 0);
}

export function buildDepartmentMetrics(jobsWithStats, candidates) {
  const deptMap = {};

  jobsWithStats.forEach((job) => {
    if (!deptMap[job.department]) {
      deptMap[job.department] = {
        department: job.department,
        openRoles: 0,
        totalRoles: 0,
        applicants: 0,
        selected: 0,
      };
    }
    deptMap[job.department].totalRoles += 1;
    if (job.status === 'Open') {
      deptMap[job.department].openRoles += 1;
    }
  });

  candidates.forEach((cand) => {
    const job = jobsWithStats.find(
      (j) =>
        (cand.jobId && j.id === cand.jobId) ||
        j.title === cand.appliedPosition
    );
    const dept = job ? job.department : 'Unassigned';
    if (!deptMap[dept]) {
      deptMap[dept] = {
        department: dept,
        openRoles: 0,
        totalRoles: 0,
        applicants: 0,
        selected: 0,
      };
    }
    deptMap[dept].applicants += 1;
    if (cand.status === 'Selected') {
      deptMap[dept].selected += 1;
    }
  });

  return Object.values(deptMap).sort((a, b) => b.applicants - a.applicants);
}

export function buildMonthlyTrends(candidates) {
  const monthMap = {};

  candidates.forEach((cand) => {
    const rawDate = cand.applicationDate || '';
    const key = /^\d{4}-\d{2}/.test(rawDate) ? rawDate.slice(0, 7) : 'Unknown';
    if (!monthMap[key]) {
      monthMap[key] = {
        monthKey: key,
        month: key === 'Unknown' ? 'Unknown' : formatMonthLabel(key),
        applications: 0,
        shortlisted: 0,
        selected: 0,
      };
    }
    monthMap[key].applications += 1;
    if (
      cand.status === 'Shortlisted' ||
      cand.status === 'Interview Scheduled' ||
      cand.status === 'Interview Attended'
    ) {
      monthMap[key].shortlisted += 1;
    }
    if (cand.status === 'Selected') {
      monthMap[key].selected += 1;
    }
  });

  return Object.values(monthMap).sort((a, b) =>
    a.monthKey.localeCompare(b.monthKey)
  );
}

export function buildJobPerformance(jobsWithStats, candidates) {
  return jobsWithStats.map((job) => {
    const jobCandidates = candidates.filter(
      (c) => (c.jobId && c.jobId === job.id) || c.appliedPosition === job.title
    );
    const applied = jobCandidates.filter(
      (c) => c.status === 'Applied' || c.status === 'Screening'
    ).length;
    const shortlisted = jobCandidates.filter(
      (c) =>
        c.status === 'Shortlisted' ||
        c.status === 'Interview Scheduled' ||
        c.status === 'Interview Attended'
    ).length;
    const selected = jobCandidates.filter((c) => c.status === 'Selected').length;
    const rejected = jobCandidates.filter((c) => c.status === 'Rejected').length;

    return {
      id: job.id,
      title: job.title,
      shortTitle:
        job.title.length > 22 ? `${job.title.slice(0, 20)}…` : job.title,
      department: job.department,
      status: job.status,
      openings: job.openings || 1,
      total: jobCandidates.length,
      applied,
      shortlisted,
      selected,
      rejected,
    };
  });
}

export function calculateCompanyMetrics(candidates, jobs, interviews) {
  const totalApplications = candidates.length;
  const openJobs = jobs.filter((j) => j.status === 'Open');
  const activeJobOpenings = openJobs.length;
  const totalOpenSeats = openJobs.reduce(
    (sum, j) => sum + (Number(j.openings) || 1),
    0
  );

  const shortlistedCandidates = candidates.filter(
    (c) => c.status === 'Shortlisted'
  ).length;
  const screeningCandidates = candidates.filter(
    (c) => c.status === 'Screening'
  ).length;
  const interviewsScheduled = interviews.filter(
    (i) => i.status === 'Scheduled' || i.status === 'Rescheduled'
  ).length;
  const interviewsAttended = interviews.filter(
    (i) => i.status === 'Attended' || i.status === 'Completed'
  ).length;
  const interviewsNotAttended = interviews.filter(
    (i) => i.status === 'Not Attended'
  ).length;

  const selectedCandidates = candidates.filter(
    (c) => c.status === 'Selected'
  ).length;
  const waitingListCandidates = candidates.filter(
    (c) => c.status === 'Waiting List'
  ).length;
  const rejectedCandidates = candidates.filter(
    (c) => c.status === 'Rejected'
  ).length;

  const attendanceDenominator =
    interviewsAttended + interviewsNotAttended + interviewsScheduled;
  const interviewAttendanceRate = attendanceDenominator
    ? Math.round((interviewsAttended / attendanceDenominator) * 100)
    : 0;

  const selectionRate = totalApplications
    ? Math.round((selectedCandidates / totalApplications) * 100)
    : 0;

  const advancedCandidates = candidates.filter((c) =>
    [
      'Shortlisted',
      'Interview Scheduled',
      'Interview Attended',
      'Selected',
      'Waiting List',
    ].includes(c.status)
  ).length;

  const advancementRate = totalApplications
    ? Math.round((advancedCandidates / totalApplications) * 100)
    : 0;

  return {
    totalApplications,
    activeJobOpenings,
    totalOpenSeats,
    screeningCandidates,
    shortlistedCandidates,
    interviewsScheduled,
    interviewsAttended,
    interviewsNotAttended,
    selectedCandidates,
    waitingListCandidates,
    rejectedCandidates,
    interviewAttendanceRate,
    selectionRate,
    advancementRate,
  };
}
