'use client';

import { Suspense } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useInView } from '@/hooks';

const ProductViewerScene = dynamic(() => import('@/components/3d/ProductViewerScene'), { ssr: false });

export default function ProductViewerSection() {
  const { ref, inView } = useInView(0.2);

  return (
    <section id="viewer" className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#00050d] to-black" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(10,132,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(10,132,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6">
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-4"
          >
            360° Product Viewer
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="heading-lg"
          >
            Explore Every{' '}
            <span className="gradient-text-blue">Angle</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/40 text-base max-w-lg mx-auto mt-4"
          >
            Drag to rotate. Zoom to inspect. Tap hotspots to discover engineering details.
          </motion.p>
        </div>

        {/* 3D Viewer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="relative w-full rounded-3xl overflow-hidden glass-blue"
          style={{ height: '70vh', minHeight: '500px' }}
        >
          {/* Corner accents */}
          {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((pos) => (
            <div key={pos} className={`absolute ${pos} w-5 h-5 z-20`}>
              <div className={`absolute top-0 left-0 w-3 h-[1px] bg-[#0A84FF]/40`} />
              <div className={`absolute top-0 left-0 w-[1px] h-3 bg-[#0A84FF]/40`} />
            </div>
          ))}

          <Suspense fallback={
            <div className="flex items-center justify-center h-full">
              <div className="text-[#0A84FF]/50 text-sm tracking-widest animate-pulse">LOADING 3D MODEL…</div>
            </div>
          }>
            <ProductViewerScene />
          </Suspense>
        </motion.div>

        {/* Feature callouts */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { label: 'Drag', desc: 'Rotate 360°' },
            { label: 'Pinch', desc: 'Zoom in/out' },
            { label: 'Tap', desc: 'View hotspots' },
            { label: 'Double tap', desc: 'Reset view' },
          ].map((item) => (
            <div key={item.label} className="glass rounded-xl p-4 text-center">
              <div className="text-[#0A84FF] font-display font-semibold text-sm mb-1">{item.label}</div>
              <div className="text-white/30 text-xs">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
