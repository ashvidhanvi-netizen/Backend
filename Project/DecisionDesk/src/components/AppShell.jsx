import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  Compass,
  GitCompareArrows,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CategoryIcon } from './CategoryIcon';
import { CompareTray } from './CompareTray';
import { CATEGORIES } from '../data/categories';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

export function AppShell({ title, children, showCompareTray = true }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [topQuery, setTopQuery] = useState('');
  const { activeSelection, savedComparisons, showToast } = useApp();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Member';
  const email = user?.email || '';
  const initials = displayName
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');

  const handleLogout = async () => {
    await signOut();
    setSidebarOpen(false);
    showToast('You have been signed out.', 'info');
    navigate('/login', { replace: true });
  };

  const handleTopSearch = (e) => {
    e.preventDefault();
    const q = topQuery.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
    setTopQuery('');
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'is-open' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside className={`app-sidebar ${sidebarOpen ? 'is-open' : ''}`} aria-label="Workspace sidebar">
        <div className="sidebar-header">
          <Link to="/dashboard" onClick={() => setSidebarOpen(false)}>
            <BrandLogo size="sm" />
          </Link>
          <button
            type="button"
            className="icon-btn topbar-menu-btn"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div>
            <div className="sidebar-group-label">Workspace</div>
            <div className="sidebar-links">
              <NavLink
                to="/dashboard"
                className={({ isActive }) => `sidebar-link ${isActive ? 'is-active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </NavLink>
              <NavLink
                to="/search"
                className={({ isActive }) => `sidebar-link ${isActive ? 'is-active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Search size={18} />
                <span>Global Search</span>
              </NavLink>
              <NavLink
                to="/explore"
                className={({ isActive }) => `sidebar-link ${isActive ? 'is-active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Compass size={18} />
                <span>Browse Categories</span>
              </NavLink>
              <NavLink
                to="/compare"
                className={({ isActive }) => `sidebar-link ${isActive ? 'is-active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <GitCompareArrows size={18} />
                <span>Compare Engine</span>
                {activeSelection.itemIds.length > 0 && (
                  <span className="sidebar-badge">{activeSelection.itemIds.length}</span>
                )}
              </NavLink>
              <NavLink
                to="/saved"
                className={({ isActive }) => `sidebar-link ${isActive ? 'is-active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Bookmark size={18} />
                <span>My Comparisons</span>
                {savedComparisons.length > 0 && (
                  <span className="sidebar-badge" style={{ background: '#f3e4e8', color: '#4a0e22' }}>
                    {savedComparisons.length}
                  </span>
                )}
              </NavLink>
              <NavLink
                to="/profile"
                className={({ isActive }) => `sidebar-link ${isActive ? 'is-active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <User size={18} />
                <span>Profile</span>
              </NavLink>
              <NavLink
                to="/settings"
                className={({ isActive }) => `sidebar-link ${isActive ? 'is-active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Settings size={18} />
                <span>Settings</span>
              </NavLink>
            </div>
          </div>

          <div>
            <div className="sidebar-group-label">Quick Search</div>
            <div className="sidebar-links">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/search?category=${cat.id}`}
                  className="sidebar-link"
                  onClick={() => setSidebarOpen(false)}
                >
                  <CategoryIcon name={cat.iconName} size={17} />
                  <span>{cat.shortName}</span>
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user-card">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={displayName}
                className="user-avatar"
                style={{ objectFit: 'cover' }}
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="user-avatar">{initials || 'DD'}</div>
            )}
            <div className="user-meta">
              <div className="user-name">{displayName}</div>
              <div className="user-role">{email || 'Demo Account'}</div>
            </div>
          </div>
          <button type="button" className="btn btn-outline btn-sm btn-block" onClick={handleLogout}>
            <LogOut size={15} />
            Log Out
          </button>
        </div>
      </aside>

      <div className="app-main">
        <header className="app-topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn topbar-menu-btn"
              aria-label="Open navigation menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={21} />
            </button>
            <span className="topbar-title">{title}</span>
          </div>

          <form className="topbar-search-form" onSubmit={handleTopSearch}>
            <Search size={15} className="input-icon" style={{ left: 11 }} />
            <input
              type="search"
              className="input topbar-search-input"
              placeholder="Search companies, Chennai, laptops…"
              value={topQuery}
              onChange={(e) => setTopQuery(e.target.value)}
              aria-label="Quick global search"
            />
          </form>

          <div className="topbar-actions">
            <Link to="/compare" className="btn btn-primary btn-sm">
              <GitCompareArrows size={15} />
              <span>Compare ({activeSelection.itemIds.length})</span>
            </Link>
          </div>
        </header>

        <main className="app-content">{children}</main>
      </div>

      {showCompareTray && <CompareTray />}
    </div>
  );
}
