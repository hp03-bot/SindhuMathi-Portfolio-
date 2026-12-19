import { Lightbulb } from 'lucide-react';
import { Badge, GlassCard } from '@/components/ui';
import type { DynamicInsight } from '../types';

export interface InsightsPanelProps {
  insights: DynamicInsight[];
  isSynthetic: boolean;
}

export function InsightsPanel({ insights, isSynthetic }: InsightsPanelProps) {
  return (
    <GlassCard sheen className="space-y-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-[var(--color-secondary)]" />
          <h3 className="font-display text-base font-semibold text-[var(--color-text)]">
            Computed Insights Panel
          </h3>
        </div>
        <Badge tone={isSynthetic ? 'primary' : 'secondary'}>
          {isSynthetic ? 'From Synthetic Rows' : 'From Uploaded CSV'}
        </Badge>
      </div>

      <div className="space-y-3">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/65 p-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-medium text-[var(--color-text)]">
                {insight.label}
              </p>
              <Badge tone={insight.tone}>Live</Badge>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
              {insight.detail}
            </p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
