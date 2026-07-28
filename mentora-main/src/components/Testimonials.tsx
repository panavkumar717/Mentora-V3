'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Sparkles, User, GraduationCap, Heart, Quote } from 'lucide-react';

export default function Testimonials() {
  const [filter, setFilter] = useState<'all' | 'student' | 'teacher' | 'parent'>('all');

  const testimonials = [
    {
      role: 'student',
      name: 'Maya Lin',
      title: 'High School Senior, Stanford Admit',
      quote:
        'MENTORA explained Calculus concepts using intuitive physical analogies that my textbook missed. My SAT Math score jumped from 680 to 790 in 4 weeks!',
      avatar: 'ML',
      stars: 5,
      subject: 'AP Calculus BC & Physics',
    },
    {
      role: 'teacher',
      name: 'Dr. Arthur Pendelton',
      title: 'Head of Physics, Oakridge Academy',
      quote:
        'The Teacher Dashboard gives me immediate visibility into which prerequisite concepts my students missed. It saved me 12 hours of grading every week.',
      avatar: 'AP',
      stars: 5,
      subject: 'AP Physics C Educator',
    },
    {
      role: 'parent',
      name: 'Elena Rostova',
      title: 'Parent of 10th Grade Student',
      quote:
        'My daughter used to dread math homework. MENTORA turned her anxiety into total confidence. She now looks forward to her daily AI study sessions.',
      avatar: 'ER',
      stars: 5,
      subject: 'Parent Guardian',
    },
    {
      role: 'student',
      name: 'Julian Vance',
      title: 'Undergraduate CS Major',
      quote:
        'The AI Learning Twin correctly identified that I was struggling with Matrix Multiplication because I had forgotten basic linear independence definitions.',
      avatar: 'JV',
      stars: 5,
      subject: 'Linear Algebra & Algorithms',
    },
    {
      role: 'teacher',
      name: 'Sarah Jenkins',
      title: 'K-12 STEM Coordinator',
      quote:
        'Adopting MENTORA across our district resulted in a 34% increase in state exam pass rates. It is the most impressive EdTech innovation in a decade.',
      avatar: 'SJ',
      stars: 5,
      subject: 'District EdTech Leader',
    },
    {
      role: 'parent',
      name: 'Marcus Thorne',
      title: 'Parent of Dual-Enrollment Student',
      quote:
        'Seeing the daily mastery graph and knowing my son has a 24/7 patient tutor brings immense peace of mind. Worth every single penny.',
      avatar: 'MT',
      stars: 5,
      subject: 'Parent Guardian',
    },
  ];

  const filteredTestimonials = filter === 'all' ? testimonials : testimonials.filter((t) => t.role === filter);

  return (
    <section id="testimonials" className="py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Community Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-tight mb-4">
            Loved by Students. <br />
            <span className="gradient-text-amber">Trusted by Teachers & Parents.</span>
          </h2>
          <p className="text-navy-700 text-base sm:text-lg">
            Read real stories from learners and educators whose lives have been transformed by personalized AI tutoring.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {[
            { label: 'All Reviews', key: 'all' },
            { label: 'Students', key: 'student', icon: User },
            { label: 'Educators', key: 'teacher', icon: GraduationCap },
            { label: 'Parents', key: 'parent', icon: Heart },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setFilter(item.key as any)}
              className={`px-5 py-2 rounded-full text-xs font-extrabold transition-all border ${
                filter === item.key
                  ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/20'
                  : 'bg-white/80 text-navy-700 border-amber-200/60 hover:border-amber-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="glass-card glass-card-hover rounded-3xl p-6 bg-white/95 border border-amber-200/60 shadow-warm-md flex flex-col justify-between"
            >
              <div>
                {/* Header with Quote Icon & Rating Stars */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(item.stars)].map((_, sIdx) => (
                      <Star key={sIdx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-amber-300/60" />
                </div>

                <p className="text-navy-800 text-xs sm:text-sm leading-relaxed mb-6 italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-amber-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white font-extrabold text-xs flex items-center justify-center shadow-md">
                  {item.avatar}
                </div>
                <div>
                  <div className="text-sm font-bold text-navy-900">{item.name}</div>
                  <div className="text-[11px] text-navy-600 font-medium">{item.title}</div>
                  <div className="text-[10px] text-amber-700 font-bold uppercase mt-0.5">{item.subject}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
