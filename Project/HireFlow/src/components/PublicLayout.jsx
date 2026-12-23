import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { useApp } from '../context/AppContext';

const PUBLIC_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Contact' },
];

export default function PublicLayout() {
  const { currentUser } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="hf-public-shell">
      <div className="hf-starfield" aria-hidden="true" />

      <header className="hf-pub-header">
        <div className="hf-pub-container hf-pub-header-inner">
          <Link to="/" className="hf-pub-brand" onClick={() => setMenuOpen(false)}>
            <Logo showTagline />
          </Link>

          <nav className="hf-pub-nav" aria-label="Public navigation">
            {PUBLIC_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `hf-pub-link ${isActive ? 'hf-pub-link-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hf-pub-actions">
            {currentUser ? (
              <Link to="/app/dashboard" className="hf-btn hf-btn-icy">
                Open Workspace <ArrowRight size={15} />
              </Link>
            ) : (
              <>
                <Link to="/login" className="hf-btn hf-btn-secondary">
                  Login
                </Link>
                <Link to="/register" className="hf-btn hf-btn-icy">
                  Register Your Company
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="hf-pub-mobile-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle public navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="hf-pub-mobile-menu">
            {PUBLIC_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `hf-pub-mobile-link ${isActive ? 'hf-pub-link-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="hf-pub-mobile-ctas">
              {currentUser ? (
                <Link
                  to="/app/dashboard"
                  className="hf-btn hf-btn-icy"
                  onClick={() => setMenuOpen(false)}
                >
                  Open Workspace
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="hf-btn hf-btn-secondary"
                    onClick={() => setMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="hf-btn hf-btn-icy"
                    onClick={() => setMenuOpen(false)}
                  >
                    Register Your Company
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="hf-pub-main">
        <Outlet />
      </main>

      <footer className="hf-pub-footer">
        <div className="hf-pub-container hf-pub-footer-grid">
          <div>
            <Logo showTagline />
            <p className="hf-pub-footer-desc">
              Multi-company Recruitment & Applicant Tracking Platform crafted for
              modern HR teams to hire with clarity and precision.
            </p>
          </div>
          <div>
            <h4>Platform</h4>
            <ul>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/about">About HireFlow</Link></li>
              <li><Link to="/contact">Contact Sales</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get Started</h4>
            <ul>
              <li><Link to="/register">Register Your Company</Link></li>
              <li><Link to="/login">Workspace Login</Link></li>
            </ul>
          </div>
        </div>
        <div className="hf-pub-container hf-pub-footer-bottom">
          <span>© 2026 HireFlow SaaS Platform. Frontend Demonstration Edition.</span>
          <span>Smarter Hiring. Better Teams.</span>
        </div>
      </footer>
    </div>
  );
}
