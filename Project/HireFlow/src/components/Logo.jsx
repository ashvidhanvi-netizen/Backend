import React from 'react';

export default function Logo({ compact = false, showTagline = false }) {
  return (
    <div className="hf-logo" aria-label="HireFlow">
      <svg
        width={compact ? 34 : 38}
        height={compact ? 34 : 38}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hf-logo-mark"
      >
        <defs>
          <linearGradient id="hfCrystalMark" x1="0" y1="0" x2="48" y2="48">
            <stop offset="0%" stopColor="#0C1F42" />
            <stop offset="100%" stopColor="#060E20" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="11"
          fill="url(#hfCrystalMark)"
          stroke="#38BDF8"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <polygon
          points="24,5 41,15 41,33 24,43 7,33 7,15"
          stroke="#7DD3FC"
          strokeOpacity="0.22"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M15 16C15 14.3431 16.3431 13 18 13C19.6569 13 21 14.3431 21 16V34C21 35.6569 19.6569 37 18 37C16.3431 37 15 35.6569 15 34V16Z"
          fill="#F0F7FF"
        />
        <path
          d="M27 16C27 14.3431 28.3431 13 30 13C31.6569 13 33 14.3431 33 16V34C33 35.6569 31.6569 37 30 37C28.3431 37 27 35.6569 27 34V16Z"
          fill="#38BDF8"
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

      {!compact && (
        <div className="hf-logo-text-wrap">
          <span className="hf-logo-name">
            Hire<span className="hf-logo-accent">Flow</span>
          </span>
          {showTagline && (
            <span className="hf-logo-tagline">
              Smarter Hiring. Better Teams.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
