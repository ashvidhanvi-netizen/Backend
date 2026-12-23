import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export function PublicHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleGetStarted = () => {
    setMenuOpen(false);
    navigate('/register');
  };

  return (
    <>
      <header className={`public-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container public-header-inner">
          <Link to="/" aria-label="DecisionDesk Home" onClick={() => setMenuOpen(false)}>
            <BrandLogo />
          </Link>

          <nav className="public-nav" aria-label="Primary navigation">
            <a href="#categories" className="public-nav-link">Categories</a>
            <a href="#how-it-works" className="public-nav-link">How It Works</a>
            <a href="#benefits" className="public-nav-link">Benefits</a>
            <Link to="/explore" className="public-nav-link">Explore</Link>
          </nav>

          <div className="public-header-actions">
            <Link to="/login" className="btn btn-ghost btn-sm">Sign In</Link>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleGetStarted}>
              Get Started
            </button>
          </div>

          <button
            type="button"
            className="icon-btn mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-nav-drawer">
          <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How It Works</a>
          <a href="#benefits" onClick={() => setMenuOpen(false)}>Benefits</a>
          <Link to="/explore" onClick={() => setMenuOpen(false)}>Explore Comparisons</Link>
          <div className="mobile-nav-drawer-actions">
            <Link to="/login" className="btn btn-outline btn-sm" onClick={() => setMenuOpen(false)}>
              Sign In
            </Link>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleGetStarted}>
              Get Started
            </button>
          </div>
        </div>
      )}
    </>
  );
}
