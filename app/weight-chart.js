'use client';

import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const ranges = [
  { label: '10Y', period: 'months' },
  { label: '1Y', period: 'months' },
  { label: '1M', period: 'days' },
  { label: '1W', period: 'days' },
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

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function shiftedCalendarDate(date, { years = 0, months = 0, days = 0 }) {
  const shifted = new Date(date.getFullYear(), date.getMonth(), 1);
  shifted.setFullYear(shifted.getFullYear() + years);
  shifted.setMonth(shifted.getMonth() + months);
  const lastDay = new Date(shifted.getFullYear(), shifted.getMonth() + 1, 0).getDate();
  shifted.setDate(Math.min(date.getDate(), lastDay) + days);
  return shifted;
}

function getRequestRange(range, yearOffset, monthOffset) {
  const today = new Date();
  let start;
  let end;

  if (range === '10Y') {
    start = shiftedCalendarDate(today, { years: -10 });
    end = today;
  } else if (range === '1Y') {
    const year = today.getFullYear() + yearOffset;
    start = new Date(year, 0, 1);
    end = year === today.getFullYear() ? today : new Date(year, 11, 31);
  } else if (range === '1M') {
    const selectedMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
    start = selectedMonth;
    end = monthOffset === 0
      ? today
      : new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1, 0);
  } else {
    start = shiftedCalendarDate(today, { days: -6 });
    end = today;
  }

  return { start: localDateKey(start), end: localDateKey(end) };
}

function navigationLabel(range, yearOffset, monthOffset) {
  const today = new Date();
  if (range === '1Y') return String(today.getFullYear() + yearOffset);
  const month = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(month);
}

export default function WeightChart() {
  const [range, setRange] = useState('1Y');
  const [yearOffset, setYearOffset] = useState(0);
  const [monthOffset, setMonthOffset] = useState(0);
  const [visibleData, setVisibleData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const selectedRange = ranges.find((item) => item.label === range);

  const dateRange = getRequestRange(range, yearOffset, monthOffset);
  const periodOffset = range === '1Y' ? yearOffset : monthOffset;

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeightData() {
      setLoading(true);
      setHasError(false);
      setVisibleData([]);

      try {
        const query = new URLSearchParams({
          start: dateRange.start,
          end: dateRange.end,
        });
        const response = await fetch(`/api/graph/${selectedRange.period}?${query}`, {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error('Weight request failed');

        const buckets = await response.json();
        setVisibleData(
          buckets.map(({ start, average }) => ({
            date: start,
            weight: typeof average === 'number' ? average : null,
          })),
        );
      } catch (error) {
        if (error.name !== 'AbortError') {
          setVisibleData([]);
          setHasError(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadWeightData();
    return () => controller.abort();
  }, [selectedRange, dateRange.start, dateRange.end]);

  const latestWeight = [...visibleData].reverse().find((point) => typeof point.weight === 'number')?.weight;
  const hasWeightValues = visibleData.some((point) => typeof point.weight === 'number');

  return (
    <section className="weight-card" aria-labelledby="weight-title">
      <div className="weight-card__header">
        <div className="weight-card__topline">
          <div>
            <h2 id="weight-title">Weight</h2>
            <p className="weight-card__value">{latestWeight ?? '—'} {latestWeight !== undefined && <span>kg</span>}</p>
          </div>
          {(range === '1Y' || range === '1M') && (
            <div className="weight-period-navigation" aria-label={`${range} calendar navigation`}>
              <button
                type="button"
                aria-label={`Previous ${range === '1Y' ? 'year' : 'month'}`}
                onClick={() => range === '1Y' ? setYearOffset((offset) => offset - 1) : setMonthOffset((offset) => offset - 1)}
              >
                ‹
              </button>
              <span>{navigationLabel(range, yearOffset, monthOffset)}</span>
              <button
                type="button"
                aria-label={`Next ${range === '1Y' ? 'year' : 'month'}`}
                disabled={periodOffset >= 0}
                onClick={() => range === '1Y' ? setYearOffset((offset) => offset + 1) : setMonthOffset((offset) => offset + 1)}
              >
                ›
              </button>
            </div>
          )}
        </div>
        <div className="weight-ranges" aria-label="Weight chart time range">
          {ranges.map(({ label }) => (
            <button
              key={label}
              type="button"
              className={`weight-ranges__button${range === label ? ' is-active' : ''}`}
              aria-pressed={range === label}
              onClick={() => {
                setRange(label);
                if (label === '1Y') setYearOffset(0);
                if (label === '1M') setMonthOffset(0);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="weight-chart">
        {hasWeightValues ? (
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
        ) : (
          <p className="weight-chart__empty">
            {loading ? 'Loading weight data…' : hasError ? 'Weight data is unavailable.' : 'No weight data for this period.'}
          </p>
        )}
      </div>
      <p className="weight-card__caption">Calendar bucket averages · kg</p>
    </section>
  );
}
