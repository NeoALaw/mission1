'use client';

import { useScrollProgress } from '@/hooks';
import { motion, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const progress = useScrollProgress();
  const scaleX = useSpring(progress, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
    />
  );
}
