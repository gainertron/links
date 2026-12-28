'use client';

import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const endDate = new Date(2026, 11, 27);
const startDate = new Date(2020, 11, 27);
const week = 7 * 24 * 60 * 60 * 1000;

const weightData = Array.from(
  { length: Math.floor((endDate - startDate) / week) + 1 },
  (_, index) => {
    const date = new Date(startDate.getTime() + index * week);
    const progress = index / (Math.floor((endDate - startDate) / week) || 1);
    const weight = 82 + progress * 31 + Math.sin(index * 0.39) * 1.3 + Math.sin(index * 0.11) * 2.1;

    return {
      date: date.toISOString().slice(0, 10),
      weight: Math.round(weight * 10) / 10,
    };
  },
);

const ranges = [
  { label: '10Y', days: 365 * 10 },
  { label: '1Y', days: 365 },
  { label: '1M', days: 30 },
  { label: '1W', days: 7 },
];

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: '2-digit',
  timeZone: 'UTC',
});

function formatDate(value) {
  return dateFormatter.format(new Date(`${value}T00:00:00Z`));
}

export default function WeightChart() {
  const [range, setRange] = useState('1Y');
  const selectedRange = ranges.find((item) => item.label === range);

  const visibleData = useMemo(() => {
    const cutoff = new Date(endDate.getTime() - selectedRange.days * 24 * 60 * 60 * 1000);
    return weightData.filter((point) => new Date(`${point.date}T00:00:00Z`) >= cutoff);
  }, [selectedRange]);

  const latestWeight = visibleData.at(-1)?.weight;

  return (
    <section className="weight-card" aria-labelledby="weight-title">
      <div className="weight-card__header">
        <div>
          <h2 id="weight-title">Weight</h2>
          <p className="weight-card__value">{latestWeight} <span>kg</span></p>
        </div>
        <div className="weight-ranges" aria-label="Weight chart time range">
          {ranges.map(({ label }) => (
            <button
              key={label}
              type="button"
              className={`weight-ranges__button${range === label ? ' is-active' : ''}`}
              aria-pressed={range === label}
              onClick={() => setRange(label)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="weight-chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={visibleData} margin={{ top: 12, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="weight-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3e4a61" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#3e4a61" stopOpacity={0.01} />
              </linearGradient>
            </defs>
              <CartesianGrid vertical={false} stroke="#3e4a61" strokeOpacity={0.2} strokeDasharray="3 5" />
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              tickLine={false}
              axisLine={false}
              minTickGap={24}
              tick={{ fill: '#3e4a61', fontSize: 11 }}
            />
            <YAxis
              domain={['dataMin - 2', 'dataMax + 2']}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#3e4a61', fontSize: 11 }}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip
              labelFormatter={formatDate}
              formatter={(value) => [`${value} kg`, 'Weight']}
              contentStyle={{ border: '1px solid #3e4a61', borderRadius: 8, color: '#1a2639', backgroundColor: '#d9dad7' }}
            />
            <Area
              type="monotone"
              dataKey="weight"
              stroke="#3e4a61"
              strokeWidth={2.5}
              fill="url(#weight-fill)"
              activeDot={{ r: 4, strokeWidth: 0 }}
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="weight-card__caption">Sample data · measured weekly</p>
    </section>
  );
}
