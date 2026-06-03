'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const intervals = [
      setTimeout(() => setProgress(15), 100),
      setTimeout(() => setProgress(40), 400),
      setTimeout(() => setProgress(65), 800),
      setTimeout(() => setProgress(85), 1200),
      setTimeout(() => setProgress(100), 1600),
      setTimeout(() => setVisible(false), 2200),
    ];
    return () => intervals.forEach(clearTimeout);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center"
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-6 mb-16"
          >
            <div className="flex gap-1 mb-2">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.4, ease: 'backOut' }}
                  className={`w-3 h-3 rounded-sm ${i < 3 ? 'bg-[#0A84FF]' : 'bg-white'}`}
                />
              ))}
            </div>
            <div className="text-center">
              <div className="section-label mb-2">Initializing</div>
              <h1 className="font-display text-4xl font-bold tracking-tight">MISSION 1</h1>
            </div>
          </motion.div>

          {/* Progress bar */}
          <div className="w-64 relative">
            <div className="w-full h-[1px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#0A84FF] rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
            <div className="flex justify-between mt-3">
              <span className="text-white/30 text-[10px] font-mono tracking-widest">CINEMA REDEFINED</span>
              <span className="text-[#0A84FF] text-[10px] font-mono">{progress}%</span>
            </div>
          </div>

          {/* Ambient particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-[#0A84FF]/30"
                initial={{
                  x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1400),
                  y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                  scale: Math.random() * 0.8 + 0.2,
                }}
                animate={{ y: '-100vh', opacity: [0, 0.6, 0] }}
                transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 2 }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
