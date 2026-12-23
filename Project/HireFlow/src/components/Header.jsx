import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Bell,
  Search,
  Menu,
  CheckCheck,
  User,
  Briefcase,
  ChevronRight,
  Building2,
  LogOut,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { USER_ROLES } from '../data/constants';
import StatusBadge from './StatusBadge';

function getInitials(name) {
  return String(name || 'HF')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function Header({
  title,
  subtitle,
  breadcrumbs = [],
  onOpenMobileMenu,
}) {
  const navigate = useNavigate();
  const {
    currentUser,
    activeCompany,
    companies,
    candidates,
    jobs,
    notifications,
    switchActiveCompany,
    logout,
    markAllNotificationsRead,
    markNotificationRead,
  } = useApp();

  const [globalQuery, setGlobalQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const searchRef = useRef(null);
  const notifRef = useRef(null);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return { candidates: [], jobs: [] };

    const matchedCandidates = candidates
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.appliedPosition.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q) ||
          c.skills.some((s) => s.toLowerCase().includes(q))
      )
      .slice(0, 5);

    const matchedJobs = jobs
      .filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.department.toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q)
      )
      .slice(0, 3);

    return { candidates: matchedCandidates, jobs: matchedJobs };
  }, [globalQuery, candidates, jobs]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const hasResults =
    searchResults.candidates.length > 0 || searchResults.jobs.length > 0;

  const isPlatformAdmin = currentUser?.role === USER_ROLES.PLATFORM_ADMIN;

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="hf-header">
      <div className="hf-header-left">
        <button
          type="button"
          className="hf-mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="hf-header-titles">
          {breadcrumbs.length > 0 && (
            <nav className="hf-breadcrumbs" aria-label="Breadcrumb">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.label}>
                  {idx > 0 && (
                    <ChevronRight
                      size={12}
                      className="hf-breadcrumb-sep"
                      aria-hidden="true"
                    />
                  )}
                  {crumb.to ? (
                    <Link to={crumb.to} className="hf-breadcrumb-link">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="hf-breadcrumb-current">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}
          <div className="hf-title-company-row">
            <h1 className="hf-page-title">{title}</h1>
            {activeCompany && (
              <span className="hf-header-company-pill">
                <Building2 size={12} /> {activeCompany.name}
              </span>
            )}
          </div>
          {subtitle && <p className="hf-page-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="hf-header-right">
        {/* Platform Admin only Company Switcher */}
        {isPlatformAdmin && companies.length > 0 && (
          <div className="hf-company-switcher">
            <label htmlFor="platform-company-switch" className="sr-only">
              Switch active company workspace
            </label>
            <select
              id="platform-company-switch"
              value={activeCompany?.id || ''}
              onChange={(e) => switchActiveCompany(e.target.value)}
              className="hf-select hf-switcher-select"
              title="Switch company workspace (Platform Admin)"
            >
              {companies.map((comp) => (
                <option key={comp.id} value={comp.id}>
                  Workspace: {comp.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="hf-global-search" ref={searchRef}>
          <Search
            size={16}
            className="hf-global-search-icon"
            aria-hidden="true"
          />
          <input
            type="text"
            value={globalQuery}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => {
              setGlobalQuery(e.target.value);
              setSearchFocused(true);
            }}
            placeholder={`Search ${activeCompany?.name || 'workspace'}...`}
            aria-label="Global workspace search"
            className="hf-global-search-input"
          />

          {searchFocused && globalQuery.trim() && (
            <div className="hf-search-dropdown" role="listbox">
              {!hasResults ? (
                <div className="hf-search-empty">
                  No matches in {activeCompany?.name} for &ldquo;{globalQuery}&rdquo;
                </div>
              ) : (
                <>
                  {searchResults.candidates.length > 0 && (
                    <div className="hf-search-group">
                      <div className="hf-search-group-title">Candidates</div>
                      {searchResults.candidates.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          className="hf-search-item"
                          onClick={() => {
                            setSearchFocused(false);
                            setGlobalQuery('');
                            navigate(`/app/candidates/${c.id}`);
                          }}
                        >
                          <User size={15} className="hf-muted-icon" />
                          <div className="hf-search-item-info">
                            <span className="hf-search-item-title">{c.name}</span>
                            <span className="hf-search-item-sub">
                              {c.appliedPosition} · {c.location}
                            </span>
                          </div>
                          <StatusBadge status={c.status} size="sm" />
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.jobs.length > 0 && (
                    <div className="hf-search-group">
                      <div className="hf-search-group-title">Job Openings</div>
                      {searchResults.jobs.map((j) => (
                        <button
                          key={j.id}
                          type="button"
                          className="hf-search-item"
                          onClick={() => {
                            setSearchFocused(false);
                            setGlobalQuery('');
                            navigate('/app/jobs');
                          }}
                        >
                          <Briefcase size={15} className="hf-muted-icon" />
                          <div className="hf-search-item-info">
                            <span className="hf-search-item-title">{j.title}</span>
                            <span className="hf-search-item-sub">
                              {j.department} · {j.location}
                            </span>
                          </div>
                          <StatusBadge status={j.status} size="sm" />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        <div className="hf-notif-wrap" ref={notifRef}>
          <button
            type="button"
            className="hf-header-icon-btn"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="View notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="hf-notif-badge">{unreadCount}</span>
            )}
          </button>

          {notifOpen && (
            <div className="hf-notif-popover">
              <div className="hf-notif-header">
                <span>Notifications ({unreadCount} unread)</span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    className="hf-text-btn"
                    onClick={markAllNotificationsRead}
                  >
                    <CheckCheck size={14} /> Mark all read
                  </button>
                )}
              </div>

              <div className="hf-notif-list">
                {notifications.length === 0 ? (
                  <div className="hf-search-empty">You are all caught up.</div>
                ) : (
                  notifications.slice(0, 6).map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      className={`hf-notif-item ${!n.read ? 'hf-notif-unread' : ''}`}
                      onClick={() => {
                        markNotificationRead(n.id);
                        setNotifOpen(false);
                        if (n.link) navigate(n.link);
                      }}
                    >
                      <div className="hf-notif-item-title">{n.title}</div>
                      <div className="hf-notif-item-msg">{n.message}</div>
                      <div className="hf-notif-item-time">{n.time}</div>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className="hf-user-chip"
          onClick={() => navigate('/app/settings')}
          title="User Profile & Settings"
        >
          <div className="hf-avatar">{getInitials(currentUser?.name)}</div>
          <div className="hf-user-meta">
            <span className="hf-user-name">{currentUser?.name}</span>
            <span className="hf-user-role">{currentUser?.role}</span>
          </div>
        </button>

        <button
          type="button"
          className="hf-header-icon-btn"
          onClick={handleLogout}
          title="Logout"
          aria-label="Logout"
        >
          <LogOut size={17} />
        </button>
      </div>
    </header>
  );
}
