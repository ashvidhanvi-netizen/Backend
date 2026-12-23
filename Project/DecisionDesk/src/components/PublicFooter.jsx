import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export function PublicFooter() {
  return (
    <footer className="public-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <BrandLogo />
            <p>
              A smart comparison and decision-support platform built to turn complex
              options into clear, confident choices — all in one calm workspace.
            </p>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><Link to="/explore?category=colleges">Colleges</Link></li>
              <li><Link to="/explore?category=companies">Companies</Link></li>
              <li><Link to="/explore?category=travel">Travel Destinations</Link></li>
              <li><Link to="/explore?category=electronics">Electronics</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/explore">Explore All</Link></li>
              <li><Link to="/compare">Side-by-Side Compare</Link></li>
              <li><Link to="/saved">My Comparisons</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Access</h4>
            <ul>
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/register">Create Account</Link></li>
              <li><Link to="/forgot-password">Forgot Password</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 DecisionDesk. Frontend portfolio showcase powered by sample data & LocalStorage.</span>
          <span>No backend, external APIs, or real account storage used.</span>
        </div>
      </div>
    </footer>
  );
}
