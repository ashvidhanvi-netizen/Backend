import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

function MiniSparkline({ points = [], stroke = '#38BDF8' }) {
  if (!points.length) return null;
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const range = max - min || 1;
  const width = 68;
  const height = 24;

  const coords = points
    .map((val, idx) => {
      const x =
        points.length === 1 ? width / 2 : (idx / (points.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 4) - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className="hf-sparkline"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords}
      />
    </svg>
  );
}

const SPARKLINE_COLORS = {
  cyan: '#38BDF8',
  ice: '#BAE6FD',
  ocean: '#0EA5E9',
  steel: '#93C5FD',
};

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = 'cyan',
  trend,
  trendDirection = 'up',
  sparkline,
  onClick,
}) {
  const safeTone = SPARKLINE_COLORS[tone] ? tone : 'cyan';
  const lineStroke = SPARKLINE_COLORS[safeTone];

  return (
    <div
      className={`hf-stat-card hf-stat-card-${safeTone} ${
        onClick ? 'hf-stat-clickable' : ''
      }`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      <div className="hf-stat-top">
        <span className="hf-stat-label">{title}</span>
        {Icon && (
          <div className={`hf-stat-icon hf-tone-${safeTone}`}>
            <Icon size={19} strokeWidth={2} />
          </div>
        )}
      </div>

      <div className="hf-stat-mid">
        <div className="hf-stat-value">{value}</div>
        {sparkline && sparkline.length > 0 && (
          <MiniSparkline points={sparkline} stroke={lineStroke} />
        )}
      </div>

      <div className="hf-stat-bottom">
        {trend && (
          <span className="hf-stat-trend hf-trend-ice">
            {trendDirection === 'down' ? (
              <ArrowDownRight size={14} />
            ) : (
              <ArrowUpRight size={14} />
            )}
            {trend}
          </span>
        )}
        {subtitle && <span className="hf-stat-subtitle">{subtitle}</span>}
      </div>
    </div>
  );
}
