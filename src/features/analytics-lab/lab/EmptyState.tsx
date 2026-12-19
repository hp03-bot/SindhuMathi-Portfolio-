import { type ReactNode } from 'react';
import { Database } from 'lucide-react';
import { GlassCard } from '@/components/ui';

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <GlassCard className="flex flex-col items-center justify-center gap-3 py-12 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)] text-[var(--color-muted)]">
        <Database className="h-5 w-5" />
      </span>
      <div className="max-w-md space-y-1">
        <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
          {title}
        </h3>
        <p className="text-sm text-[var(--color-muted)]">{description}</p>
      </div>
      {action && <div className="pt-2">{action}</div>}
    </GlassCard>
  );
}
