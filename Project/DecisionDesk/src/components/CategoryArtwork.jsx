import React, { useState } from 'react';

export const CATEGORY_IMAGE_MAP = {
  colleges: '/images/cat-colleges.jpg',
  companies: '/images/cat-companies.jpg',
  travel: '/images/cat-travel.jpg',
  electronics: '/images/cat-electronics.jpg',
  subscriptions: '/images/cat-subscriptions.jpg',
};

/**
 * High-craft layered 3D-shaded Burgundy illustration for Education & Courses
 * (and fallback for any offline/missing image), matching our generated 3D renders.
 */
export function Courses3DArtwork() {
  return (
    <svg
      viewBox="0 0 640 360"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <defs>
        <linearGradient id="crsBg" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAF0F3" />
          <stop offset="55%" stopColor="#F3E2E8" />
          <stop offset="100%" stopColor="#EBD2DA" />
        </linearGradient>
        <radialGradient id="crsGlow" cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#F3E2E8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="crsWine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4A0E22" />
          <stop offset="55%" stopColor="#7B1E3A" />
          <stop offset="100%" stopColor="#9A2F50" />
        </linearGradient>
        <linearGradient id="crsRose" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DFAFC0" />
          <stop offset="100%" stopColor="#C1788E" />
        </linearGradient>
        <linearGradient id="crsGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0CFC1" />
          <stop offset="100%" stopColor="#C48F7E" />
        </linearGradient>
        <filter id="crsShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#4A0E22" floodOpacity="0.2" />
        </filter>
        <filter id="crsSoft" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#4A0E22" floodOpacity="0.16" />
        </filter>
      </defs>

      <rect width="640" height="360" fill="url(#crsBg)" />
      <ellipse cx="320" cy="175" rx="260" ry="155" fill="url(#crsGlow)" />

      {/* Ground ambient shadow */}
      <ellipse cx="315" cy="288" rx="185" ry="28" fill="#4A0E22" opacity="0.12" />

      {/* Floating decorative 3D spheres */}
      <circle cx="145" cy="112" r="18" fill="url(#crsRose)" filter="url(#crsSoft)" />
      <circle cx="139" cy="105" r="5" fill="#FFFFFF" opacity="0.55" />
      <circle cx="508" cy="212" r="14" fill="url(#crsGold)" filter="url(#crsSoft)" />
      <circle cx="503" cy="207" r="4" fill="#FFFFFF" opacity="0.6" />

      {/* Frosted glass floating tablet card */}
      <g transform="translate(362, 102) rotate(7)" filter="url(#crsShadow)">
        <rect x="0" y="0" width="140" height="106" rx="18" fill="#FFFFFF" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="2" />
        <rect x="18" y="20" width="52" height="66" rx="10" fill="url(#crsWine)" />
        <path d="M33 52L41 60L57 42" stroke="#F8E7EC" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="82" y="26" width="42" height="10" rx="5" fill="#7B1E3A" opacity="0.82" />
        <rect x="82" y="45" width="38" height="8" rx="4" fill="#D4A1B0" />
        <rect x="82" y="61" width="32" height="8" rx="4" fill="#EBD5DC" />
        <rect x="82" y="77" width="42" height="8" rx="4" fill="#EBD5DC" />
      </g>

      {/* Open hardcover 3D book */}
      <g transform="translate(152, 166)" filter="url(#crsShadow)">
        {/* Burgundy cover base */}
        <path d="M12 72L144 48L282 76L266 106L144 82L20 104Z" fill="url(#crsWine)" />
        {/* Left layered blush page block */}
        <path d="M22 60C68 42 114 44 144 58V84C112 72 68 72 22 86Z" fill="#FFFFFF" />
        <path d="M22 82C68 68 112 68 144 80V88C112 76 68 76 22 90Z" fill="#E8CFD7" />
        {/* Right layered blush page block */}
        <path d="M266 64C220 46 174 46 144 58V84C174 72 220 74 266 88Z" fill="#FAF0F3" />
        <path d="M266 84C220 70 174 68 144 80V88C174 76 220 78 266 92Z" fill="#DEC1CA" />
        {/* Subtle page lines */}
        <path d="M46 66C74 56 104 56 126 64" stroke="#D9BAC4" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M46 77C74 67 104 67 126 75" stroke="#EAD4DC" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M164 64C192 56 222 57 244 68" stroke="#D9BAC4" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M164 75C192 67 222 69 244 79" stroke="#EAD4DC" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Center spine ribbon */}
        <path d="M144 58V92" stroke="#7B1E3A" strokeWidth="3" opacity="0.45" />
      </g>

      {/* Deep wine 3D graduation cap with rose-gold tassel */}
      <g transform="translate(198, 66) rotate(-8)" filter="url(#crsShadow)">
        <path d="M36 58V86C36 96 64 106 94 106C124 106 152 96 152 86V58Z" fill="#4A0E22" />
        <path d="M36 58C36 66 64 76 94 76C124 76 152 66 152 58" fill="#64172E" />
        <polygon points="94,10 184,48 94,82 4,48" fill="url(#crsWine)" />
        <polygon points="94,16 174,48 94,76 14,48" fill="#8F2B49" opacity="0.55" />
        <circle cx="94" cy="46" r="6.5" fill="url(#crsGold)" />
        <path d="M94 46L146 66V102" stroke="url(#crsGold)" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="140" y="98" width="12" height="18" rx="4" fill="url(#crsGold)" />
      </g>

      {/* Glossy rose-gold star badge */}
      <g transform="translate(476, 86)" filter="url(#crsSoft)">
        <circle cx="28" cy="28" r="26" fill="url(#crsGold)" />
        <circle cx="21" cy="18" r="9" fill="#FFFFFF" opacity="0.32" />
        <path
          d="M28 14L31.7 22.2L40.5 23.1L33.8 29L35.7 37.8L28 33.2L20.3 37.8L22.2 29L15.5 23.1L24.3 22.2Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

/**
 * Unified media renderer for category cards on Landing and Dashboard pages.
 */
export function CategoryArtwork({ categoryId, alt }) {
  const [failed, setFailed] = useState(false);
  const src = CATEGORY_IMAGE_MAP[categoryId];

  if (!src || failed) {
    return <Courses3DArtwork />;
  }

  return (
    <img
      src={src}
      alt={alt || `${categoryId} 3D visual`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
