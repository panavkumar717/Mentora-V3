'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Bot, Code2, Calendar, Briefcase, ArrowRight, Sparkles, Zap, Brain, Target, Trophy, Clock, Youtube
} from 'lucide-react';
import { useUserProfile } from '@/hooks/useUserProfile';

export default function DashboardPage() {
  const router = useRouter();
  const { profile } = useUserProfile();

  return (
    <main className="p-6 sm:p-8 space-y-8 max-w-[1550px] mx-auto w-full pb-20">
      {/* GREETING BANNER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/5 p-6 sm:p-8 rounded-3xl border border-amber-200/60 shadow-sm relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Welcome to MENTORA AI</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
            Good day, {profile.name}! 👋
          </h1>
          <p className="text-navy-600 text-sm max-w-xl font-medium leading-relaxed">
            Your personalized AI Learning Twin is ready. Choose a tool below to accelerate your learning journey today.
          </p>
        </div>

        <div className="shrink-0 relative z-10 flex items-center gap-3">
          <button
            onClick={() => router.push('/dashboard/ai-tutor')}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-xs shadow-lg shadow-amber-500/20 flex items-center gap-2 transition-all hover:scale-105"
          >
            <Bot className="w-4 h-4" />
            <span>Launch AI Tutor</span>
          </button>
        </div>
      </div>

      {/* QUICK ACCESS AI PLATFORM TOOLS */}
      <div className="space-y-4">
        <h2 className="text-lg font-extrabold text-navy-900 flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-500" />
          <span>Quick Access AI Tools</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {/* Tool 1: AI Tutor */}
          <div
            onClick={() => router.push('/dashboard/ai-tutor')}
            className="group bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-amber-400 cursor-pointer transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100/80 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs border border-amber-200/60">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-navy-900 group-hover:text-amber-600 transition-colors">
                AI Tutor & Explainer
              </h3>
              <p className="text-navy-600 text-xs font-medium leading-relaxed">
                Upload PDFs, ask complex questions, and generate instant AI explainer videos and quizzes.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-600 group-hover:translate-x-1 transition-transform">
              <span>Open AI Tutor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Tool 2: YouTube Transcriber */}
          <div
            onClick={() => router.push('/dashboard/youtube-transcriber')}
            className="group bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-amber-400 cursor-pointer transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-100/80 text-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs border border-rose-200/60">
                <Youtube className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-navy-900 group-hover:text-amber-600 transition-colors">
                YouTube Transcriber
              </h3>
              <p className="text-navy-600 text-xs font-medium leading-relaxed">
                Paste YouTube video links to generate timestamped transcripts, AI summaries, and study notes.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-rose-600 group-hover:translate-x-1 transition-transform">
              <span>Transcribe Video</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Tool 3: Coding Platform */}
          <div
            onClick={() => router.push('/dashboard/coding-platform')}
            className="group bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-amber-400 cursor-pointer transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-100/80 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs border border-purple-200/60">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-navy-900 group-hover:text-amber-600 transition-colors">
                AI Coding Platform
              </h3>
              <p className="text-navy-600 text-xs font-medium leading-relaxed">
                Solve coding problems with real-time test execution, AI hints, and multi-language IDE support.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-600 group-hover:translate-x-1 transition-transform">
              <span>Start Coding</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Tool 4: Study Planner */}
          <div
            onClick={() => router.push('/dashboard/study-planner')}
            className="group bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-amber-400 cursor-pointer transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100/80 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs border border-emerald-200/60">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-navy-900 group-hover:text-amber-600 transition-colors">
                Study Planner & Twin
              </h3>
              <p className="text-navy-600 text-xs font-medium leading-relaxed">
                Organize exams, target deadlines, and track your personalized AI study roadmap.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-600 group-hover:translate-x-1 transition-transform">
              <span>View Planner</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Tool 5: Career Guide */}
          <div
            onClick={() => router.push('/dashboard/career-guide')}
            className="group bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-amber-400 cursor-pointer transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-100/80 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs border border-blue-200/60">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-navy-900 group-hover:text-amber-600 transition-colors">
                AI Career Tools
              </h3>
              <p className="text-navy-600 text-xs font-medium leading-relaxed">
                Prepare with AI mock interviews, resume ATS scoring, and smart job application tracking.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-600 group-hover:translate-x-1 transition-transform">
              <span>Explore Career</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
