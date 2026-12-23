import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Layers, Target, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <section className="hf-pub-section">
      <div className="hf-pub-container hf-pub-stack">
        <div className="hf-section-head">
          <span className="hf-section-eyebrow">About HireFlow</span>
          <h1>Purpose-Built Recruitment Operations for Growing Companies</h1>
          <p>
            HireFlow unifies requisition planning, applicant tracking, interview
            attendance, and HR team collaboration in one structured multi-tenant
            workspace.
          </p>
        </div>

        <div className="hf-pub-grid-3">
          <article className="hf-pub-card">
            <div className="hf-pub-icon-box">
              <Building2 size={20} />
            </div>
            <h3>Multi-Company Architecture</h3>
            <p>
              Every registered organization operates in its own isolated tenant
              workspace—keeping jobs, candidates, interviews, and HR employees
              strictly separated.
            </p>
          </article>

          <article className="hf-pub-card">
            <div className="hf-pub-icon-box">
              <Target size={20} />
            </div>
            <h3>Transparent Interview Tracking</h3>
            <p>
              HireFlow separates interview scheduling from actual attendance so
              recruiters always know who attended, who rescheduled, and why.
            </p>
          </article>

          <article className="hf-pub-card">
            <div className="hf-pub-icon-box">
              <Layers size={20} />
            </div>
            <h3>API-Ready Frontend Foundation</h3>
            <p>
              Engineered with a clean service layer separating authentication,
              tenant storage, and analytics from UI components for smooth REST API
              integration.
            </p>
          </article>
        </div>

        <div className="hf-cta-banner">
          <div>
            <h2>Ready to launch your company workspace?</h2>
            <p>Register your organization or explore pre-seeded demo companies.</p>
          </div>
          <div className="hf-btn-group">
            <Link to="/register" className="hf-btn hf-btn-icy">
              Register Your Company <ArrowRight size={15} />
            </Link>
            <Link to="/login" className="hf-btn hf-btn-secondary">
              Workspace Login
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
