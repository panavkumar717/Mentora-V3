import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, Search, Bell, Calendar, ChevronDown, BookOpen, X, Trophy, Zap, Shield, Flame, Target, Award, Star, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePlanner } from '../../../src/context/PlannerContext';
import { getDaysLeft } from '../../../src/utils/plannerUtils';
import { useUserProfile } from '../../hooks/useUserProfile';

interface TopNavbarProps {
  toggleMobileSidebar: () => void;
  toggleSearchModal: () => void;
  showNotifications: boolean;
  toggleNotifications: () => void;
}

export default function TopNavbar({
  toggleMobileSidebar,
  toggleSearchModal,
  showNotifications,
  toggleNotifications
}: TopNavbarProps) {
  const { state } = usePlanner();
  const { exams } = state;
  const { profile } = useUserProfile();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Find the nearest upcoming exam
  const upcomingExams = exams.filter(e => {
    const endOfDay = new Date(e.date);
    endOfDay.setHours(23, 59, 59, 999);
    return endOfDay.getTime() >= Date.now();
  }).sort((a, b) => a.date - b.date);

  const nearestExam = upcomingExams[0];

  const [expandedSection, setExpandedSection] = useState<string | null>('progress');

  const toggleSection = (section: string) => {
    setExpandedSection(prev => (prev === section ? null : section));
  };

  return (
    <header className="h-14 border-b border-[#EFEBE4] bg-white/95 backdrop-blur-md px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleMobileSidebar}
          className="p-2 text-navy-600 hover:text-navy-900 rounded-lg hover:bg-cream-100 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Bar Trigger (Left side of Navbar) */}
        <button
          onClick={toggleSearchModal}
          className="relative hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#F6F5F0] border border-amber-200/50 text-xs text-navy-500 hover:text-navy-900 hover:border-amber-300 transition-all group w-72 sm:w-80 md:w-96 justify-between"
        >
          <div className="flex items-center gap-2.5 min-w-0 pr-8">
            <Search className="w-3.5 h-3.5 text-navy-400 group-hover:text-amber-600 shrink-0" />
            <span className="font-medium truncate">Search courses, tutors, tools...</span>
          </div>
          <kbd className="absolute right-2.5 px-1.5 py-0.5 rounded bg-white text-[10px] font-bold text-navy-400 border border-amber-200/50 shrink-0">⌘K</kbd>
        </button>

        {/* Dynamic Target Countdown Pill (Only shown when an actual exam is set in Planner) */}
        {nearestExam && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF8F5] border border-[#EFEBE4] text-xs">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="font-semibold text-navy-800">
              Target Exam: <span className="font-extrabold text-navy-900">{nearestExam.subject}</span> in <span className="font-extrabold text-amber-600">{getDaysLeft(nearestExam.date)}</span>
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Home Navigation Icon */}
        <Link
          href="/dashboard"
          title="Home"
          aria-label="Home"
          className="p-2.5 rounded-xl bg-[#F6F5F0] border border-amber-200/50 text-navy-700 hover:text-amber-600 hover:border-amber-300 transition-all flex items-center justify-center relative group"
        >
          <Home className="w-4 h-4" />
          {/* Tooltip */}
          <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-navy-900 text-white text-[10px] font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md z-50">
            Dashboard Home
          </span>
        </Link>
        {/* Notifications Icon with Popup */}
        <div className="relative">
          <button
            onClick={toggleNotifications}
            className="p-2.5 rounded-xl bg-[#F6F5F0] border border-amber-200/50 text-navy-700 hover:text-navy-900 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-orange-500 ring-2 ring-white" />
          </button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-amber-200/60 p-4 z-50 text-xs"
              >
                <div className="flex items-center justify-between border-b border-amber-100 pb-2 mb-3">
                  <h4 className="font-bold text-navy-900">Notifications</h4>
                  <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">3 New</span>
                </div>
                <div className="space-y-2.5">
                  <div className="p-2.5 rounded-xl bg-amber-50/50 border border-amber-200/40">
                    <p className="font-bold text-navy-900 text-xs">AI Tutor Feedback Ready 🤖</p>
                    <p className="text-[11px] text-navy-600">Your practice quiz explanation has been generated.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-purple-50/50 border border-purple-200/40">
                    <p className="font-bold text-navy-900 text-xs">New Study Twin Milestone 🏆</p>
                    <p className="text-[11px] text-navy-600">You reached 72% overall subject mastery!</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Calendar Icon */}
        <button className="p-2.5 rounded-xl bg-[#F6F5F0] border border-amber-200/50 text-navy-700 hover:text-navy-900 transition-colors">
          <Calendar className="w-4 h-4" />
        </button>

        {/* Profile & XP Pill Dropdown Wrapper */}
        <div className="relative">
          <button
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="flex items-center gap-3 pl-2 border-l border-amber-200/60 hover:opacity-90 transition-all text-left focus:outline-none"
          >
            <img
              src={profile.avatar}
              alt={`${profile.name} Profile`}
              className="w-9 h-9 rounded-full object-cover border-2 border-amber-400 shadow-sm"
            />
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-bold text-navy-900 leading-tight">{profile.name}</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] text-navy-500 font-semibold flex items-center gap-0.5">
                  <span>{profile.role === 'teacher' ? 'Educator' : profile.role === 'institution' ? 'School' : 'Level 7'}</span>
                  <ChevronDown className="w-3 h-3 text-amber-500" />
                </span>
                <span className="px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 text-[9px] font-bold">
                  2450 XP
                </span>
              </div>
            </div>
          </button>

          {/* Interactive Profile Dropdown Flyout */}
          <AnimatePresence>
            {showProfileDropdown && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 top-12 w-96 max-h-[85vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-amber-200/60 p-5 z-50 space-y-4 text-navy-900 scrollbar-thin"
              >
                {/* Profile Card Header */}
                <div className="flex items-center justify-between border-b border-amber-100 pb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={profile.avatar}
                      alt={profile.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shadow-md"
                    />
                    <div>
                      <h4 className="font-extrabold text-navy-900 text-sm flex items-center gap-1.5">
                        {profile.name} <span className="text-[10px] bg-amber-100 text-amber-800 font-extrabold px-2 py-0.5 rounded-full">Level 7</span>
                      </h4>
                      <p className="text-[11px] text-navy-500 font-medium">@{profile.username} • 2,450 XP</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowProfileDropdown(false)}
                    className="p-1.5 rounded-full text-navy-400 hover:text-navy-900 hover:bg-cream-100 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* 1. CODING PROGRESS ACCORDION */}
                <div className="rounded-2xl border border-amber-200/60 overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleSection('progress')}
                    className="w-full p-3.5 bg-[#FAF8F5] hover:bg-amber-50/50 flex items-center justify-between font-extrabold text-xs text-navy-900 transition-colors text-left"
                  >
                    <span className="flex items-center gap-2 text-navy-900 font-bold">
                      <span>📊</span> Coding Progress
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href="/dashboard/coding-platform"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-bold text-amber-600 hover:underline"
                      >
                        View Analytics ↗
                      </a>
                      <ChevronDown className={`w-4 h-4 text-amber-500 transition-transform duration-200 ${expandedSection === 'progress' ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {expandedSection === 'progress' && (
                    <div className="p-4 border-t border-amber-100/60 bg-white space-y-3">
                      <div className="flex items-center gap-4">
                        <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                            <path className="text-amber-100" strokeWidth="4" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path className="text-amber-500" strokeDasharray="72, 100" strokeWidth="4" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                          </svg>
                          <span className="absolute text-xs font-black text-navy-900">72%</span>
                        </div>

                        <div className="space-y-1.5 text-xs flex-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-navy-500 font-medium">Overall Progress</span>
                            <span className="font-black text-navy-900">72%</span>
                          </div>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-navy-500 font-medium">Activity Months</span>
                            <span className="font-extrabold text-navy-900">May • Jun • Jul</span>
                          </div>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-navy-500 font-medium">Current Streak</span>
                            <span className="font-extrabold text-amber-600">🔥 14 days</span>
                          </div>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-navy-500 font-medium">Best Streak</span>
                            <span className="font-extrabold text-purple-600">🏆 28 days</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. BADGES EARNED ACCORDION */}
                <div className="rounded-2xl border border-amber-200/60 overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleSection('badges')}
                    className="w-full p-3.5 bg-[#FAF8F5] hover:bg-amber-50/50 flex items-center justify-between font-extrabold text-xs text-navy-900 transition-colors text-left"
                  >
                    <span className="flex items-center gap-2 text-navy-900 font-bold">
                      <span>🏅</span> Badges Earned
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href="/dashboard/leaderboard"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-bold text-amber-600 hover:underline"
                      >
                        View All ↗
                      </a>
                      <ChevronDown className={`w-4 h-4 text-amber-500 transition-transform duration-200 ${expandedSection === 'badges' ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {expandedSection === 'badges' && (
                    <div className="p-4 border-t border-amber-100/60 bg-white">
                      <div className="grid grid-cols-5 gap-2 text-center text-[10px] font-bold">
                        <div className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex flex-col items-center gap-1 hover:scale-105 transition-transform cursor-pointer">
                          <span className="text-base">🛡️</span>
                          <span className="truncate w-full text-[9px]">First Sol.</span>
                        </div>
                        <div className="p-2 rounded-xl bg-purple-50 border border-purple-200 text-purple-900 flex flex-col items-center gap-1 hover:scale-105 transition-transform cursor-pointer">
                          <span className="text-base">🔮</span>
                          <span className="truncate w-full text-[9px]">Prob. Solver</span>
                        </div>
                        <div className="p-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-900 flex flex-col items-center gap-1 hover:scale-105 transition-transform cursor-pointer">
                          <span className="text-base">📙</span>
                          <span className="truncate w-full text-[9px]">Streak Mtr.</span>
                        </div>
                        <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex flex-col items-center gap-1 hover:scale-105 transition-transform cursor-pointer">
                          <span className="text-base">💻</span>
                          <span className="truncate w-full text-[9px]">Code Warrior</span>
                        </div>
                        <div className="p-2 rounded-xl bg-gray-100 border border-gray-200 text-gray-400 flex flex-col items-center gap-1 opacity-60">
                          <span className="text-base">🔒</span>
                          <span className="truncate w-full text-[9px]">Logic Exp.</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. UPCOMING CONTESTS ACCORDION */}
                <div className="rounded-2xl border border-amber-200/60 overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleSection('contests')}
                    className="w-full p-3.5 bg-[#FAF8F5] hover:bg-amber-50/50 flex items-center justify-between font-extrabold text-xs text-navy-900 transition-colors text-left"
                  >
                    <span className="flex items-center gap-2 text-navy-900 font-bold">
                      <span>⚡</span> Upcoming Contests
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href="/dashboard/coding-platform"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-bold text-amber-600 hover:underline"
                      >
                        View All ↗
                      </a>
                      <ChevronDown className={`w-4 h-4 text-amber-500 transition-transform duration-200 ${expandedSection === 'contests' ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {expandedSection === 'contests' && (
                    <div className="p-4 border-t border-amber-100/60 bg-white space-y-2 text-xs">
                      <div className="p-2.5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/70 space-y-1">
                        <div className="flex items-center justify-between font-extrabold text-navy-900">
                          <span className="flex items-center gap-1.5">
                            <span className="text-amber-500">🏆</span> Weekly Contest 312
                          </span>
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">in 2 days</span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-navy-500 font-medium">
                          <span>Jul 25, 2024 • 08:00 PM IST</span>
                          <span className="font-bold text-navy-800">👥 12.4K Participants</span>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1">
                        <div className="flex items-center justify-between font-extrabold text-navy-900">
                          <span className="flex items-center gap-1.5">
                            <span className="text-purple-500">🏆</span> Mentora Monthly Challenge
                          </span>
                          <span className="text-[10px] font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">in 7 days</span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-navy-500 font-medium">
                          <span>Jul 31, 2024 • 08:00 PM IST</span>
                          <span className="font-bold text-navy-800">👥 8.7K Participants</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 4. LEADERBOARD ACCORDION */}
                <div className="rounded-2xl border border-amber-200/60 overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleSection('leaderboard')}
                    className="w-full p-3.5 bg-[#FAF8F5] hover:bg-amber-50/50 flex items-center justify-between font-extrabold text-xs text-navy-900 transition-colors text-left"
                  >
                    <span className="flex items-center gap-2 text-navy-900 font-bold">
                      <span>👑</span> Leaderboard
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href="/dashboard/leaderboard"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-bold text-amber-600 hover:underline"
                      >
                        View All ↗
                      </a>
                      <ChevronDown className={`w-4 h-4 text-amber-500 transition-transform duration-200 ${expandedSection === 'leaderboard' ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {expandedSection === 'leaderboard' && (
                    <div className="p-4 border-t border-amber-100/60 bg-white space-y-1.5 text-xs">
                      <div className="p-2 rounded-xl bg-amber-50/60 border border-amber-200/50 flex items-center justify-between font-bold">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-amber-400 text-white flex items-center justify-center text-[10px] font-black">1</span>
                          <span className="text-navy-900">CodeMaster99 👑</span>
                        </div>
                        <span className="text-amber-700 font-extrabold text-[11px]">3,245 XP</span>
                      </div>

                      <div className="p-2 rounded-xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between font-bold">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-gray-200 text-navy-700 flex items-center justify-center text-[10px] font-black">2</span>
                          <span className="text-navy-900">DevWizard</span>
                        </div>
                        <span className="text-navy-600 font-extrabold text-[11px]">2,980 XP</span>
                      </div>

                      <div className="p-2 rounded-xl bg-amber-100/70 border border-amber-300 flex items-center justify-between font-bold ring-1 ring-amber-400">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-black">3</span>
                          <span className="text-navy-900">{profile.name} (You)</span>
                        </div>
                        <span className="text-amber-800 font-black text-[11px]">2,450 XP</span>
                      </div>

                      <div className="p-2 rounded-xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between font-bold">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-cream-200 text-navy-600 flex items-center justify-center text-[10px] font-black">4</span>
                          <span className="text-navy-900">ByteNinja</span>
                        </div>
                        <span className="text-navy-600 font-extrabold text-[11px]">2,310 XP</span>
                      </div>

                      <div className="p-2 rounded-xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between font-bold">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-cream-200 text-navy-600 flex items-center justify-center text-[10px] font-black">5</span>
                          <span className="text-navy-900">LogicLord</span>
                        </div>
                        <span className="text-navy-600 font-extrabold text-[11px]">2,150 XP</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
