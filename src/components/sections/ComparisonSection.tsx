'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from '@/hooks';
import { COMPARISON_METRICS } from '@/lib/data';

function ComparisonBar({ metric, index }: { metric: typeof COMPARISON_METRICS[0]; index: number }) {
  const { ref, inView } = useInView(0.3);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
      className="space-y-3"
    >
      <div className="flex justify-between items-center">
        <span className="text-white/60 text-sm font-medium">{metric.label}</span>
        <div className="flex gap-6 text-xs">
          <span className="text-[#0A84FF] font-mono font-bold">{metric.mission1}%</span>
          <span className="text-white/30 font-mono">{metric.traditional}%</span>
        </div>
      </div>

      {/* Mission 1 bar */}
      <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ background: 'linear-gradient(90deg, #0A84FF, #60B4FF)' }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${metric.mission1}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.08 + 0.3, ease: [0.23, 1, 0.32, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0A84FF]/10" />
      </div>

      {/* Traditional bar */}
      <div className="relative h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-white/20 rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${metric.traditional}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.08 + 0.5, ease: [0.23, 1, 0.32, 1] }}
        />
      </div>
    </motion.div>
  );
}

export default function ComparisonSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView(0.1);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section ref={containerRef} id="compare" className="relative py-32 md:py-48 overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#00060f] to-black" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, #0A84FF 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6">
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-label mb-4"
          >
            Mission 1 vs The Competition
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="heading-lg"
          >
            There Is No{' '}
            <span className="gradient-text-blue">Competition</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/40 text-base max-w-lg mx-auto mt-4"
          >
            Side by side, the numbers speak for themselves. Mission 1 outperforms traditional cinema cameras in every dimension that matters.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* Bar chart */}
          <div className="space-y-8">
            {COMPARISON_METRICS.map((metric, i) => (
              <ComparisonBar key={metric.label} metric={metric} index={i} />
            ))}

            {/* Legend */}
            <div className="flex gap-8 pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-2 rounded-full bg-gradient-to-r from-[#0A84FF] to-[#60B4FF]" />
                <span className="text-white/60 text-xs font-medium">Mission 1</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-1.5 rounded-full bg-white/20" />
                <span className="text-white/30 text-xs">Traditional Camera</span>
              </div>
            </div>
          </div>

          {/* Right panel - key advantages */}
          <div className="space-y-4">
            {[
              {
                title: '10× More Portable',
                desc: 'At 207g and pocket-sized, Mission 1 goes where cinema cameras never could — underwater, on a bike, strapped to a helmet.',
                icon: '◎',
              },
              {
                title: '20m Waterproof Native',
                desc: 'No housing needed. Dive in with your camera without a second thought. Traditional cinema cameras need thousands in housing accessories.',
                icon: '◑',
              },
              {
                title: 'HyperSmooth Built-In',
                desc: 'Emmy Award-winning stabilization replaces a $3,000 gimbal. One camera. Zero compromise.',
                icon: '◈',
              },
              {
                title: 'All-Day Battery',
                desc: '5+ hours of 4K recording. Traditional cinema cameras drain in 90 minutes. Mission 1 keeps rolling all day.',
                icon: '⬡',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                className="glass rounded-2xl p-6 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A84FF]/0 group-hover:from-[#0A84FF]/5 to-transparent transition-all duration-500" />
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0A84FF]/15 border border-[#0A84FF]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#0A84FF]">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-white text-sm mb-1.5">{item.title}</h4>
                    <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
