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

  const [activityFilterTab, setActivityFilterTab] = React.useState('All Activity');
  
  return (
          <main className="p-6 sm:p-8 max-w-[1550px] mx-auto w-full space-y-7 pb-20">
            {/* HERO HEADER & ACTIONS */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 flex items-center gap-2">
                  Progress <Activity className="w-8 h-8 text-purple-600" />
                </h1>
                <p className="text-navy-600 text-sm max-w-2xl font-medium">
                  Track your learning activities and engagement across the platform.
                </p>
              </div>

              {/* Date Dropdown & Filters */}
              <div className="flex items-center gap-3">
                <select className="bg-white border border-amber-200 text-navy-900 text-xs font-extrabold rounded-xl px-3.5 py-2 shadow-2xs focus:outline-none">
                  <option>📅 May 18 - May 24, 2024 ▾</option>
                  <option>📅 Last 7 Days</option>
                  <option>📅 Last 30 Days</option>
                </select>
                <button className="px-3.5 py-2 rounded-xl bg-white border border-amber-200 text-navy-900 text-xs font-bold flex items-center gap-1.5 shadow-2xs hover:bg-cream-100">
                  <Filter className="w-3.5 h-3.5 text-purple-600" />
                  <span>Filters</span>
                </button>
              </div>
            </div>

            {/* Scope Filter Pills Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { id: 'All Activity', label: 'All Activity' },
                { id: 'Learning', label: 'Learning' },
                { id: 'Quizzes', label: 'Quizzes' },
                { id: 'Practice', label: 'Practice' },
                { id: 'Notes', label: 'Notes' },
                { id: 'Achievements', label: 'Achievements' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActivityFilterTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
                    activityFilterTab === tab.id
                      ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                      : 'bg-white border border-amber-200/70 text-navy-700 hover:bg-cream-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TOP STATS ROW (5 Stat Cards) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {/* Card 1: Total Activities */}
              <div className="bg-white border border-[#EFEBE4] rounded-2xl p-4 shadow-sm space-y-1">
                <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs">
                  📁
                </div>
                <span className="text-[10px] text-navy-400 font-semibold block">Total Activities</span>
                <div className="text-xl font-extrabold text-navy-900">68</div>
                <span className="text-[9px] text-emerald-600 font-bold block">↑ 16% from last week</span>
              </div>

              {/* Card 2: Total Study Time */}
              <div className="bg-white border border-[#EFEBE4] rounded-2xl p-4 shadow-sm space-y-1">
                <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                  ⏱️
                </div>
                <span className="text-[10px] text-navy-400 font-semibold block">Total Study Time</span>
                <div className="text-xl font-extrabold text-navy-900">12h 45m</div>
                <span className="text-[9px] text-emerald-600 font-bold block">↑ 2h 15m from last week</span>
              </div>

              {/* Card 3: Tasks Completed */}
              <div className="bg-white border border-[#EFEBE4] rounded-2xl p-4 shadow-sm space-y-1">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">
                  ✅
                </div>
                <span className="text-[10px] text-navy-400 font-semibold block">Tasks Completed</span>
                <div className="text-xl font-extrabold text-navy-900">42</div>
                <span className="text-[9px] text-emerald-600 font-bold block">↑ 18% from last week</span>
              </div>

              {/* Card 4: Accuracy (Avg.) */}
              <div className="bg-white border border-[#EFEBE4] rounded-2xl p-4 shadow-sm space-y-1">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xs">
                  🎯
                </div>
                <span className="text-[10px] text-navy-400 font-semibold block">Accuracy (Avg.)</span>
                <div className="text-xl font-extrabold text-navy-900">86%</div>
                <span className="text-[9px] text-emerald-600 font-bold block">↑ 6% from last week</span>
              </div>

              {/* Card 5: Longest Streak */}
              <div className="bg-white border border-[#EFEBE4] rounded-2xl p-4 shadow-sm space-y-1 col-span-2 sm:col-span-1">
                <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-500 flex items-center justify-center font-bold text-xs">
                  🔥
                </div>
                <span className="text-[10px] text-navy-400 font-semibold block">Longest Streak</span>
                <div className="text-xl font-extrabold text-navy-900">14 <span className="text-xs font-bold text-navy-500">days</span></div>
                <span className="text-[9px] text-navy-400 font-semibold block">Best: 28 days</span>
              </div>
            </div>

            {/* DUAL WORKSPACE GRID (Left 8 Cols Activity Feed & Overview | Right 4 Cols Calendar & Goals) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* LEFT 8 COLS WORKSPACE */}
              <div className="lg:col-span-8 space-y-6">
                {/* SECTION 1: RECENT ACTIVITY LIST (6 COLS) & CHARTS GRID (6 COLS) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  {/* Left Recent Activity List (6 Cols) */}
                  <div className="md:col-span-6 bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-extrabold text-sm text-navy-900">Recent Activity</h3>
                      <button className="text-[11px] font-bold text-purple-600 hover:underline">View All Activity</button>
                    </div>

                    <div className="space-y-3 text-xs">
                      {/* Item 1 */}
                      <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1 hover:border-amber-200 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-[10px]">
                              📄
                            </div>
                            <h4 className="font-extrabold text-navy-900 text-xs">Completed lesson: Normalization in DBMS</h4>
                            <span className="px-1.5 py-0.2 rounded bg-purple-100 text-purple-700 text-[9px] font-extrabold">Learning</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-[10px] text-[#888] font-medium pl-8">
                          <span>Database Management Systems</span>
                          <span>Today, 10:24 AM (25 min)</span>
                        </div>
                      </div>

                      {/* Item 2 */}
                      <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1 hover:border-amber-200 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-[10px]">
                              ✅
                            </div>
                            <h4 className="font-extrabold text-navy-900 text-xs">Solved 5 problems on Arrays</h4>
                            <span className="px-1.5 py-0.2 rounded bg-blue-100 text-blue-700 text-[9px] font-extrabold">Practice</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-[10px] text-[#888] font-medium pl-8">
                          <span>Data Structures & Algorithms</span>
                          <span>Today, 09:15 AM (40 min)</span>
                        </div>
                      </div>

                      {/* Item 3 */}
                      <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1 hover:border-amber-200 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-[10px]">
                              ❓
                            </div>
                            <h4 className="font-extrabold text-navy-900 text-xs">Attempted quiz: Operating Systems Basics</h4>
                            <span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 text-[9px] font-extrabold">Quiz</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-[10px] text-[#888] font-medium pl-8">
                          <span>Score: 92% • 18 / 20</span>
                          <span>Yesterday, 08:30 PM (20 min)</span>
                        </div>
                      </div>

                      {/* Item 4 */}
                      <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1 hover:border-amber-200 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-[10px]">
                              📘
                            </div>
                            <h4 className="font-extrabold text-navy-900 text-xs">Uploaded notes: DSA Notes.pdf</h4>
                            <span className="px-1.5 py-0.2 rounded bg-blue-100 text-blue-700 text-[9px] font-extrabold">Notes</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-[10px] text-[#888] font-medium pl-8">
                          <span>Notes & Docs</span>
                          <span>Yesterday, 06:45 PM</span>
                        </div>
                      </div>

                      {/* Item 5 */}
                      <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1 hover:border-amber-200 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-[10px]">
                              📅
                            </div>
                            <h4 className="font-extrabold text-navy-900 text-xs">Added study task: Complete ML Assignment</h4>
                            <span className="px-1.5 py-0.2 rounded bg-purple-100 text-purple-700 text-[9px] font-extrabold">Study Planner</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-[10px] text-[#888] font-medium pl-8">
                          <span>Due: May 26, 2024</span>
                          <span>Yesterday, 04:10 PM</span>
                        </div>
                      </div>

                      {/* Item 6 */}
                      <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1 hover:border-amber-200 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-[10px]">
                              &lt; / &gt;
                            </div>
                            <h4 className="font-extrabold text-navy-900 text-xs">Completed coding challenge: Two Sum</h4>
                            <span className="px-1.5 py-0.2 rounded bg-blue-100 text-blue-700 text-[9px] font-extrabold">Practice</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-[10px] text-[#888] font-medium pl-8">
                          <span>LeetCode Easy</span>
                          <span>Yesterday, 02:20 PM (15 min)</span>
                        </div>
                      </div>

                      {/* Item 7 */}
                      <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1 hover:border-amber-200 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-500 flex items-center justify-center font-bold text-[10px]">
                              🌸
                            </div>
                            <h4 className="font-extrabold text-navy-900 text-xs">Earned achievement: Quiz Master</h4>
                            <span className="px-1.5 py-0.2 rounded bg-rose-100 text-rose-700 text-[9px] font-extrabold">Achievement</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-[10px] text-[#888] font-medium pl-8">
                          <span>Score 90%+ in 5 quizzes</span>
                          <span>Yesterday, 11:05 AM</span>
                        </div>
                      </div>

                      {/* Item 8 */}
                      <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1 hover:border-amber-200 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-[10px]">
                              ❓
                            </div>
                            <h4 className="font-extrabold text-navy-900 text-xs">Attempted quiz: DBMS Fundamentals</h4>
                            <span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 text-[9px] font-extrabold">Quiz</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-[10px] text-[#888] font-medium pl-8">
                          <span>Score: 78% • 14 / 20</span>
                          <span>May 22, 07:58 PM (18 min)</span>
                        </div>
                      </div>
                    </div>

                    <button className="w-full py-2 rounded-xl bg-white border border-amber-200 text-navy-800 text-xs font-bold shadow-2xs hover:bg-cream-100 flex items-center justify-center gap-1">
                      <span>Load More</span>
                      <ChevronDown className="w-3.5 h-3.5 text-navy-500" />
                    </button>
                  </div>

                  {/* Right Activity Charts (6 Cols) */}
                  <div className="md:col-span-6 space-y-5">
                    {/* Widget A: Activity Overview */}
                    <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-extrabold text-sm text-navy-900">Activity Overview</h3>
                        <select className="bg-cream-100 border border-amber-200 text-navy-900 text-[10px] font-bold rounded-lg px-2 py-0.5">
                          <option>This Week ▾</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-3 text-[9px] font-bold text-navy-500">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-600" /> Study Time (hrs)</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" /> Quizzes</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Practice</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500" /> Notes</span>
                      </div>

                      {/* Multi-line Graph Mockup */}
                      <div className="h-32 border-b border-[#F0F0EE] flex items-end justify-between px-2 pt-4">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                          <div key={idx} className="flex flex-col items-center gap-1">
                            <div className="w-1.5 h-20 bg-purple-100 rounded-full relative flex items-end">
                              <div style={{ height: `${(idx % 3 + 1) * 30}%` }} className="w-full bg-purple-600 rounded-full" />
                            </div>
                            <span className="text-[9px] font-bold text-navy-400">{day}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Widget B: Activity Breakdown Donut */}
                    <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-3">
                      <h3 className="font-extrabold text-sm text-navy-900">Activity Breakdown</h3>

                      <div className="flex items-center gap-5">
                        <div className="relative w-24 h-24 flex items-center justify-center rounded-full border-8 border-purple-600 border-t-amber-400 border-r-emerald-500 shrink-0">
                          <div className="text-center">
                            <span className="text-lg font-extrabold text-navy-900 block leading-tight">68</span>
                            <span className="text-[8px] text-navy-400 font-bold uppercase block">Total Activities</span>
                          </div>
                        </div>

                        <div className="space-y-1.5 text-[10px] font-bold text-navy-700 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-purple-600" /> Learning</span>
                            <span>32 (47%)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Practice</span>
                            <span>16 (23%)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500" /> Quizzes</span>
                            <span>10 (15%)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500" /> Notes & Docs</span>
                            <span>6 (9%)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gray-400" /> Other</span>
                            <span>2 (3%)</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Widget C: Time Distribution */}
                    <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-extrabold text-sm text-navy-900">Time Distribution</h3>
                        <select className="bg-cream-100 border border-amber-200 text-navy-900 text-[10px] font-bold rounded-lg px-2 py-0.5">
                          <option>This Week ▾</option>
                        </select>
                      </div>

                      <div className="space-y-1 text-[9px] font-bold text-navy-400">
                        <div className="flex justify-between px-6">
                          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                        </div>

                        {['6 AM', '12 PM', '6 PM', '12 AM'].map((time, rIdx) => (
                          <div key={rIdx} className="flex items-center gap-2">
                            <span className="w-7">{time}</span>
                            <div className="flex-1 grid grid-cols-7 gap-1">
                              {[1, 2, 3, 4, 5, 6, 7].map((cIdx) => (
                                <div
                                  key={cIdx}
                                  className={`h-3 rounded-sm ${
                                    (rIdx + cIdx) % 3 === 0 ? 'bg-purple-600' : (rIdx + cIdx) % 2 === 0 ? 'bg-purple-300' : 'bg-purple-100'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-[#F0F0EE] text-[9px] text-navy-400 font-bold">
                        <span>Less</span>
                        <div className="flex gap-1 flex-1">
                          <span className="h-2 flex-1 rounded bg-purple-100" />
                          <span className="h-2 flex-1 rounded bg-purple-300" />
                          <span className="h-2 flex-1 rounded bg-purple-600" />
                        </div>
                        <span>More</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT 4 COLS WORKSPACE PANEL */}
              <div className="lg:col-span-4 space-y-6">
                {/* Card 1: Activity Calendar */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm text-navy-900">Activity Calendar</h3>
                    <div className="flex items-center gap-2 text-xs font-bold text-navy-700">
                      <button className="hover:text-amber-600">&lt;</button>
                      <span>May 2024</span>
                      <button className="hover:text-amber-600">&gt;</button>
                    </div>
                  </div>

                  {/* Calendar Header */}
                  <div className="grid grid-cols-7 text-center text-[10px] font-extrabold text-navy-400">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                  </div>

                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 text-center text-[11px] font-bold text-navy-700 gap-y-1">
                    <span className="text-navy-300">29</span><span className="text-navy-300">30</span>
                    <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                    <span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span>
                    <span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span>
                    <span>20</span><span>21</span><span>22</span><span>23</span>
                    <span className="w-6 h-6 rounded-full bg-purple-600 text-white font-extrabold flex items-center justify-center mx-auto shadow-xs">24</span>
                    <span>25</span><span>26</span>
                    <span>27</span><span>28</span><span>29</span><span>30</span><span>31</span><span className="text-navy-300">1</span><span className="text-navy-300">2</span>
                  </div>
                </div>

                {/* Card 2: Weekly Goal Progress */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-extrabold text-sm text-navy-900">Weekly Goal Progress</h3>
                      <p className="text-[10px] text-navy-500 font-medium">You're doing great! Keep it up.</p>
                    </div>
                    <button className="text-[11px] font-bold text-purple-600 hover:underline">Edit Goal</button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between font-bold">
                        <div className="flex items-center gap-2">
                          <span className="p-1 rounded bg-purple-100 text-purple-600 text-xs">⏱️</span>
                          <span className="text-navy-900">Study Time</span>
                        </div>
                        <span className="text-navy-700">12h 45m / 15h</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-600 rounded-full w-[85%]" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between font-bold">
                        <div className="flex items-center gap-2">
                          <span className="p-1 rounded bg-amber-100 text-amber-600 text-xs">📋</span>
                          <span className="text-navy-900">Quizzes</span>
                        </div>
                        <span className="text-navy-700">18 / 20</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500 rounded-full w-[90%]" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between font-bold">
                        <div className="flex items-center gap-2">
                          <span className="p-1 rounded bg-emerald-100 text-emerald-600 text-xs">&lt; / &gt;</span>
                          <span className="text-navy-900">Practice Problems</span>
                        </div>
                        <span className="text-navy-700">42 / 50</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full w-[84%]" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between font-bold">
                        <div className="flex items-center gap-2">
                          <span className="p-1 rounded bg-blue-100 text-blue-600 text-xs">📘</span>
                          <span className="text-navy-900">Notes Uploaded</span>
                        </div>
                        <span className="text-navy-700">6 / 8</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full w-[75%]" />
                      </div>
                    </div>

                    <button className="w-full py-2 rounded-xl bg-white border border-amber-200 text-purple-700 font-extrabold text-xs shadow-2xs hover:bg-cream-100">
                      View All Goals
                    </button>
                  </div>
                </div>

                {/* Card 3: Insights */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm text-navy-900">Insights</h3>
                    <button className="text-[11px] font-bold text-purple-600 hover:underline">View All</button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold shrink-0">
                        📈
                      </div>
                      <p className="text-[11px] text-emerald-900 font-extrabold leading-relaxed">
                        You studied 18% more this week compared to last week.
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-purple-50 border border-purple-200 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold shrink-0">
                        ⏱️
                      </div>
                      <p className="text-[11px] text-purple-900 font-extrabold leading-relaxed">
                        Your most productive time is 9 AM - 12 PM.
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold shrink-0">
                        🎯
                      </div>
                      <p className="text-[11px] text-amber-900 font-extrabold leading-relaxed">
                        You have a 92% accuracy in quizzes this week!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
  );
}
