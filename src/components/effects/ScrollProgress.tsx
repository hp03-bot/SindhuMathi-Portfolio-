import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Top-edge scroll progress bar in Deep Glossy Emerald → Vintage Gold → Warm Ivory.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, #043927 0%, #C5A059 55%, #FCFBF7 100%)',
      }}
    />
  );
}
