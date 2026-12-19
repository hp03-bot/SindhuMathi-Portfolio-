import { Database, Upload } from 'lucide-react';
import { Badge, GlassCard } from '@/components/ui';
import type { LabDataset } from '../types';
import { cn } from '@/lib/utils';

export interface DatasetSelectorProps {
  datasets: LabDataset[];
  selectedId: string;
  onSelect: (id: string) => void;
  hasCustomDataset: boolean;
}

export function DatasetSelector({
  datasets,
  selectedId,
  onSelect,
  hasCustomDataset,
}: DatasetSelectorProps) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {datasets.map((ds) => {
        const active = ds.id === selectedId;
        const isCustom = ds.id === 'custom-upload';
        return (
          <button
            key={ds.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(ds.id)}
            className="block h-full w-full cursor-pointer text-left focus-visible:rounded-[22px]"
          >
            <GlassCard
              sheen
              glow={active ? 'secondary' : 'none'}
              className={cn(
                'flex h-full flex-col justify-between gap-3 p-4 transition-all',
                active &&
                  'border-[var(--color-secondary)]/70 shadow-[var(--shadow-glow-secondary)]'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)] text-[var(--color-secondary)]">
                  {isCustom ? (
                    <Upload className="h-4 w-4" />
                  ) : (
                    <Database className="h-4 w-4" />
                  )}
                </span>
                <Badge tone={ds.isSynthetic ? 'primary' : 'secondary'}>
                  {ds.isSynthetic ? 'Synthetic Demo' : 'Local CSV'}
                </Badge>
              </div>
              <div className="space-y-1">
                <p className="font-display text-sm font-semibold text-[var(--color-text)]">
                  {ds.shortLabel}
                </p>
                <p className="line-clamp-2 text-xs leading-relaxed text-[var(--color-muted)]">
                  {ds.description}
                </p>
              </div>
              <p className="font-mono text-[10px] text-[var(--color-muted)]">
                {ds.rows.length} rows · {ds.headers.length} cols
                {hasCustomDataset && isCustom ? ' · Active upload' : ''}
              </p>
            </GlassCard>
          </button>
        );
      })}
    </div>
  );
}
