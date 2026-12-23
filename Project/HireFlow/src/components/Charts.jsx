import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

// Strictly Dark Navy, Ocean Blue, Icy Cyan & Soft White Palette
export const STATUS_COLORS = {
  Applied: '#7DD3FC',
  Screening: '#60A5FA',
  Shortlisted: '#38BDF8',
  'Interview Scheduled': '#0EA5E9',
  'Interview Attended': '#0284C7',
  Selected: '#E0F2FE',
  'Waiting List': '#3B82F6',
  Rejected: '#1E3A8A',
};

const INTERVIEW_COLORS = {
  Scheduled: '#38BDF8',
  Attended: '#BAE6FD',
  Completed: '#E0F2FE',
  'Not Attended': '#1E40AF',
  Rescheduled: '#60A5FA',
  Cancelled: '#1E3A8A',
};

const GRID_STROKE = 'rgba(125, 211, 252, 0.12)';
const AXIS_TICK = { fontSize: 11.5, fill: '#9BB6D9' };
const LEGEND_STYLE = { fontSize: '12px', color: '#9BB6D9', paddingTop: '6px' };

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="hf-chart-tooltip">
      {label && <div className="hf-chart-tooltip-label">{label}</div>}
      {payload.map((entry, idx) => (
        <div key={idx} className="hf-chart-tooltip-row">
          <span
            className="hf-chart-tooltip-dot"
            style={{ backgroundColor: entry.color || entry.fill }}
          />
          <span className="hf-chart-tooltip-name">{entry.name}:</span>
          <span className="hf-chart-tooltip-val">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

function ChartFrame({ height, children }) {
  return (
    <div
      className="hf-chart-frame"
      style={{ width: '100%', height: `${height}px`, minWidth: 0 }}
    >
      <ResponsiveContainer width="100%" height={height} minWidth={0}>
        {children}
      </ResponsiveContainer>
    </div>
  );
}

export function ApplicationTrendsChart({ data, height = 270 }) {
  return (
    <ChartFrame height={height}>
      <AreaChart data={data} margin={{ top: 12, right: 20, left: -12, bottom: 4 }}>
        <defs>
          <linearGradient id="hfCyanGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.38} />
            <stop offset="95%" stopColor="#38BDF8" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="hfIceGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#BAE6FD" stopOpacity={0.28} />
            <stop offset="95%" stopColor="#BAE6FD" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} vertical={false} />
        <XAxis
          dataKey="month"
          tick={AXIS_TICK}
          axisLine={false}
          tickLine={false}
          interval={0}
          padding={{ left: 12, right: 12 }}
        />
        <YAxis
          tick={AXIS_TICK}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
          domain={[0, (max) => Math.max(max + 1, 3)]}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" wrapperStyle={LEGEND_STYLE} />
        <Area
          type="monotone"
          dataKey="applications"
          name="Applications"
          stroke="#38BDF8"
          strokeWidth={2.5}
          fillOpacity={1}
          fill="url(#hfCyanGrad)"
          dot={{ r: 3.5, fill: '#060E20', stroke: '#38BDF8', strokeWidth: 2 }}
          activeDot={{ r: 5.5 }}
          isAnimationActive={false}
        />
        <Area
          type="monotone"
          dataKey="shortlisted"
          name="Shortlisted / Interview"
          stroke="#7DD3FC"
          strokeWidth={2}
          fillOpacity={0}
          dot={{ r: 3, fill: '#060E20', stroke: '#7DD3FC', strokeWidth: 2 }}
          activeDot={{ r: 5 }}
          isAnimationActive={false}
        />
        <Area
          type="monotone"
          dataKey="selected"
          name="Selected"
          stroke="#E0F2FE"
          strokeWidth={2.4}
          fillOpacity={1}
          fill="url(#hfIceGrad)"
          dot={{ r: 3.5, fill: '#060E20', stroke: '#E0F2FE', strokeWidth: 2 }}
          activeDot={{ r: 5.5 }}
          isAnimationActive={false}
        />
      </AreaChart>
    </ChartFrame>
  );
}

export function StatusDistributionChart({ data, height = 270 }) {
  return (
    <ChartFrame height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="45%"
          innerRadius={52}
          outerRadius={82}
          paddingAngle={3}
          isAnimationActive={false}
        >
          {data.map((entry) => (
            <Cell
              key={entry.name}
              fill={STATUS_COLORS[entry.name] || '#3B82F6'}
              stroke="#071327"
              strokeWidth={2}
            />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" wrapperStyle={LEGEND_STYLE} />
      </PieChart>
    </ChartFrame>
  );
}

export function RecruitmentFunnelChart({ data, height = 270 }) {
  return (
    <ChartFrame height={height}>
      <BarChart data={data} margin={{ top: 12, right: 14, left: -14, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} vertical={false} />
        <XAxis
          dataKey="shortStage"
          tick={{ fontSize: 10.5, fill: '#9BB6D9' }}
          axisLine={false}
          tickLine={false}
          interval={0}
        />
        <YAxis
          tick={AXIS_TICK}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
          domain={[0, (max) => Math.max(max + 1, 3)]}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar
          dataKey="count"
          name="Candidates"
          radius={[6, 6, 0, 0]}
          barSize={26}
          isAnimationActive={false}
        >
          {data.map((entry) => (
            <Cell
              key={entry.stage}
              fill={STATUS_COLORS[entry.stage] || '#38BDF8'}
            />
          ))}
        </Bar>
      </BarChart>
    </ChartFrame>
  );
}

export function InterviewAttendanceChart({ data, height = 260 }) {
  return (
    <ChartFrame height={height}>
      <BarChart data={data} margin={{ top: 12, right: 16, left: -14, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} vertical={false} />
        <XAxis
          dataKey="status"
          tick={AXIS_TICK}
          axisLine={false}
          tickLine={false}
          interval={0}
        />
        <YAxis
          tick={AXIS_TICK}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
          domain={[0, (max) => Math.max(max + 1, 3)]}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar
          dataKey="count"
          name="Interviews"
          radius={[6, 6, 0, 0]}
          barSize={30}
          isAnimationActive={false}
        >
          {data.map((entry) => (
            <Cell
              key={entry.status}
              fill={INTERVIEW_COLORS[entry.status] || '#38BDF8'}
            />
          ))}
        </Bar>
      </BarChart>
    </ChartFrame>
  );
}

export function DepartmentBarChart({ data, height = 280 }) {
  return (
    <ChartFrame height={height}>
      <BarChart data={data} margin={{ top: 12, right: 16, left: -12, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} vertical={false} />
        <XAxis
          dataKey="department"
          tick={AXIS_TICK}
          axisLine={false}
          tickLine={false}
          interval={0}
        />
        <YAxis
          tick={AXIS_TICK}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
          domain={[0, (max) => Math.max(max + 1, 3)]}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" wrapperStyle={LEGEND_STYLE} />
        <Bar
          dataKey="applicants"
          name="Applications"
          fill="#38BDF8"
          radius={[6, 6, 0, 0]}
          barSize={24}
          isAnimationActive={false}
        />
        <Bar
          dataKey="openRoles"
          name="Open Roles"
          fill="#1D4ED8"
          radius={[6, 6, 0, 0]}
          barSize={24}
          isAnimationActive={false}
        />
      </BarChart>
    </ChartFrame>
  );
}

export function JobPerformanceChart({ data, height = 280 }) {
  return (
    <ChartFrame height={height}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 8, right: 20, left: 10, bottom: 8 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} horizontal={false} />
        <XAxis
          type="number"
          tick={AXIS_TICK}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
        />
        <YAxis
          type="category"
          dataKey="shortTitle"
          width={145}
          tick={{ fontSize: 12, fill: '#BAE6FD' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" wrapperStyle={LEGEND_STYLE} />
        <Bar
          dataKey="applied"
          name="Applied / Screen"
          stackId="a"
          fill="#7DD3FC"
          isAnimationActive={false}
        />
        <Bar
          dataKey="shortlisted"
          name="Shortlisted / Interview"
          stackId="a"
          fill="#38BDF8"
          isAnimationActive={false}
        />
        <Bar
          dataKey="selected"
          name="Selected"
          stackId="a"
          fill="#E0F2FE"
          isAnimationActive={false}
        />
        <Bar
          dataKey="rejected"
          name="Rejected"
          stackId="a"
          fill="#1E3A8A"
          radius={[0, 4, 4, 0]}
          isAnimationActive={false}
        />
      </BarChart>
    </ChartFrame>
  );
}
