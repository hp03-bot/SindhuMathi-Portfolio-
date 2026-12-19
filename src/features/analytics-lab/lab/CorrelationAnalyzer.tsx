import { useMemo } from 'react';
import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge, GlassCard } from '@/components/ui';
import { CHART_COLORS, CHART_TOOLTIP_STYLE } from '../chartTheme';
import type { DataRow } from '../types';
import { computePearsonCorrelation, toNumeric } from '../utils/stats';
import { EmptyState } from './EmptyState';

export interface CorrelationAnalyzerProps {
  numericHeaders: string[];
  colX: string;
  colY: string;
  onColXChange: (col: string) => void;
  onColYChange: (col: string) => void;
  rows: DataRow[];
}

export function CorrelationAnalyzer({
  numericHeaders,
  colX,
  colY,
  onColXChange,
  onColYChange,
  rows,
}: CorrelationAnalyzerProps) {
  const result = useMemo(
    () => computePearsonCorrelation(rows, colX, colY),
    [rows, colX, colY]
  );

  const scatterData = useMemo(() => {
    return rows
      .map((row) => {
        const x = toNumeric(row[colX]);
        const y = toNumeric(row[colY]);
        if (x === null || y === null) return null;
        return { x, y };
      })
      .filter((pt): pt is { x: number; y: number } => pt !== null);
  }, [rows, colX, colY]);

  if (numericHeaders.length < 2) {
    return (
      <EmptyState
        title="At least two numeric columns required"
        description="Select a dataset with 2+ numeric fields to compute Pearson correlation."
      />
    );
  }

  return (
    <GlassCard className="space-y-5 p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
            Correlation Analyzer (Pearson r)
          </h3>
          <p className="text-xs text-[var(--color-muted)]">
            Compare linear association between two numeric columns. Correlation
            does not imply causation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="First numeric column"
            value={colX}
            onChange={(e) => onColXChange(e.target.value)}
            className="h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-xs text-[var(--color-text)]"
          >
            {numericHeaders.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
          <span className="font-mono text-xs text-[var(--color-muted)]">vs</span>
          <select
            aria-label="Second numeric column"
            value={colY}
            onChange={(e) => onColYChange(e.target.value)}
            className="h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-xs text-[var(--color-text)]"
          >
            {numericHeaders.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="space-y-3 lg:col-span-4">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/70 p-4">
            <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
              Pearson Coefficient (r)
            </p>
            <p className="mt-1 font-display text-4xl font-semibold text-[var(--color-secondary)]">
              {result.r.toFixed(2)}
            </p>
            <div className="mt-2">
              <Badge tone="primary">{result.strength}</Badge>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
            {result.interpretation}
          </p>
          <p className="font-mono text-[11px] text-[var(--color-muted)]">
            Paired observations: {result.pairCount}
          </p>
        </div>

        <div className="h-64 w-full lg:col-span-8">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 3" />
              <XAxis type="number" dataKey="x" name={colX} stroke={CHART_COLORS.muted} fontSize={11} />
              <YAxis type="number" dataKey="y" name={colY} stroke={CHART_COLORS.muted} fontSize={11} />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={CHART_TOOLTIP_STYLE}
              />
              <Scatter name={`${colX} vs ${colY}`} data={scatterData} fill={CHART_COLORS.primary} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </GlassCard>
  );
}
