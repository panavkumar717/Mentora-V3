'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, GraduationCap, Sparkles, CheckCircle, Flame, BarChart3, AlertCircle, Search, Bell, Settings } from 'lucide-react';

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<'student' | 'teacher'>('student');

  return (
    <section id="dashboards" className="py-24 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dual-Platform Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-tight mb-4">
            Designed for Students. <br />
            <span className="gradient-text-amber">Empowered for Educators.</span>
          </h2>
          <p className="text-navy-700 text-base sm:text-lg">
            High-fidelity control panels tailored for autonomous learning and classroom intervention.
          </p>
        </div>

        {/* Tab Toggle Switch */}
        <div className="flex justify-center mb-12">
          <div className="p-1.5 rounded-full bg-cream-200 border border-amber-300/50 flex items-center gap-2">
            <button
              onClick={() => setActiveTab('student')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-extrabold transition-all ${
                activeTab === 'student'
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                  : 'text-navy-700 hover:text-navy-900'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Student Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('teacher')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-extrabold transition-all ${
                activeTab === 'teacher'
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                  : 'text-navy-700 hover:text-navy-900'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Teacher Dashboard</span>
            </button>
          </div>
        </div>

        {/* Floating Browser Mockup Window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto glass-card rounded-3xl overflow-hidden border border-amber-200/60 shadow-2xl bg-white/95"
        >
          {/* Top Browser Bar */}
          <div className="px-5 py-3.5 bg-cream-200/80 border-b border-amber-200/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>

            <div className="px-6 py-1 rounded-full bg-white/80 border border-amber-200/60 text-[11px] font-mono text-navy-600 flex items-center gap-2 w-64 justify-center shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>https://app.mentora.ai/{activeTab}</span>
            </div>

            <div className="flex items-center gap-3 text-navy-600">
              <Search className="w-4 h-4" />
              <Bell className="w-4 h-4" />
              <Settings className="w-4 h-4" />
            </div>
          </div>

          {/* Dashboard Content Container */}
          <div className="p-6 sm:p-8 min-h-[460px] bg-cream-50/50">
            <AnimatePresence mode="wait">
              {activeTab === 'student' ? (
                /* Student Dashboard Mockup */
                <motion.div
                  key="student"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Top Stats Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="p-4 rounded-2xl bg-white border border-amber-200/60 shadow-sm">
                      <div className="text-[11px] font-bold text-navy-500 uppercase">Today's Focus</div>
                      <div className="text-lg font-extrabold text-navy-900 mt-1">Calculus & Vectors</div>
                      <div className="text-xs text-amber-600 font-semibold mt-1">3 Lessons Scheduled</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-amber-200/60 shadow-sm">
                      <div className="text-[11px] font-bold text-navy-500 uppercase">Daily Streak</div>
                      <div className="text-lg font-extrabold text-orange-600 mt-1 flex items-center gap-1">
                        <Flame className="w-4 h-4 fill-current" /> 28 Days
                      </div>
                      <div className="text-xs text-navy-600 mt-1">+1.5 hrs studied today</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-amber-200/60 shadow-sm">
                      <div className="text-[11px] font-bold text-navy-500 uppercase">Mastery Level</div>
                      <div className="text-lg font-extrabold text-amber-600 mt-1">94.8%</div>
                      <div className="text-xs text-emerald-600 font-semibold mt-1">↑ 4.2% this week</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-amber-200/60 shadow-sm">
                      <div className="text-[11px] font-bold text-navy-500 uppercase">Target Exam</div>
                      <div className="text-lg font-extrabold text-navy-900 mt-1">AP Physics C</div>
                      <div className="text-xs text-navy-600 mt-1">18 Days Remaining</div>
                    </div>
                  </div>

                  {/* Main Grid: Active AI Lesson & Twin Feedback */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-8 p-6 rounded-2xl bg-white border border-amber-200/60 shadow-sm space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-navy-900 text-base">Active AI Socratic Lesson</h4>
                        <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                          In Progress
                        </span>
                      </div>
                      <div className="p-4 rounded-xl bg-cream-100/70 border border-amber-200/40 text-xs text-navy-800 space-y-2">
                        <div className="font-bold text-amber-700">MENTORA AI Tutor:</div>
                        <p>
                          "Let's visualize Stokes' Theorem. Imagine a fluid flowing through a 3D surface. How does the line integral around the boundary curve relate to the surface curl?"
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          type="text"
                          readOnly
                          value="The line integral equals the surface integral of the curl..."
                          className="flex-1 px-4 py-2.5 rounded-xl bg-cream-100 border border-amber-200/60 text-xs text-navy-900 font-medium"
                        />
                        <button className="px-4 py-2.5 rounded-xl bg-amber-500 text-white font-bold text-xs">
                          Submit Answer
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-amber-200/60 shadow-sm space-y-3">
                      <h4 className="font-bold text-navy-900 text-sm">Twin Gap Alerts</h4>
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-medium text-navy-800 space-y-1">
                        <div className="font-bold text-amber-700">Vector Cross Products</div>
                        <div className="text-[11px] text-navy-600">Review 3 practice problems to reinforce right-hand rule.</div>
                      </div>
                      <div className="p-3 rounded-xl bg-cream-100 border border-amber-200/40 text-xs font-medium text-navy-800">
                        <div className="font-bold text-navy-900">Spaced Repetition Ready</div>
                        <div className="text-[11px] text-navy-600">Organic Mechanisms quiz scheduled for 5:00 PM.</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Teacher Dashboard Mockup */
                <motion.div
                  key="teacher"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Classroom Overview */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="p-4 rounded-2xl bg-white border border-amber-200/60 shadow-sm">
                      <div className="text-[11px] font-bold text-navy-500 uppercase">Class Roster</div>
                      <div className="text-lg font-extrabold text-navy-900 mt-1">32 Students</div>
                      <div className="text-xs text-amber-600 font-semibold mt-1">Period 3 Physics</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-amber-200/60 shadow-sm">
                      <div className="text-[11px] font-bold text-navy-500 uppercase">Avg Class Mastery</div>
                      <div className="text-lg font-extrabold text-emerald-600 mt-1">87.4%</div>
                      <div className="text-xs text-navy-600 mt-1">8% above district avg</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-amber-200/60 shadow-sm">
                      <div className="text-[11px] font-bold text-navy-500 uppercase">Intervention Alerts</div>
                      <div className="text-lg font-extrabold text-orange-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" /> 3 Students
                      </div>
                      <div className="text-xs text-navy-600 mt-1">Needs review on Vectors</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-amber-200/60 shadow-sm">
                      <div className="text-[11px] font-bold text-navy-500 uppercase">AI Grading Time Saved</div>
                      <div className="text-lg font-extrabold text-amber-600 mt-1">14.2 hrs/wk</div>
                      <div className="text-xs text-navy-600 mt-1">Automated rubric analysis</div>
                    </div>
                  </div>

                  {/* Student Heatmap & Intervention Roster */}
                  <div className="p-6 rounded-2xl bg-white border border-amber-200/60 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-navy-900 text-base">Student Cognitive Heatmap</h4>
                      <span className="text-xs text-navy-500">Live AI Diagnostics</span>
                    </div>

                    <div className="space-y-3">
                      <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/60 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                          <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                          <span className="font-bold text-navy-900">Marcus Vance</span>
                          <span className="text-navy-500">Struggling with Integration by Parts (54% accuracy)</span>
                        </div>
                        <button className="px-3 py-1.5 rounded-lg bg-amber-500 text-white font-bold text-[11px]">
                          Send AI Remediation
                        </button>
                      </div>

                      <div className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200/50 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                          <span className="font-bold text-navy-900">Sophia Martinez</span>
                          <span className="text-navy-500">Exceeding targets in Quantum Mechanics (98% accuracy)</span>
                        </div>
                        <button className="px-3 py-1.5 rounded-lg bg-cream-200 text-navy-800 font-bold text-[11px]">
                          Assign Advanced Module
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
