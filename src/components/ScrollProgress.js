'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  // Driven by motion values, so scrolling does not re-render React.
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #14b8a6, #0ea5e9, #38bdf8)',
        boxShadow: '0 0 20px rgba(20, 184, 166, 0.5), 0 0 40px rgba(245, 158, 11, 0.3)',
      }}
    />
  );
}
