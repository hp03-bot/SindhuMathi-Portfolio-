import { GlassCard } from '@/components/ui';
import type { ColumnProfile } from '../types';

export interface DataSummaryCardsProps {
  rowCount: number;
  columnProfiles: ColumnProfile[];
  duplicateCount: number;
}

export function DataSummaryCards({
  rowCount,
  columnProfiles,
  duplicateCount,
}: DataSummaryCardsProps) {
  const numericCount = columnProfiles.filter((c) => c.type === 'numeric').length;
  const missingCount = columnProfiles.reduce(
    (sum, col) => sum + col.missingCount,
    0
  );

  const cards = [
    { label: 'Visible Rows', value: rowCount, accent: 'var(--color-text)' },
    { label: 'Columns', value: columnProfiles.length, accent: 'var(--color-secondary)' },
    { label: 'Numeric Cols', value: numericCount, accent: 'var(--color-primary)' },
    { label: 'Missing Cells', value: missingCount, accent: missingCount > 0 ? '#f59e0b' : 'var(--color-secondary)' },
    { label: 'Duplicate Rows', value: duplicateCount, accent: duplicateCount > 0 ? '#f59e0b' : 'var(--color-text-secondary)' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {cards.map((card) => (
        <GlassCard key={card.label} className="p-4">
          <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
            {card.label}
          </p>
          <p
            className="mt-1.5 font-display text-2xl font-semibold"
            style={{ color: card.accent }}
          >
            {card.value}
          </p>
        </GlassCard>
      ))}
    </div>
  );
}
