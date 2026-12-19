import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type BadgeTone = 'neutral' | 'primary' | 'secondary';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral:
    'bg-[var(--color-border)] text-[var(--color-text-secondary)] border-[var(--color-border-strong)]',
  primary:
    'bg-[var(--color-primary-soft)] text-[var(--color-primary-bright)] border-[var(--color-primary-bright)]/35',
  secondary:
    'bg-[var(--color-secondary-soft)] text-[var(--color-secondary)] border-[var(--color-secondary)]/35',
};

export function Badge({
  tone = 'neutral',
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-[0.04em] uppercase',
        toneClasses[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
