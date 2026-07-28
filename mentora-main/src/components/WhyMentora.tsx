'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Sliders, Cpu, Sparkles, CheckCircle, ArrowUpRight } from 'lucide-react';

export default function WhyMentora() {
  const cards = [
    {
      icon: Bot,
      badge: '24/7 Socratic Assistant',
      title: 'Personal AI Tutor',
      description:
        'Instead of giving blunt answers, MENTORA guides students through Socratic questioning—building deep mental models, resilience, and genuine subject mastery.',
      points: ['Multi-modal problem solving', 'Custom tone & explanation depth', 'Never gets tired or impatient'],
      accent: 'from-amber-400 to-amber-600',
    },
    {
      icon: Sliders,
      badge: 'Real-Time Calibration',
      title: 'Adaptive Learning',
      description:
        'Every exercise, quiz, and explanation automatically recalibrates based on student response speed, accuracy, and confidence indicators to avoid frustration.',
      points: ['Dynamic difficulty scaling', 'Targeted gap remediation', 'Flow-state pacing optimization'],
      accent: 'from-amber-500 to-orange-500',
    },
    {
      icon: Cpu,
      badge: 'Cognitive Memory Graph',
      title: 'AI Learning Twin',
      description:
        'A persistent AI shadow matrix that tracks every mastered theorem, weak prerequisite, and long-term retention decay rate for personalized revision.',
      points: ['Prerequisite graph mapping', 'Spaced repetition scheduling', 'Predictive exam performance'],
      accent: 'from-orange-500 to-amber-600',
    },
  ];

  return (
    <section className="py-24 bg-cream-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/70 border border-amber-300/50 text-amber-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Pillars</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-tight mb-4">
            Why Top Educators & Students <br className="hidden sm:inline" />
            Choose <span className="gradient-text-amber">MENTORA AI</span>
          </h2>
          <p className="text-navy-700 text-base sm:text-lg leading-relaxed">
            Education isn't one-size-fits-all. We built a platform that treats every learner as a unique thinker.
          </p>
        </div>

        {/* 3 Elevated Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group bg-white/90 border border-amber-200/60 shadow-warm-md"
              >
                {/* Decorative Top Accent Light */}
                <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${card.accent}`} />

                <div>
                  {/* Badge & Icon Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-amber-100/80 text-amber-700 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-full">
                      {card.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold text-navy-900 mb-3 group-hover:text-amber-600 transition-colors flex items-center gap-1">
                    <span>{card.title}</span>
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 -translate-y-0.5 transition-all text-amber-600" />
                  </h3>
                  <p className="text-navy-700 text-sm leading-relaxed mb-6">
                    {card.description}
                  </p>

                  {/* Checklist Points */}
                  <ul className="space-y-2.5 pt-4 border-t border-amber-100">
                    {card.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-center gap-2.5 text-xs font-semibold text-navy-800">
                        <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
