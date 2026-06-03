'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from '@/hooks';

function SensorCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      t += 0.008;

      const cx = w / 2;
      const cy = h / 2;

      // Sensor body
      const sw = Math.min(w, h) * 0.5;
      const sh = sw * 0.75;

      // Outer glow
      const outerGlow = ctx.createRadialGradient(cx, cy, sw * 0.3, cx, cy, sw * 0.9);
      outerGlow.addColorStop(0, 'rgba(10,132,255,0.12)');
      outerGlow.addColorStop(1, 'rgba(10,132,255,0)');
      ctx.fillStyle = outerGlow;
      ctx.fillRect(0, 0, w, h);

      // Sensor rectangle
      ctx.save();
      ctx.strokeStyle = `rgba(10,132,255,${0.4 + Math.sin(t) * 0.15})`;
      ctx.lineWidth = 1.5;
      ctx.shadowColor = '#0A84FF';
      ctx.shadowBlur = 20;
      ctx.strokeRect(cx - sw / 2, cy - sh / 2, sw, sh);
      ctx.restore();

      // Inner sensor grid (pixel grid visual)
      const cols = 20;
      const rows = 15;
      const cellW = sw / cols;
      const cellH = sh / rows;
      ctx.save();
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = cx - sw / 2 + col * cellW;
          const y = cy - sh / 2 + row * cellH;
          const wave = Math.sin(col * 0.4 + t * 2) * Math.cos(row * 0.5 + t * 1.5);
          const opacity = 0.05 + Math.max(0, wave * 0.12);
          ctx.fillStyle = `rgba(10,132,255,${opacity})`;
          ctx.fillRect(x + 0.5, y + 0.5, cellW - 1, cellH - 1);
        }
      }
      ctx.restore();

      // Light rays from sensor
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + t * 0.3;
        const rayLen = sw * (0.6 + Math.sin(t * 1.5 + i) * 0.2);
        const x1 = cx + Math.cos(angle) * (sw * 0.3);
        const y1 = cy + Math.sin(angle) * (sh * 0.3);
        const x2 = cx + Math.cos(angle) * rayLen;
        const y2 = cy + Math.sin(angle) * rayLen;
        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, `rgba(10,132,255,${0.3 + Math.sin(t + i) * 0.1})`);
        grad.addColorStop(1, 'rgba(10,132,255,0)');
        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      }

      // Corner connectors
      const corners = [
        [cx - sw / 2, cy - sh / 2],
        [cx + sw / 2, cy - sh / 2],
        [cx + sw / 2, cy + sh / 2],
        [cx - sw / 2, cy + sh / 2],
      ];
      ctx.save();
      ctx.strokeStyle = `rgba(10,132,255,${0.6 + Math.sin(t * 2) * 0.2})`;
      ctx.lineWidth = 2;
      corners.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (x < cx ? 12 : -12), y);
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + (y < cy ? 12 : -12));
        ctx.stroke();
      });
      ctx.restore();

      // Center dot
      const pulse = ctx.createRadialGradient(cx, cy, 0, cx, cy, 20 + Math.sin(t * 2) * 5);
      pulse.addColorStop(0, 'rgba(10,132,255,0.8)');
      pulse.addColorStop(1, 'rgba(10,132,255,0)');
      ctx.fillStyle = pulse;
      ctx.beginPath();
      ctx.arc(cx, cy, 20 + Math.sin(t * 2) * 5, 0, Math.PI * 2);
      ctx.fill();

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

export default function SensorSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView(0.2);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#000510] to-black" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left — animated sensor canvas */}
          <motion.div
            style={{ y, opacity, aspectRatio: '1/1' }}
            className="relative rounded-3xl overflow-hidden glass-blue"
          >
            <div className="relative w-full" style={{ paddingBottom: '100%' }}>
              <div className="absolute inset-0">
                <SensorCanvas />
              </div>
            </div>

            {/* Overlay specs */}
            <div className="absolute inset-0 flex items-end p-6 pointer-events-none">
              <div className="glass rounded-xl px-4 py-3 w-full">
                <div className="flex justify-between items-center">
                  {[
                    { v: '1"', l: 'Sensor Size' },
                    { v: '50MP', l: 'Resolution' },
                    { v: '14-Stop', l: 'Dynamic Range' },
                    { v: 'Quad Bayer', l: 'Architecture' },
                  ].map((s) => (
                    <div key={s.l} className="text-center">
                      <div className="font-display font-bold text-[#0A84FF] text-sm">{s.v}</div>
                      <div className="text-white/30 text-[10px]">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — text */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="section-label mb-4"
            >
              50MP Image Sensor
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="heading-lg mb-6"
            >
              See What Others{' '}
              <span className="gradient-text-blue">Miss.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white/40 text-base leading-relaxed mb-8"
            >
              The 1-inch Quad Bayer sensor captures extraordinary detail in every frame. Four pixels merge into one mega-pixel in low light — delivering staggering sensitivity without noise.
            </motion.p>

            <div className="space-y-4">
              {[
                { title: '14-Stop Dynamic Range', desc: 'Richer colors. More detail in highlights and shadows simultaneously.' },
                { title: 'Quad Bayer Pixel Merging', desc: '4 pixels combine in low light for 12.5MP ultra-clean frames.' },
                { title: '8192 × 6144 Stills', desc: 'Print at 40 × 30 inches. Gallery quality from a pocket camera.' },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                  className="flex gap-4 items-start"
                >
                  <div className="w-1 h-1 rounded-full bg-[#0A84FF] mt-2 flex-shrink-0" />
                  <div>
                    <div className="font-display font-semibold text-white text-sm mb-1">{item.title}</div>
                    <div className="text-white/40 text-xs leading-relaxed">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
