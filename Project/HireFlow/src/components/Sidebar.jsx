import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  KanbanSquare,
  CalendarClock,
  BarChart3,
  GitCompare,
  Building2,
  UserCog,
  ShieldCheck,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import Logo from './Logo';
import { useApp } from '../context/AppContext';
import { USER_ROLES } from '../data/constants';

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const { currentUser, activeCompany } = useApp();
  const role = currentUser?.role;

  const isPlatformAdmin = role === USER_ROLES.PLATFORM_ADMIN;
  const isCompanyAdmin = role === USER_ROLES.COMPANY_ADMIN;

  const recruitmentNav = [
    { to: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard, show: true },
    { to: '/app/candidates', label: 'Candidates', icon: Users, show: true },
    { to: '/app/jobs', label: 'Job Management', icon: Briefcase, show: true },
    { to: '/app/interviews', label: 'Interviews', icon: CalendarClock, show: true },
    { to: '/app/pipeline', label: 'Recruitment Pipeline', icon: KanbanSquare, show: true },
    { to: '/app/compare', label: 'Candidate Comparison', icon: GitCompare, show: true },
    {
      to: '/app/analytics',
      label: 'Analytics',
      icon: BarChart3,
      show: isPlatformAdmin || isCompanyAdmin,
    },
  ].filter((item) => item.show);

  const organizationNav = [
    {
      to: '/app/platform',
      label: 'Platform Admin',
      icon: ShieldCheck,
      show: isPlatformAdmin,
    },
    {
      to: '/app/company',
      label: 'Company Profile',
      icon: Building2,
      show: isPlatformAdmin || isCompanyAdmin,
    },
    {
      to: '/app/team',
      label: 'HR Team',
      icon: UserCog,
      show: isPlatformAdmin || isCompanyAdmin,
    },
    { to: '/app/settings', label: 'Settings', icon: Settings, show: true },
  ].filter((item) => item.show);

  return (
    <>
      {mobileOpen && (
        <div
          className="hf-sidebar-overlay"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`hf-sidebar ${collapsed ? 'hf-sidebar-collapsed' : ''} ${
          mobileOpen ? 'hf-sidebar-mobile-open' : ''
        }`}
        aria-label="Workspace navigation"
      >
        <div className="hf-sidebar-top">
          <NavLink
            to="/app/dashboard"
            className="hf-sidebar-brand"
            onClick={onCloseMobile}
          >
            <Logo compact={collapsed} showTagline={!collapsed} />
          </NavLink>

          <button
            type="button"
            className="hf-sidebar-close-mobile"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        {!collapsed && activeCompany && (
          <div className="hf-sidebar-tenant-badge">
            <Building2 size={14} className="hf-tenant-icon" />
            <div className="hf-tenant-text">
              <span className="hf-tenant-name">{activeCompany.name}</span>
              <span className="hf-tenant-loc">{activeCompany.location}</span>
            </div>
          </div>
        )}

        <nav className="hf-sidebar-nav">
          <div className="hf-nav-section">
            {!collapsed && <span className="hf-nav-label">Recruitment</span>}
            <ul className="hf-nav-list">
              {recruitmentNav.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onCloseMobile}
                      title={collapsed ? item.label : undefined}
                      className={({ isActive }) =>
                        `hf-nav-link ${isActive ? 'hf-nav-link-active' : ''}`
                      }
                    >
                      <Icon size={18} strokeWidth={2} className="hf-nav-icon" />
                      {!collapsed && <span className="hf-nav-text">{item.label}</span>}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="hf-nav-section">
            {!collapsed && <span className="hf-nav-label">Organization</span>}
            <ul className="hf-nav-list">
              {organizationNav.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onCloseMobile}
                      title={collapsed ? item.label : undefined}
                      className={({ isActive }) =>
                        `hf-nav-link ${isActive ? 'hf-nav-link-active' : ''}`
                      }
                    >
                      <Icon size={18} strokeWidth={2} className="hf-nav-icon" />
                      {!collapsed && <span className="hf-nav-text">{item.label}</span>}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        <div className="hf-sidebar-footer">
          <button
            type="button"
            className="hf-collapse-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
            {!collapsed && <span>Collapse Sidebar</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
