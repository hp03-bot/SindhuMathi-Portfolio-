import { useMemo } from 'react';
import { Sparkles } from 'lucide-react';
import { GlassCard } from '@/components/ui';
import type { CleaningMode, DataRow } from '../types';
import { computeDescriptiveStats } from '../utils/stats';
import { cn } from '@/lib/utils';
import { EmptyState } from './EmptyState';

export interface StatisticsPanelProps {
  numericHeaders: string[];
  selectedColumn: string;
  onSelectColumn: (col: string) => void;
  rows: DataRow[];
  cleaningMode: CleaningMode;
  onCleaningModeChange: (mode: CleaningMode) => void;
  originalRowCount: number;
}

const CLEANING_MODES: Array<{ id: CleaningMode; label: string; hint: string }> = [
  { id: 'original', label: 'Original', hint: 'Unmodified dataset' },
  { id: 'drop-missing', label: 'Drop Missing', hint: 'Preview without NULL rows' },
  { id: 'fill-mean', label: 'Fill Numeric Mean', hint: 'Impute missing numeric cells' },
  { id: 'dedupe', label: 'Deduplicate', hint: 'Remove exact duplicate rows' },
];

export function StatisticsPanel({
  numericHeaders,
  selectedColumn,
  onSelectColumn,
  rows,
  cleaningMode,
  onCleaningModeChange,
  originalRowCount,
}: StatisticsPanelProps) {
  const stats = useMemo(
    () => computeDescriptiveStats(rows, selectedColumn),
    [rows, selectedColumn]
  );

  return (
    <div className="space-y-6">
      {/* Non-destructive Cleaning Preview */}
      <GlassCard className="space-y-4 p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[var(--color-secondary)]" />
            <h3 className="font-display text-base font-semibold text-[var(--color-text)]">
              Non-Destructive Data Cleaning Preview
            </h3>
          </div>
          <span className="font-mono text-[11px] text-[var(--color-muted)]">
            Preview: {rows.length} / {originalRowCount} original rows
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {CLEANING_MODES.map((mode) => {
            const active = cleaningMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={active}
                onClick={() => onCleaningModeChange(mode.id)}
                className={cn(
                  'cursor-pointer rounded-xl border p-3 text-left transition-colors',
                  active
                    ? 'border-[var(--color-secondary)]/60 bg-[var(--color-secondary-soft)]'
                    : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)]/55 hover:border-[var(--color-border-strong)]'
                )}
              >
                <p className="font-mono text-xs font-medium text-[var(--color-text)]">
                  {mode.label}
                </p>
                <p className="mt-1 text-[11px] text-[var(--color-muted)]">
                  {mode.hint}
                </p>
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* Descriptive Statistics */}
      <GlassCard className="space-y-5 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
              Descriptive Statistics
            </h3>
            <p className="text-xs text-[var(--color-muted)]">
              Calculated live from the visible dataset preview.
            </p>
          </div>
          {numericHeaders.length > 0 && (
            <label className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
              <span className="font-mono uppercase">Column</span>
              <select
                value={selectedColumn}
                onChange={(e) => onSelectColumn(e.target.value)}
                className="h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-xs text-[var(--color-text)] focus:border-[var(--color-secondary)]/60 focus:outline-none"
              >
                {numericHeaders.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {!stats ? (
          <EmptyState
            title="No numeric column selected"
            description="Choose a numeric column to calculate descriptive statistics."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Mean', value: stats.mean.toFixed(2) },
              { label: 'Median', value: stats.median.toFixed(2) },
              { label: 'Mode', value: stats.mode },
              { label: 'Min', value: stats.min.toFixed(2) },
              { label: 'Max', value: stats.max.toFixed(2) },
              { label: 'Range', value: stats.range.toFixed(2) },
              { label: 'Std Deviation', value: stats.stdDev.toFixed(2) },
              { label: 'Variance', value: stats.variance.toFixed(2) },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/70 p-3.5"
              >
                <p className="font-mono text-[10px] tracking-[0.06em] text-[var(--color-muted)] uppercase">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-[var(--color-text)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
