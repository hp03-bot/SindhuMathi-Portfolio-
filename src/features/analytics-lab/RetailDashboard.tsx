import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, Sigma } from 'lucide-react';
import { GlassCard } from '@/components/ui';
import { cn } from '@/lib/utils';
import { CHART_COLORS, CHART_TOOLTIP_STYLE } from './chartTheme';
import { ChartContainer } from './ChartContainer';

type SegmentKey = 'all' | 'online' | 'in-store';

const SYNTHETIC_SALES = [
  { month: 'Jan', online: 120, inStore: 180 },
  { month: 'Feb', online: 138, inStore: 172 },
  { month: 'Mar', online: 152, inStore: 194 },
  { month: 'Apr', online: 165, inStore: 186 },
  { month: 'May', online: 184, inStore: 205 },
  { month: 'Jun', online: 198, inStore: 212 },
];

const COHORT_MATRIX = [
  { cohort: 'Cohort A', periods: [100, 68, 52, 41, 33] },
  { cohort: 'Cohort B', periods: [100, 64, 49, 36, null] },
  { cohort: 'Cohort C', periods: [100, 72, 55, null, null] },
  { cohort: 'Cohort D', periods: [100, 66, null, null, null] },
];

export function RetailDashboard() {
  const [segment, setSegment] = useState<SegmentKey>('all');

  const chartData = useMemo(() => {
    const base = SYNTHETIC_SALES.map((row) => {
      const revenue =
        segment === 'online'
          ? row.online
          : segment === 'in-store'
            ? row.inStore
            : row.online + row.inStore;
      return { month: row.month, revenue, forecast: null as number | null };
    });

    // Simple OLS linear projection for 2 illustrative future months
    const n = base.length;
    const xs = base.map((_, i) => i + 1);
    const ys = base.map((b) => b.revenue);
    const sumX = xs.reduce((a, b) => a + b, 0);
    const sumY = ys.reduce((a, b) => a + b, 0);
    const sumXY = xs.reduce((sum, x, i) => sum + x * ys[i], 0);
    const sumX2 = xs.reduce((sum, x) => sum + x * x, 0);
    const denom = n * sumX2 - sumX * sumX;
    const slope = denom === 0 ? 0 : (n * sumXY - sumX * sumY) / denom;
    const intercept = (sumY - slope * sumX) / n;

    return [
      ...base,
      {
        month: 'Jul (F)',
        revenue: null as number | null,
        forecast: Math.round(intercept + slope * (n + 1)),
      },
      {
        month: 'Aug (F)',
        revenue: null as number | null,
        forecast: Math.round(intercept + slope * (n + 2)),
      },
    ];
  }, [segment]);

  return (
    <div className="space-y-6">
      <GlassCard className="flex items-start gap-3 border-[var(--color-secondary)]/30 p-4">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
        <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
          <strong className="text-[var(--color-text)]">
            Synthetic Retail Demonstration —
          </strong>{' '}
          All sales figures and cohort retention blocks shown here are synthetic
          illustrative records built to demonstrate visualization structure,
          ANOVA framing, and linear trend forecasting.
        </p>
      </GlassCard>

      {/* Segment Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'all', label: 'All Channels' },
            { id: 'online', label: 'Online' },
            { id: 'in-store', label: 'In-Store' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={segment === item.id}
            onClick={() => setSegment(item.id)}
            className={cn(
              'cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs transition-colors',
              segment === item.id
                ? 'border-[var(--color-primary)]/60 bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Sales Trend Chart */}
      <ChartContainer
        title="Illustrative Sales Trend & Linear Forecast"
        subtitle="Switch channels to compare directional trendlines across sample periods."
        badgeLabel="Synthetic Units"
      >
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.primary} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0.03} />
                </linearGradient>
                <linearGradient id="fcGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.gold} stopOpacity={0.36} />
                  <stop offset="95%" stopColor={CHART_COLORS.gold} stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid
                stroke={CHART_COLORS.grid}
                strokeDasharray="3 3"
              />
              <XAxis
                dataKey="month"
                stroke={CHART_COLORS.muted}
                fontSize={11}
                tickLine={false}
              />
              <YAxis stroke={CHART_COLORS.muted} fontSize={11} tickLine={false} />
              <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Sample Volume"
                stroke={CHART_COLORS.primary}
                strokeWidth={2.2}
                fill="url(#revGrad)"
                connectNulls={false}
              />
              <Area
                type="monotone"
                dataKey="forecast"
                name="Linear Projection"
                stroke={CHART_COLORS.gold}
                strokeWidth={2.2}
                strokeDasharray="5 4"
                fill="url(#fcGrad)"
                connectNulls={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </ChartContainer>

      {/* Cohort Heatmap + ANOVA Explainer */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <ChartContainer
          title="Customer Cohort Heatmap"
          subtitle="Relative period-over-period retention pattern (illustrative synthetic matrix)."
          badgeLabel="Synthetic Cohort"
          badgeTone="primary"
          className="lg:col-span-7"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px] border-separate border-spacing-1.5 text-center text-xs">
              <thead>
                <tr className="font-mono text-[10px] text-[var(--color-muted)] uppercase">
                  <th className="py-1 text-left">Cohort</th>
                  <th>M0</th>
                  <th>M1</th>
                  <th>M2</th>
                  <th>M3</th>
                  <th>M4</th>
                </tr>
              </thead>
              <tbody>
                {COHORT_MATRIX.map((row) => (
                  <tr key={row.cohort}>
                    <td className="py-1 pr-2 text-left font-mono text-xs text-[var(--color-text-secondary)]">
                      {row.cohort}
                    </td>
                    {row.periods.map((val, idx) => (
                      <td
                        key={`${row.cohort}-${idx}`}
                        className="rounded-lg border border-[#F6F1E6]/10 py-2.5 font-mono text-[11px]"
                        style={
                          val === null
                            ? {
                                backgroundColor: 'rgba(201,195,180,0.08)',
                                color: '#C9C3B4',
                              }
                            : {
                                backgroundColor: `rgba(22, 163, 106, ${(val / 100) * 0.72 + 0.14})`,
                                color: '#F6F1E6',
                              }
                        }
                      >
                        {val === null ? '—' : `${val}%`}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartContainer>

        <GlassCard className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="space-y-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-secondary)]/30 bg-[var(--color-secondary-soft)] text-[var(--color-secondary)]">
              <Sigma className="h-5 w-5" />
            </span>
            <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
              Why ANOVA Matters Here
            </h3>
            <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Analysis of Variance (ANOVA) compares the variation{' '}
              <em>between</em> customer segments or time periods against the
              variation <em>within</em> each group.
            </p>
            <p className="text-xs leading-relaxed text-[var(--color-muted)]">
              Using SciPy concepts, this helps evaluate whether observed
              differences across groups reflect meaningful signal rather than
              routine random fluctuation—without jumping to conclusions from raw
              averages alone.
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
