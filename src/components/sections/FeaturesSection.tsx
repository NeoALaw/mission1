'use client';

import { motion } from 'framer-motion';
import { useInView, useTilt } from '@/hooks';
import { FEATURES } from '@/lib/data';
import { cn } from '@/lib/utils';

function FeatureCard({ feature, index }: { feature: typeof FEATURES[0]; index: number }) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt(8);
  const { ref: viewRef, inView } = useInView(0.15);

  return (
    <motion.div
      ref={viewRef}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
    >
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="feature-card rounded-2xl p-6 md:p-8 h-full relative"
        style={{ transition: 'transform 0.3s ease', transformStyle: 'preserve-3d' }}
      >
        {/* Background shimmer */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden">
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{
              background: `radial-gradient(circle at 50% 0%, ${feature.color}08 0%, transparent 60%)`,
            }}
          />
        </div>

        {/* Icon */}
        <div className="mb-6 relative">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl relative"
            style={{ background: `${feature.color}15`, border: `1px solid ${feature.color}25` }}
          >
            <span style={{ color: feature.color }}>{feature.icon}</span>
            <div
              className="absolute inset-0 rounded-xl blur-sm"
              style={{ background: `${feature.color}10` }}
            />
          </div>
        </div>

        <h3 className="font-display text-lg font-semibold text-white mb-3">{feature.title}</h3>
        <p className="text-white/40 text-sm leading-relaxed">{feature.description}</p>

        {/* Bottom accent */}
        <div
          className="absolute bottom-0 left-6 right-6 h-[1px]"
          style={{ background: `linear-gradient(90deg, transparent, ${feature.color}30, transparent)` }}
        />

        {/* Arrow */}
        <div className="mt-6 flex items-center gap-2 text-white/20 text-xs">
          <span style={{ color: feature.color }} className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
          <span className="tracking-widest uppercase text-[10px]">Learn more</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturesSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="features" className="relative py-32 md:py-48 overflow-hidden">
      {/* Dark layered background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#020508] to-black" />

      {/* Diagonal lines */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(-45deg, rgba(10,132,255,1) 0px, rgba(10,132,255,1) 1px, transparent 1px, transparent 60px)',
        }}
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className="mb-20">
          <div className="grid md:grid-cols-2 gap-8 items-end">
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                className="section-label mb-4"
              >
                Feature Set
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                className="heading-lg"
              >
                Power. Performance.{' '}
                <span className="gradient-text-blue">Possibilities.</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white/40 text-base leading-relaxed md:text-right"
            >
              Mission 1 combines cutting-edge hardware with GoPro&apos;s signature durability to deliver unmatched image quality and reliability — wherever your mission takes you.
            </motion.p>
          </div>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        {/* Large callout */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          className="mt-16 glass-blue rounded-3xl p-10 md:p-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A84FF]/5 via-transparent to-[#60B4FF]/5" />
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#0A84FF]/50 to-transparent" />

          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="section-label mb-4">Emmy Award Winning</div>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
                HyperSmooth Pro —<br />
                <span className="gradient-text-blue">Impossibly Smooth.</span>
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                In-camera stabilization so advanced it won an Emmy Award. 360° Horizon Lock keeps your footage level even in the most extreme conditions. No gimbal required.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { v: '360°', l: 'Horizon Lock' },
                { v: 'In-Camera', l: 'No Gimbal Needed' },
                { v: 'Emmy®', l: 'Award Winning' },
                { v: 'Ultra Smooth', l: '4K 240fps' },
              ].map((s) => (
                <div key={s.l} className="spec-card rounded-xl p-4 text-center">
                  <div className="font-display font-bold text-xl text-[#0A84FF] mb-1">{s.v}</div>
                  <div className="text-white/40 text-[11px] tracking-wide">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
