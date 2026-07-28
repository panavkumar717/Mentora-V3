'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Cpu, BookOpen, BrainCircuit, MessageSquareCode, TrendingUp, Sparkles, ChevronRight } from 'lucide-react';

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Create Profile',
      subtitle: 'Input your targets, current subjects, and learning preferences',
      icon: UserPlus,
      desc: 'Set your grade level, exam goals (SAT, AP, University STEM), and specify preferred learning styles (visual, intuitive, mathematical).',
      preview: '👤 Profile Setup: Alex Chen (Grade 11 STEM Major)',
    },
    {
      num: '02',
      title: 'AI Builds Learning Twin',
      subtitle: 'Initial diagnostic maps your baseline knowledge matrix',
      icon: Cpu,
      desc: 'MENTORA runs a brief 5-minute diagnostic session to assess your prerequisite understanding and map your conceptual graph.',
      preview: '⚙️ Knowledge Graph Initialized: 14 Modules Calibrated',
    },
    {
      num: '03',
      title: 'Learn',
      subtitle: 'Interactive Socratic lessons tailored to your cognitive pace',
      icon: BookOpen,
      desc: 'Engage with custom AI-generated lesson modules that explain concepts using analogies, step-by-step proofs, and real-world examples.',
      preview: '📚 Active Lesson: Linear Algebra & Transformation Matrices',
    },
    {
      num: '04',
      title: 'Practice',
      subtitle: 'Adaptive problem sets that scale difficulty automatically',
      icon: BrainCircuit,
      desc: 'Work through interactive exercises. If you hit a roadblock, MENTORA hints at the next logical step without spoiling the answer.',
      preview: '✏️ Socratic Hint: "Try factoring out (x - 2) first..."',
    },
    {
      num: '05',
      title: 'Personalized Feedback',
      subtitle: 'Instant multi-modal breakdown of errors and insights',
      icon: MessageSquareCode,
      desc: 'Receive immediate diagnostic feedback showing exactly why an answer was miscalculated and how to prevent the mistake.',
      preview: '💡 Insight: Sign error identified in Step 3 of integration.',
    },
    {
      num: '06',
      title: 'Improve Every Day',
      subtitle: 'Spaced repetition schedules consolidate long-term memory',
      icon: TrendingUp,
      desc: 'Track your daily streak, watch your Knowledge Twin glow brighter, and feel confident going into every major exam.',
      preview: '🔥 28 Day Streak! Mastery Index updated to 94.8%',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100/80 border border-amber-300/50 text-amber-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Seamless 6-Step Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-tight mb-4">
            How MENTORA Transforms <br />
            <span className="gradient-text-amber">Your Daily Learning Journey</span>
          </h2>
          <p className="text-navy-700 text-base sm:text-lg">
            From initial setup to effortless subject mastery—guided every step by your personal AI twin.
          </p>
        </div>

        {/* Horizontal Step Navigation Bar */}
        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl transition-all shrink-0 ${
                  isActive
                    ? 'bg-amber-500 text-white font-bold shadow-lg shadow-amber-500/25 scale-[1.02]'
                    : 'bg-white/80 border border-amber-200/60 text-navy-800 hover:border-amber-400 font-semibold'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg text-xs flex items-center justify-center font-extrabold ${
                    isActive ? 'bg-white text-amber-600' : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {step.num}
                </span>
                <span className="text-xs whitespace-nowrap">{step.title}</span>
                {idx < steps.length - 1 && (
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-amber-200' : 'text-navy-400'}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Step Showcase Card */}
        <div className="relative min-h-[320px] glass-card rounded-3xl p-8 sm:p-12 bg-white/95 border border-amber-200/60 shadow-warm-lg overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column: Details */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                  Step {steps[activeStep].num} of 06
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900">
                  {steps[activeStep].title}
                </h3>
                <p className="text-sm font-semibold text-amber-600">
                  {steps[activeStep].subtitle}
                </p>
                <p className="text-navy-700 text-sm sm:text-base leading-relaxed">
                  {steps[activeStep].desc}
                </p>

                <div className="pt-4 flex items-center gap-3">
                  <button
                    onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1))}
                    className="px-4 py-2 rounded-xl bg-cream-200 text-navy-800 text-xs font-bold hover:bg-cream-300 transition-colors"
                  >
                    Previous Step
                  </button>
                  <button
                    onClick={() => setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0))}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold shadow-md hover:from-amber-600 hover:to-orange-600 transition-all"
                  >
                    Next Step
                  </button>
                </div>
              </div>

              {/* Right Column: Visual Preview Box */}
              <div className="lg:col-span-5">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-950 to-navy-900 text-white border border-amber-500/30 shadow-xl space-y-4 relative overflow-hidden">
                  <div className="flex items-center justify-between text-xs text-amber-400 font-mono">
                    <span>STATUS: ACTIVE</span>
                    <span>MENTORA ENGINE v2.4</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-xs text-amber-100 font-medium">
                    {steps[activeStep].preview}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-[11px] text-white/70">
                      <span>Step Calibration Progress</span>
                      <span className="text-amber-400 font-bold">100% Verified</span>
                    </div>
                    <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-400 h-full w-full rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
