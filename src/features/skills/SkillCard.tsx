import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  Brain,
  Code2,
  Database,
  FileSpreadsheet,
  Filter,
  FlaskConical,
  LineChart,
  SearchCode,
  Sigma,
  Sparkles,
  Table2,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import { Badge, GlassCard } from '@/components/ui';
import type { SkillIconKey, SkillItem } from '@/data/skills';
import { cn } from '@/lib/utils';

export const skillIconMap: Record<SkillIconKey, typeof Code2> = {
  python: Code2,
  sql: Terminal,
  mysql: Database,
  excel: FileSpreadsheet,
  powerbi: BarChart3,
  pandas: Table2,
  numpy: Sigma,
  matplotlib: LineChart,
  seaborn: Sparkles,
  statistics: Activity,
  eda: SearchCode,
  cleaning: Filter,
  regression: TrendingUp,
  sklearn: Brain,
  scipy: FlaskConical,
};

export interface SkillCardProps {
  skill: SkillItem;
  isSelected: boolean;
  onSelect: (skill: SkillItem) => void;
  index?: number;
}

export function SkillCard({
  skill,
  isSelected,
  onSelect,
  index = 0,
}: SkillCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = skillIconMap[skill.iconKey];
  const isResume = skill.source === 'resume';

  return (
    <motion.div
      layout
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.4,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.04, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <button
        type="button"
        onClick={() => onSelect(skill)}
        aria-pressed={isSelected}
        className="block h-full w-full cursor-pointer text-left focus-visible:rounded-[22px]"
      >
        <GlassCard
          sheen
          glow={isResume ? 'primary' : 'secondary'}
          className={cn(
            'flex h-full flex-col justify-between gap-4 p-5 transition-all duration-200',
            isSelected &&
              (isResume
                ? 'border-[var(--color-primary)]/70 shadow-[var(--shadow-glow-primary)]'
                : 'border-[var(--color-secondary)]/70 shadow-[var(--shadow-glow-secondary)]')
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)]"
              style={{
                color: isResume
                  ? 'var(--color-primary)'
                  : 'var(--color-secondary)',
              }}
            >
              <Icon className="h-5 w-5" />
            </span>

            <Badge tone={isResume ? 'primary' : 'secondary'}>
              {isResume ? 'Resume-Listed' : 'Project Tool'}
            </Badge>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
              {skill.name}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--color-muted)] sm:text-sm">
              {skill.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3">
            <span className="font-mono text-[10px] tracking-[0.06em] text-[var(--color-muted)] uppercase">
              {skill.category}
            </span>
            {skill.relatedProjectSlugs.length > 0 && (
              <span className="font-mono text-[10px] text-[var(--color-secondary)]">
                {skill.relatedProjectSlugs.length}{' '}
                {skill.relatedProjectSlugs.length === 1 ? 'project' : 'projects'}
              </span>
            )}
          </div>
        </GlassCard>
      </button>
    </motion.div>
  );
}
