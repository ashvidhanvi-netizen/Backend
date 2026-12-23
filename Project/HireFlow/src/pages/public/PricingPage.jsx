import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

const PLANS = [
  {
    name: 'Starter',
    price: '₹0',
    period: 'Demo Workspace',
    desc: 'Ideal for small hiring teams trying HireFlow in a single workspace.',
    features: [
      'Up to 5 active job openings',
      '8-stage recruitment Kanban',
      'Interview scheduling & attendance',
      'JSON data export',
    ],
    featured: false,
  },
  {
    name: 'Growth',
    price: '₹4,999',
    period: 'per month (illustrative)',
    desc: 'Designed for scaling engineering and product teams across Indian hubs.',
    features: [
      'Unlimited job openings & candidates',
      'HR Team Role Management',
      'Side-by-side Candidate Comparison',
      'Department & Funnel Analytics',
    ],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: '₹12,999',
    period: 'per month (illustrative)',
    desc: 'For multi-branch organizations requiring executive oversight.',
    features: [
      'Multi-workspace Platform Admin controls',
      'Custom interview round workflows',
      'Dedicated onboarding & SLA support',
      'Future REST API & SSO readiness',
    ],
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <section className="hf-pub-section">
      <div className="hf-pub-container hf-pub-stack">
        <div className="hf-section-head">
          <span className="hf-section-eyebrow">Transparent Plans</span>
          <h1>SaaS Pricing Built for Growing HR Teams</h1>
          <p>
            Illustrative SaaS tiers for demonstration. Register a company workspace
            instantly at no cost in this frontend edition.
          </p>
        </div>

        <div className="hf-pub-grid-3">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`hf-pub-card hf-pricing-card ${
                plan.featured ? 'hf-pricing-featured' : ''
              }`}
            >
              {plan.featured && (
                <span className="hf-pricing-badge">Most Popular</span>
              )}
              <h3>{plan.name}</h3>
              <div className="hf-pricing-price">
                <strong>{plan.price}</strong>
                <span>{plan.period}</span>
              </div>
              <p>{plan.desc}</p>
              <ul className="hf-pricing-list">
                {plan.features.map((feat) => (
                  <li key={feat}>
                    <Check size={15} className="hf-icy-text" /> {feat}
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className={`hf-btn ${
                  plan.featured ? 'hf-btn-icy' : 'hf-btn-primary'
                }`}
              >
                Get Started
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
