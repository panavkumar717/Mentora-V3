'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Cpu, Sliders, CheckSquare, GitFork, Calendar, LayoutDashboard, BarChart3, Sparkles } from 'lucide-react';

export default function BentoGrid() {
  return (
    <section id="features" className="py-24 bg-cream-200/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-amber-300/60 text-amber-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Platform Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-tight mb-4">
            Engineered for Mastery. <br />
            <span className="gradient-text-amber">Designed for Simplicity.</span>
          </h2>
          <p className="text-navy-700 text-base sm:text-lg">
            Eight core engines working in unison to power the world's most intelligent learning environment.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* 1. Featured Large Card: AI Tutor (Spans 8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-8 glass-card rounded-3xl p-8 bg-gradient-to-br from-white via-cream-50 to-amber-50/40 border border-amber-200/60 shadow-warm-md flex flex-col justify-between relative overflow-hidden group"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                  Core Engine #1
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-2">Personalized Socratic AI Tutor</h3>
              <p className="text-navy-700 text-sm max-w-xl mb-6">
                Interactive multi-modal tutor that breaks down complex equations, writes custom practice problems, and uses step-by-step Socratic dialogue.
              </p>
            </div>

            {/* Simulated Tutor Interaction UI Box */}
            <div className="relative z-10 p-4 rounded-2xl bg-white/90 border border-amber-200/60 shadow-sm flex flex-col gap-3 font-sans">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 text-xs font-bold">
                  AI
                </div>
                <div className="bg-amber-50/80 p-3 rounded-2xl text-xs text-navy-900 border border-amber-200/40">
                  "Notice how the derivative represents velocity. If position is s(t) = t³ - 3t, what is velocity at t = 2?"
                </div>
              </div>
              <div className="flex items-start gap-3 justify-end">
                <div className="bg-navy-900 text-white p-3 rounded-2xl text-xs">
                  "v(t) = 3t² - 3, so v(2) = 3(4) - 3 = 9 m/s!"
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. Learning Twin Card (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-4 glass-card rounded-3xl p-6 bg-white/90 border border-amber-200/60 shadow-warm-md flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-orange-500 text-white flex items-center justify-center mb-4 shadow-md">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Cognitive Learning Twin</h3>
              <p className="text-navy-700 text-xs leading-relaxed mb-4">
                Dynamic profile that mirrors your cognitive strengths, retention curves, and learning pace in real-time.
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-cream-100 border border-amber-200/40 flex items-center justify-between text-xs font-bold text-navy-800">
              <span>Cognitive Mastery Index</span>
              <span className="text-amber-600 font-extrabold">94.8%</span>
            </div>
          </motion.div>

          {/* 3. Adaptive Learning (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-4 glass-card rounded-3xl p-6 bg-white/90 border border-amber-200/60 shadow-warm-md flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center mb-4 shadow-md">
                <Sliders className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Adaptive Pacing</h3>
              <p className="text-navy-700 text-xs leading-relaxed mb-4">
                Automatically speeds up familiar topics and provides gentle scaffolding when concepts become challenging.
              </p>
            </div>
            <div className="w-full bg-cream-200 h-2.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 h-full w-[78%]" />
            </div>
          </motion.div>

          {/* 4. Smart Assessments (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-4 glass-card rounded-3xl p-6 bg-white/90 border border-amber-200/60 shadow-warm-md flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center mb-4 shadow-md">
                <CheckSquare className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Smart Assessments</h3>
              <p className="text-navy-700 text-xs leading-relaxed mb-4">
                Diagnostic quizzes that test deep conceptual understanding rather than simple formula memorization.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
              <span>✓ Auto-evaluated in 0.4 seconds</span>
            </div>
          </motion.div>

          {/* 5. Knowledge Graph (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-4 glass-card rounded-3xl p-6 bg-white/90 border border-amber-200/60 shadow-warm-md flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-orange-600 text-white flex items-center justify-center mb-4 shadow-md">
                <GitFork className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Knowledge Graph</h3>
              <p className="text-navy-700 text-xs leading-relaxed mb-4">
                Visual node system linking prerequisite math, science, and humanities concepts together seamlessly.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-navy-600 font-medium">
              <span>Prerequisites Linked</span>
              <span className="font-bold text-navy-900">4,280 Nodes</span>
            </div>
          </motion.div>

          {/* 6. Study Planner (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="md:col-span-4 glass-card rounded-3xl p-6 bg-white/90 border border-amber-200/60 shadow-warm-md flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center mb-4 shadow-md">
                <Calendar className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">AI Study Planner</h3>
              <p className="text-navy-700 text-xs leading-relaxed mb-4">
                Schedules micro-revision sessions according to your personal exam calendar and memory decay curves.
              </p>
            </div>
            <div className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200">
              📅 Next Revision: Calculus III (Today, 4:00 PM)
            </div>
          </motion.div>

          {/* 7. Teacher Dashboard (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="md:col-span-4 glass-card rounded-3xl p-6 bg-white/90 border border-amber-200/60 shadow-warm-md flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-orange-500 text-white flex items-center justify-center mb-4 shadow-md">
                <LayoutDashboard className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Teacher Dashboard</h3>
              <p className="text-navy-700 text-xs leading-relaxed mb-4">
                Classroom heatmaps and intervention alerts that highlight which students need extra help before tests.
              </p>
            </div>
            <div className="text-xs font-bold text-navy-800 flex items-center justify-between">
              <span>Intervention Alerts</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">2 Pending</span>
            </div>
          </motion.div>

          {/* 8. Student Analytics (Spans 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="md:col-span-4 glass-card rounded-3xl p-6 bg-white/90 border border-amber-200/60 shadow-warm-md flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center mb-4 shadow-md">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Student Analytics</h3>
              <p className="text-navy-700 text-xs leading-relaxed mb-4">
                Detailed breakdowns of solving speed, conceptual clarity, and weekly confidence growth metrics.
              </p>
            </div>
            <div className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
              📈 +32% Faster Problem Solving
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
