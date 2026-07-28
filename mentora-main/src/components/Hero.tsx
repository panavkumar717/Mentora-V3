'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Play, CheckCircle2, ArrowRight } from 'lucide-react';
import HeroScene from './3d/HeroScene';

interface HeroProps {
  onOpenAuth: () => void;
  onOpenDemo: () => void;
}

export default function Hero({ onOpenAuth, onOpenDemo }: HeroProps) {
  const trustBadges = [
    'Adaptive Learning',
    'Powered by Gemma',
    'Personalized Study Plans',
    'AI Learning Twin',
  ];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-cream-100 via-cream to-cream-200/40">
      {/* Background warm subtle ambient radial gradients */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-amber-200/30 via-orange-100/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-amber-300/15 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-amber-300/60 shadow-sm mb-6">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-xs font-semibold text-navy-800">
                Backed by Leading EdTech Founders & Gemma Architecture
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-900 tracking-tight leading-[1.12] mb-6">
              Your Personal AI Teacher <br className="hidden sm:inline" />
              <span className="gradient-text-amber">That Learns With You</span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg text-navy-700 max-w-2xl leading-relaxed mb-8">
              MENTORA AI constructs a real-time cognitive mirror of every student’s knowledge state.
              It adapts explanations, resolves doubts Socratically, and helps educators target exact learning gaps.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
              <button
                onClick={onOpenAuth}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-base shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-2.5 group"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenDemo}
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/90 hover:bg-white text-navy-900 font-bold text-base border border-amber-200/80 shadow-md hover:border-amber-400 transition-all flex items-center justify-center gap-2.5 group"
              >
                <div className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full pt-4 border-t border-amber-200/50">
              {trustBadges.map((badge, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-navy-700">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: 3D Illustration Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Soft Ambient Card Container */}
            <div className="w-full aspect-square max-w-[480px] rounded-3xl glass-card p-3 relative overflow-hidden border border-amber-200/60 shadow-warm-lg">
              <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-white/90 border border-amber-200/80 text-[11px] font-bold text-amber-700 shadow-sm flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
                <span>Interactive 3D Scene</span>
              </div>
              <HeroScene />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
