import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface AnimatedTextProps {
  phrases: string[];
  intervalMs?: number;
  className?: string;
}

/**
 * Smoothly cycles through editorial headline phrases without layout shift.
 * Falls back to the primary phrase when reduced motion is enabled.
 */
export function AnimatedText({
  phrases,
  intervalMs = 3600,
  className,
}: AnimatedTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || phrases.length <= 1) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % phrases.length);
    }, intervalMs);

    return () => {
      window.clearInterval(timer);
    };
  }, [intervalMs, phrases.length, shouldReduceMotion]);

  const activePhrase = phrases[index] ?? '';

  if (shouldReduceMotion) {
    return <span className={cn('inline-block', className)}>{phrases[0]}</span>;
  }

  return (
    <span
      className={cn(
        'relative inline-grid overflow-hidden align-top',
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activePhrase}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="col-start-1 row-start-1 inline-block will-change-transform"
        >
          {activePhrase}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
