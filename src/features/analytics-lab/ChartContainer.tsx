import { type ReactNode } from 'react';
import { Badge, GlassCard } from '@/components/ui';
import { cn } from '@/lib/utils';

export interface ChartContainerProps {
  title: string;
  subtitle?: string;
  badgeLabel?: string;
  badgeTone?: 'primary' | 'secondary' | 'neutral';
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function ChartContainer({
  title,
  subtitle,
  badgeLabel = 'Synthetic Demo Data',
  badgeTone = 'secondary',
  actions,
  className,
  children,
}: ChartContainerProps) {
  return (
    <GlassCard className={cn('space-y-4 p-5 sm:p-6', className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
              {title}
            </h3>
            {badgeLabel && <Badge tone={badgeTone}>{badgeLabel}</Badge>}
          </div>
          {subtitle && (
            <p className="text-xs leading-relaxed text-[var(--color-muted)] sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>

      <div className="w-full">{children}</div>
    </GlassCard>
  );
}
