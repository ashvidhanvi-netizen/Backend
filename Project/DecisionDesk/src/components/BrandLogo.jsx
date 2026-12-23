import React from 'react';

/**
 * Original DecisionDesk brand mark in rich multi-shade Burgundy:
 * Side-by-side comparison columns inside a beveled 3D rounded tile, where the
 * elevated right column carries a decisive check communicating clarity & choice.
 */
export function BrandLogo({ size = 'md', inverted = false, iconOnly = false }) {
  const iconDim = size === 'sm' ? 30 : size === 'lg' ? 42 : 36;
  const textSize = size === 'sm' ? '16px' : size === 'lg' ? '22px' : '18.5px';
  const gradId = inverted ? 'ddLogoInv' : 'ddLogoGrad';

  return (
    <span
      className="brand-logo"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'sm' ? '9px' : '11px',
        userSelect: 'none',
      }}
    >
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{
          flexShrink: 0,
          filter: inverted
            ? 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.22))'
            : 'drop-shadow(0 6px 14px rgba(74, 14, 34, 0.22))',
        }}
      >
        <defs>
          <linearGradient id="ddLogoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4A0E22" />
            <stop offset="52%" stopColor="#7B1E3A" />
            <stop offset="100%" stopColor="#A63A5C" />
          </linearGradient>
          <linearGradient id="ddLogoInv" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F4E5EA" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill={`url(#${gradId})`} />
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="15"
          stroke="#FFFFFF"
          strokeOpacity={inverted ? '0.6' : '0.18'}
        />
        {/* Left baseline option card */}
        <rect
          x="14"
          y="18"
          width="15"
          height="28"
          rx="4.5"
          fill={inverted ? '#C97B90' : '#F3E4E8'}
          fillOpacity={inverted ? '0.36' : '0.36'}
        />
        <rect
          x="18"
          y="25"
          width="7"
          height="2.8"
          rx="1.4"
          fill={inverted ? '#4A0E22' : '#FFFFFF'}
          fillOpacity={inverted ? '0.52' : '0.9'}
        />
        <rect
          x="18"
          y="31"
          width="5"
          height="2.8"
          rx="1.4"
          fill={inverted ? '#4A0E22' : '#FFFFFF'}
          fillOpacity={inverted ? '0.35' : '0.6'}
        />
        <rect
          x="18"
          y="37"
          width="7"
          height="2.8"
          rx="1.4"
          fill={inverted ? '#4A0E22' : '#FFFFFF'}
          fillOpacity={inverted ? '0.35' : '0.6'}
        />
        {/* Right elevated selected option card */}
        <rect
          x="32"
          y="13"
          width="18"
          height="38"
          rx="5.5"
          fill={inverted ? '#4A0E22' : '#FFFFFF'}
        />
        <path
          d="M36.5 23.5L39.8 26.8L45.5 20.5"
          stroke={inverted ? '#E6B2C0' : '#7B1E3A'}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="36.5"
          y="33"
          width="9"
          height="3"
          rx="1.5"
          fill={inverted ? '#FFFFFF' : '#4A0E22'}
          fillOpacity="0.22"
        />
        <rect
          x="36.5"
          y="39"
          width="6.5"
          height="3"
          rx="1.5"
          fill={inverted ? '#9A2F50' : '#C97B90'}
        />
      </svg>

      {!iconOnly && (
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: textSize,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1,
            color: inverted ? '#FFFFFF' : '#4A0E22',
          }}
        >
          Decision
          <span style={{ color: inverted ? '#E7B4C2' : '#8F2B49' }}>Desk</span>
        </span>
      )}
    </span>
  );
}
