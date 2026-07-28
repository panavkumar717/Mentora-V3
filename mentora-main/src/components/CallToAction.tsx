'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import GlobeScene from './3d/GlobeScene';

interface CallToActionProps {
  onOpenAuth: () => void;
}

export default function CallToAction({ onOpenAuth }: CallToActionProps) {
  return (
    <section className="py-24 bg-gradient-to-b from-cream to-cream-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Large Centered Warm Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[2.5rem] p-8 sm:p-14 md:p-16 bg-gradient-to-br from-white via-cream-100 to-amber-100/60 border border-amber-200/80 shadow-warm-lg overflow-hidden text-center"
        >
          {/* Subtle Ambient Background Rays */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-grid-warm opacity-30 pointer-events-none" />

          {/* 3D Globe Illustration Scene */}
          <div className="w-full max-w-[340px] mx-auto h-[220px] mb-4 relative z-10">
            <GlobeScene />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-amber-300/60 text-amber-700 text-xs font-bold uppercase tracking-wider mb-6 shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Unlock Your Cognitive Potential</span>
            </div>

            {/* Headline */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-900 tracking-tight leading-tight mb-6">
              Ready to Learn <br className="hidden sm:inline" />
              <span className="gradient-text-amber">Smarter Today?</span>
            </h2>

            {/* Subtitle */}
            <p className="text-navy-700 text-base sm:text-lg mb-8 leading-relaxed">
              Join 500,000+ students and educators mastering complex math, science, and humanities subjects with their personal AI twin.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <button
                onClick={onOpenAuth}
                className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-base shadow-xl shadow-amber-500/30 hover:scale-105 transition-all flex items-center justify-center gap-2 group"
              >
                <span>Start Free Today</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenAuth}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-cream-50 text-navy-900 font-bold text-base border border-amber-200 shadow-md hover:border-amber-400 transition-all flex items-center justify-center gap-2"
              >
                <span>Book Institution Demo</span>
              </button>
            </div>

            {/* Micro guarantees */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-navy-600">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-500" /> No Credit Card Required
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-500" /> FERPA & COPPA Compliant
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-500" /> Instant 2-Minute Setup
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
