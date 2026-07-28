'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Sparkles, Check, Brain, ShieldCheck } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/50 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-3xl glass-card rounded-3xl p-6 z-10 overflow-hidden shadow-2xl bg-white/95 border border-amber-200/50"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full text-navy-600 hover:text-navy-900 hover:bg-amber-100/50 transition-colors z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Product Demo Video
              </span>
              <span className="text-xs text-navy-500 font-medium">3 min overview</span>
            </div>

            <h3 className="text-xl font-bold text-navy-900 mb-4">
              See MENTORA AI Socratic Tutor & Learning Twin in Action
            </h3>

            {/* Video Player Placeholder with High Fidelity UX */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-tr from-navy-950 via-navy-900 to-navy-800 border border-amber-500/20 shadow-inner flex items-center justify-center group mb-4">
              {/* Overlay graphics */}
              <div className="absolute inset-0 bg-grid-warm opacity-10" />

              <div className="relative z-10 flex flex-col items-center gap-4 text-center px-4">
                <div className="w-16 h-16 rounded-full bg-amber-500/90 text-white flex items-center justify-center shadow-lg shadow-amber-500/40 group-hover:scale-110 transition-transform cursor-pointer">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Interactive Walkthrough Preview</h4>
                  <p className="text-amber-200/80 text-xs mt-1">Adaptive Learning Engine v2.4 Powered by Gemma</p>
                </div>
              </div>

              {/* Player Bottom Bar */}
              <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between text-xs text-white/80">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-mono text-[11px]">01:42 / 03:00</span>
                </div>
                <div className="flex items-center gap-3 text-[11px]">
                  <span>4K HD</span>
                  <span>1.0x</span>
                </div>
              </div>
            </div>

            {/* Feature Pills under Video */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-2xl bg-cream-100/70 border border-amber-200/40 flex items-start gap-2.5">
                <Brain className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-navy-900">Socratic Method</div>
                  <div className="text-[11px] text-navy-600">Guides students to answers step-by-step</div>
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-cream-100/70 border border-amber-200/40 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-navy-900">Real-time Mastery</div>
                  <div className="text-[11px] text-navy-600">Visual cognitive knowledge graph</div>
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-cream-100/70 border border-amber-200/40 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-navy-900">Teacher Insights</div>
                  <div className="text-[11px] text-navy-600">Automated classroom intervention</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
