'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useMouseParallax } from '@/hooks';

const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), { ssr: false });

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const mouse = useMouseParallax(0.06);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Video scrub on scroll
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const unsubscribe = scrollYProgress.on('change', (v) => {
      if (!video.duration) return;
      const targetTime = v * video.duration * 0.85;
      video.currentTime = targetTime;
      setCurrentFrame(Math.round(v * 100));
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], ['0%', '-20%']);
  const textX = useTransform(scrollYProgress, [0, 0.3], [0, -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.85]);

  return (
    <section ref={containerRef} id="overview" className="relative h-[300vh]">
      {/* Sticky hero container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-radial from-[#001830] via-[#00050f] to-black" />

        {/* Ambient light orbs */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#0A84FF]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-[#60B4FF]/5 rounded-full blur-[80px] pointer-events-none" />

        {/* Scroll-driven video */}
        <motion.div
          className="absolute inset-0"
          style={{ opacity: heroOpacity }}
        >
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover opacity-20"
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setVideoLoaded(true)}
          >
            <source src="/videos/mission1.webm" type="video/webm" />
          </video>

          {/* Video vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
        </motion.div>

        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(10,132,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(10,132,255,1) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        {/* 3D Scene */}
        <motion.div
          className="absolute inset-0"
          style={{ scale: sceneScale, opacity: heroOpacity }}
        >
          <HeroScene mouseX={mouse.x} mouseY={mouse.y} />
        </motion.div>

        {/* Hero text */}
        <motion.div
          className="absolute inset-0 flex flex-col justify-center pl-[8vw] pr-[50vw] z-20"
          style={{ x: textX, opacity: textOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.4 }}
            className="section-label mb-4"
          >
            All New · Mission Series
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.6, ease: [0.23, 1, 0.32, 1] }}
            className="heading-xl mb-2"
          >
            <span className="block text-white">MISSION</span>
            <span className="block gradient-text-blue">1</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.9 }}
            className="text-white/50 font-display text-xl font-light tracking-[0.2em] uppercase mb-6"
          >
            Cinema. Redefined.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.1 }}
            className="text-white/40 text-sm leading-relaxed max-w-sm mb-10"
          >
            GoPro&apos;s most powerful camera ever. Built for creators who demand cinematic quality in any environment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.3 }}
            className="flex gap-4"
          >
            <button
              onClick={() => document.querySelector('#cameras')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary px-8 py-4 rounded-full text-sm"
            >
              Pre-Order Now
            </button>
            <button
              onClick={() => document.querySelector('#specs')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline px-8 py-4 rounded-full text-sm"
            >
              Explore Specs
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
          style={{ opacity: textOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
        >
          <span className="section-label">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#0A84FF] to-transparent" />
        </motion.div>

        {/* Spec badges bottom */}
        <motion.div
          className="absolute bottom-10 left-0 right-0 px-[8vw] z-20"
          style={{ opacity: textOpacity }}
        >
          <div className="flex gap-8 flex-wrap">
            {['8K Open Gate', '50MP', 'GP3 Chip', '960fps', '20m Waterproof', '5+ hr Battery'].map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.4 + i * 0.08 }}
                className="text-center"
              >
                <div className="text-white/70 font-display font-semibold text-sm">{s}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Scroll progress indicator */}
        {videoLoaded && (
          <div className="absolute right-8 bottom-1/2 translate-y-1/2 z-20 flex flex-col items-center gap-2">
            <span className="section-label rotate-90 mb-2 origin-center">Frame</span>
            <div className="w-[1px] h-24 bg-white/10 relative">
              <motion.div
                className="absolute top-0 left-0 w-full bg-[#0A84FF]"
                style={{ height: `${currentFrame}%` }}
              />
            </div>
            <span className="text-[#0A84FF] text-[10px] font-mono">{currentFrame}%</span>
          </div>
        )}
      </div>
    </section>
  );
}
