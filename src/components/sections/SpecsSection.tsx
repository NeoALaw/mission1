'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView, useCounter } from '@/hooks';
import { SPECS } from '@/lib/data';

function StatCounter({ stat, index }: { stat: typeof SPECS[0]; index: number }) {
  const { ref, inView } = useInView(0.3);
  const numericValue = parseFloat(stat.value.replace(/[^0-9.]/g, '')) || 0;
  const count = useCounter(numericValue, 1800, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      className="spec-card rounded-2xl p-6 md:p-8 group cursor-default"
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-[#0A84FF]/0 group-hover:bg-[#0A84FF]/5 transition-all duration-500" />

      <div className="section-label mb-4">{`0${index + 1}`}</div>

      <div className="flex items-end gap-1 mb-2">
        <span className="font-display text-5xl md:text-6xl font-bold text-white leading-none">
          {numericValue > 0 ? (
            stat.value.includes('K') ? `${count}K` :
            stat.value.includes('+') ? `${count}+` :
            stat.value.includes('MP') ? count :
            stat.value
          ) : stat.value}
        </span>
        {stat.unit && !stat.value.includes(stat.unit) && (
          <span className="font-display text-2xl font-light text-[#0A84FF] mb-1">{stat.unit}</span>
        )}
      </div>

      <div className="font-display text-base font-semibold text-white/80 mb-1">{stat.label}</div>
      {stat.sublabel && (
        <div className="text-white/30 text-xs tracking-wide">{stat.sublabel}</div>
      )}

      {/* Bottom accent line */}
      <div className="mt-6 h-[1px] bg-gradient-to-r from-[#0A84FF]/50 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
    </motion.div>
  );
}

export default function SpecsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });

  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const { ref: titleRef, inView: titleInView } = useInView(0.2);

  return (
    <section ref={containerRef} id="specs" className="relative py-32 md:py-48 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#000810] to-black" />

      {/* Parallax orbs */}
      <motion.div
        className="absolute top-20 right-20 w-[500px] h-[500px] rounded-full bg-[#0A84FF]/4 blur-[100px] pointer-events-none"
        style={{ y: y1 }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-[300px] h-[300px] rounded-full bg-[#60B4FF]/3 blur-[80px] pointer-events-none"
        style={{ y: y2 }}
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-4"
          >
            Technical Excellence
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="heading-lg text-white"
          >
            Built Without{' '}
            <span className="gradient-text-blue">Compromise</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/40 text-lg max-w-xl mx-auto mt-4"
          >
            Every number tells a story. Every specification pushes the boundary of what&apos;s possible in a compact camera.
          </motion.p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 relative">
          {SPECS.map((stat, i) => (
            <StatCounter key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="divider mb-8" />
          <p className="text-white/30 text-sm tracking-wider">
            Powered by the all-new{' '}
            <span className="text-[#0A84FF]">GP3 Processor</span>
            {' '}— 2× the pixel processing power
          </p>
        </motion.div>
      </div>
    </section>
  );
}
