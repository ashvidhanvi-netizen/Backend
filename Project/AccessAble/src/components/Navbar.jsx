import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Compass,
  LayoutDashboard,
  Bookmark,
  User,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import Logo from './Logo';
import ConfirmModal from './ConfirmModal';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { getUserInitials } from '../utils/accessibility';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { savedIds } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  const handleConfirmLogout = () => {
    setConfirmLogout(false);
    logout();
    showToast('You have signed out of your demonstration session.', 'info');
    navigate('/login', { replace: true });
  };

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/explore', label: 'Explore Places', icon: Compass },
    {
      to: '/saved',
      label: 'Saved',
      icon: Bookmark,
      count: savedIds.length,
    },
    { to: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <>
      <header className="navbar">
        <div className="container navbar__inner">
          <Link to="/dashboard" className="navbar__brand" aria-label="AccessAble home">
            <Logo size={36} showTagline={false} />
          </Link>

          <nav className="navbar__links" aria-label="Main navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'is-active' : ''}`
                  }
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.count > 0 && (
                    <span className="navbar__badge" aria-label={`${item.count} saved`}>
                      {item.count}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="navbar__actions">
            <Link to="/profile" className="navbar__user" aria-label="View profile">
              <span className="navbar__avatar" aria-hidden="true">
                {getUserInitials(user?.fullName)}
              </span>
              <span className="navbar__username">{user?.fullName?.split(' ')[0] || 'Guest'}</span>
            </Link>
            <button
              type="button"
              className="btn btn--outline btn--sm navbar__logout"
              onClick={() => setConfirmLogout(true)}
            >
              <LogOut size={15} aria-hidden="true" />
              <span>Logout</span>
            </button>

            <button
              type="button"
              className="navbar__toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-nav" className="navbar__mobile" role="navigation" aria-label="Mobile navigation">
            <div className="container navbar__mobile-inner">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `navbar__mobile-link ${isActive ? 'is-active' : ''}`
                    }
                  >
                    <Icon size={18} aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.count > 0 && <span className="navbar__badge">{item.count}</span>}
                  </NavLink>
                );
              })}
              <button
                type="button"
                className="navbar__mobile-link navbar__mobile-logout"
                onClick={() => {
                  setMenuOpen(false);
                  setConfirmLogout(true);
                }}
              >
                <LogOut size={18} aria-hidden="true" />
                <span>Logout ({user?.fullName?.split(' ')[0] || 'User'})</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <ConfirmModal
        open={confirmLogout}
        title="Sign out of AccessAble?"
        description="Your saved places, preferences, and demonstration reviews remain stored in this browser for when you sign back in."
        confirmLabel="Sign Out"
        onConfirm={handleConfirmLogout}
        onCancel={() => setConfirmLogout(false)}
      />
    </>
  );
}
