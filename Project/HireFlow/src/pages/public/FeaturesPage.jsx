import React from 'react';
import { Link } from 'react-router-dom';
import {
  KanbanSquare,
  CalendarClock,
  GitCompare,
  BarChart3,
  UserCog,
  ShieldCheck,
  Briefcase,
  Users,
} from 'lucide-react';

const FEATURE_LIST = [
  {
    icon: ShieldCheck,
    title: 'Multi-Tenant Company Isolation',
    desc: 'Companies only access their own candidates, jobs, interviews, and HR team data.',
  },
  {
    icon: UserCog,
    title: 'Role-Based Navigation',
    desc: 'Dedicated experiences for Platform Admin, Company Admin / HR Manager, and HR Recruiter roles.',
  },
  {
    icon: Briefcase,
    title: 'Requisition Lifecycle',
    desc: 'Create, edit, pause, close, or safely delete jobs with linked-candidate reassignment.',
  },
  {
    icon: Users,
    title: 'Rich Candidate Directory',
    desc: 'Filter by job, stage, and experience years, sort columns, and view full timelines.',
  },
  {
    icon: CalendarClock,
    title: 'Interview & Attendance Tracking',
    desc: 'Schedule HR, Technical, Managerial, and Final rounds while tracking attendance separately.',
  },
  {
    icon: KanbanSquare,
    title: '8-Stage Recruitment Kanban',
    desc: 'Drag-and-drop or update stages across Applied, Screening, Shortlisted, Interview Scheduled, Interview Attended, Selected, Waiting List, and Rejected.',
  },
  {
    icon: GitCompare,
    title: 'Neutral Candidate Comparison',
    desc: 'Compare two candidates side-by-side on skills, experience, education, and stage.',
  },
  {
    icon: BarChart3,
    title: 'Live Company Analytics',
    desc: 'Dynamic Recharts dashboards for funnel conversion, attendance rate, and department volume.',
  },
];

export default function FeaturesPage() {
  return (
    <section className="hf-pub-section">
      <div className="hf-pub-container hf-pub-stack">
        <div className="hf-section-head">
          <span className="hf-section-eyebrow">Platform Capabilities</span>
          <h1>Everything Your HR Team Needs in One Workspace</h1>
          <p>
            Explore the modules built into HireFlow for end-to-end hiring management.
          </p>
        </div>

        <div className="hf-pub-grid-4">
          {FEATURE_LIST.map((feat) => {
            const Icon = feat.icon;
            return (
              <article key={feat.title} className="hf-pub-card">
                <div className="hf-pub-icon-box">
                  <Icon size={20} />
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </article>
            );
          })}
        </div>

        <div className="hf-pub-center-cta">
          <Link to="/register" className="hf-btn hf-btn-icy hf-btn-lg">
            Create Your Company Workspace
          </Link>
        </div>
      </div>
    </section>
  );
}
