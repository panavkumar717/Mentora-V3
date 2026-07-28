'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Flame, Zap, Award, AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';
import KnowledgeGraphScene from './3d/KnowledgeGraphScene';

export default function LearningTwinSection() {
  const weakTopics = [
    { name: 'Integration by Parts', score: 62, target: '+18% needed' },
    { name: 'Quantum Mechanics Basis', score: 68, target: '+12% needed' },
  ];

  const strongTopics = [
    { name: 'Matrix Algebra & Eigenvalues', score: 96 },
    { name: 'Organic Chemistry Reactions', score: 94 },
  ];

  return (
    <section id="learning-twin" className="py-24 bg-cream-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Cognitive Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-tight mb-4">
            The AI Learning Twin: <br />
            <span className="gradient-text-amber">Your Cognitive Shadow</span>
          </h2>
          <p className="text-navy-700 text-base sm:text-lg">
            See how MENTORA maintains a live, 360-degree model of your exact understanding.
          </p>
        </div>

        {/* Split Section Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Interactive Student Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 bg-white/95 border border-amber-200/60 shadow-warm-lg space-y-6"
          >
            {/* Header: Student Profile Avatar & Stats */}
            <div className="flex items-center justify-between pb-6 border-b border-amber-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white font-extrabold text-xl flex items-center justify-center shadow-md">
                  AC
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-900">Alex Chen</h3>
                  <p className="text-xs text-navy-600 font-medium">Grade 11 • AP Physics & Calculus</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-600 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-full">
                      <Flame className="w-3 h-3 fill-current" /> 28 Day Streak
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                      <Zap className="w-3 h-3 fill-current" /> 1.8x Pace
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right hidden sm:block">
                <div className="text-2xl font-black text-amber-600">94.8</div>
                <div className="text-[10px] font-bold uppercase text-navy-500">Mastery Index</div>
              </div>
            </div>

            {/* Weak Topics Section */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-navy-800">
                  Focus Remediation Needed
                </h4>
              </div>
              <div className="space-y-3">
                {weakTopics.map((topic, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/60 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-navy-900">{topic.name}</div>
                      <div className="text-[11px] text-amber-700 font-medium mt-0.5">{topic.target}</div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-extrabold text-amber-600">{topic.score}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Strong Topics Section */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-navy-800">
                  Mastered Core Competencies
                </h4>
              </div>
              <div className="space-y-2.5">
                {strongTopics.map((topic, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-emerald-50/50 border border-emerald-200/50 flex items-center justify-between"
                  >
                    <span className="text-xs font-bold text-navy-900">{topic.name}</span>
                    <span className="text-xs font-extrabold text-emerald-600">{topic.score}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cognitive Velocity Footer */}
            <div className="p-3.5 rounded-2xl bg-navy-900 text-white flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                <span>Next AI Recommendation: 15-min Calculus Practice</span>
              </div>
              <span className="font-bold text-amber-400">Ready</span>
            </div>
          </motion.div>

          {/* Right Column: 3D Knowledge Graph Scene */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <KnowledgeGraphScene />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
