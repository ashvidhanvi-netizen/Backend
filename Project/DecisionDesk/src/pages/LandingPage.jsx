import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Eye,
  LayoutGrid,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { PublicHeader } from '../components/PublicHeader';
import { PublicFooter } from '../components/PublicFooter';
import { HeroVisual } from '../components/HeroVisual';
import { CategoryIcon } from '../components/CategoryIcon';
import { CategoryArtwork } from '../components/CategoryArtwork';
import { CATEGORIES } from '../data/categories';
import { getCatalogStats } from '../data/datasets';

const HOW_IT_WORKS = [
  {
    num: '01',
    title: 'Pick a Category & Options',
    desc: 'Browse colleges, companies, travel destinations, electronics, subscriptions, or courses — or look up any name worldwide.',
  },
  {
    num: '02',
    title: 'Spot Key Differences Instantly',
    desc: 'Review tailored specifications side by side in a crisp matrix that highlights what differs and what stays the same.',
  },
  {
    num: '03',
    title: 'Evaluate Priorities & Save',
    desc: 'Choose what matters most, review a transparent priority summary, and save your comparison privately in your browser.',
  },
];

const BENEFITS = [
  {
    icon: SlidersHorizontal,
    title: 'Clarity Over Clutter',
    desc: 'Focused comparison tables and clean summary cards strip away noise so you can evaluate real trade-offs calmly.',
  },
  {
    icon: Sparkles,
    title: 'Priority-Guided Insights',
    desc: 'Adjust priorities like budget, quality, placement, or convenience to see how each option aligns with your goals.',
  },
  {
    icon: BookmarkCheck,
    title: 'Saved Decisions & History',
    desc: 'Keep shortlisted comparisons, recently viewed sets, and decision notes neatly organized in LocalStorage.',
  },
  {
    icon: ShieldCheck,
    title: 'Private & Frontend-Only',
    desc: 'Built cleanly with React and Vite 8 — your demonstration profile, notes, and saved comparisons stay in your browser.',
  },
];

export function LandingPage() {
  const catalogStats = useMemo(() => getCatalogStats(), []);

  return (
    <div className="public-page page-enter">
      <PublicHeader />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              Smart Decision-Support Platform
            </div>

            <h1 className="hero-title">
              Compare Smarter. <span>Choose Better.</span>
            </h1>

            <p className="hero-subtitle">
              Explore your options, compare what matters and make confident decisions.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                Get Started
                <ArrowRight size={18} />
              </Link>
              <Link to="/explore" className="btn btn-outline btn-lg">
                Explore Comparisons
              </Link>
            </div>

            <div className="hero-trust-row">
              <span className="hero-trust-item">
                <CheckCircle2 size={16} />
                {catalogStats.total}+ curated options
              </span>
              <span className="hero-trust-item">
                <LayoutGrid size={16} />
                6 expandable categories
              </span>
              <span className="hero-trust-item">
                <Eye size={16} />
                Difference highlighting
              </span>
            </div>
          </div>

          <HeroVisual />
        </div>
      </section>

      {/* Popular Comparison Categories */}
      <section id="categories" className="landing-section is-white">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Popular Categories</span>
            <h2 className="section-title">Every Important Decision, Organized</h2>
            <p className="section-desc">
              Structured templates tailored to real-world comparisons — each with
              meaningful specifications, live web search, and priority criteria.
            </p>
          </div>

          <div className="landing-cat-grid">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={`/explore?category=${category.id}`}
                className="landing-cat-card"
              >
                <div className="landing-cat-media">
                  <CategoryArtwork
                    categoryId={category.id}
                    alt={`${category.name} 3D illustration`}
                  />
                </div>
                <div className="landing-cat-body">
                  <div className="landing-cat-top">
                    <div className="landing-cat-icon">
                      <CategoryIcon name={category.iconName} size={20} />
                    </div>
                    <span className="badge badge-sage">
                      {catalogStats.counts[category.id] || 0} options
                    </span>
                  </div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span className="landing-cat-link">
                    Compare {category.shortName}
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How DecisionDesk Works */}
      <section id="how-it-works" className="landing-section is-sage">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">How It Works</span>
            <h2 className="section-title">Three Calm Steps to a Confident Choice</h2>
            <p className="section-desc">
              DecisionDesk replaces dozens of scattered browser tabs with one
              structured side-by-side workspace built for clarity.
            </p>
          </div>

          <div className="steps-grid">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.num} className="step-card">
                <span className="step-number">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section id="benefits" className="landing-section is-white">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Why DecisionDesk</span>
            <h2 className="section-title">Designed for Thinking, Not Clutter</h2>
            <p className="section-desc">
              No distracting store banners or noisy dashboards — just clean,
              focused comparison tools that help you weigh trade-offs thoughtfully.
            </p>
          </div>

          <div className="benefits-grid">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="benefit-card">
                  <div className="benefit-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="landing-section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner-inner">
              <h2>Ready to compare your options clearly?</h2>
              <p>
                Create your free local demonstration account to search, compare,
                and save decisions across all 6 categories.
              </p>
              <div className="cta-actions">
                <Link to="/register" className="btn btn-lg btn-cta-light">
                  Get Started Free
                  <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="btn btn-lg btn-cta-ghost">
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
