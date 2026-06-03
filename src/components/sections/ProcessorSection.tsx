'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from '@/hooks';

function ProcessorCanvas() {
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

    // Generate circuit paths
    const w = () => canvas.offsetWidth;
    const h = () => canvas.offsetHeight;

    interface Packet { path: number; pos: number; speed: number; color: string; }
    const packets: Packet[] = [];

    // Predefined circuit trace routes (relative 0–1 coords)
    const traces = [
      [[0.5,0.5],[0.5,0.2],[0.8,0.2],[0.8,0.1]],
      [[0.5,0.5],[0.5,0.8],[0.2,0.8],[0.2,0.9]],
      [[0.5,0.5],[0.8,0.5],[0.8,0.7],[0.95,0.7]],
      [[0.5,0.5],[0.2,0.5],[0.2,0.3],[0.05,0.3]],
      [[0.5,0.5],[0.3,0.5],[0.3,0.1],[0.1,0.1]],
      [[0.5,0.5],[0.7,0.5],[0.7,0.9],[0.9,0.9]],
      [[0.5,0.5],[0.5,0.3],[0.7,0.3],[0.7,0.15]],
      [[0.5,0.5],[0.5,0.7],[0.35,0.7],[0.35,0.95]],
    ];

    // Spawn packets continuously
    for (let i = 0; i < 24; i++) {
      packets.push({
        path: Math.floor(Math.random() * traces.length),
        pos: Math.random(),
        speed: 0.003 + Math.random() * 0.005,
        color: Math.random() > 0.3 ? '#0A84FF' : '#60B4FF',
      });
    }

    const draw = () => {
      const W = w();
      const H = h();
      ctx.clearRect(0, 0, W, H);
      t += 0.015;

      // Background
      ctx.fillStyle = 'rgba(0,4,12,0.95)';
      ctx.fillRect(0, 0, W, H);

      // Draw static circuit traces
      traces.forEach((trace) => {
        ctx.save();
        ctx.strokeStyle = 'rgba(10,132,255,0.12)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        trace.forEach(([x, y], i) => {
          if (i === 0) ctx.moveTo(x * W, y * H);
          else ctx.lineTo(x * W, y * H);
        });
        ctx.stroke();
        ctx.restore();

        // Nodes at joints
        trace.slice(1).forEach(([x, y]) => {
          ctx.save();
          ctx.fillStyle = 'rgba(10,132,255,0.25)';
          ctx.beginPath();
          ctx.arc(x * W, y * H, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      });

      // Draw moving data packets
      packets.forEach((pkt) => {
        pkt.pos += pkt.speed;
        if (pkt.pos > 1) pkt.pos = 0;

        const trace = traces[pkt.path];
        const totalPoints = trace.length - 1;
        const segIdx = Math.min(Math.floor(pkt.pos * totalPoints), totalPoints - 1);
        const segProgress = (pkt.pos * totalPoints) - segIdx;

        const [x0, y0] = trace[segIdx];
        const [x1, y1] = trace[segIdx + 1] || trace[segIdx];
        const px = (x0 + (x1 - x0) * segProgress) * W;
        const py = (y0 + (y1 - y0) * segProgress) * H;

        // Packet glow trail
        const grad = ctx.createRadialGradient(px, py, 0, px, py, 12);
        grad.addColorStop(0, `${pkt.color}CC`);
        grad.addColorStop(0.4, `${pkt.color}44`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, 12, 0, Math.PI * 2);
        ctx.fill();

        // Packet dot
        ctx.save();
        ctx.fillStyle = pkt.color;
        ctx.shadowColor = pkt.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Central chip body
      const chipSize = Math.min(W, H) * 0.22;
      const cx = W * 0.5;
      const cy = H * 0.5;

      ctx.save();
      ctx.fillStyle = '#0d0d1a';
      ctx.strokeStyle = `rgba(10,132,255,${0.6 + Math.sin(t) * 0.2})`;
      ctx.lineWidth = 2;
      ctx.shadowColor = '#0A84FF';
      ctx.shadowBlur = 20 + Math.sin(t * 1.5) * 8;
      ctx.beginPath();
      const r = 8;
      ctx.moveTo(cx - chipSize + r, cy - chipSize);
      ctx.lineTo(cx + chipSize - r, cy - chipSize);
      ctx.arcTo(cx + chipSize, cy - chipSize, cx + chipSize, cy - chipSize + r, r);
      ctx.lineTo(cx + chipSize, cy + chipSize - r);
      ctx.arcTo(cx + chipSize, cy + chipSize, cx + chipSize - r, cy + chipSize, r);
      ctx.lineTo(cx - chipSize + r, cy + chipSize);
      ctx.arcTo(cx - chipSize, cy + chipSize, cx - chipSize, cy + chipSize - r, r);
      ctx.lineTo(cx - chipSize, cy - chipSize + r);
      ctx.arcTo(cx - chipSize, cy - chipSize, cx - chipSize + r, cy - chipSize, r);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Chip inner grid
      const gridSize = 6;
      const cellSize = (chipSize * 2 - 20) / gridSize;
      for (let row = 0; row < gridSize; row++) {
        for (let col = 0; col < gridSize; col++) {
          const x = cx - chipSize + 10 + col * cellSize;
          const y = cy - chipSize + 10 + row * cellSize;
          const wave = Math.sin(col * 0.8 + t * 2.5) * Math.cos(row * 0.7 + t * 2);
          const alpha = 0.06 + Math.max(0, wave * 0.15);
          ctx.fillStyle = `rgba(10,132,255,${alpha})`;
          ctx.fillRect(x + 1, y + 1, cellSize - 3, cellSize - 3);
        }
      }

      // GP3 label
      ctx.save();
      ctx.fillStyle = `rgba(10,132,255,${0.7 + Math.sin(t * 2) * 0.2})`;
      ctx.font = `bold ${chipSize * 0.3}px 'Space Grotesk', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = '#0A84FF';
      ctx.shadowBlur = 15;
      ctx.fillText('GP3', cx, cy - 4);
      ctx.font = `${chipSize * 0.14}px 'Inter', sans-serif`;
      ctx.fillStyle = 'rgba(96,180,255,0.5)';
      ctx.fillText('PROCESSOR', cx, cy + chipSize * 0.22);
      ctx.restore();

      // Pin connections on chip edges
      const pinCount = 8;
      for (let i = 0; i < pinCount; i++) {
        const pinY = cy - chipSize + 10 + i * ((chipSize * 2 - 20) / (pinCount - 1));
        // Left pins
        ctx.save();
        ctx.strokeStyle = `rgba(10,132,255,${0.3 + Math.sin(t * 3 + i) * 0.15})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - chipSize, pinY);
        ctx.lineTo(cx - chipSize - 8, pinY);
        ctx.stroke();
        ctx.restore();
        // Right pins
        ctx.save();
        ctx.strokeStyle = `rgba(10,132,255,${0.3 + Math.cos(t * 3 + i) * 0.15})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + chipSize, pinY);
        ctx.lineTo(cx + chipSize + 8, pinY);
        ctx.stroke();
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full rounded-3xl" />;
}

export default function ProcessorSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView(0.2);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section ref={containerRef} className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#00030a] to-black" />

      {/* Ambient glow */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(10,132,255,0.06) 0%, transparent 70%)', y }}
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left — text */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="section-label mb-4"
            >
              GP3 Processor
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="heading-lg mb-6"
            >
              The Brain Behind{' '}
              <span className="gradient-text-blue">the Brilliance.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white/40 text-base leading-relaxed mb-10"
            >
              The all-new GP3 processor delivers 2× the pixel processing power of any previous GoPro. Real-time 8K60, AI subject tracking, and advanced noise reduction — simultaneously.
            </motion.p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { v: '2×', l: 'Pixel Processing', sub: 'vs GP2' },
                { v: '8K60', l: 'Max Resolution', sub: 'Open Gate' },
                { v: 'AI', l: 'Subject Tracking', sub: 'Real-time' },
                { v: '240Mbps', l: 'Max Bitrate', sub: '10-bit color' },
              ].map((s) => (
                <motion.div
                  key={s.l}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="spec-card rounded-xl p-4"
                >
                  <div className="font-display font-bold text-2xl text-[#0A84FF] mb-1">{s.v}</div>
                  <div className="text-white/70 text-xs font-semibold">{s.l}</div>
                  <div className="text-white/25 text-[10px]">{s.sub}</div>
                </motion.div>
              ))}
            </div>

            {/* Capabilities list */}
            <div className="space-y-3">
              {[
                'Real-time 8K H.265 encoding at 60fps',
                'On-device AI for face + body detection',
                'Simultaneous RAW + compressed capture',
                'Extended battery life via power optimization',
              ].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  className="flex items-center gap-3 text-white/50 text-sm"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0A84FF] flex-shrink-0" />
                  {item}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — processor animation canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="relative rounded-3xl overflow-hidden glass-blue"
            style={{ aspectRatio: '1/1' }}
          >
            <ProcessorCanvas />

            {/* Corner decorations */}
            {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((pos) => (
              <div key={pos} className={`absolute ${pos} w-5 h-5 z-10`}>
                <div className="absolute top-0 left-0 w-3 h-[1px] bg-[#0A84FF]/40" />
                <div className="absolute top-0 left-0 w-[1px] h-3 bg-[#0A84FF]/40" />
              </div>
            ))}

            {/* Live indicator */}
            <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0A84FF] animate-pulse" />
              <span className="text-[#0A84FF] text-[10px] font-mono tracking-widest">PROCESSING</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
