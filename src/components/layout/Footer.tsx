'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-16 overflow-hidden">
      <div className="absolute inset-0 bg-black" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-[3px]">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className={`w-[7px] h-[7px] rounded-sm ${i < 3 ? 'bg-[#0A84FF]' : 'bg-white'}`} />
                ))}
              </div>
              <span className="font-display font-bold text-sm tracking-[0.15em] uppercase">GoPro</span>
            </div>
            <p className="text-white/30 text-xs leading-relaxed mb-4">
              The world&apos;s most versatile camera company. Built for creators who live in the moment.
            </p>
            <div className="flex gap-3">
              {['X', 'IG', 'YT', 'TK'].map((s) => (
                <div key={s} className="glass w-8 h-8 rounded-full flex items-center justify-center text-white/30 text-[10px] font-mono hover:text-white hover:border-white/20 transition-colors cursor-pointer">
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Cameras */}
          <div>
            <div className="section-label mb-4">Cameras</div>
            <ul className="space-y-3">
              {['Mission 1', 'Mission 1 PRO', 'Mission 1 ILS', 'HERO Series', 'MAX'].map((item) => (
                <li key={item} className="text-white/40 text-xs hover:text-white transition-colors cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          {/* Accessories */}
          <div>
            <div className="section-label mb-4">Accessories</div>
            <ul className="space-y-3">
              {['Mounts', 'Cases', 'Displays', 'Batteries', 'Lens Mods'].map((item) => (
                <li key={item} className="text-white/40 text-xs hover:text-white transition-colors cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <div className="section-label mb-4">Support</div>
            <ul className="space-y-3">
              {['Help Center', 'Contact Us', 'Warranty', 'Returns', 'Community'].map((item) => (
                <li key={item} className="text-white/40 text-xs hover:text-white transition-colors cursor-pointer">{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="divider mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            © 2026 GoPro, Inc. All rights reserved. Mission 1 and GoPro are trademarks of GoPro, Inc.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <span key={item} className="text-white/20 text-xs hover:text-white/50 transition-colors cursor-pointer">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
