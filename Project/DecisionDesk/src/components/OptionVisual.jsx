import React, { useState } from 'react';
import { CATEGORY_IMAGE_MAP, Courses3DArtwork } from './CategoryArtwork';

const SHADE_OVERLAYS = {
  'campus-a': 'linear-gradient(155deg, rgba(74,14,34,0.14) 0%, rgba(252,247,248,0) 58%, rgba(123,30,58,0.18) 100%)',
  'campus-b': 'linear-gradient(155deg, rgba(123,30,58,0.14) 0%, rgba(255,255,255,0) 55%, rgba(201,123,144,0.22) 100%)',
  'campus-c': 'linear-gradient(155deg, rgba(58,10,27,0.18) 0%, rgba(255,255,255,0) 55%, rgba(154,47,80,0.16) 100%)',
  'campus-d': 'linear-gradient(155deg, rgba(143,43,73,0.12) 0%, rgba(252,247,248,0) 58%, rgba(74,14,34,0.14) 100%)',
  'company-a': 'linear-gradient(155deg, rgba(74,14,34,0.12) 0%, rgba(255,255,255,0) 60%, rgba(123,30,58,0.18) 100%)',
  'company-b': 'linear-gradient(155deg, rgba(154,47,80,0.14) 0%, rgba(255,255,255,0) 56%, rgba(74,14,34,0.16) 100%)',
  'company-c': 'linear-gradient(155deg, rgba(201,123,144,0.2) 0%, rgba(255,255,255,0) 58%, rgba(123,30,58,0.18) 100%)',
  'company-d': 'linear-gradient(155deg, rgba(90,18,40,0.15) 0%, rgba(255,255,255,0) 58%, rgba(201,154,140,0.2) 100%)',
  'travel-a': 'linear-gradient(155deg, rgba(123,30,58,0.12) 0%, rgba(255,255,255,0) 55%, rgba(74,14,34,0.16) 100%)',
  'travel-b': 'linear-gradient(155deg, rgba(201,123,144,0.18) 0%, rgba(255,255,255,0) 55%, rgba(143,43,73,0.18) 100%)',
  'travel-c': 'linear-gradient(155deg, rgba(74,14,34,0.16) 0%, rgba(255,255,255,0) 55%, rgba(201,154,140,0.22) 100%)',
  'travel-d': 'linear-gradient(155deg, rgba(154,47,80,0.12) 0%, rgba(255,255,255,0) 55%, rgba(74,14,34,0.14) 100%)',
};

const PALETTES = {
  'campus-a': ['#f6e9ed', '#4a0e22', '#7b1e3a', '#d4a1b0'],
  'campus-b': ['#f8edf0', '#5a142a', '#8f2b49', '#dcb0bd'],
  'campus-c': ['#f3e4e8', '#3c0a1b', '#6d1c35', '#c97b90'],
  'campus-d': ['#faf0f3', '#64172e', '#9a2f50', '#e1bac5'],
};

/**
 * Displays rich 3D Burgundy studio imagery per category (with live Wikipedia
 * photos for web-searched items) and subtle multi-shade depth overlays so
 * every card feels tactile, dimensional, and cohesive.
 */
export function OptionVisual({ item }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  const [bg, dark, mid, accent] = PALETTES[item.visualTheme] || ['#f6e9ed', '#4a0e22', '#7b1e3a', '#d4a1b0'];
  const shadeOverlay = SHADE_OVERLAYS[item.visualTheme] || SHADE_OVERLAYS['campus-a'];

  // 1. Prefer live Wikipedia thumbnail when present
  if (item.thumbnailUrl && !thumbFailed) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', background: bg }}>
        <img
          src={item.thumbnailUrl}
          alt={item.name}
          loading="lazy"
          onError={() => setThumbFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(74,14,34,0.04) 0%, rgba(74,14,34,0.22) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>
    );
  }

  // 2. Render bespoke 3D Burgundy category illustration with distinct shade tint
  const categoryImg = CATEGORY_IMAGE_MAP[item.categoryId];
  if (categoryImg && !imgFailed) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', background: bg }}>
        <img
          src={categoryImg}
          alt={`${item.name} illustration`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, background: shadeOverlay, pointerEvents: 'none' }}
        />
      </div>
    );
  }

  // 3. Layered 3D Burgundy SVG artwork for Courses (and offline fallback)
  if (item.categoryId === 'courses') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', background: bg }}>
        <Courses3DArtwork />
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, background: shadeOverlay, pointerEvents: 'none' }}
        />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 320 142"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <rect width="320" height="142" fill={bg} />
      <circle cx="288" cy="24" r="56" fill={accent} opacity="0.28" />
      <circle cx="28" cy="126" r="46" fill="#ffffff" opacity="0.45" />
      <rect x="92" y="28" width="136" height="86" rx="14" fill={dark} />
      <rect x="108" y="44" width="44" height="54" rx="8" fill={accent} opacity="0.45" />
      <rect x="160" y="38" width="52" height="66" rx="9" fill="#ffffff" />
      <path d="M174 62L182 70L198 52" stroke={mid} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
