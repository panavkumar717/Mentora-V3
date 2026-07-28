'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Zap, HelpCircle, LineChart, Sparkles, Mic, FileCheck2, ArrowUpRight } from 'lucide-react';

export default function AIFeatures() {
  const features = [
    {
      icon: Bot,
      title: 'Personalized Socratic Tutor',
      desc: 'Guides students through natural conversation instead of giving blunt answers.',
      badge: 'Socratic Engine',
      visual: '💬 "What happens if we take the limit as x approaches infinity?"',
    },
    {
      icon: HelpCircle,
      title: 'Instant Multi-Modal Doubt Solving',
      desc: 'Snap handwritten math notes or upload PDF pages for instant Socratic step explanations.',
      badge: 'Vision & OCR',
      visual: '📸 Handwritten Math Scanning • 0.3s OCR Parsing',
    },
    {
      icon: FileCheck2,
      title: 'AI Quiz & Flashcard Generator',
      desc: 'Generates targeted practice sets tailored precisely to your identified weak prerequisites.',
      badge: 'Smart Generator',
      visual: '⚡ 10 Custom Practice Questions Created for Calculus III',
    },
    {
      icon: LineChart,
      title: 'Real-Time Mastery Tracking',
      desc: 'Continuously measures retention, accuracy, and solving speed to track true mastery.',
      badge: 'Analytics',
      visual: '📊 94.8% Mastery Index • Velocity +1.8x',
    },
    {
      icon: Sparkles,
      title: 'Predictive Exam Insights',
      desc: 'Forecasts upcoming exam performance and recommends exact topics to study to boost scores.',
      badge: 'Predictive AI',
      visual: '🎯 Projected SAT Math Score: 780-800',
    },
    {
      icon: Mic,
      title: 'Conversational Voice Tutor',
      desc: 'Talk aloud with your AI tutor while studying, driving hands-free Socratic dialogue.',
      badge: 'Voice Mode',
      visual: '🎙️ "Hey MENTORA, quiz me on Newton\'s Second Law"',
    },
  ];

  return (
    <section className="py-24 bg-cream-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Innovation Layer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-tight mb-4">
            Advanced Intelligence <br />
            <span className="gradient-text-amber">Tailored for Deep Comprehension</span>
          </h2>
          <p className="text-navy-700 text-base sm:text-lg">
            Purpose-built education models engineered for clarity, safety, and adaptive pedagogical guidance.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="glass-card glass-card-hover rounded-3xl p-6 bg-white/90 border border-amber-200/60 shadow-warm-md flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-amber-600 transition-colors flex items-center gap-1">
                    <span>{feat.title}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-amber-600" />
                  </h3>

                  <p className="text-navy-700 text-xs leading-relaxed mb-6">
                    {feat.desc}
                  </p>
                </div>

                {/* Visual Preview Pill */}
                <div className="p-3 rounded-2xl bg-cream-100/90 border border-amber-200/50 text-[11px] font-medium text-navy-800 shadow-inner">
                  {feat.visual}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
