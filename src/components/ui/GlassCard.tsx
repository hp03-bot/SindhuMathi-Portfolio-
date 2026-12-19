import { type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

export type GlassCardGlow = 'none' | 'primary' | 'secondary';

export interface GlassCardProps
  extends Omit<HTMLMotionProps<'div'>, 'children'> {
  glow?: GlassCardGlow;
  interactive?: boolean;
  sheen?: boolean;
  children: ReactNode;
}

const glowClasses: Record<GlassCardGlow, string> = {
  none: '',
  primary:
    'hover:border-[var(--color-primary)]/45 hover:shadow-[var(--shadow-glow-primary)]',
  secondary:
    'hover:border-[var(--color-secondary)]/45 hover:shadow-[var(--shadow-glow-secondary)]',
};

export function GlassCard({
  glow = 'none',
  interactive = false,
  sheen = false,
  className,
  children,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={interactive ? { y: -4 } : undefined}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'glass-surface relative overflow-hidden rounded-[22px] p-6',
        'transition-[border-color,box-shadow] duration-300',
        interactive && 'cursor-pointer',
        sheen && 'card-border-sheen',
        glowClasses[glow],
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--highlight-hairline), transparent)',
        }}
      />
      {children}
    </motion.div>
  );
}
