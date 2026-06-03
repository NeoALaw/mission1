'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView, useTilt } from '@/hooks';
import { CAMERAS } from '@/lib/data';
import { cn, formatPrice } from '@/lib/utils';
import type { CameraModel } from '@/types';

function CameraCard({ camera, index }: { camera: CameraModel; index: number }) {
  const [hovered, setHovered] = useState(false);
  const { ref: tiltRef, handleMouseMove, handleMouseLeave } = useTilt(6);
  const { ref: viewRef, inView } = useInView(0.15);
  const isFeatured = camera.id === 'mission1pro';

  return (
    <motion.div
      ref={viewRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.23, 1, 0.32, 1] }}
    >
      <div
        ref={tiltRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { handleMouseLeave(); setHovered(false); }}
        onMouseEnter={() => setHovered(true)}
        className={cn('lineup-card rounded-3xl p-6 md:p-8 relative overflow-hidden h-full flex flex-col', isFeatured && 'featured')}
        style={{ transition: 'transform 0.3s ease, box-shadow 0.3s ease', transformStyle: 'preserve-3d' }}
      >
        {/* Featured glow */}
        {isFeatured && (
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A84FF]/8 via-transparent to-transparent pointer-events-none" />
        )}

        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[1px] transition-opacity duration-500"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(10,132,255,0.6), transparent)',
            opacity: hovered ? 1 : isFeatured ? 0.5 : 0,
          }}
        />

        {/* Badge */}
        {camera.badge && (
          <div className={cn(
            'inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-4 self-start',
            camera.badgeColor === 'blue' ? 'bg-[#0A84FF]/15 text-[#0A84FF] border border-[#0A84FF]/25' : 'bg-[#C9A84C]/15 text-[#C9A84C] border border-[#C9A84C]/25'
          )}>
            {camera.badge}
          </div>
        )}

        {/* Camera image */}
        <div className="relative flex justify-center items-center mb-8 flex-1" style={{ minHeight: '220px' }}>
          <motion.div
            animate={hovered ? { y: -8, scale: 1.04 } : { y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="relative w-full max-w-[280px]"
          >
            <Image
              src={camera.image}
              alt={camera.name}
              width={280}
              height={220}
              className="w-full h-auto object-contain drop-shadow-2xl"
              style={{ filter: 'drop-shadow(0 0 30px rgba(10,132,255,0.3))' }}
            />
          </motion.div>

          {/* Ambient glow behind image */}
          <div
            className="absolute w-40 h-40 rounded-full blur-3xl pointer-events-none transition-opacity duration-500"
            style={{
              background: 'rgba(10,132,255,0.15)',
              opacity: hovered ? 1 : 0.3,
            }}
          />
        </div>

        {/* Camera info */}
        <div>
          <div className="section-label mb-2">Mission Series</div>
          <h3 className="font-display text-2xl font-bold text-white mb-1">{camera.name}</h3>
          <p className="text-white/40 text-sm mb-6 leading-relaxed">{camera.subtitle}</p>

          {/* Features list */}
          <ul className="space-y-2 mb-8">
            {camera.features.slice(0, 4).map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-white/60">
                <div className="w-1 h-1 rounded-full bg-[#0A84FF] flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          {/* Specs mini grid */}
          <div className="grid grid-cols-2 gap-2 mb-8">
            {camera.specs.slice(0, 2).map((s) => (
              <div key={s.label} className="glass rounded-xl p-3">
                <div className="text-white/30 text-[10px] tracking-wide mb-1">{s.label}</div>
                <div className="text-white font-display font-semibold text-xs">{s.value}</div>
              </div>
            ))}
          </div>

          {/* Price and CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <div>
              <div className="text-white/30 text-[10px] tracking-widest uppercase mb-1">Starting at</div>
              <div className="font-display text-2xl font-bold text-white">{formatPrice(camera.price)}</div>
            </div>

            {camera.available ? (
              <button className="btn-primary px-6 py-3 rounded-full text-xs">
                Buy Now
              </button>
            ) : (
              <button className="btn-outline px-6 py-3 rounded-full text-xs opacity-60">
                Notify Me
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CameraLineupSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="cameras" className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#000a14] to-black" />

      {/* Background shape */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div
          className="w-[600px] h-[600px] rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #0A84FF 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-label mb-4"
          >
            Mission 1 Series
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="heading-lg"
          >
            Choose Your{' '}
            <span className="gradient-text-blue">Mission</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/40 text-base max-w-xl mx-auto mt-4"
          >
            Three cameras. One system. Engineered for creators at every level of ambition.
          </motion.p>
        </div>

        {/* Camera cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {CAMERAS.map((camera, i) => (
            <CameraCard key={camera.id} camera={camera} index={i} />
          ))}
        </div>

        {/* Subscriber offer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 glass rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#0A84FF]/20 border border-[#0A84FF]/30 flex items-center justify-center">
              <span className="text-[#0A84FF] text-lg">◎</span>
            </div>
            <div>
              <div className="font-display font-semibold text-white text-sm">GoPro Subscribers save $100</div>
              <div className="text-white/40 text-xs">Available after 1st subscription anniversary</div>
            </div>
          </div>
          <button className="btn-outline px-6 py-2.5 rounded-full text-xs whitespace-nowrap">
            Learn About Subscriptions →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
