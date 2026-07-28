'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Code2, Compass, Bot, Check, ChevronDown, Calendar, Bell, Menu, Search, X, Home, Users, HelpCircle, FileText, Settings, Trophy, Activity, CalendarDays, FolderKanban, Upload, SlidersHorizontal, Sparkles, Map, Target, Briefcase, Plus, Play, Pause, RotateCcw, Send, PlayCircle, Lock, LogOut, FileCode2, Edit3, MessageSquare, ArrowUpRight, Brain, Clock, ChevronRight, Hash, Eye, Heart
, Filter, Globe, Zap, Layers, Mic, ArrowRight, Sun, Maximize2, FolderPlus, Folder, Star, MoreVertical, ChevronLeft, Database, Bookmark
} from 'lucide-react';

export default function Page() {
  const router = useRouter();

  const [showMockInterviewModal, setShowMockInterviewModal] = React.useState(false);
  const [showResumeModal, setShowResumeModal] = React.useState(false);
  
  return (
          <main className="p-6 sm:p-8 max-w-[1550px] mx-auto w-full space-y-7 pb-20">
            {/* HERO HEADER */}
            <div className="space-y-2 border-b border-[#EFEBE4] pb-5">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 flex items-center gap-2">
                Career <span className="text-amber-500 font-extrabold">Guide</span> 🧭
              </h1>
              <p className="text-navy-600 text-sm max-w-2xl leading-relaxed font-medium">
                AI-powered career guidance to help you discover, prepare and achieve your dream career.
              </p>
            </div>

            {/* AI CAREER TOOLS WORKSPACE */}
            <div>
              {/* 3 Large Tool Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Tool Card 1: AI Mock Interview */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm hover:border-amber-300 transition-all flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
                        <Mic className="w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-extrabold text-xs">
                        Popular
                      </span>
                    </div>
                    <h4 className="font-extrabold text-navy-900 text-base sm:text-lg">AI Mock Interview</h4>
                    <p className="text-xs sm:text-sm text-navy-700 leading-relaxed font-medium">
                      Practice real interviews with AI. Get personalized feedback and improve your confidence.
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm text-navy-800 font-semibold pt-1">
                      <li className="flex items-center gap-2 text-amber-900">
                        <Check className="w-4 h-4 text-amber-600 stroke-[3]" /> Real-time AI interviewer
                      </li>
                      <li className="flex items-center gap-2 text-amber-900">
                        <Check className="w-4 h-4 text-amber-600 stroke-[3]" /> Role-specific questions
                      </li>
                      <li className="flex items-center gap-2 text-amber-900">
                        <Check className="w-4 h-4 text-amber-600 stroke-[3]" /> Instant feedback & rating
                      </li>
                      <li className="flex items-center gap-2 text-amber-900">
                        <Check className="w-4 h-4 text-amber-600 stroke-[3]" /> Performance analytics
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4 pt-2">
                    <button
                      onClick={() => setShowMockInterviewModal(true)}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-navy-950 font-extrabold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <span>Start Mock Interview</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="grid grid-cols-3 gap-2 text-center pt-3 border-t border-[#F5F2EB] text-xs">
                      <div>
                        <span className="font-black text-navy-900 block text-sm sm:text-base">4.8 ★</span>
                        <span className="text-navy-500 font-semibold text-[11px]">Avg. Rating</span>
                      </div>
                      <div>
                        <span className="font-black text-navy-900 block text-sm sm:text-base">12.4K</span>
                        <span className="text-navy-500 font-semibold text-[11px]">Interviews Taken</span>
                      </div>
                      <div>
                        <span className="font-black text-navy-900 block text-sm sm:text-base">92%</span>
                        <span className="text-navy-500 font-semibold text-[11px]">Users Improved</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tool Card 2: AI Resume Analysis */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm hover:border-purple-300 transition-all flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center">
                        <FileText className="w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs">
                        New
                      </span>
                    </div>
                    <h4 className="font-extrabold text-navy-900 text-base sm:text-lg">AI Resume Analysis</h4>
                    <p className="text-xs sm:text-sm text-navy-700 leading-relaxed font-medium">
                      Get your resume analyzed by AI. Improve with smart suggestions and beat ATS.
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm text-navy-800 font-semibold pt-1">
                      <li className="flex items-center gap-2 text-purple-950">
                        <Check className="w-4 h-4 text-purple-600 stroke-[3]" /> ATS score & feedback
                      </li>
                      <li className="flex items-center gap-2 text-purple-950">
                        <Check className="w-4 h-4 text-purple-600 stroke-[3]" /> Keyword optimization
                      </li>
                      <li className="flex items-center gap-2 text-purple-950">
                        <Check className="w-4 h-4 text-purple-600 stroke-[3]" /> Strengths & improvements
                      </li>
                      <li className="flex items-center gap-2 text-purple-950">
                        <Check className="w-4 h-4 text-purple-600 stroke-[3]" /> Industry best practices
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4 pt-2">
                    <button
                      onClick={() => setShowResumeModal(true)}
                      className="w-full py-3 px-4 rounded-xl bg-purple-200 hover:bg-purple-300 text-purple-950 font-extrabold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-2 transition-all"
                    >
                      <span>Upload Resume</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="grid grid-cols-3 gap-2 text-center pt-3 border-t border-[#F5F2EB] text-xs">
                      <div>
                        <span className="font-black text-navy-900 block text-sm sm:text-base">93%</span>
                        <span className="text-navy-500 font-semibold text-[11px]">Score Boost</span>
                      </div>
                      <div>
                        <span className="font-black text-navy-900 block text-sm sm:text-base">8.7K</span>
                        <span className="text-navy-500 font-semibold text-[11px]">Resumes Analyzed</span>
                      </div>
                      <div>
                        <span className="font-black text-navy-900 block text-sm sm:text-base">4.9 ★</span>
                        <span className="text-navy-500 font-semibold text-[11px]">Avg. Rating</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tool Card 3: Job Application Assistant */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm hover:border-emerald-300 transition-all flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                        <Briefcase className="w-6 h-6" />
                      </div>
                    </div>
                    <h4 className="font-extrabold text-navy-900 text-base sm:text-lg">Job Application Assistant</h4>
                    <p className="text-xs sm:text-sm text-navy-700 leading-relaxed font-medium">
                      Find the right jobs and apply smarter with AI assistance.
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm text-navy-800 font-semibold pt-1">
                      <li className="flex items-center gap-2 text-emerald-950">
                        <Check className="w-4 h-4 text-emerald-600 stroke-[3]" /> Job recommendations
                      </li>
                      <li className="flex items-center gap-2 text-emerald-950">
                        <Check className="w-4 h-4 text-emerald-600 stroke-[3]" /> AI cover letter generator
                      </li>
                      <li className="flex items-center gap-2 text-emerald-950">
                        <Check className="w-4 h-4 text-emerald-600 stroke-[3]" /> Auto-fill applications
                      </li>
                      <li className="flex items-center gap-2 text-emerald-950">
                        <Check className="w-4 h-4 text-emerald-600 stroke-[3]" /> Application tracker
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4 pt-2">
                    <button className="w-full py-3 px-4 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 font-extrabold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-2 transition-all">
                      <span>Explore Jobs</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="grid grid-cols-3 gap-2 text-center pt-3 border-t border-[#F5F2EB] text-xs">
                      <div>
                        <span className="font-black text-navy-900 block text-sm sm:text-base">15K+</span>
                        <span className="text-navy-500 font-semibold text-[11px]">Jobs Available</span>
                      </div>
                      <div>
                        <span className="font-black text-navy-900 block text-sm sm:text-base">2.3K</span>
                        <span className="text-navy-500 font-semibold text-[11px]">Applications</span>
                      </div>
                      <div>
                        <span className="font-black text-navy-900 block text-sm sm:text-base">68%</span>
                        <span className="text-navy-500 font-semibold text-[11px]">Response Rate</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
  );
}
