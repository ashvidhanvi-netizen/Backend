import React, { useState } from "react";

function Navbar({ onOpenTelemetry }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="site-nav-header" id="navHeader">
        <div className="nav-inner-container">
          <a href="#heroSection" className="brand-logo" aria-label="WorldAid Home">
            <div className="brand-emblem">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="emblem-svg"
              >
                <circle
                  cx="16"
                  cy="16"
                  r="14"
                  stroke="currentColor"
                  strokeWidth="2"
                  opacity="0.3"
                />
                <path
                  d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M2 16h28M16 2c3.5 4.5 5.5 10 5.5 14s-2 9.5-5.5 14c-3.5-4.5-5.5-10-5.5-14s2-9.5 5.5-14z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  opacity="0.6"
                />
                <circle cx="16" cy="16" r="3.5" fill="var(--color-accent-coral)" />
                <circle
                  cx="16"
                  cy="16"
                  r="6"
                  stroke="var(--color-accent-coral)"
                  strokeWidth="1.5"
                  opacity="0.8"
                  className="pulse-ring"
                />
              </svg>
            </div>
            <div className="brand-text-block">
              <span className="brand-title">
                WORLD<span>AID</span>
              </span>
              <span className="brand-sub">GLOBAL HUMANITARIAN PLATFORM</span>
            </div>
          </a>

          <nav className="nav-links-list" aria-label="Primary Navigation">
            <a href="#heroSection" className="nav-link-item active">
              Home
            </a>
            <a href="#globalDataMapSection" className="nav-link-item">
              Global Map
            </a>
            <a href="#liveConditionsSection" className="nav-link-item">
              Live Conditions
            </a>
            <a href="#countryExplorerSection" className="nav-link-item">
              Country Dossier
            </a>
            <a href="#humanitarianNewsSection" className="nav-link-item">
              World News
            </a>
            <a href="#globalClockSection" className="nav-link-item">
              Global Clocks
            </a>
            <a href="#resourcesSection" className="nav-link-item">
              Resources
            </a>
            <a href="#aboutSection" className="nav-link-item">
              About
            </a>
          </nav>

          <div className="nav-actions">
            <button
              id="telemetryToggleBtn"
              className="btn-telemetry-toggle"
              type="button"
              aria-label="Open Live API Telemetry Terminal"
              onClick={onOpenTelemetry}
            >
              <span className="live-beacon-dot"></span>
              <span>API TELEMETRY</span>
            </button>

            <a href="#worldAidExplorer" className="btn-nav-cta">
              <span>Explore Live Data</span>
              <span className="cta-arrow">→</span>
            </a>

            <button
              id="mobileNavToggle"
              className="mobile-nav-btn"
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobileMenuDrawer"
        className={`mobile-menu-drawer ${mobileMenuOpen ? "active" : ""}`}
      >
        <div className="mobile-menu-content">
          <a href="#heroSection" className="mobile-menu-link" onClick={handleLinkClick}>
            Home
          </a>
          <a href="#globalDataMapSection" className="mobile-menu-link" onClick={handleLinkClick}>
            Global Map
          </a>
          <a href="#liveConditionsSection" className="mobile-menu-link" onClick={handleLinkClick}>
            Live Conditions
          </a>
          <a href="#countryExplorerSection" className="mobile-menu-link" onClick={handleLinkClick}>
            Country Dossier
          </a>
          <a href="#humanitarianNewsSection" className="mobile-menu-link" onClick={handleLinkClick}>
            World News
          </a>
          <a href="#globalClockSection" className="mobile-menu-link" onClick={handleLinkClick}>
            Global Clocks
          </a>
          <a href="#resourcesSection" className="mobile-menu-link" onClick={handleLinkClick}>
            Resources
          </a>
          <a href="#aboutSection" className="mobile-menu-link" onClick={handleLinkClick}>
            About
          </a>
          <div className="mobile-menu-cta">
            <a
              href="#worldAidExplorer"
              className="btn-hero-primary"
              style={{ width: "100%", justifyContent: "center" }}
              onClick={handleLinkClick}
            >
              Explore Live Data →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
