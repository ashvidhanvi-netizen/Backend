import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from 'react';
import {
  INITIAL_COMPANIES,
  INITIAL_USERS,
  INITIAL_JOBS,
  INITIAL_CANDIDATES,
  INITIAL_INTERVIEWS,
  INITIAL_ACTIVITIES,
  INITIAL_NOTIFICATIONS,
  DEFAULT_PREFERENCES,
} from '../data/seedData';
import { USER_ROLES } from '../data/constants';
import {
  STORAGE_KEYS,
  loadItem,
  saveItem,
  clearAllSaaSStorage,
} from '../services/storageService';
import {
  getSavedSession,
  persistSession,
  authenticateDemoUser,
} from '../services/authService';
import { calculateCompanyMetrics } from '../utils/analytics';

const AppContext = createContext(null);

function formatDateTimeNow() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return {
    date: `${yyyy}-${mm}-${dd}`,
    dateTime: `${yyyy}-${mm}-${dd} ${hh}:${min}`,
  };
}

function getNextId(items, prefix, startNum) {
  const maxNum = items.reduce((max, item) => {
    const num = parseInt(String(item.id).replace(/\D/g, ''), 10);
    return Number.isFinite(num) && num > max ? num : max;
  }, startNum);
  return `${prefix}-${maxNum + 1}`;
}

export function AppProvider({ children }) {
  // Platform-wide multi-tenant datasets (persisted via storageService)
  const [companies, setCompanies] = useState(() =>
    loadItem(STORAGE_KEYS.COMPANIES, INITIAL_COMPANIES)
  );
  const [users, setUsers] = useState(() =>
    loadItem(STORAGE_KEYS.USERS, INITIAL_USERS)
  );
  const [allJobs, setAllJobs] = useState(() =>
    loadItem(STORAGE_KEYS.JOBS, INITIAL_JOBS)
  );
  const [allCandidates, setAllCandidates] = useState(() =>
    loadItem(STORAGE_KEYS.CANDIDATES, INITIAL_CANDIDATES)
  );
  const [allInterviews, setAllInterviews] = useState(() =>
    loadItem(STORAGE_KEYS.INTERVIEWS, INITIAL_INTERVIEWS)
  );
  const [allActivities, setAllActivities] = useState(() =>
    loadItem(STORAGE_KEYS.ACTIVITIES, INITIAL_ACTIVITIES)
  );
  const [allNotifications, setAllNotifications] = useState(() =>
    loadItem(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS)
  );
  const [preferences, setPreferences] = useState(() => ({
    ...DEFAULT_PREFERENCES,
    ...loadItem(STORAGE_KEYS.PREFERENCES, DEFAULT_PREFERENCES),
  }));
  const [session, setSession] = useState(() => getSavedSession());
  const [rememberSession, setRememberSession] = useState(() => {
    try {
      return window.sessionStorage.getItem(STORAGE_KEYS.SESSION) === null;
    } catch {
      return true;
    }
  });
  const [toasts, setToasts] = useState([]);

  // Persist changes (always wrap in {} so useEffect does not return boolean from saveItem)
  useEffect(() => {
    saveItem(STORAGE_KEYS.COMPANIES, companies);
  }, [companies]);
  useEffect(() => {
    saveItem(STORAGE_KEYS.USERS, users);
  }, [users]);
  useEffect(() => {
    saveItem(STORAGE_KEYS.JOBS, allJobs);
  }, [allJobs]);
  useEffect(() => {
    saveItem(STORAGE_KEYS.CANDIDATES, allCandidates);
  }, [allCandidates]);
  useEffect(() => {
    saveItem(STORAGE_KEYS.INTERVIEWS, allInterviews);
  }, [allInterviews]);
  useEffect(() => {
    saveItem(STORAGE_KEYS.ACTIVITIES, allActivities);
  }, [allActivities]);
  useEffect(() => {
    saveItem(STORAGE_KEYS.NOTIFICATIONS, allNotifications);
  }, [allNotifications]);
  useEffect(() => {
    saveItem(STORAGE_KEYS.PREFERENCES, preferences);
  }, [preferences]);
  useEffect(() => {
    persistSession(session, rememberSession);
  }, [session, rememberSession]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeToast(id), 3600);
    },
    [removeToast]
  );

  // Active user & active company tenant resolution
  const currentUser = useMemo(() => {
    if (!session?.userId) return null;
    return users.find((u) => u.id === session.userId) || null;
  }, [session, users]);

  const activeCompanyId = useMemo(() => {
    if (!currentUser) return '';
    if (currentUser.role === USER_ROLES.PLATFORM_ADMIN) {
      return session?.activeCompanyId || companies[0]?.id || '';
    }
    return currentUser.companyId;
  }, [currentUser, session, companies]);

  const activeCompany = useMemo(
    () => companies.find((c) => c.id === activeCompanyId) || null,
    [companies, activeCompanyId]
  );

  // Tenant-filtered selectors (strict frontend company isolation)
  const companyCandidates = useMemo(
    () => allCandidates.filter((c) => c.companyId === activeCompanyId),
    [allCandidates, activeCompanyId]
  );

  const companyJobsRaw = useMemo(
    () => allJobs.filter((j) => j.companyId === activeCompanyId),
    [allJobs, activeCompanyId]
  );

  const companyJobs = useMemo(() => {
    return companyJobsRaw.map((job) => {
      const matchingCandidates = companyCandidates.filter(
        (c) => (c.jobId && c.jobId === job.id) || c.appliedPosition === job.title
      );
      return {
        ...job,
        openings: Number(job.openings) || 1,
        applicantsCount: matchingCandidates.length,
        selectedCount: matchingCandidates.filter((c) => c.status === 'Selected')
          .length,
        shortlistedCount: matchingCandidates.filter(
          (c) =>
            c.status === 'Shortlisted' ||
            c.status === 'Interview Scheduled' ||
            c.status === 'Interview Attended'
        ).length,
      };
    });
  }, [companyJobsRaw, companyCandidates]);

  const companyInterviews = useMemo(
    () => allInterviews.filter((i) => i.companyId === activeCompanyId),
    [allInterviews, activeCompanyId]
  );

  const companyEmployees = useMemo(
    () =>
      users.filter(
        (u) =>
          u.companyId === activeCompanyId &&
          u.role !== USER_ROLES.PLATFORM_ADMIN
      ),
    [users, activeCompanyId]
  );

  const companyActivities = useMemo(
    () => allActivities.filter((a) => a.companyId === activeCompanyId),
    [allActivities, activeCompanyId]
  );

  const companyNotifications = useMemo(
    () => allNotifications.filter((n) => n.companyId === activeCompanyId),
    [allNotifications, activeCompanyId]
  );

  const dashboardStats = useMemo(
    () =>
      calculateCompanyMetrics(
        companyCandidates,
        companyJobs,
        companyInterviews
      ),
    [companyCandidates, companyJobs, companyInterviews]
  );

  const pushActivity = useCallback(
    (entry) => {
      const companyId = entry.companyId || activeCompanyId;
      if (!companyId) return;
      setAllActivities((prev) =>
        [{ ...entry, companyId }, ...prev].slice(0, 80)
      );
    },
    [activeCompanyId]
  );

  const pushNotification = useCallback(
    (notif) => {
      if (!preferences.pipelineAlerts) return;
      const companyId = notif.companyId || activeCompanyId;
      if (!companyId) return;
      setAllNotifications((prev) =>
        [{ ...notif, companyId }, ...prev].slice(0, 40)
      );
    },
    [preferences.pipelineAlerts, activeCompanyId]
  );

  // Auth & Tenant Management Actions
  const login = useCallback(
    (email, password, rememberMe = true) => {
      const result = authenticateDemoUser({
        email,
        password,
        users,
        companies,
      });
      if (!result.ok) {
        return result;
      }
      setRememberSession(rememberMe);
      setSession(result.session);
      const userObj = users.find((u) => u.id === result.session.userId);
      addToast(`Welcome back, ${userObj?.name || 'User'}!`, 'success');
      return { ok: true, user: userObj };
    },
    [users, companies, addToast]
  );

  const logout = useCallback(() => {
    setSession(null);
    addToast('Signed out of HireFlow workspace.', 'info');
  }, [addToast]);

  const switchActiveCompany = useCallback(
    (companyId) => {
      if (currentUser?.role !== USER_ROLES.PLATFORM_ADMIN) return;
      const target = companies.find((c) => c.id === companyId);
      if (!target) return;
      setSession((prev) => ({ ...prev, activeCompanyId: companyId }));
      addToast(`Switched workspace to ${target.name}.`, 'info');
    },
    [currentUser, companies, addToast]
  );

  const registerCompany = useCallback(
    (form) => {
      const { date, dateTime } = formatDateTimeNow();
      const slug = form.companyName
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '')
        .slice(0, 4) || 'NEW';
      const newCompanyId = `COMP-${slug}-${Math.floor(100 + Math.random() * 899)}`;
      const newUserId = getNextId(users, 'USR', 300);

      const newCompany = {
        id: newCompanyId,
        name: form.companyName.trim(),
        industry: form.industry.trim(),
        email: form.companyEmail.trim(),
        website: form.companyWebsite?.trim() || '',
        location: form.companyLocation.trim(),
        description: `${form.companyName.trim()} recruitment workspace.`,
        adminName: form.adminName.trim(),
        adminEmail: form.adminEmail.trim(),
        status: 'Active',
        plan: 'Starter',
        createdAt: date,
      };

      const newAdmin = {
        id: newUserId,
        companyId: newCompanyId,
        name: form.adminName.trim(),
        email: form.adminEmail.trim(),
        password: form.password,
        role: USER_ROLES.COMPANY_ADMIN,
        department: 'Human Resources',
        status: 'Active',
      };

      setCompanies((prev) => [newCompany, ...prev]);
      setUsers((prev) => [newAdmin, ...prev]);
      setAllActivities((prev) => [
        {
          id: `gact-${Date.now()}`,
          companyId: newCompanyId,
          type: 'job',
          title: `Workspace created for ${newCompany.name}`,
          detail: `Initialized by ${newAdmin.name} (${newCompany.location})`,
          timestamp: dateTime,
        },
        ...prev,
      ]);

      setRememberSession(true);
      setSession({
        userId: newUserId,
        role: newAdmin.role,
        activeCompanyId: newCompanyId,
        loggedInAt: new Date().toISOString(),
      });

      addToast(`Company "${newCompany.name}" registered!`, 'success');
      return { ok: true, company: newCompany, user: newAdmin };
    },
    [users, addToast]
  );

  const updateCompanyProfile = useCallback(
    (companyId, updates) => {
      setCompanies((prev) =>
        prev.map((c) => (c.id === companyId ? { ...c, ...updates } : c))
      );
      addToast('Company profile updated.', 'success');
    },
    [addToast]
  );

  const toggleCompanyStatus = useCallback(
    (companyId) => {
      setCompanies((prev) =>
        prev.map((c) =>
          c.id === companyId
            ? { ...c, status: c.status === 'Active' ? 'Suspended' : 'Active' }
            : c
        )
      );
      addToast('Company account status updated.', 'info');
    },
    [addToast]
  );

  // HR Team Management (Company scoped)
  const addEmployee = useCallback(
    (formData) => {
      const emailTaken = users.some(
        (u) => u.email.toLowerCase() === formData.email.trim().toLowerCase()
      );
      if (emailTaken) {
        addToast('An account with this email already exists.', 'error');
        return { ok: false, error: 'Email already exists.' };
      }

      const newUser = {
        id: getNextId(users, 'USR', 300),
        companyId: activeCompanyId,
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password || 'Password@123',
        role: formData.role || USER_ROLES.HR_RECRUITER,
        department: formData.department.trim(),
        status: formData.status || 'Active',
      };

      setUsers((prev) => [newUser, ...prev]);
      const { dateTime } = formatDateTimeNow();
      pushActivity({
        id: `gact-${Date.now()}`,
        type: 'candidate',
        title: `Added HR team member: ${newUser.name}`,
        detail: `${newUser.role} · ${newUser.department}`,
        timestamp: dateTime,
      });
      addToast(`${newUser.name} added to HR team.`, 'success');
      return { ok: true, user: newUser };
    },
    [users, activeCompanyId, pushActivity, addToast]
  );

  const updateEmployee = useCallback(
    (userId, updates) => {
      const target = users.find(
        (u) => u.id === userId && u.companyId === activeCompanyId
      );
      if (!target) return { ok: false };

      const nextUpdates = { ...updates };
      if (nextUpdates.email !== undefined) {
        const trimmedEmail = nextUpdates.email.trim();
        const emailTaken = users.some(
          (u) =>
            u.id !== userId &&
            u.email.toLowerCase() === trimmedEmail.toLowerCase()
        );
        if (emailTaken) {
          addToast('An account with this email already exists.', 'error');
          return { ok: false, error: 'Email already exists.' };
        }
        nextUpdates.email = trimmedEmail;
      }

      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId && u.companyId === activeCompanyId
            ? { ...u, ...nextUpdates }
            : u
        )
      );

      if (
        activeCompany &&
        target.email.toLowerCase() === activeCompany.adminEmail.toLowerCase() &&
        (nextUpdates.email || nextUpdates.name)
      ) {
        setCompanies((prev) =>
          prev.map((c) =>
            c.id === activeCompanyId
              ? {
                  ...c,
                  adminEmail: nextUpdates.email ?? c.adminEmail,
                  adminName: nextUpdates.name ?? c.adminName,
                }
              : c
          )
        );
      }

      addToast('Team member updated.', 'success');
      return { ok: true };
    },
    [users, activeCompanyId, activeCompany, addToast]
  );

  const deleteEmployee = useCallback(
    (userId) => {
      if (!userId || userId === currentUser?.id) {
        addToast('You cannot remove your own active account.', 'warning');
        return { ok: false };
      }
      const target = companyEmployees.find((emp) => emp.id === userId);
      if (!target) return { ok: false };

      const { dateTime } = formatDateTimeNow();
      setUsers((prev) =>
        prev.filter(
          (u) =>
            !(
              u.id === userId &&
              u.companyId === activeCompanyId &&
              u.role !== USER_ROLES.PLATFORM_ADMIN
            )
        )
      );
      pushActivity({
        id: `gact-${Date.now()}`,
        type: 'delete',
        title: `Removed HR team member: ${target.name}`,
        detail: `${target.role} · ${target.department}`,
        timestamp: dateTime,
      });
      addToast(`${target.name} removed from HR team.`, 'info');
      return { ok: true };
    },
    [currentUser?.id, companyEmployees, activeCompanyId, pushActivity, addToast]
  );

  const updateCurrentUserProfile = useCallback(
    (updates) => {
      if (!currentUser) return { ok: false };
      const nextUpdates = { ...updates };
      if (nextUpdates.email !== undefined) {
        const trimmedEmail = nextUpdates.email.trim();
        const emailTaken = users.some(
          (u) =>
            u.id !== currentUser.id &&
            u.email.toLowerCase() === trimmedEmail.toLowerCase()
        );
        if (emailTaken) {
          addToast('An account with this email already exists.', 'error');
          return { ok: false, error: 'Email already exists.' };
        }
        nextUpdates.email = trimmedEmail;
      }

      setUsers((prev) =>
        prev.map((u) => (u.id === currentUser.id ? { ...u, ...nextUpdates } : u))
      );

      if (
        activeCompany &&
        currentUser.email.toLowerCase() === activeCompany.adminEmail.toLowerCase() &&
        (nextUpdates.email || nextUpdates.name)
      ) {
        setCompanies((prev) =>
          prev.map((c) =>
            c.id === activeCompanyId
              ? {
                  ...c,
                  adminEmail: nextUpdates.email ?? c.adminEmail,
                  adminName: nextUpdates.name ?? c.adminName,
                }
              : c
          )
        );
      }

      addToast('Your profile has been updated.', 'success');
      return { ok: true };
    },
    [currentUser, users, activeCompany, activeCompanyId, addToast]
  );

  // Candidate CRUD (Company scoped)
  const addCandidate = useCallback(
    (formData) => {
      const { date, dateTime } = formatDateTimeNow();
      const newId = getNextId(allCandidates, 'HF', 1000);
      const matchedJob = companyJobsRaw.find(
        (j) => j.id === formData.jobId || j.title === formData.appliedPosition
      );
      const actor = currentUser?.name || 'HR Recruiter';

      const newCandidate = {
        id: newId,
        companyId: activeCompanyId,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone?.trim() || 'Not provided',
        location: formData.location?.trim() || activeCompany?.location || 'India',
        appliedPosition: matchedJob ? matchedJob.title : formData.appliedPosition.trim(),
        jobId: matchedJob ? matchedJob.id : '',
        skills: Array.isArray(formData.skills)
          ? formData.skills
          : String(formData.skills || '')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
        experienceYears: Number(formData.experienceYears) || 0,
        education: formData.education?.trim() || 'Not specified',
        applicationDate: formData.applicationDate || date,
        status: formData.status || 'Applied',
        source: formData.source || 'Direct Entry',
        summary:
          formData.summary?.trim() ||
          `Candidate applying for ${matchedJob ? matchedJob.title : formData.appliedPosition}.`,
        applicationHistory: [
          {
            stage: formData.status || 'Applied',
            date: formData.applicationDate || date,
            note: `Candidate added by ${actor}.`,
          },
        ],
        activityTimeline: [
          {
            id: `act-${newId}-1`,
            date: dateTime,
            action: `Added candidate profile for ${matchedJob ? matchedJob.title : formData.appliedPosition}`,
            actor,
          },
        ],
      };

      setAllCandidates((prev) => [newCandidate, ...prev]);

      pushActivity({
        id: `gact-${Date.now()}`,
        type: 'candidate',
        title: `New application: ${newCandidate.name}`,
        detail: `${newCandidate.appliedPosition} · ${newCandidate.location}`,
        timestamp: dateTime,
        candidateId: newId,
      });

      pushNotification({
        id: `notif-${Date.now()}`,
        title: `New candidate: ${newCandidate.name}`,
        message: `Added for ${newCandidate.appliedPosition} (${newCandidate.status}).`,
        time: 'Just now',
        read: false,
        link: `/app/candidates/${newId}`,
      });

      addToast(`${newCandidate.name} added to ${activeCompany?.name || 'workspace'}.`, 'success');
      return newCandidate;
    },
    [
      allCandidates,
      companyJobsRaw,
      activeCompanyId,
      activeCompany,
      currentUser,
      pushActivity,
      pushNotification,
      addToast,
    ]
  );

  const updateCandidate = useCallback(
    (id, updates) => {
      const { date, dateTime } = formatDateTimeNow();
      const actor = currentUser?.name || 'HR Recruiter';
      let updatedName = '';

      setAllCandidates((prev) =>
        prev.map((c) => {
          if (c.id !== id || c.companyId !== activeCompanyId) return c;
          updatedName = updates.name ? updates.name.trim() : c.name;
          const matchedJob = companyJobsRaw.find(
            (j) =>
              (updates.jobId && j.id === updates.jobId) ||
              (updates.appliedPosition && j.title === updates.appliedPosition)
          );
          const nextPosition = matchedJob
            ? matchedJob.title
            : updates.appliedPosition ?? c.appliedPosition;
          const nextJobId = matchedJob
            ? matchedJob.id
            : updates.jobId !== undefined
            ? updates.jobId
            : c.jobId;
          const nextStatus = updates.status ?? c.status;
          const statusChanged = nextStatus !== c.status;

          return {
            ...c,
            ...updates,
            name: updatedName,
            appliedPosition: nextPosition,
            jobId: nextJobId,
            skills: Array.isArray(updates.skills)
              ? updates.skills
              : updates.skills !== undefined
              ? String(updates.skills)
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean)
              : c.skills,
            experienceYears:
              updates.experienceYears !== undefined
                ? Number(updates.experienceYears)
                : c.experienceYears,
            applicationHistory: statusChanged
              ? [
                  ...(c.applicationHistory || []),
                  {
                    stage: nextStatus,
                    date,
                    note: `Status updated from ${c.status} to ${nextStatus}.`,
                  },
                ]
              : c.applicationHistory || [],
            activityTimeline: [
              {
                id: `act-${id}-${Date.now()}`,
                date: dateTime,
                action: statusChanged
                  ? `Status changed from ${c.status} to ${nextStatus}`
                  : 'Candidate profile updated',
                actor,
              },
              ...(c.activityTimeline || []),
            ],
          };
        })
      );

      pushActivity({
        id: `gact-${Date.now()}`,
        type: 'status',
        title: `Updated profile for ${updatedName || id}`,
        detail: updates.status
          ? `Current stage: ${updates.status}`
          : 'Candidate details updated',
        timestamp: dateTime,
        candidateId: id,
      });

      addToast('Candidate profile updated.', 'success');
    },
    [activeCompanyId, companyJobsRaw, currentUser, pushActivity, addToast]
  );

  const moveCandidateStage = useCallback(
    (id, newStatus, note = '', options = {}) => {
      const target = companyCandidates.find((c) => c.id === id);
      if (!target || target.status === newStatus) return { ok: false };

      // Business rule: Moving to "Interview Attended" requires recorded attendance
      if (newStatus === 'Interview Attended' && !options.allowBypass) {
        const hasAttendedInterview = companyInterviews.some(
          (i) =>
            i.candidateId === id &&
            (i.status === 'Attended' || i.status === 'Completed')
        );
        if (!hasAttendedInterview) {
          addToast(
            'Record interview attendance as "Attended" in Interview Management before moving to Interview Attended.',
            'warning'
          );
          return { ok: false, reason: 'ATTENDANCE_REQUIRED' };
        }
      }

      const { date, dateTime } = formatDateTimeNow();
      const actor = currentUser?.name || 'HR Recruiter';

      setAllCandidates((prev) =>
        prev.map((c) => {
          if (c.id !== id || c.companyId !== activeCompanyId) return c;
          return {
            ...c,
            status: newStatus,
            applicationHistory: [
              ...(c.applicationHistory || []),
              {
                stage: newStatus,
                date,
                note: note || `Moved from ${c.status} to ${newStatus}.`,
              },
            ],
            activityTimeline: [
              {
                id: `act-${id}-${Date.now()}`,
                date: dateTime,
                action: `Moved from ${c.status} to ${newStatus}${
                  note ? ` — ${note}` : ''
                }`,
                actor,
              },
              ...(c.activityTimeline || []),
            ],
          };
        })
      );

      pushActivity({
        id: `gact-${Date.now()}`,
        type: 'status',
        title: `${target.name} moved to ${newStatus}`,
        detail: `${target.appliedPosition} · Previously ${target.status}`,
        timestamp: dateTime,
        candidateId: id,
      });

      pushNotification({
        id: `notif-${Date.now()}`,
        title: `${target.name} → ${newStatus}`,
        message: `Stage updated for ${target.appliedPosition}.`,
        time: 'Just now',
        read: false,
        link: `/app/candidates/${id}`,
      });

      addToast(`${target.name} moved to ${newStatus}.`, 'success');
      return { ok: true };
    },
    [
      companyCandidates,
      companyInterviews,
      activeCompanyId,
      currentUser,
      pushActivity,
      pushNotification,
      addToast,
    ]
  );

  const addCandidateNote = useCallback(
    (id, noteText) => {
      if (!noteText?.trim()) return;
      const { dateTime } = formatDateTimeNow();
      const target = companyCandidates.find((c) => c.id === id);
      if (!target) return;
      const actor = currentUser?.name || 'HR Recruiter';

      setAllCandidates((prev) =>
        prev.map((c) => {
          if (c.id !== id || c.companyId !== activeCompanyId) return c;
          return {
            ...c,
            activityTimeline: [
              {
                id: `act-${id}-${Date.now()}`,
                date: dateTime,
                action: `Recruiter note: ${noteText.trim()}`,
                actor,
              },
              ...(c.activityTimeline || []),
            ],
          };
        })
      );

      pushActivity({
        id: `gact-${Date.now()}`,
        type: 'note',
        title: `Feedback note added for ${target.name}`,
        detail: noteText.trim(),
        timestamp: dateTime,
        candidateId: id,
      });

      addToast('Note added to candidate timeline.', 'info');
    },
    [companyCandidates, activeCompanyId, currentUser, pushActivity, addToast]
  );

  const deleteCandidate = useCallback(
    (id) => {
      const target = companyCandidates.find((c) => c.id === id);
      if (!target) return;
      const { dateTime } = formatDateTimeNow();

      setAllCandidates((prev) =>
        prev.filter((c) => !(c.id === id && c.companyId === activeCompanyId))
      );
      setAllInterviews((prev) =>
        prev.filter(
          (i) => !(i.candidateId === id && i.companyId === activeCompanyId)
        )
      );

      pushActivity({
        id: `gact-${Date.now()}`,
        type: 'delete',
        title: `Removed candidate ${target.name}`,
        detail: `${target.appliedPosition} (${target.id})`,
        timestamp: dateTime,
      });

      addToast(`${target.name} removed from workspace.`, 'info');
    },
    [companyCandidates, activeCompanyId, pushActivity, addToast]
  );

  // Job CRUD (Company scoped)
  const addJob = useCallback(
    (formData) => {
      const { date, dateTime } = formatDateTimeNow();
      const newId = getNextId(allJobs, 'JOB', 300);

      const newJob = {
        id: newId,
        companyId: activeCompanyId,
        title: formData.title.trim(),
        department: formData.department,
        employmentType: formData.employmentType,
        location: formData.location.trim(),
        experienceRequired: formData.experienceRequired.trim(),
        salaryRange: formData.salaryRange.trim(),
        openings: Math.max(1, Number(formData.openings) || 1),
        status: formData.status || 'Open',
        postedDate: formData.postedDate || date,
        closingDate: formData.closingDate || '',
        hiringManager:
          formData.hiringManager?.trim() || currentUser?.name || 'HR Admin',
        requiredSkills: Array.isArray(formData.requiredSkills)
          ? formData.requiredSkills
          : String(formData.requiredSkills || '')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
        description: formData.description?.trim() || '',
      };

      setAllJobs((prev) => [newJob, ...prev]);

      pushActivity({
        id: `gact-${Date.now()}`,
        type: 'job',
        title: `Published job: ${newJob.title}`,
        detail: `${newJob.department} · ${newJob.location} · ${newJob.openings} openings`,
        timestamp: dateTime,
      });

      addToast(`Job "${newJob.title}" created.`, 'success');
      return newJob;
    },
    [allJobs, activeCompanyId, currentUser, pushActivity, addToast]
  );

  const updateJob = useCallback(
    (id, updates) => {
      const { dateTime } = formatDateTimeNow();
      const prevJob = companyJobsRaw.find((j) => j.id === id);

      setAllJobs((prev) =>
        prev.map((j) => {
          if (j.id !== id || j.companyId !== activeCompanyId) return j;
          return {
            ...j,
            ...updates,
            title: updates.title ? updates.title.trim() : j.title,
            openings:
              updates.openings !== undefined
                ? Math.max(1, Number(updates.openings) || 1)
                : j.openings,
            requiredSkills: Array.isArray(updates.requiredSkills)
              ? updates.requiredSkills
              : updates.requiredSkills !== undefined
              ? String(updates.requiredSkills)
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean)
              : j.requiredSkills,
          };
        })
      );

      if (prevJob && updates.title && updates.title.trim() !== prevJob.title) {
        const nextTitle = updates.title.trim();
        setAllCandidates((prev) =>
          prev.map((c) =>
            c.companyId === activeCompanyId && c.jobId === id
              ? { ...c, appliedPosition: nextTitle }
              : c
          )
        );
        setAllInterviews((prev) =>
          prev.map((i) =>
            i.companyId === activeCompanyId && i.jobId === id
              ? { ...i, jobTitle: nextTitle }
              : i
          )
        );
      }

      pushActivity({
        id: `gact-${Date.now()}`,
        type: 'job',
        title: `Updated job: ${updates.title || prevJob?.title || id}`,
        detail: updates.status ? `Status: ${updates.status}` : 'Job details updated',
        timestamp: dateTime,
      });

      addToast('Job opening updated.', 'success');
    },
    [companyJobsRaw, activeCompanyId, pushActivity, addToast]
  );

  const deleteJob = useCallback(
    (id, reassignJobId = '') => {
      const target = companyJobsRaw.find((j) => j.id === id);
      if (!target) return;
      const { dateTime } = formatDateTimeNow();
      const actor = currentUser?.name || 'HR Admin';
      const replacementJob = reassignJobId
        ? companyJobsRaw.find((j) => j.id === reassignJobId && j.id !== id)
        : null;

      setAllJobs((prev) =>
        prev.filter((j) => !(j.id === id && j.companyId === activeCompanyId))
      );

      setAllCandidates((prev) =>
        prev.map((c) => {
          if (c.companyId !== activeCompanyId) return c;
          const isLinked =
            c.jobId === id || (!c.jobId && c.appliedPosition === target.title);
          if (!isLinked) return c;

          if (replacementJob) {
            return {
              ...c,
              jobId: replacementJob.id,
              appliedPosition: replacementJob.title,
              activityTimeline: [
                {
                  id: `act-${c.id}-${Date.now()}`,
                  date: dateTime,
                  action: `Reassigned from "${target.title}" to "${replacementJob.title}"`,
                  actor,
                },
                ...(c.activityTimeline || []),
              ],
            };
          }

          return {
            ...c,
            jobId: '',
            appliedPosition: 'Unassigned (Requisition Closed)',
            activityTimeline: [
              {
                id: `act-${c.id}-${Date.now()}`,
                date: dateTime,
                action: `Job reference detached ("${target.title}" deleted)`,
                actor,
              },
              ...(c.activityTimeline || []),
            ],
          };
        })
      );

      pushActivity({
        id: `gact-${Date.now()}`,
        type: 'delete',
        title: `Deleted job opening: ${target.title}`,
        detail: replacementJob
          ? `Linked candidates reassigned to ${replacementJob.title}`
          : `${target.department} (${target.id})`,
        timestamp: dateTime,
      });

      addToast(
        replacementJob
          ? `Job deleted and candidates reassigned to "${replacementJob.title}".`
          : `Job "${target.title}" deleted safely.`,
        'info'
      );
    },
    [companyJobsRaw, activeCompanyId, currentUser, pushActivity, addToast]
  );

  // Interview CRUD & Attendance (Company scoped)
  const scheduleInterview = useCallback(
    (formData) => {
      const candidate = companyCandidates.find(
        (c) => c.id === formData.candidateId
      );
      if (!candidate) return;

      const { date, dateTime } = formatDateTimeNow();
      const actor = currentUser?.name || 'HR Recruiter';
      const newId = getNextId(allInterviews, 'INT', 300);

      const newInterview = {
        id: newId,
        companyId: activeCompanyId,
        candidateId: candidate.id,
        candidateName: candidate.name,
        jobId: candidate.jobId || '',
        jobTitle: formData.jobTitle || candidate.appliedPosition,
        round: formData.round,
        date: formData.date,
        time: formData.time,
        mode: formData.mode,
        interviewerName: formData.interviewerName.trim(),
        locationOrLink: formData.locationOrLink.trim(),
        status: formData.status || 'Scheduled',
        feedback: formData.feedback?.trim() || '',
      };

      setAllInterviews((prev) => [newInterview, ...prev]);

      // Automatically move candidate to Interview Scheduled if they are earlier in pipeline
      const earlyStages = ['Applied', 'Screening', 'Shortlisted'];
      const shouldMoveScheduled =
        newInterview.status === 'Scheduled' &&
        earlyStages.includes(candidate.status);
      const shouldMoveAttended =
        newInterview.status === 'Attended' || newInterview.status === 'Completed';

      setAllCandidates((prev) =>
        prev.map((c) => {
          if (c.id !== candidate.id || c.companyId !== activeCompanyId) return c;
          const nextStage = shouldMoveAttended
            ? 'Interview Attended'
            : shouldMoveScheduled
            ? 'Interview Scheduled'
            : c.status;
          const stageChanged = nextStage !== c.status;

          return {
            ...c,
            status: nextStage,
            applicationHistory: stageChanged
              ? [
                  ...(c.applicationHistory || []),
                  {
                    stage: nextStage,
                    date,
                    note: `${newInterview.round} (${newInterview.status}) on ${newInterview.date}.`,
                  },
                ]
              : c.applicationHistory || [],
            activityTimeline: [
              {
                id: `act-${c.id}-${Date.now()}`,
                date: dateTime,
                action: `${newInterview.round} ${newInterview.status.toLowerCase()} for ${newInterview.date} at ${newInterview.time} (${newInterview.interviewerName})`,
                actor,
              },
              ...(c.activityTimeline || []),
            ],
          };
        })
      );

      pushActivity({
        id: `gact-${Date.now()}`,
        type: 'interview',
        title: `Interview scheduled: ${candidate.name}`,
        detail: `${newInterview.round} on ${newInterview.date} · ${newInterview.interviewerName}`,
        timestamp: dateTime,
        candidateId: candidate.id,
      });

      pushNotification({
        id: `notif-${Date.now()}`,
        title: `Interview: ${candidate.name} (${newInterview.round})`,
        message: `${newInterview.date} at ${newInterview.time} · ${newInterview.mode}`,
        time: 'Just now',
        read: false,
        link: '/app/interviews',
      });

      addToast(`Interview scheduled for ${candidate.name}.`, 'success');
      return newInterview;
    },
    [
      companyCandidates,
      allInterviews,
      activeCompanyId,
      currentUser,
      pushActivity,
      pushNotification,
      addToast,
    ]
  );

  const updateInterview = useCallback(
    (interviewId, updates) => {
      const existing = companyInterviews.find((i) => i.id === interviewId);
      if (!existing) return;

      const { date, dateTime } = formatDateTimeNow();
      const actor = currentUser?.name || 'HR Recruiter';
      const nextStatus = updates.status ?? existing.status;
      const statusChanged = nextStatus !== existing.status;

      setAllInterviews((prev) =>
        prev.map((i) =>
          i.id === interviewId && i.companyId === activeCompanyId
            ? { ...i, ...updates }
            : i
        )
      );

      // Keep candidate stage accurate when attendance is recorded
      if (statusChanged || updates.feedback) {
        setAllCandidates((prev) =>
          prev.map((c) => {
            if (c.id !== existing.candidateId || c.companyId !== activeCompanyId) {
              return c;
            }

            let nextCandidateStage = c.status;
            if (
              (nextStatus === 'Attended' || nextStatus === 'Completed') &&
              ['Applied', 'Screening', 'Shortlisted', 'Interview Scheduled'].includes(
                c.status
              )
            ) {
              nextCandidateStage = 'Interview Attended';
            } else if (
              nextStatus === 'Rescheduled' &&
              ['Applied', 'Screening', 'Shortlisted'].includes(c.status)
            ) {
              nextCandidateStage = 'Interview Scheduled';
            }

            const candidateStageChanged = nextCandidateStage !== c.status;
            const actionDetail = statusChanged
              ? `Interview (${existing.round}) marked as ${nextStatus}${
                  updates.feedback ? ` — Feedback: ${updates.feedback}` : ''
                }`
              : `Interview feedback updated for ${existing.round}`;

            return {
              ...c,
              status: nextCandidateStage,
              applicationHistory: candidateStageChanged
                ? [
                    ...(c.applicationHistory || []),
                    {
                      stage: nextCandidateStage,
                      date,
                      note: `Interview attendance recorded as ${nextStatus}.`,
                    },
                  ]
                : c.applicationHistory || [],
              activityTimeline: [
                {
                  id: `act-${c.id}-${Date.now()}`,
                  date: dateTime,
                  action: actionDetail,
                  actor,
                },
                ...(c.activityTimeline || []),
              ],
            };
          })
        );

        pushActivity({
          id: `gact-${Date.now()}`,
          type: 'interview',
          title: `${existing.candidateName}: ${existing.round} → ${nextStatus}`,
          detail: updates.feedback
            ? updates.feedback
            : `${updates.date || existing.date} · ${existing.interviewerName}`,
          timestamp: dateTime,
          candidateId: existing.candidateId,
        });
      }

      addToast('Interview record updated.', 'success');
    },
    [companyInterviews, activeCompanyId, currentUser, pushActivity, addToast]
  );

  const deleteInterview = useCallback(
    (interviewId) => {
      const target = companyInterviews.find((i) => i.id === interviewId);
      if (!target) return;
      setAllInterviews((prev) =>
        prev.filter(
          (i) => !(i.id === interviewId && i.companyId === activeCompanyId)
        )
      );
      addToast('Interview record deleted.', 'info');
    },
    [companyInterviews, activeCompanyId, addToast]
  );

  // Preferences & Data Reset
  const updatePreferences = useCallback(
    (updates, silent = false) => {
      setPreferences((prev) => ({ ...prev, ...updates }));
      if (!silent) addToast('Preferences saved.', 'success');
    },
    [addToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setAllNotifications((prev) =>
      prev.map((n) =>
        n.companyId === activeCompanyId ? { ...n, read: true } : n
      )
    );
  }, [activeCompanyId]);

  const markNotificationRead = useCallback(
    (id) => {
      setAllNotifications((prev) =>
        prev.map((n) =>
          n.id === id && n.companyId === activeCompanyId
            ? { ...n, read: true }
            : n
        )
      );
    },
    [activeCompanyId]
  );

  const resetDemoData = useCallback(() => {
    clearAllSaaSStorage();
    setCompanies(INITIAL_COMPANIES);
    setUsers(INITIAL_USERS);
    setAllJobs(INITIAL_JOBS);
    setAllCandidates(INITIAL_CANDIDATES);
    setAllInterviews(INITIAL_INTERVIEWS);
    setAllActivities(INITIAL_ACTIVITIES);
    setAllNotifications(INITIAL_NOTIFICATIONS);
    setPreferences(DEFAULT_PREFERENCES);
    setSession(null);
    addToast('All multi-company demo data reset to defaults.', 'info');
  }, [addToast]);

  const value = {
    // Auth & tenant
    session,
    currentUser,
    activeCompanyId,
    activeCompany,
    companies,
    users,
    login,
    logout,
    registerCompany,
    switchActiveCompany,
    updateCompanyProfile,
    toggleCompanyStatus,
    updateCurrentUserProfile,

    // Company-isolated data
    candidates: companyCandidates,
    jobs: companyJobs,
    rawJobs: companyJobsRaw,
    interviews: companyInterviews,
    employees: companyEmployees,
    activities: companyActivities,
    notifications: companyNotifications,
    dashboardStats,
    preferences,
    toasts,

    // Platform-wide read-only aggregates for Platform Admin
    allJobs,
    allCandidates,
    allInterviews,

    // Actions
    addToast,
    removeToast,
    addCandidate,
    updateCandidate,
    moveCandidateStage,
    addCandidateNote,
    deleteCandidate,
    addJob,
    updateJob,
    deleteJob,
    scheduleInterview,
    updateInterview,
    deleteInterview,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    updatePreferences,
    markAllNotificationsRead,
    markNotificationRead,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
