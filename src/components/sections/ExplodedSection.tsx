'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useInView } from '@/hooks';

const ExplodedScene = dynamic(() => import('@/components/3d/ExplodedScene'), { ssr: false });

const PARTS = [
  { label: 'F2.8 Lens', desc: '159° ultra-wide. Removable lens hood. Optical coating for flare resistance.', color: '#60B4FF' },
  { label: '1" Sensor', desc: '50MP Quad Bayer. The largest sensor in any action camera. Ever.', color: '#0A84FF' },
  { label: 'GP3 Processor', desc: '2× pixel processing power. Real-time 8K at 60fps. AI-enhanced.', color: '#0A84FF' },
  { label: 'Enduro 2 Battery', desc: '2150mAh. 0–80% in 27 minutes. 5+ hours of 4K recording.', color: '#00CC55' },
  { label: 'Dual Displays', desc: '2.59" OLED rear + 1.4" LCD front. Total creative control.', color: '#60B4FF' },
];

export default function ExplodedSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [explodeProgress, setExplodeProgress] = useState(0);
  const { ref: titleRef, inView } = useInView(0.2);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      // Map scroll 0.1–0.8 to explode progress 0–1
      const mapped = Math.max(0, Math.min(1, (v - 0.1) / 0.7));
      setExplodeProgress(mapped);
    });
  }, [scrollYProgress]);

  const activePartIndex = Math.min(
    PARTS.length - 1,
    Math.floor(explodeProgress * PARTS.length)
  );

  return (
    <section ref={containerRef} className="relative" style={{ height: '500vh' }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#00040a] to-black" />

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(10,132,255,0.8) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />

        {/* Two-column layout */}
        <div className="relative z-10 h-full grid grid-cols-1 md:grid-cols-2">
          {/* Left — 3D scene */}
          <div className="relative">
            <ExplodedScene progress={explodeProgress} />
          </div>

          {/* Right — text */}
          <div className="flex flex-col justify-center px-8 md:px-12">
            <div ref={titleRef}>
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                className="section-label mb-4"
              >
                Engineered to Perform
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                className="heading-lg mb-6"
              >
                Built Inside{' '}
                <span className="gradient-text-blue">&amp; Out.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-white/40 text-base leading-relaxed mb-10 max-w-md"
              >
                Every component of Mission 1 is precision-engineered for maximum performance, efficiency, and durability. Scroll to explore the architecture.
              </motion.p>
            </div>

            {/* Parts list */}
            <div className="space-y-3">
              {PARTS.map((part, i) => {
                const isActive = i === activePartIndex && explodeProgress > 0.05;
                const isPast = i < activePartIndex;

                return (
                  <motion.div
                    key={part.label}
                    animate={{
                      opacity: isPast ? 0.4 : isActive ? 1 : 0.2,
                      x: isActive ? 0 : isPast ? -4 : 4,
                    }}
                    transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300"
                    style={{
                      background: isActive ? `${part.color}10` : 'transparent',
                      border: isActive ? `1px solid ${part.color}25` : '1px solid transparent',
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0 transition-all duration-300"
                      style={{
                        background: isActive ? part.color : 'rgba(255,255,255,0.2)',
                        boxShadow: isActive ? `0 0 8px ${part.color}` : 'none',
                      }}
                    />
                    <div>
                      <div
                        className="font-display font-semibold text-sm mb-1 transition-colors duration-300"
                        style={{ color: isActive ? part.color : 'rgba(255,255,255,0.6)' }}
                      >
                        {part.label}
                      </div>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="text-white/40 text-xs leading-relaxed"
                        >
                          {part.desc}
                        </motion.p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Progress indicator */}
            <div className="mt-8 flex items-center gap-3">
              <div className="flex-1 h-[1px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#0A84FF] rounded-full"
                  style={{ width: `${explodeProgress * 100}%` }}
                />
              </div>
              <span className="text-[#0A84FF] text-[10px] font-mono w-8 text-right">
                {Math.round(explodeProgress * 100)}%
              </span>
            </div>
            <div className="mt-2 section-label text-white/20">
              {explodeProgress < 0.05 ? 'Scroll to disassemble' : explodeProgress > 0.95 ? 'Fully disassembled' : 'Disassembling…'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
