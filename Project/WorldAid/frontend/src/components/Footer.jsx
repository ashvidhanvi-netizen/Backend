import React from "react";

function Footer({ onOpenTelemetry }) {
  return (
    <footer className="site-footer">
      <div className="content-container">
        <div className="footer-top-row">
          <div className="footer-brand-column">
            <div className="brand-logo" style={{ marginBottom: "14px" }}>
              <div
                className="brand-emblem"
                style={{ width: "28px", height: "28px" }}
              >
                <svg viewBox="0 0 32 32" fill="none" className="emblem-svg">
                  <circle
                    cx="16"
                    cy="16"
                    r="14"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r="3.5"
                    fill="var(--color-accent-coral)"
                  />
                </svg>
              </div>
              <div className="brand-text-block">
                <span className="brand-title">
                  WORLD<span>AID</span>
                </span>
              </div>
            </div>
            <p className="footer-tagline">Know Where Help Is Needed.</p>
            <p
              style={{
                fontSize: "0.82rem",
                color: "var(--text-dim)",
                maxWidth: "320px",
                lineHeight: 1.5,
              }}
            >
              A full-stack React &amp; Express humanitarian intelligence platform
              demonstrating five verified API integrations for global emergency
              awareness.
            </p>
          </div>

          <div className="footer-links-column">
            <span className="footer-col-title">PLATFORM NAVIGATION</span>
            <a href="#heroSection" className="footer-link">
              Home Overview
            </a>
            <a href="#globalDataMapSection" className="footer-link">
              Interactive Map
            </a>
            <a href="#liveConditionsSection" className="footer-link">
              Live Weather Realities
            </a>
            <a href="#countryExplorerSection" className="footer-link">
              Country Intelligence
            </a>
            <a href="#humanitarianNewsSection" className="footer-link">
              Humanitarian Wire
            </a>
          </div>

          <div className="footer-links-column">
            <span className="footer-col-title">INTEGRATED APIS</span>
            <span className="api-attribution-tag">
              API 1: Open-Meteo Forecast
            </span>
            <span className="api-attribution-tag">
              API 2: REST Countries v3.1
            </span>
            <span className="api-attribution-tag">API 3: Global Wire Feed</span>
            <span className="api-attribution-tag">
              API 4: Open-Meteo Geocoding
            </span>
            <span className="api-attribution-tag">
              API 5: Intl Atomic Timezone Engine
            </span>
          </div>

          <div className="footer-status-column">
            <span className="footer-col-title">CONSOLE EVALUATION</span>
            <p
              style={{
                fontSize: "0.82rem",
                color: "var(--text-muted)",
                marginBottom: "12px",
              }}
            >
              Press{" "}
              <code
                style={{
                  color: "var(--color-accent-coral)",
                  background: "rgba(255,107,107,0.1)",
                  padding: "2px 6px",
                  borderRadius: "4px",
                }}
              >
                F12
              </code>{" "}
              to inspect labeled API outputs in DevTools.
            </p>
            <button
              id="footerTelemetryBtn"
              className="btn-footer-telemetry"
              type="button"
              onClick={onOpenTelemetry}
            >
              <span>● Open Live Telemetry Terminal</span>
            </button>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div className="footer-copy">
            © 2026 WorldAid Humanitarian Intelligence Platform. All rights
            reserved.
          </div>
          <div className="footer-live-status">
            <span className="status-pulse-dot"></span>
            <span>5/5 API Streams Operational • Full-Stack React + Express</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
