'use client';

import { MaheLogo } from '@/components/flipbook/MaheLogo';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function CoverPage() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-mit-maroon via-[#5a0010] to-mit-charcoal p-6 text-white sm:p-8">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-mit-orange blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-48 w-48 rounded-full bg-mit-gold blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, rotateY: -15 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <MaheLogo variant="on-dark" priority className="h-14 sm:h-[4.5rem]" />
        </motion.div>

        <p className="mt-6 font-accent text-xs font-bold uppercase tracking-[0.25em] text-mit-gold">
          Manipal Institute of Technology
        </p>
        <p className="mt-1 font-accent text-[10px] uppercase tracking-widest text-white/70">
          Bengaluru Campus · MAHE
        </p>

        <h1 className="mt-8 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
          Welcome to MIT Bengaluru
        </h1>
        <p className="mt-2 font-display text-xl text-mit-gold sm:text-2xl">2026–27</p>

        <p className="mt-6 max-w-sm text-base text-white/85 sm:text-lg">
          Your Complete Orientation Guide
        </p>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-mit-orange/90 px-5 py-2 font-accent text-sm font-bold text-white shadow-lg">
          <Sparkles className="h-4 w-4" aria-hidden />
          Orientation Year 2026–27
        </div>

        <p className="mt-12 text-sm text-white/50">
          Swipe or use arrow keys to begin →
        </p>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-mit-orange via-mit-gold to-mit-orange" />
    </div>
  );
}
