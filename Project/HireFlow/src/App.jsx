import React, { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  Outlet,
} from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { USER_ROLES } from './data/constants';

import PublicLayout from './components/PublicLayout';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ToastContainer from './components/ToastContainer';

// Public Pages
import LandingPage from './pages/public/LandingPage';
import AboutPage from './pages/public/AboutPage';
import FeaturesPage from './pages/public/FeaturesPage';
import PricingPage from './pages/public/PricingPage';
import ContactPage from './pages/public/ContactPage';
import RegisterCompanyPage from './pages/public/RegisterCompanyPage';
import LoginPage from './pages/public/LoginPage';

// Workspace Pages
import Dashboard from './pages/Dashboard';
import Candidates from './pages/Candidates';
import CandidateDetails from './pages/CandidateDetails';
import JobManagement from './pages/JobManagement';
import Interviews from './pages/Interviews';
import RecruitmentPipeline from './pages/RecruitmentPipeline';
import CandidateComparison from './pages/CandidateComparison';
import Analytics from './pages/Analytics';
import CompanyProfile from './pages/CompanyProfile';
import TeamManagement from './pages/TeamManagement';
import PlatformAdmin from './pages/PlatformAdmin';
import Settings from './pages/Settings';

function getPageMeta(pathname, companyName) {
  const org = companyName || 'HireFlow';

  if (pathname.startsWith('/app/candidates/')) {
    const id = pathname.split('/')[3] || 'Profile';
    return {
      title: 'Candidate Details',
      subtitle: `${org} · Full profile, interview history & activity timeline`,
      breadcrumbs: [
        { label: org, to: '/app/dashboard' },
        { label: 'Candidates', to: '/app/candidates' },
        { label: id },
      ],
    };
  }
  if (pathname.startsWith('/app/candidates')) {
    return {
      title: 'Candidates',
      subtitle: `${org} · Manage applicants, filters, and candidate profiles`,
      breadcrumbs: [
        { label: org, to: '/app/dashboard' },
        { label: 'Candidates' },
      ],
    };
  }
  if (pathname.startsWith('/app/jobs')) {
    return {
      title: 'Job Management',
      subtitle: `${org} · Create, pause, close, and manage open requisitions`,
      breadcrumbs: [
        { label: org, to: '/app/dashboard' },
        { label: 'Job Management' },
      ],
    };
  }
  if (pathname.startsWith('/app/interviews')) {
    return {
      title: 'Interview Management',
      subtitle: `${org} · Schedule rounds, track attendance & capture feedback`,
      breadcrumbs: [
        { label: org, to: '/app/dashboard' },
        { label: 'Interviews' },
      ],
    };
  }
  if (pathname.startsWith('/app/pipeline')) {
    return {
      title: 'Recruitment Pipeline',
      subtitle: `${org} · 8-stage hiring Kanban board`,
      breadcrumbs: [
        { label: org, to: '/app/dashboard' },
        { label: 'Recruitment Pipeline' },
      ],
    };
  }
  if (pathname.startsWith('/app/compare')) {
    return {
      title: 'Candidate Comparison',
      subtitle: `${org} · Side-by-side comparison of candidate qualifications`,
      breadcrumbs: [
        { label: org, to: '/app/dashboard' },
        { label: 'Candidate Comparison' },
      ],
    };
  }
  if (pathname.startsWith('/app/analytics')) {
    return {
      title: 'Analytics & Reports',
      subtitle: `${org} · Funnel conversion, interview attendance & hiring metrics`,
      breadcrumbs: [
        { label: org, to: '/app/dashboard' },
        { label: 'Analytics' },
      ],
    };
  }
  if (pathname.startsWith('/app/company')) {
    return {
      title: 'Company Profile',
      subtitle: `${org} · Organization details & workspace branding`,
      breadcrumbs: [
        { label: org, to: '/app/dashboard' },
        { label: 'Company Profile' },
      ],
    };
  }
  if (pathname.startsWith('/app/team')) {
    return {
      title: 'HR Team Management',
      subtitle: `${org} · Manage HR employees and workspace roles`,
      breadcrumbs: [
        { label: org, to: '/app/dashboard' },
        { label: 'HR Team' },
      ],
    };
  }
  if (pathname.startsWith('/app/platform')) {
    return {
      title: 'Platform Admin',
      subtitle: 'HireFlow Multi-Company Administration & Tenant Overview',
      breadcrumbs: [
        { label: 'HireFlow Platform', to: '/app/platform' },
        { label: 'Companies' },
      ],
    };
  }
  if (pathname.startsWith('/app/settings')) {
    return {
      title: 'Settings',
      subtitle: `${org} · User profile, preferences, JSON export & demo reset`,
      breadcrumbs: [
        { label: org, to: '/app/dashboard' },
        { label: 'Settings' },
      ],
    };
  }
  return {
    title: 'Dashboard',
    subtitle: `${org} · Smarter Hiring. Better Decisions.`,
    breadcrumbs: [
      { label: org, to: '/app/dashboard' },
      { label: 'Dashboard' },
    ],
  };
}

function RequireAuth() {
  const { currentUser } = useApp();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

function RequireRole({ allowedRoles }) {
  const { currentUser } = useApp();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (!allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/app/dashboard" replace />;
  }
  return <Outlet />;
}

function PublicAuthRedirect({ children }) {
  const { currentUser } = useApp();
  if (currentUser) {
    return (
      <Navigate
        to={
          currentUser.role === USER_ROLES.PLATFORM_ADMIN
            ? '/app/platform'
            : '/app/dashboard'
        }
        replace
      />
    );
  }
  return children;
}

function WorkspaceShell() {
  const location = useLocation();
  const { activeCompany, preferences, updatePreferences } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    Boolean(preferences.sidebarCollapsed)
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setSidebarCollapsed(Boolean(preferences.sidebarCollapsed));
  }, [preferences.sidebarCollapsed]);

  const meta = getPageMeta(location.pathname, activeCompany?.name);

  function handleToggleCollapse() {
    const next = !sidebarCollapsed;
    setSidebarCollapsed(next);
    updatePreferences({ sidebarCollapsed: next }, true);
  }

  return (
    <div
      className={`hf-app-shell ${
        sidebarCollapsed ? 'hf-shell-collapsed' : ''
      }`}
    >
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={handleToggleCollapse}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="hf-main-area">
        <Header
          title={meta.title}
          subtitle={meta.subtitle}
          breadcrumbs={meta.breadcrumbs}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="hf-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route
              path="/register"
              element={
                <PublicAuthRedirect>
                  <RegisterCompanyPage />
                </PublicAuthRedirect>
              }
            />
            <Route
              path="/login"
              element={
                <PublicAuthRedirect>
                  <LoginPage />
                </PublicAuthRedirect>
              }
            />
          </Route>

          {/* Protected Multi-Company Workspace Routes */}
          <Route element={<RequireAuth />}>
            <Route path="/app" element={<WorkspaceShell />}>
              <Route index element={<Navigate to="/app/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="candidates" element={<Candidates />} />
              <Route path="candidates/:id" element={<CandidateDetails />} />
              <Route path="jobs" element={<JobManagement />} />
              <Route path="interviews" element={<Interviews />} />
              <Route path="pipeline" element={<RecruitmentPipeline />} />
              <Route path="compare" element={<CandidateComparison />} />
              <Route path="settings" element={<Settings />} />

              {/* Company Admin + Platform Admin Routes */}
              <Route
                element={
                  <RequireRole
                    allowedRoles={[
                      USER_ROLES.COMPANY_ADMIN,
                      USER_ROLES.PLATFORM_ADMIN,
                    ]}
                  />
                }
              >
                <Route path="analytics" element={<Analytics />} />
                <Route path="company" element={<CompanyProfile />} />
                <Route path="team" element={<TeamManagement />} />
              </Route>

              {/* Platform Admin Only Route */}
              <Route
                element={
                  <RequireRole allowedRoles={[USER_ROLES.PLATFORM_ADMIN]} />
                }
              >
                <Route path="platform" element={<PlatformAdmin />} />
              </Route>
            </Route>
          </Route>

          {/* Legacy Path Redirects */}
          <Route path="/dashboard" element={<Navigate to="/app/dashboard" replace />} />
          <Route path="/candidates" element={<Navigate to="/app/candidates" replace />} />
          <Route path="/jobs" element={<Navigate to="/app/jobs" replace />} />
          <Route path="/pipeline" element={<Navigate to="/app/pipeline" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}
