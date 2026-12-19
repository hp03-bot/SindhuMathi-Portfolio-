import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle } from 'lucide-react';
import { GlassCard } from '@/components/ui';
import { CHART_COLORS, CHART_TOOLTIP_STYLE } from './chartTheme';
import { ChartContainer } from './ChartContainer';

const BASE_HISTORY = [28, 30, 29, 32, 31, 34, 33, 36, 35, 38, 37, 39, 41, 40];

function computeLinearRegression(values: number[]) {
  const n = values.length;
  const xs = values.map((_, i) => i + 1);
  const sumX = xs.reduce((a, b) => a + b, 0);
  const sumY = values.reduce((a, b) => a + b, 0);
  const sumXY = xs.reduce((sum, x, i) => sum + x * values[i], 0);
  const sumX2 = xs.reduce((sum, x) => sum + x * x, 0);
  const denom = n * sumX2 - sumX * sumX;
  const slope = denom === 0 ? 0 : (n * sumXY - sumX * sumY) / denom;
  const intercept = (sumY - slope * sumX) / n;
  return { slope, intercept };
}

export function AgriculturalPrediction() {
  const [slopeAdjustment, setSlopeAdjustment] = useState<number>(0);
  const [volatility, setVolatility] = useState<number>(1.0);

  const modelData = useMemo(() => {
    const adjustedHistory = BASE_HISTORY.map((base, idx) => {
      const mean = 35;
      const deviation = (base - mean) * volatility;
      const trendShift = slopeAdjustment * idx;
      return Math.max(10, Number((mean + deviation + trendShift).toFixed(2)));
    });

    const { slope, intercept } = computeLinearRegression(adjustedHistory);

    const historyPoints = adjustedHistory.map((price, idx) => ({
      day: `D${idx + 1}`,
      historical: price,
      regression: Number((intercept + slope * (idx + 1)).toFixed(2)),
      forecast: null as number | null,
    }));

    const forecastPoints = Array.from({ length: 7 }, (_, i) => {
      const step = adjustedHistory.length + i + 1;
      const predicted = Math.max(5, Number((intercept + slope * step).toFixed(2)));
      return {
        day: `F+${i + 1}`,
        historical: null as number | null,
        regression: null as number | null,
        forecast: predicted,
      };
    });

    return {
      series: [...historyPoints, ...forecastPoints],
      slope,
      intercept,
    };
  }, [slopeAdjustment, volatility]);

  return (
    <div className="space-y-6">
      <GlassCard className="flex items-start gap-3 border-[var(--color-primary)]/30 p-4">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
        <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
          <strong className="text-[var(--color-text)]">
            Illustrative Sample Data —
          </strong>{' '}
          The values below are synthetic demonstration inputs meant solely to
          illustrate how ordinary least-squares Linear Regression extends a
          seven-day trend line. They do <strong>not</strong> represent live
          tomato market prices.
        </p>
      </GlassCard>

      {/* Parameter controls */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <GlassCard className="p-4">
          <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
            Regression Slope (m)
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-[var(--color-primary)]">
            {modelData.slope >= 0 ? '+' : ''}
            {modelData.slope.toFixed(2)}
          </p>
        </GlassCard>

        <GlassCard className="p-4">
          <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
            Forecast Horizon
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-[var(--color-secondary)]">
            7 Days
          </p>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between gap-2 p-4">
          <div className="flex items-center justify-between">
            <label
              htmlFor="trend-shift"
              className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase"
            >
              Sample Trend Shift
            </label>
            <span className="font-mono text-xs text-[var(--color-secondary)]">
              {slopeAdjustment.toFixed(1)}
            </span>
          </div>
          <input
            id="trend-shift"
            type="range"
            min={-1.5}
            max={1.5}
            step={0.1}
            value={slopeAdjustment}
            onChange={(event) => setSlopeAdjustment(Number(event.target.value))}
            className="w-full accent-[#16A36A]"
          />
        </GlassCard>

        <GlassCard className="flex flex-col justify-between gap-2 p-4">
          <div className="flex items-center justify-between">
            <label
              htmlFor="volatility-scale"
              className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase"
            >
              Volatility Scale
            </label>
            <span className="font-mono text-xs text-[var(--color-primary)]">
              {volatility.toFixed(1)}x
            </span>
          </div>
          <input
            id="volatility-scale"
            type="range"
            min={0.4}
            max={2.0}
            step={0.1}
            value={volatility}
            onChange={(event) => setVolatility(Number(event.target.value))}
            className="w-full accent-[#E9B949]"
          />
        </GlassCard>
      </div>

      {/* Main chart */}
      <ChartContainer
        title="Historical Series & 7-Day Linear Forecast"
        subtitle="Adjust sample trend or volatility to inspect how ordinary least-squares regression reacts."
        badgeLabel="Illustrative Forecast"
        badgeTone="primary"
      >
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={modelData.series}>
              <CartesianGrid
                stroke={CHART_COLORS.grid}
                strokeDasharray="3 3"
              />
              <XAxis
                dataKey="day"
                stroke={CHART_COLORS.muted}
                fontSize={11}
                tickLine={false}
              />
              <YAxis stroke={CHART_COLORS.muted} fontSize={11} tickLine={false} />
              <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line
                type="monotone"
                dataKey="historical"
                name="Sample Historical"
                stroke={CHART_COLORS.primary}
                strokeWidth={2.2}
                dot={{ r: 3 }}
                connectNulls={false}
              />
              <Line
                type="monotone"
                dataKey="regression"
                name="Linear Fit"
                stroke={CHART_COLORS.secondary}
                strokeWidth={1.6}
                dot={false}
                strokeDasharray="4 4"
                connectNulls={false}
              />
              <Line
                type="monotone"
                dataKey="forecast"
                name="7-Day Illustration"
                stroke={CHART_COLORS.gold}
                strokeWidth={2.5}
                strokeDasharray="6 4"
                dot={{ r: 3.5 }}
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </ChartContainer>
    </div>
  );
}
