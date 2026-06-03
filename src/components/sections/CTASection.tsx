'use client';

import { Suspense } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useInView } from '@/hooks';
import { formatPrice } from '@/lib/utils';

const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), { ssr: false });

export default function CTASection() {
  const { ref, inView } = useInView(0.15);

  return (
    <section id="cta" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-32">
      {/* Background WebGL scene */}
      <div className="absolute inset-0 opacity-50">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(10,132,255,0.08) 0%, transparent 70%)' }}
      />

      <div ref={ref} className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Pre-label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-label mb-6"
        >
          The Next Era of GoPro
        </motion.div>

        {/* Big headline */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
          className="heading-xl mb-6"
        >
          <span className="block text-white/90">MISSION 1</span>
          <span className="block gradient-text-blue">IS HERE.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          The most powerful, most capable, most cinematic GoPro ever made. Ready for the creator who refuses to compromise.
        </motion.p>

        {/* Pricing cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12"
        >
          {[
            { name: 'MISSION 1', price: 599, available: true },
            { name: 'MISSION 1 PRO', price: 799, available: true, featured: true },
            { name: 'PRO ILS', price: 1099, available: false, note: 'Sep 2026' },
          ].map((camera) => (
            <div
              key={camera.name}
              className={`glass rounded-2xl p-6 text-center transition-all duration-500 hover:scale-105 ${
                camera.featured
                  ? 'border-[#0A84FF]/30 bg-[#0A84FF]/5'
                  : 'hover:border-white/15'
              }`}
            >
              {camera.featured && (
                <div className="section-label mb-3 text-[#0A84FF]">Most Popular</div>
              )}
              <div className="font-display font-bold text-white text-sm mb-2">{camera.name}</div>
              <div className="font-display text-3xl font-bold text-white mb-1">{formatPrice(camera.price)}</div>
              {camera.note && <div className="text-white/30 text-xs mb-3">{camera.note}</div>}
              <button
                className={`w-full py-2.5 rounded-full text-xs mt-3 ${
                  camera.available
                    ? 'btn-primary'
                    : 'btn-outline opacity-50 cursor-not-allowed'
                }`}
                disabled={!camera.available}
              >
                {camera.available ? 'Buy Now' : 'Notify Me'}
              </button>
            </div>
          ))}
        </motion.div>

        {/* Additional CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button className="btn-primary px-10 py-4 rounded-full text-sm">
            Pre-Order Mission 1 PRO
          </button>
          <button className="btn-outline px-10 py-4 rounded-full text-sm">
            Compare Models
          </button>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="flex flex-wrap justify-center gap-8 text-white/25 text-xs tracking-widest uppercase"
        >
          {['Free Shipping', '30-Day Returns', '2-Year Warranty', 'Subscriber Savings'].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <span className="text-[#0A84FF]/50">✓</span> {t}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Big MISSION watermark */}
      <div
        className="absolute bottom-0 left-0 right-0 text-center pointer-events-none overflow-hidden"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(6rem, 18vw, 20rem)',
          fontWeight: 700,
          color: 'rgba(10,132,255,0.04)',
          lineHeight: 0.8,
          letterSpacing: '-0.04em',
          userSelect: 'none',
        }}
      >
        MISSION
      </div>
    </section>
  );
}
