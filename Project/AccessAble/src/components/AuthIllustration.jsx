import React from 'react';
import { Accessibility, Compass, ShieldCheck } from 'lucide-react';

export default function AuthIllustration({ variant = 'login' }) {
  return (
    <div className="auth-visual" aria-hidden="false">
      <div className="auth-visual__glow auth-visual__glow--one" aria-hidden="true" />
      <div className="auth-visual__glow auth-visual__glow--two" aria-hidden="true" />

      <div className="auth-visual__content">
        <span className="auth-visual__pill">
          <Compass size={14} aria-hidden="true" />
          Inclusive Exploration Platform
        </span>
        <h2 className="auth-visual__title">
          {variant === 'register'
            ? 'Plan every visit with clarity and confidence.'
            : 'Discover spaces designed to welcome everyone.'}
        </h2>
        <p className="auth-visual__subtitle">
          Explore sample accessibility facilities, ramps, lifts, washrooms, and honest
          confirmation statuses across cities worldwide.
        </p>

        <div className="auth-visual__scene">
          {/* Original soft-3D editorial accessibility plaza SVG illustration */}
          <svg
            viewBox="0 0 540 330"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Illustration of a sunlit accessible urban plaza with a gentle ramp, wide glass doors, tactile path, lavender planters, and diverse visitors moving confidently"
            className="auth-visual__svg"
          >
            <defs>
              <linearGradient id="avSky" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#F1EBFC" />
                <stop offset="100%" stopColor="#FCEEF5" />
              </linearGradient>
              <linearGradient id="avPav" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#ECE5FA" />
              </linearGradient>
              <linearGradient id="avRamp" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E4DAF8" />
              </linearGradient>
              <linearGradient id="avViolet" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7C52C6" />
                <stop offset="100%" stopColor="#3B185F" />
              </linearGradient>
              <linearGradient id="avPink" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F4C7DB" />
                <stop offset="100%" stopColor="#E9A8C5" />
              </linearGradient>
              <filter id="soft3d" x="-12%" y="-12%" width="124%" height="130%">
                <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#3B185F" floodOpacity="0.11" />
              </filter>
            </defs>

            <rect width="540" height="330" rx="26" fill="url(#avSky)" />

            {/* Soft sun & floating spheres */}
            <circle cx="436" cy="70" r="38" fill="#FCEEF5" />
            <circle cx="436" cy="70" r="24" fill="#E9A8C5" opacity="0.55" />
            <circle cx="92" cy="68" r="14" fill="#BCA7E8" opacity="0.35" />
            <circle cx="122" cy="48" r="8" fill="#E9A8C5" opacity="0.55" />

            {/* Modern accessible pavilion with subtle 3D depth */}
            <g filter="url(#soft3d)">
              <path
                d="M118 206 L132 114 Q270 76 410 114 L424 206 Z"
                fill="url(#avPav)"
                stroke="#D9CDF4"
                strokeWidth="2"
              />
              <path
                d="M106 118 Q270 70 434 118"
                stroke="url(#avViolet)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              {/* Wide panoramic windows */}
              <rect x="150" y="128" width="54" height="72" rx="10" fill="#E8DFFA" />
              <rect x="336" y="128" width="54" height="72" rx="10" fill="#E8DFFA" />
              {/* Step-free automatic glass doorway */}
              <rect x="220" y="124" width="100" height="82" rx="12" fill="#FFFFFF" stroke="#6C43B5" strokeWidth="2.5" />
              <line x1="270" y1="124" x2="270" y2="206" stroke="#6C43B5" strokeWidth="2" />
              <rect x="210" y="114" width="120" height="10" rx="5" fill="url(#avPink)" />
              {/* Door sensor pulse */}
              <circle cx="270" cy="106" r="4" fill="#6C43B5" />
            </g>

            {/* Curved gentle stone plaza & accessible ramp */}
            <path d="M0 242 Q270 202 540 242 V330 H0 Z" fill="#FFFFFF" />
            <path
              d="M44 294 C150 232, 340 218, 496 244 L496 276 C348 256, 174 268, 86 322 Z"
              fill="url(#avRamp)"
              stroke="#D2C3F0"
              strokeWidth="1.5"
            />
            {/* Handrail along gentle ramp */}
            <path
              d="M66 266 C168 214, 344 202, 476 226"
              stroke="#6C43B5"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <g stroke="#6C43B5" strokeWidth="2.5" opacity="0.6">
              <line x1="120" y1="244" x2="120" y2="270" />
              <line x1="204" y1="226" x2="204" y2="250" />
              <line x1="294" y1="216" x2="294" y2="240" />
              <line x1="386" y1="218" x2="386" y2="242" />
            </g>

            {/* Tactile paving guidance line */}
            <path
              d="M84 306 C192 254, 352 242, 494 262"
              stroke="#E9A8C5"
              strokeWidth="4.5"
              strokeDasharray="8 8"
              strokeLinecap="round"
            />

            {/* Lavender & blush planters */}
            <g>
              <rect x="40" y="216" width="54" height="22" rx="11" fill="#6C43B5" />
              <circle cx="56" cy="208" r="14" fill="#BCA7E8" />
              <circle cx="76" cy="204" r="16" fill="#E9A8C5" />
              <circle cx="66" cy="196" r="11" fill="#FCEEF5" />
            </g>
            <g>
              <rect x="444" y="206" width="58" height="22" rx="11" fill="#6C43B5" />
              <circle cx="460" cy="198" r="14" fill="#E9A8C5" />
              <circle cx="482" cy="194" r="16" fill="#BCA7E8" />
              <circle cx="470" cy="186" r="11" fill="#EDE4FC" />
            </g>

            {/* Person using modern wheelchair moving confidently along curved ramp */}
            <g transform="translate(212, 186)" filter="url(#soft3d)">
              <circle cx="26" cy="12" r="9.5" fill="#3B185F" />
              <path
                d="M23 26 C30 24, 38 28, 41 39 L37 52 L53 56"
                stroke="#6C43B5"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M27 33 L42 42" stroke="#E9A8C5" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="25" cy="56" r="16.5" fill="#FFFFFF" stroke="#3B185F" strokeWidth="4" />
              <circle cx="25" cy="56" r="5.5" fill="#E9A8C5" />
              <circle cx="53" cy="67" r="6" fill="#FFFFFF" stroke="#3B185F" strokeWidth="3" />
            </g>

            {/* Walking companion */}
            <g transform="translate(292, 178)">
              <circle cx="15" cy="12" r="8.5" fill="#6C43B5" />
              <path d="M15 24 C11 38, 12 46, 11 58" stroke="#E9A8C5" strokeWidth="12" strokeLinecap="round" />
              <path d="M11 58 L7 80 M17 58 L24 80" stroke="#3B185F" strokeWidth="5" strokeLinecap="round" />
            </g>

            {/* Visitor with guide cane */}
            <g transform="translate(358, 188)">
              <circle cx="14" cy="11" r="8" fill="#3B185F" />
              <path d="M14 22 C11 34, 12 44, 10 54" stroke="#BCA7E8" strokeWidth="11" strokeLinecap="round" />
              <path d="M10 54 L6 74 M16 54 L20 74" stroke="#6C43B5" strokeWidth="4.8" strokeLinecap="round" />
              <line x1="20" y1="36" x2="40" y2="75" stroke="#3B185F" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Subtle location pin badge */}
            <g transform="translate(76, 108)" filter="url(#soft3d)">
              <rect width="46" height="46" rx="15" fill="#FFFFFF" />
              <path
                d="M23 11c-5.5 0-10 4.4-10 9.8 0 6.5 7.5 11.7 9.1 12.8a1.5 1.5 0 0 0 1.8 0c1.6-1.1 9.1-6.3 9.1-12.8C33 15.4 28.5 11 23 11Z"
                fill="#6C43B5"
              />
              <circle cx="23" cy="20.5" r="3.6" fill="#FCEEF5" />
            </g>
          </svg>

          {/* Subtle floating 3D-feel insight cards */}
          <div className="auth-float auth-float--top">
            <span className="auth-float__icon">
              <Accessibility size={16} aria-hidden="true" />
            </span>
            <div>
              <strong>381 Sample Places</strong>
              <span>10 Indian cities · 10 categories</span>
            </div>
          </div>

          <div className="auth-float auth-float--bottom">
            <span className="auth-float__icon auth-float__icon--pink">
              <ShieldCheck size={16} aria-hidden="true" />
            </span>
            <div>
              <strong>Clear Status Labels</strong>
              <span>Confirm before you travel</span>
            </div>
          </div>
        </div>

        <p className="auth-visual__note">
          Frontend portfolio demo — data &amp; accounts are stored locally in your browser.
        </p>
      </div>
    </div>
  );
}
