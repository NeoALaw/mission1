'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '@/hooks';

const GALLERY_ITEMS = [
  { src: '/images/cam1.png', alt: 'Mission 1 Front', span: 'col-span-2 row-span-2', caption: 'Mission 1 — The Compact Cinema' },
  { src: '/images/cam2.png', alt: 'Mission 1 PRO', span: 'col-span-1 row-span-1', caption: 'Mission 1 PRO' },
  { src: '/images/cam3.png', alt: 'Mission 1 ILS', span: 'col-span-1 row-span-1', caption: 'Mission 1 PRO ILS' },
  { src: '/images/cam2.png', alt: 'Mission 1 PRO Side', span: 'col-span-1 row-span-2', caption: 'Engineered Precision' },
  { src: '/images/cam1.png', alt: 'Mission 1 Detail', span: 'col-span-1 row-span-1', caption: 'GP3 Processor Inside' },
  { src: '/images/cam3.png', alt: 'ILS Detail', span: 'col-span-2 row-span-1', caption: 'Interchangeable Lens System — September 2026' },
];

export default function GallerySection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, inView } = useInView(0.1);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#000810] to-black" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6">
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="section-label mb-4"
          >
            Cinematic Gallery
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="heading-lg"
          >
            Every Angle.{' '}
            <span className="gradient-text-blue">Every Shot.</span>
          </motion.h2>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-3 grid-rows-3 gap-3 md:gap-4" style={{ height: '80vh', minHeight: 600 }}>
          {GALLERY_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className={`${item.span} relative overflow-hidden rounded-2xl group cursor-pointer`}
              onClick={() => openLightbox(i)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Caption */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-400"
              >
                <div className="section-label mb-1">{`0${i + 1}`}</div>
                <p className="text-white font-display font-medium text-sm">{item.caption}</p>
              </motion.div>

              {/* Corner expand icon */}
              <div className="absolute top-4 right-4 w-8 h-8 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                <span className="text-white text-xs">⤢</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(20px)' }}
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="relative max-w-4xl w-full mx-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full rounded-2xl overflow-hidden" style={{ aspectRatio: '16/10' }}>
                <Image
                  src={GALLERY_ITEMS[activeIndex].src}
                  alt={GALLERY_ITEMS[activeIndex].alt}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between mt-4 px-2">
                <div>
                  <div className="section-label mb-1">{`Shot 0${activeIndex + 1}`}</div>
                  <p className="text-white/70 font-display text-sm">{GALLERY_ITEMS[activeIndex].caption}</p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)}
                    className="glass w-10 h-10 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors"
                  >←</button>
                  <button
                    onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
                    className="glass w-10 h-10 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors"
                  >→</button>
                  <button
                    onClick={() => setLightboxOpen(false)}
                    className="glass w-10 h-10 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors"
                  >✕</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
