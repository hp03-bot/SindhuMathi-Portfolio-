import { useMemo } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Badge, GlassCard } from '@/components/ui';
import type { DataRow } from '../types';
import { detectOutliers } from '../utils/stats';
import { EmptyState } from './EmptyState';

export interface OutlierDetectorProps {
  numericHeaders: string[];
  selectedColumn: string;
  onSelectColumn: (col: string) => void;
  threshold: number;
  onThresholdChange: (val: number) => void;
  rows: DataRow[];
}

export function OutlierDetector({
  numericHeaders,
  selectedColumn,
  onSelectColumn,
  threshold,
  onThresholdChange,
  rows,
}: OutlierDetectorProps) {
  const detection = useMemo(
    () => detectOutliers(rows, selectedColumn, threshold),
    [rows, selectedColumn, threshold]
  );

  const flagged = detection.records.filter((r) => r.flagged);

  if (numericHeaders.length === 0) {
    return (
      <EmptyState
        title="No numeric column available"
        description="Upload or select a dataset with numeric values to run Z-Score outlier detection."
      />
    );
  }

  return (
    <GlassCard className="space-y-5 p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
            Z-Score Outlier Detector
          </h3>
          <p className="text-xs text-[var(--color-muted)]">
            Formula: <code className="font-mono text-[var(--color-secondary)]">Z = (X − Mean) / Standard Deviation</code>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <select
            aria-label="Column for outlier detection"
            value={selectedColumn}
            onChange={(e) => onSelectColumn(e.target.value)}
            className="h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-xs text-[var(--color-text)]"
          >
            {numericHeaders.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>

          <label className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
            <span className="font-mono">Threshold {threshold.toFixed(1)}</span>
            <input
              type="range"
              min={1}
              max={3.5}
              step={0.1}
              value={threshold}
              onChange={(e) => onThresholdChange(Number(e.target.value))}
              className="w-28 accent-[#16A36A]"
            />
          </label>
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-xl border border-[var(--color-secondary)]/30 bg-[var(--color-secondary-soft)] px-4 py-3 text-xs text-[var(--color-text-secondary)]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
        <span>
          Outlier detection is a statistical screening technique—not proof of
          fraud, error, or invalid data. Currently flagging{' '}
          <strong className="text-[var(--color-text)]">{flagged.length}</strong>{' '}
          of {detection.records.length} numeric records (μ ={' '}
          {detection.mean.toFixed(2)}, σ = {detection.stdDev.toFixed(2)}).
        </span>
      </div>

      {flagged.length === 0 ? (
        <p className="py-4 text-center text-xs text-[var(--color-muted)]">
          No records exceed |Z| ≥ {threshold.toFixed(1)} for {selectedColumn}.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/60 font-mono text-[10px] text-[var(--color-muted)] uppercase">
                <th className="px-4 py-2.5">Row #</th>
                <th className="px-4 py-2.5">{selectedColumn}</th>
                <th className="px-4 py-2.5">Z-Score</th>
                <th className="px-4 py-2.5">Flag</th>
              </tr>
            </thead>
            <tbody>
              {flagged.map((rec) => (
                <tr
                  key={rec.index}
                  className="border-b border-[var(--color-border)] last:border-b-0"
                >
                  <td className="px-4 py-2.5 font-mono text-[var(--color-text)]">
                    #{rec.index}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[var(--color-text)]">
                    {rec.value.toFixed(2)}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[var(--color-secondary)]">
                    {rec.zScore.toFixed(2)}
                  </td>
                  <td className="px-4 py-2.5">
                    <Badge tone="secondary">Statistical Outlier</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </GlassCard>
  );
}
