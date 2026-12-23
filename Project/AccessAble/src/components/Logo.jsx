import React from 'react';

export default function Logo({ size = 38, showTagline = false, light = false, className = '' }) {
  const uniqueId = React.useId().replace(/:/g, '');
  const pinGradId = `aa-pin-${uniqueId}`;
  const arcGradId = `aa-arc-${uniqueId}`;

  return (
    <span className={`aa-logo ${light ? 'aa-logo--light' : ''} ${className}`.trim()}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="aa-logo__mark"
      >
        <defs>
          <linearGradient id={pinGradId} x1="8" y1="6" x2="56" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={light ? '#FFFFFF' : '#6C43B5'} />
            <stop offset="65%" stopColor={light ? '#F2EBFC' : '#4F288C'} />
            <stop offset="100%" stopColor={light ? '#E9A8C5' : '#3B185F'} />
          </linearGradient>
          <linearGradient id={arcGradId} x1="18" y1="18" x2="46" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={light ? '#6C43B5' : '#FCEEF5'} />
            <stop offset="100%" stopColor={light ? '#E9A8C5' : '#E9A8C5'} />
          </linearGradient>
        </defs>
        <path
          d="M32 4C18.745 4 8 14.745 8 28c0 15.8 18.7 28.4 22.15 30.65a3.4 3.4 0 0 0 3.7 0C37.3 56.4 56 43.8 56 28 56 14.745 45.255 4 32 4Z"
          fill={`url(#${pinGradId})`}
        />
        <circle cx="32" cy="27" r="16" fill={light ? '#6C43B5' : '#FFFFFF'} fillOpacity={light ? '0.09' : '0.13'} />
        <path
          d="M19.5 31.5C21.2 36.7 26.2 40.5 32 40.5c5.8 0 10.8-3.8 12.5-9"
          stroke={`url(#${arcGradId})`}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <circle cx="32" cy="17.5" r="4" fill={light ? '#3B185F' : '#FCEEF5'} />
        <path
          d="M21.5 26.2c3.2-1.8 6.8-2.7 10.5-2.7s7.3.9 10.5 2.7"
          stroke={light ? '#3B185F' : '#FFFFFF'}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M32 23.5v8.2M26.8 36l5.2-5 5.2 5"
          stroke={light ? '#3B185F' : '#FFFFFF'}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="aa-logo__text">
        <span className="aa-logo__name">
          Access<span className="aa-logo__accent">Able</span>
        </span>
        {showTagline && <span className="aa-logo__tagline">Travel with Confidence</span>}
      </span>
    </span>
  );
}
