'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Github, Twitter, Linkedin, Youtube, Shield } from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 3000);
  };

  return (
    <footer className="bg-cream-200/60 border-t border-amber-200/40 text-navy-900 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-amber-200/50">

          {/* Col 1: Brand Info (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 via-amber-600 to-orange-500 flex items-center justify-center text-white shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-navy-900">
                MENTORA <span className="text-amber-600 font-bold">AI</span>
              </span>
            </div>

            <p className="text-xs text-navy-600 leading-relaxed max-w-sm">
              Empowering students, teachers, and institutions with personalized AI learning twins that adapt Socratic explanations to every human mind.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>All Systems Operational • Gemma v2.4</span>
            </div>
          </div>

          {/* Col 2: Navigation Links (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-navy-900">Platform</h4>
            <ul className="space-y-2 text-xs text-navy-600 font-medium">
              <li><a href="#features" className="hover:text-amber-600 transition-colors">AI Tutor</a></li>
              <li><a href="#learning-twin" className="hover:text-amber-600 transition-colors">Learning Twin</a></li>
              <li><a href="#features" className="hover:text-amber-600 transition-colors">Adaptive Pacing</a></li>
              <li><a href="#dashboards" className="hover:text-amber-600 transition-colors">Teacher Portal</a></li>
              <li><a href="#dashboards" className="hover:text-amber-600 transition-colors">Student Analytics</a></li>
            </ul>
          </div>

          {/* Col 3: Solutions (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-navy-900">Solutions</h4>
            <ul className="space-y-2 text-xs text-navy-600 font-medium">
              <li><a href="#" className="hover:text-amber-600 transition-colors">K-12 Schools</a></li>
              <li><a href="#" className="hover:text-amber-600 transition-colors">Universities</a></li>
              <li><a href="#" className="hover:text-amber-600 transition-colors">STEM AP Prep</a></li>
              <li><a href="#" className="hover:text-amber-600 transition-colors">Homeschooling</a></li>
              <li><a href="#" className="hover:text-amber-600 transition-colors">Enterprise EdTech</a></li>
            </ul>
          </div>

          {/* Col 4: Newsletter (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-navy-900">Stay Ahead in AI Education</h4>
            <p className="text-xs text-navy-600 leading-relaxed">
              Subscribe to our monthly research digest on adaptive learning architectures and cognitive AI.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-2xl bg-amber-100 text-amber-800 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                <span>Thank you! You are subscribed to MENTORA Insights.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="name@school.edu"
                  className="flex-1 px-4 py-2.5 rounded-2xl bg-white border border-amber-200/60 text-xs text-navy-900 placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1 transition-colors shadow-sm"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-navy-500">
          <div>
            © {new Date().getFullYear()} MENTORA AI Inc. All rights reserved. Designed for cognitive growth.
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 rounded-full hover:bg-amber-100/60 hover:text-amber-700 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-amber-100/60 hover:text-amber-700 transition-colors">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-amber-100/60 hover:text-amber-700 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-amber-100/60 hover:text-amber-700 transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
