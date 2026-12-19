import {
  Activity,
  BarChart3,
  Grid3x3,
  LineChart,
  PieChart,
  ScatterChart,
  TrendingUp,
  Waves,
} from 'lucide-react';
import type { ChartKind } from '../types';
import { cn } from '@/lib/utils';

export interface ChartTypeSelectorProps {
  selected: ChartKind;
  onChange: (kind: ChartKind) => void;
  hasCohortMatrix: boolean;
}

const options: Array<{ kind: ChartKind; label: string; icon: typeof BarChart3 }> = [
  { kind: 'bar', label: 'Bar', icon: BarChart3 },
  { kind: 'line', label: 'Line', icon: LineChart },
  { kind: 'area', label: 'Area', icon: Waves },
  { kind: 'pie', label: 'Pie', icon: PieChart },
  { kind: 'scatter', label: 'Scatter', icon: ScatterChart },
  { kind: 'histogram', label: 'Histogram', icon: TrendingUp },
  { kind: 'correlation', label: 'Correlation', icon: Activity },
  { kind: 'cohort', label: 'Cohort', icon: Grid3x3 },
];

export function ChartTypeSelector({
  selected,
  onChange,
  hasCohortMatrix,
}: ChartTypeSelectorProps) {
  return (
    <div
      role="tablist"
      aria-label="Chart type selector"
      className="flex flex-wrap gap-2"
    >
      {options.map((opt) => {
        const Icon = opt.icon;
        const active = selected === opt.kind;
        const disabled = opt.kind === 'cohort' && !hasCohortMatrix;

        return (
          <button
            key={opt.kind}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={disabled}
            title={
              disabled
                ? 'Cohort matrix is available with the Retail Sales & Cohorts dataset.'
                : opt.label
            }
            onClick={() => onChange(opt.kind)}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors',
              active
                ? 'border-[var(--color-primary)]/60 bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                : 'border-[var(--color-border)] bg-[var(--color-surface-glass)] text-[var(--color-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]',
              disabled && 'cursor-not-allowed opacity-40'
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
