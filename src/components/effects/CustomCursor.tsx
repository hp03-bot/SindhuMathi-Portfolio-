import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Refined desktop-only cursor follower that expands softly over interactive elements.
 * Automatically disabled on touch devices and when reduced motion is requested.
 */
export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.35 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const handleMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const isControl = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, select')
      );
      setInteractive(isControl);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY, shouldReduceMotion]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: interactive ? 1.65 : 1,
      }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="h-7 w-7 rounded-full border transition-colors duration-200"
        style={{
          borderColor: interactive
            ? 'rgba(184, 242, 208, 0.78)'
            : 'rgba(246, 241, 230, 0.42)',
          backgroundColor: interactive
            ? 'rgba(22, 163, 106, 0.12)'
            : 'rgba(246, 241, 230, 0.04)',
          boxShadow: interactive
            ? '0 0 24px rgba(22, 163, 106, 0.28)'
            : '0 0 18px rgba(184, 242, 208, 0.14)',
        }}
      />
    </motion.div>
  );
}
