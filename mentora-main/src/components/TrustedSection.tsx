'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, BookOpen, GraduationCap, Building } from 'lucide-react';

export default function TrustedSection() {
  const logos = [
    'Stanford University',
    'MIT Open Learning',
    'Oxford Academy',
    'ETH Zürich',
    'Khan Foundation',
    'UC Berkeley',
    'Harvard EdTech Lab',
  ];

  const stats = [
    { label: 'Active Students', count: '500,000+', icon: Users, desc: 'Across 120 countries' },
    { label: 'Certified Teachers', count: '45,000+', icon: GraduationCap, desc: 'K-12 & University' },
    { label: 'Schools & Districts', count: '1,200+', icon: Building, desc: 'Enterprise & Public' },
    { label: 'Curricular Courses', count: '12,000+', icon: BookOpen, desc: 'STEM & Humanities' },
  ];

  return (
    <section className="py-16 bg-cream border-y border-amber-200/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Ticker Title */}
        <p className="text-center text-xs font-bold uppercase tracking-widest text-navy-500 mb-8">
          Trusted by Educators & Researchers at Leading Institutions
        </p>

        {/* Institution Logo Strip */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-75 mb-16">
          {logos.map((logo, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 text-sm md:text-base font-extrabold text-navy-800 tracking-tight hover:text-amber-600 hover:opacity-100 transition-all cursor-default"
            >
              <Award className="w-4 h-4 text-amber-500" />
              <span>{logo}</span>
            </div>
          ))}
        </div>

        {/* Animated Counter Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="glass-card glass-card-hover p-6 rounded-3xl text-center border border-amber-200/50 bg-white/80"
              >
                <div className="w-10 h-10 rounded-2xl bg-amber-100/80 text-amber-700 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight mb-1">
                  {stat.count}
                </div>
                <div className="text-xs font-bold text-navy-800 uppercase tracking-wider">{stat.label}</div>
                <div className="text-[11px] text-navy-500 mt-1">{stat.desc}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
