import { cn } from '@/lib/utils';
import type { ProjectDomain } from '@/data/projects';

export type ProjectFilterValue = 'all' | ProjectDomain;

export interface ProjectFiltersProps {
  selected: ProjectFilterValue;
  onChange: (value: ProjectFilterValue) => void;
}

const filterOptions: Array<{ value: ProjectFilterValue; label: string }> = [
  { value: 'all', label: 'All Projects' },
  { value: 'anomaly-detection', label: 'Anomaly Detection' },
  { value: 'forecasting', label: 'Time-Series Forecasting' },
  { value: 'retail-analytics', label: 'Retail Analytics' },
];

export function ProjectFilters({ selected, onChange }: ProjectFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by analytical domain"
      className="flex flex-wrap gap-2"
    >
      {filterOptions.map((option) => {
        const active = selected === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
              active
                ? 'border-[var(--color-secondary)]/60 bg-[var(--color-secondary-soft)] text-[var(--color-secondary)]'
                : 'border-[var(--color-border)] bg-[var(--color-surface-glass)] text-[var(--color-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]'
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
