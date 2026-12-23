import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  KanbanSquare,
  CalendarClock,
  Briefcase,
  BarChart3,
  UserCheck,
  Building2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Headphones,
  Zap,
  Layers,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import oceanWaves from '../../assets/ocean-waves.jpg';

const SIX_FEATURES = [
  {
    icon: Users,
    title: 'Centralized Candidate Management',
    desc: 'Store candidate profiles, skills, education, interview feedback, and activity timelines inside a single unified workspace.',
  },
  {
    icon: KanbanSquare,
    title: 'Recruitment Pipeline Tracking',
    desc: 'Guide applicants through an 8-stage Kanban pipeline from Applied and Screening through Interview Attended and Selected.',
  },
  {
    icon: CalendarClock,
    title: 'Interview Management',
    desc: 'Schedule HR, Technical, Managerial, and Final rounds while tracking interview attendance separately from scheduling.',
  },
  {
    icon: Briefcase,
    title: 'Job Opening Management',
    desc: 'Publish department requisitions, manage seat counts and INR compensation bands, and safely reassign candidates when closing roles.',
  },
  {
    icon: BarChart3,
    title: 'Hiring Analytics',
    desc: 'Measure conversion rates, monthly application trends, interview attendance rates, and department-wise hiring velocity.',
  },
  {
    icon: UserCheck,
    title: 'HR Team Collaboration',
    desc: 'Invite Company Admins and HR Recruiters into dedicated company workspaces with clear role-based visibility.',
  },
];

const WHY_CHOOSE = [
  {
    icon: Sparkles,
    title: 'Simple and Intuitive Interface',
    desc: 'Designed for daily HR speed—zero clutter, instant search across candidates and roles, and crisp visual hierarchy.',
  },
  {
    icon: ShieldCheck,
    title: 'Company-Based Workspace Separation',
    desc: 'Demonstrates company-based workspaces and frontend data separation so each organization views its own jobs, candidates, and interviews in LocalStorage.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    desc: 'Built-in onboarding workflows, team role assignment, and structured interview scorecards keep hiring managers aligned.',
  },
  {
    icon: Zap,
    title: 'Improved Hiring Efficiency',
    desc: 'Cut spreadsheet handoffs by combining job management, Kanban pipelines, side-by-side comparisons, and analytics.',
  },
];

const SAMPLE_USE_CASES = [
  {
    badge: 'Sample Scenario · SaaS Engineering',
    title: 'Product & Engineering Hiring (ABC Technologies Demo)',
    desc: 'Organize Chennai and Coimbatore requisitions across React UI, Design Systems, and QA Automation while keeping interview scheduling strictly separate from attendance.',
    meta: '3 active roles · 11 sample candidates · 8 pipeline stages',
  },
  {
    badge: 'Sample Scenario · FinTech Scale',
    title: 'Multi-City Technical Recruitment (XYZ Solutions Demo)',
    desc: 'Coordinate Backend Platform and Technical Product roles across Bengaluru, Pune, and Mumbai inside a dedicated tenant workspace without exposing other companies.',
    meta: 'Tenant-isolated jobs, interviews & HR team roles',
  },
  {
    badge: 'Sample Scenario · Data Teams',
    title: 'Structured Candidate Evaluation (Bright Tech Demo)',
    desc: 'Use neutral side-by-side candidate comparison tables and live Recharts funnel analytics to streamline Hyderabad data engineering reviews.',
    meta: 'Side-by-side skill comparison & live Recharts metrics',
  },
];

const SHOWCASE_TABS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    route: '/app/dashboard',
    ctaLabel: 'Open Dashboard',
    leftTitle: 'Candidate Status Distribution (Sample Counts)',
    leftMeta: '11 Total Candidates',
    leftBars: [
      { label: 'Applied', pct: '50%', count: '1' },
      { label: 'Screening', pct: '100%', count: '2' },
      { label: 'Shortlisted', pct: '100%', count: '2' },
      { label: 'Interview Scheduled', pct: '50%', count: '1' },
      { label: 'Interview Attended', pct: '50%', count: '1' },
      { label: 'Selected', pct: '100%', count: '2' },
    ],
    rightTitle: 'Recent Workspace Activity',
    rightMeta: 'Tenant Isolated',
    rightRows: [
      {
        name: 'Aravind Krishnan',
        role: 'Senior Frontend Engineer · Chennai',
        stage: 'Interview Attended',
      },
      {
        name: 'Nandini Rajagopal',
        role: 'Senior Frontend Engineer · Chennai',
        stage: 'Interview Scheduled',
      },
      {
        name: 'Divya Bharathi',
        role: 'Product Designer · Chennai',
        stage: 'Selected',
      },
      {
        name: 'Kiranmayi Sahu',
        role: 'Senior Frontend Engineer · Chennai',
        stage: 'Shortlisted',
      },
    ],
  },
  {
    id: 'candidates',
    label: 'Candidates',
    route: '/app/candidates',
    ctaLabel: 'Open Candidates',
    leftTitle: 'Candidate Pipeline Breakdown',
    leftMeta: 'ABC Technologies Directory',
    leftBars: [
      { label: 'Senior Frontend Engineer (4)', pct: '80%', count: '4' },
      { label: 'Product Designer (3)', pct: '60%', count: '3' },
      { label: 'QA Automation Engineer (3)', pct: '60%', count: '3' },
      { label: 'Talent Acquisition Associate (1)', pct: '25%', count: '1' },
    ],
    rightTitle: 'Sample Applicant Profiles',
    rightMeta: 'Skills & Experience',
    rightRows: [
      {
        name: 'Aravind Krishnan · 5 yrs',
        role: 'React, TypeScript, CSS3 · Chennai',
        stage: 'Interview Attended',
      },
      {
        name: 'Nandini Rajagopal · 6 yrs',
        role: 'React, GraphQL, Testing · Chennai',
        stage: 'Interview Scheduled',
      },
      {
        name: 'Vigneshwar Murugan · 3 yrs',
        role: 'Playwright, Cypress · Coimbatore',
        stage: 'Waiting List',
      },
      {
        name: 'Lavanya Venkatesh · 3 yrs',
        role: 'Figma, UX Research · Chennai',
        stage: 'Applied',
      },
    ],
  },
  {
    id: 'interviews',
    label: 'Interviews',
    route: '/app/interviews',
    ctaLabel: 'Open Interviews',
    leftTitle: 'Attendance Tracking Summary',
    leftMeta: 'Scheduled vs Attended',
    leftBars: [
      { label: 'Attended / Completed', pct: '75%', count: '3' },
      { label: 'Upcoming Scheduled', pct: '25%', count: '1' },
      { label: 'Not Attended (No-Show)', pct: '25%', count: '1' },
      { label: 'Attendance Rate', pct: '60%', count: '60%' },
    ],
    rightTitle: 'Sample Interview Sessions',
    rightMeta: 'Tracked Separately',
    rightRows: [
      {
        name: 'Nandini Rajagopal',
        role: 'Technical Round · Video Call · Karthik S.',
        stage: 'Scheduled',
      },
      {
        name: 'Aravind Krishnan',
        role: 'Technical Round · Video Call · Karthik S.',
        stage: 'Attended',
      },
      {
        name: 'Vigneshwar Murugan',
        role: 'Managerial Round · Video Call · Ashvi N.',
        stage: 'Completed',
      },
      {
        name: 'Harishankar Balaji',
        role: 'HR Round · Phone Screen · Deepika B.',
        stage: 'Not Attended',
      },
    ],
  },
  {
    id: 'pipeline',
    label: 'Pipeline',
    route: '/app/pipeline',
    ctaLabel: 'Open Pipeline',
    leftTitle: '8-Stage Hiring Kanban Columns',
    leftMeta: 'Drag & Drop + Stage Rules',
    leftBars: [
      { label: 'Applied (1) · Screening (2)', pct: '65%', count: '3' },
      { label: 'Shortlisted (2)', pct: '50%', count: '2' },
      { label: 'Interview Scheduled (1) · Attended (1)', pct: '50%', count: '2' },
      { label: 'Selected (2) · Waiting List (1) · Rejected (1)', pct: '90%', count: '4' },
    ],
    rightTitle: 'Stage Progression Highlights',
    rightMeta: 'Live Sync with Dashboard',
    rightRows: [
      {
        name: 'Divya Bharathi',
        role: 'M.Des IIT Bombay · Product Designer',
        stage: 'Selected',
      },
      {
        name: 'Surya Prakash',
        role: '5 yrs React · CEG Guindy',
        stage: 'Selected',
      },
      {
        name: 'Nivetha Soundar',
        role: '4 yrs Design Systems · NIFT Chennai',
        stage: 'Shortlisted',
      },
      {
        name: 'Anjali Menon',
        role: '3 yrs Technical Sourcing · Coimbatore',
        stage: 'Screening',
      },
    ],
  },
];

export default function LandingPage() {
  const { currentUser } = useApp();
  const [activeTabId, setActiveTabId] = useState('dashboard');
  const activeTab =
    SHOWCASE_TABS.find((tab) => tab.id === activeTabId) || SHOWCASE_TABS[0];

  return (
    <div className="hf-pub-stack">
      {/* Hero Section – Logo-Focused Midnight Navy & Cyan Design */}
      <section className="hf-hero hf-hero-logo-stage">
        {/* Flowing Blue Curves & Soft Radial Ambient Lighting */}
        <div className="hf-hero-backdrop" aria-hidden="true">
          <div className="hf-hero-glow-left" />
          <div className="hf-hero-glow-right" />
          <svg
            className="hf-hero-waves-svg"
            viewBox="0 0 1440 620"
            fill="none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="hfWaveStroke1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0284C7" stopOpacity="0" />
                <stop offset="38%" stopColor="#38BDF8" stopOpacity="0.35" />
                <stop offset="72%" stopColor="#BAE6FD" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hfWaveStroke2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0" />
                <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hfWaveFill" x1="720" y1="180" x2="720" y2="620" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#040A17" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M-60 470 C240 350, 480 540, 820 390 C1080 275, 1280 355, 1500 240 L1500 620 L-60 620 Z"
              fill="url(#hfWaveFill)"
            />
            <path
              d="M-60 470 C240 350, 480 540, 820 390 C1080 275, 1280 355, 1500 240"
              stroke="url(#hfWaveStroke1)"
              strokeWidth="1.6"
            />
            <path
              d="M-40 520 C290 410, 560 560, 890 430 C1140 330, 1320 400, 1510 300"
              stroke="url(#hfWaveStroke2)"
              strokeWidth="1.2"
            />
            <path
              d="M-80 210 C240 295, 520 140, 870 225 C1150 290, 1310 175, 1500 130"
              stroke="url(#hfWaveStroke2)"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div className="hf-pub-container hf-hero-grid">
          <div className="hf-hero-copy">
            <span className="hf-hero-pill">
              <Building2 size={14} /> Multi-Company Recruitment SaaS Platform
            </span>
            <h1 className="hf-hero-title hf-serif-heading">
              Smarter Hiring.
              <br />
              Better Teams.
              <br />
              <span className="hf-hero-gradient-line">One Powerful Platform.</span>
            </h1>
            <p className="hf-hero-desc">
              HireFlow helps companies manage job openings, track candidates and
              build dream teams effortlessly.
            </p>
            <div className="hf-hero-ctas">
              <Link to="/register" className="hf-btn hf-btn-icy hf-btn-lg">
                Get Started <ArrowRight size={16} />
              </Link>
              <Link to="/features" className="hf-btn hf-btn-secondary hf-btn-lg">
                Explore Features
              </Link>
            </div>

            <div className="hf-hero-trust">
              <span>
                <Layers size={15} /> Multi-company workspaces
              </span>
              <span>
                <KanbanSquare size={15} /> 8-stage hiring pipeline
              </span>
              <span>
                <ShieldCheck size={15} /> Role-based HR access
              </span>
            </div>
          </div>

          {/* Right Side: Glowing HireFlow Logo Showcase with Orbital Rings */}
          <div className="hf-hero-logo-showcase" aria-label="HireFlow Brand Emblem">
            <div className="hf-logo-ambient-aura" aria-hidden="true" />
            <div className="hf-logo-wave-halo" aria-hidden="true" />

            <div className="hf-orbit-ring hf-orbit-ring-outer" aria-hidden="true">
              <span className="hf-orbit-node hf-orbit-node-a" />
              <span className="hf-orbit-node hf-orbit-node-b" />
            </div>
            <div className="hf-orbit-ring hf-orbit-ring-mid" aria-hidden="true">
              <span className="hf-orbit-node hf-orbit-node-c" />
            </div>
            <div className="hf-orbit-ring hf-orbit-ring-inner" aria-hidden="true" />

            <div className="hf-hero-logo-medallion">
              <svg
                width="108"
                height="108"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="hf-hero-emblem-svg"
                role="img"
                aria-label="HireFlow Logo"
              >
                <defs>
                  <linearGradient id="hfHeroCrystalMark" x1="0" y1="0" x2="48" y2="48">
                    <stop offset="0%" stopColor="#0E2754" />
                    <stop offset="55%" stopColor="#081736" />
                    <stop offset="100%" stopColor="#040C1E" />
                  </linearGradient>
                  <linearGradient id="hfHeroBarCyan" x1="27" y1="13" x2="33" y2="37" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#BAE6FD" />
                    <stop offset="55%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#0284C7" />
                  </linearGradient>
                </defs>
                <rect
                  x="1"
                  y="1"
                  width="46"
                  height="46"
                  rx="11"
                  fill="url(#hfHeroCrystalMark)"
                  stroke="#38BDF8"
                  strokeOpacity="0.65"
                  strokeWidth="1.35"
                />
                <polygon
                  points="24,5 41,15 41,33 24,43 7,33 7,15"
                  stroke="#7DD3FC"
                  strokeOpacity="0.24"
                  strokeWidth="0.9"
                  fill="none"
                />
                <path
                  d="M15 16C15 14.3431 16.3431 13 18 13C19.6569 13 21 14.3431 21 16V34C21 35.6569 19.6569 37 18 37C16.3431 37 15 35.6569 15 34V16Z"
                  fill="#F0F7FF"
                />
                <path
                  d="M27 16C27 14.3431 28.3431 13 30 13C31.6569 13 33 14.3431 33 16V34C33 35.6569 31.6569 37 30 37C28.3431 37 27 35.6569 27 34V16Z"
                  fill="url(#hfHeroBarCyan)"
                />
                <path
                  d="M18 26C22.5 26 23.5 20.5 30 20.5"
                  stroke="#BAE6FD"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="18" cy="16" r="2.3" fill="#0284C7" />
                <circle cx="30" cy="20.5" r="2.8" fill="#E0F2FE" />
              </svg>

              <div className="hf-hero-brand-lockup">
                <span className="hf-hero-brand-name">
                  Hire<span>Flow</span>
                </span>
                <span className="hf-hero-brand-sub">
                  Smart Recruitment &amp; ATS
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six Features Section */}
      <section className="hf-pub-section">
        <div className="hf-pub-container">
          <div className="hf-section-head">
            <span className="hf-section-eyebrow">Platform Capabilities</span>
            <h2 className="hf-serif-heading">
              Built for Every Stage of Modern Recruitment
            </h2>
            <p>
              Six tightly integrated modules designed to give HR teams complete
              command from first application to final offer.
            </p>
          </div>

          <div className="hf-pub-grid-3">
            {SIX_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="hf-pub-card">
                  <div className="hf-pub-icon-box">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* About HireFlow & Live Dashboard Preview Section */}
      <section className="hf-pub-section hf-pub-section-wave">
        <div className="hf-pub-container">
          <div className="hf-section-head">
            <span className="hf-section-eyebrow">About HireFlow</span>
            <h2 className="hf-serif-heading">
              Manage Your Hiring Process with Ease
            </h2>
            <p>
              From job postings to final selection, HireFlow streamlines every
              step of your recruitment journey.
            </p>
          </div>

          {/* Large Glassmorphism Interactive Preview of HireFlow Workspace */}
          <div className="hf-dashboard-showcase">
            <div className="hf-showcase-topbar">
              <div className="hf-showcase-company">
                <Building2 size={15} />
                <span>ABC Technologies · Chennai Workspace</span>
              </div>

              <div className="hf-showcase-controls">
                <div
                  className="hf-showcase-tabs"
                  role="tablist"
                  aria-label="Workspace module preview tabs"
                >
                  {SHOWCASE_TABS.map((tab) => {
                    const isActive = tab.id === activeTab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`hf-showcase-tab ${isActive ? 'active' : ''}`}
                        onClick={() => setActiveTabId(tab.id)}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <Link
                  to={currentUser ? activeTab.route : '/login'}
                  className="hf-showcase-open-link"
                >
                  {currentUser ? activeTab.ctaLabel : `Try ${activeTab.label}`}{' '}
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <div className="hf-showcase-kpis">
              <div className="hf-showcase-kpi">
                <span>Total Applications</span>
                <strong>11</strong>
                <small>Across 3 open roles · 7 seats</small>
              </div>
              <div className="hf-showcase-kpi">
                <span>Interviews Scheduled</span>
                <strong>1</strong>
                <small>Technical Round upcoming</small>
              </div>
              <div className="hf-showcase-kpi">
                <span>Interviews Attended</span>
                <strong>3</strong>
                <small>60% attendance rate</small>
              </div>
              <div className="hf-showcase-kpi">
                <span>Selected Candidates</span>
                <strong>2</strong>
                <small>18% selection rate</small>
              </div>
            </div>

            <div className="hf-showcase-body" role="tabpanel">
              <div className="hf-showcase-panel">
                <div className="hf-showcase-panel-head">
                  <h4>{activeTab.leftTitle}</h4>
                  <span>{activeTab.leftMeta}</span>
                </div>
                <div className="hf-showcase-bars">
                  {activeTab.leftBars.map((bar) => (
                    <div key={bar.label} className="hf-showcase-bar-item">
                      <div className="hf-showcase-bar-meta">
                        <span>{bar.label}</span>
                        <span>{bar.count}</span>
                      </div>
                      <div className="hf-progress-track">
                        <div
                          className="hf-progress-fill"
                          style={{ width: bar.pct }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hf-showcase-panel">
                <div className="hf-showcase-panel-head">
                  <h4>{activeTab.rightTitle}</h4>
                  <span>{activeTab.rightMeta}</span>
                </div>
                <div className="hf-showcase-rows">
                  {activeTab.rightRows.map((row) => (
                    <div key={row.name} className="hf-showcase-row">
                      <div>
                        <div className="hf-showcase-row-name">{row.name}</div>
                        <div className="hf-showcase-row-role">{row.role}</div>
                      </div>
                      <span className="hf-badge badge-shortlisted hf-badge-sm">
                        <span className="hf-badge-dot" /> {row.stage}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose HireFlow Section */}
      <section className="hf-pub-section">
        <div className="hf-pub-container">
          <div className="hf-section-head">
            <span className="hf-section-eyebrow">Why Choose HireFlow?</span>
            <h2 className="hf-serif-heading">
              Engineered for Clarity, Speed & Multi-Team Scale
            </h2>
          </div>

          <div className="hf-pub-grid-4">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="hf-pub-card">
                  <div className="hf-pub-icon-box">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sample HR Use Cases Section */}
      <section className="hf-pub-section hf-pub-section-alt">
        <div className="hf-pub-container">
          <div className="hf-section-head">
            <span className="hf-section-eyebrow">Sample HR Use Cases</span>
            <h2 className="hf-serif-heading">
              How Multi-Company Teams Use HireFlow (Demo Scenarios)
            </h2>
            <p>
              Pre-seeded sample workflows demonstrating multi-tenant recruitment
              operations across fictional organizations.
            </p>
          </div>

          <div className="hf-pub-grid-3">
            {SAMPLE_USE_CASES.map((item) => (
              <article key={item.title} className="hf-pub-card hf-testimonial-card">
                <span className="hf-section-eyebrow">{item.badge}</span>
                <h3>{item.title}</h3>
                <p className="hf-testimonial-quote">{item.desc}</p>
                <div className="hf-testimonial-author">
                  <strong>Demo Workspace Pattern</strong>
                  <span>{item.meta}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="hf-pub-section">
        <div className="hf-pub-container">
          <div className="hf-cta-banner hf-cta-crystal">
            <img
              src={oceanWaves}
              alt=""
              className="hf-cta-wave-bg"
              aria-hidden="true"
            />
            <div className="hf-cta-inner">
              <h2 className="hf-serif-heading">
                Ready to Revolutionize Your Hiring Process?
              </h2>
              <p>
                Launch your company&apos;s dedicated HireFlow workspace or sign in
                with a demo organization to explore every feature.
              </p>
            </div>
            <div className="hf-btn-group hf-cta-actions">
              <Link to="/register" className="hf-btn hf-btn-icy hf-btn-lg">
                Register Your Company <ArrowRight size={16} />
              </Link>
              <Link to="/login" className="hf-btn hf-btn-secondary hf-btn-lg">
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
