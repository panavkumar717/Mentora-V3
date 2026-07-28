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

  const [uploadedFileName, setUploadedFileName] = React.useState('Data Structures_Notes.pdf');
  const [quizFilterTab, setQuizFilterTab] = React.useState('Generate Quiz');
  const [selectedOption, setSelectedOption] = React.useState<'A' | 'B' | 'C' | 'D'>('C');
  
  return (
          <main className="p-6 sm:p-8 max-w-[1550px] mx-auto w-full space-y-7 pb-20">
            {/* HERO HEADER */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 flex items-center gap-2">
                Quizzes 🎓
              </h1>
              <p className="text-navy-600 text-sm max-w-2xl leading-relaxed font-medium">
                Upload your study materials and generate AI-powered quizzes instantly.
              </p>

              
            </div>

            {/* DUAL WORKSPACE GRID (Left 8 Cols Builder | Right 4 Cols Stats & Recent) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* LEFT 8 COLS WORKSPACE (Step 1, Step 2, Step 3) */}
              <div className="lg:col-span-8 space-y-6">
                {/* STEP 1: UPLOAD YOUR STUDY MATERIAL */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4 relative">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-amber-500 text-white font-extrabold text-xs flex items-center justify-center">
                        1
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-navy-900">Upload Your Study Material</h3>
                        <p className="text-xs text-navy-500">Upload PDFs, documents or notes. Our AI will understand and extract key concepts.</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 font-bold text-[10px] flex items-center gap-1">
                      ⚙️ Powered by RAG
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-2">
                    {/* Left Drag & Drop Box (6 Cols) */}
                    <div className="md:col-span-6 border-2 border-dashed border-amber-200/90 rounded-2xl p-6 text-center space-y-3 bg-[#FAF8F3]/60 flex flex-col items-center justify-center">
                      <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shadow-xs">
                        <Upload className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-navy-900">Drag & drop your file here</p>
                        <p className="text-[10px] text-navy-400 font-medium">or</p>
                      </div>
                      <button className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400 text-navy-950 font-extrabold text-xs shadow-xs hover:scale-105 transition-all">
                        Choose File
                      </button>
                      <p className="text-[9px] text-navy-400 font-semibold">
                        Supports PDF, DOCX, TXT • Max size: 50MB
                      </p>
                    </div>

                    {/* Right Uploaded File Details Box (6 Cols) */}
                    <div className="md:col-span-6 p-4 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-3 flex flex-col justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-rose-500 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm">
                          pdf
                        </div>
                        <div>
                          <h4 className="font-extrabold text-navy-900 text-xs">{uploadedFileName}</h4>
                          <span className="text-[10px] text-navy-400 font-semibold block">2.4 MB • 56 pages</span>
                          <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 mt-0.5">
                            ✓ Uploaded Successfully
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 pt-2 border-t border-[#F0F0EE]">
                        <span className="text-[10px] text-navy-400 font-bold uppercase tracking-wider block">Detected Topics</span>
                        <div className="flex flex-wrap gap-1.5 text-[10px] font-bold text-navy-700">
                          {['Arrays', 'Linked Lists', 'Stacks', 'Queues', 'Trees', 'Hashing', 'Sorting'].map((t) => (
                            <span key={t} className="px-2.5 py-1 rounded-lg bg-cream-100 border border-amber-200/60">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* STEP 2: CUSTOMIZE YOUR QUIZ */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-amber-500 text-white font-extrabold text-xs flex items-center justify-center">
                      2
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-navy-900">Customize Your Quiz</h3>
                      <p className="text-xs text-navy-500">Choose your preferences and let AI create the perfect quiz for you.</p>
                    </div>
                  </div>

                  {/* Controls Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-navy-500 uppercase">Quiz Type</label>
                      <select className="w-full p-2.5 rounded-xl bg-cream-100 border border-amber-200 text-xs font-extrabold text-navy-900 focus:outline-none">
                        <option>Multiple Choice Questions</option>
                        <option>True / False</option>
                        <option>Short Answer</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-navy-500 uppercase">Difficulty Level</label>
                      <select className="w-full p-2.5 rounded-xl bg-cream-100 border border-amber-200 text-xs font-extrabold text-navy-900 focus:outline-none">
                        <option>Medium</option>
                        <option>Easy</option>
                        <option>Hard</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-navy-500 uppercase">Number of Questions</label>
                      <select className="w-full p-2.5 rounded-xl bg-cream-100 border border-amber-200 text-xs font-extrabold text-navy-900 focus:outline-none">
                        <option>20 Questions</option>
                        <option>10 Questions</option>
                        <option>30 Questions</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-navy-500 uppercase">Focus Areas (Optional)</label>
                      <select className="w-full p-2.5 rounded-xl bg-cream-100 border border-amber-200 text-xs font-extrabold text-navy-900 focus:outline-none">
                        <option>Select topics</option>
                        <option>Arrays & Linked Lists</option>
                        <option>Trees & Graphs</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#F0F0EE]">
                    <button className="text-xs font-bold text-navy-600 hover:text-navy-900 flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-amber-500" />
                      <span>Advanced Settings</span>
                    </button>

                    <button className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400 text-navy-950 font-extrabold text-xs shadow-md shadow-amber-500/20 flex items-center gap-1.5 hover:scale-105 transition-all">
                      <span>Generate Quiz</span>
                      <Sparkles className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* STEP 3: PREVIEW GENERATED QUIZ */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-amber-500 text-white font-extrabold text-xs flex items-center justify-center">
                        3
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-navy-900">Preview Generated Quiz</h3>
                        <p className="text-xs text-navy-500">20 Questions • Medium</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-2">
                    {/* Left Question Preview (8 Cols) */}
                    <div className="md:col-span-8 space-y-4 border-r border-[#F0F0EE] pr-4">
                      <h4 className="font-extrabold text-xs text-navy-900 leading-relaxed">
                        1. What is the time complexity of inserting an element at the beginning of an array?
                      </h4>

                      {/* Options Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-bold">
                        <button
                          onClick={() => setSelectedOption('A')}
                          className={`p-3 rounded-2xl border text-left transition-all ${
                            selectedOption === 'A'
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                              : 'bg-[#FAFAFA] border-[#F0F0EE] text-navy-800 hover:border-amber-200'
                          }`}
                        >
                          <span>A. O(1)</span>
                        </button>

                        <button
                          onClick={() => setSelectedOption('B')}
                          className={`p-3 rounded-2xl border text-left transition-all ${
                            selectedOption === 'B'
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                              : 'bg-[#FAFAFA] border-[#F0F0EE] text-navy-800 hover:border-amber-200'
                          }`}
                        >
                          <span>B. O(log n)</span>
                        </button>

                        <button
                          onClick={() => setSelectedOption('C')}
                          className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                            selectedOption === 'C'
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                              : 'bg-[#FAFAFA] border-[#F0F0EE] text-navy-800 hover:border-amber-200'
                          }`}
                        >
                          <span>C. O(n)</span>
                          {selectedOption === 'C' && <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />}
                        </button>

                        <button
                          onClick={() => setSelectedOption('D')}
                          className={`p-3 rounded-2xl border text-left transition-all ${
                            selectedOption === 'D'
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                              : 'bg-[#FAFAFA] border-[#F0F0EE] text-navy-800 hover:border-amber-200'
                          }`}
                        >
                          <span>D. O(n log n)</span>
                        </button>
                      </div>

                      {/* Explanation */}
                      <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1 text-xs">
                        <span className="font-bold text-navy-900 block text-[11px]">Explanation</span>
                        <p className="text-[11px] text-navy-600 leading-relaxed font-medium">
                          Inserting at the beginning requires shifting all existing elements by one position, which takes O(n) time.
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-3 pt-2">
                        <button className="px-4 py-2 rounded-xl bg-white border border-amber-300 hover:bg-cream-100 text-navy-900 text-xs font-bold shadow-2xs">
                          Regenerate
                        </button>
                        <button className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400 text-navy-950 text-xs font-extrabold shadow-sm">
                          Save Quiz
                        </button>
                      </div>
                    </div>

                    {/* Right Summary Box (4 Cols) */}
                    <div className="md:col-span-4 p-4 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-4 flex flex-col justify-between">
                      <div className="space-y-3">
                        <h4 className="font-extrabold text-xs text-navy-900">Quiz Summary</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between text-navy-600">
                            <span>Total Questions</span>
                            <span className="font-extrabold text-navy-900">20</span>
                          </div>
                          <div className="flex justify-between text-navy-600">
                            <span>Quiz Type</span>
                            <span className="font-extrabold text-navy-900">MCQ</span>
                          </div>
                          <div className="flex justify-between text-navy-600">
                            <span>Difficulty</span>
                            <span className="font-extrabold text-navy-900">Medium</span>
                          </div>
                          <div className="flex justify-between text-navy-600">
                            <span>Estimated Time</span>
                            <span className="font-extrabold text-navy-900">20 min</span>
                          </div>
                          <div className="flex justify-between text-navy-600">
                            <span>Topics Covered</span>
                            <span className="font-extrabold text-navy-900">8</span>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-[#F0F0EE] space-y-1">
                          <div className="flex justify-between text-xs font-extrabold">
                            <span className="text-navy-900">Quality Score</span>
                            <span className="text-emerald-600">92%</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-purple-600 rounded-full w-[92%]" />
                          </div>
                        </div>
                      </div>

                      <span className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[10px] flex items-center justify-center gap-1">
                        ✓ High quality quiz generated!
                      </span>
                    </div>
                  </div>
                </div>

                </div>
              {/* RIGHT 4 COLS WORKSPACE PANEL */}
              <div className="lg:col-span-4 space-y-6">
                {/* Card 2: Your Quiz Stats */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm text-navy-900">Your Quiz Stats</h3>
                    <select className="bg-cream-100 border border-amber-200 text-navy-900 text-[10px] font-extrabold rounded-lg px-2 py-0.5">
                      <option>This Month ▾</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1">
                      <div className="w-7 h-7 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs">
                        👤
                      </div>
                      <span className="text-[10px] text-navy-400 font-semibold block">Quizzes Generated</span>
                      <span className="font-extrabold text-navy-900 text-base">18</span>
                      <span className="text-[9px] text-emerald-600 font-bold block">↑ 20% from last month</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1">
                      <div className="w-7 h-7 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                        📋
                      </div>
                      <span className="text-[10px] text-navy-400 font-semibold block">Quizzes Attempted</span>
                      <span className="font-extrabold text-navy-900 text-base">15</span>
                      <span className="text-[9px] text-emerald-600 font-bold block">↑ 15% from last month</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1">
                      <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">
                        🎯
                      </div>
                      <span className="text-[10px] text-navy-400 font-semibold block">Average Score</span>
                      <span className="font-extrabold text-navy-900 text-base">78%</span>
                      <span className="text-[9px] text-emerald-600 font-bold block">↑ 8% improvement</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1">
                      <div className="w-7 h-7 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xs">
                        ⚡
                      </div>
                      <span className="text-[10px] text-navy-400 font-semibold block">Accuracy Rate</span>
                      <span className="font-extrabold text-navy-900 text-base">82%</span>
                      <span className="text-[9px] text-emerald-600 font-bold block">↑ 10% improvement</span>
                    </div>
                  </div>
                </div>

                {/* Card 3: Recent Quizzes */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm text-navy-900">Recent Quizzes</h3>
                    <button className="text-[11px] font-bold text-purple-600 hover:underline">View All</button>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold text-[10px]">
                          pdf
                        </div>
                        <div>
                          <h4 className="font-extrabold text-navy-900">Data Structures_Notes.pdf</h4>
                          <span className="text-[10px] text-navy-400 font-semibold">20 Questions • Medium</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 font-extrabold text-[10px] flex items-center justify-center ml-auto">
                          85%
                        </span>
                        <span className="text-[9px] text-navy-400 font-semibold">May 24</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold text-[10px]">
                          pdf
                        </div>
                        <div>
                          <h4 className="font-extrabold text-navy-900">Machine Learning Basics.pdf</h4>
                          <span className="text-[10px] text-navy-400 font-semibold">15 Questions • Easy</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 font-extrabold text-[10px] flex items-center justify-center ml-auto">
                          92%
                        </span>
                        <span className="text-[9px] text-navy-400 font-semibold">May 22</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold text-[10px]">
                          pdf
                        </div>
                        <div>
                          <h4 className="font-extrabold text-navy-900">DBMS_Complete_Notes.pdf</h4>
                          <span className="text-[10px] text-navy-400 font-semibold">25 Questions • Hard</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 font-extrabold text-[10px] flex items-center justify-center ml-auto">
                          68%
                        </span>
                        <span className="text-[9px] text-navy-400 font-semibold">May 20</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold text-[10px]">
                          doc
                        </div>
                        <div>
                          <h4 className="font-extrabold text-navy-900">Operating Systems.pdf</h4>
                          <span className="text-[10px] text-navy-400 font-semibold">20 Questions • Medium</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 font-extrabold text-[10px] flex items-center justify-center ml-auto">
                          75%
                        </span>
                        <span className="text-[9px] text-navy-400 font-semibold">May 18</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
  );
}
