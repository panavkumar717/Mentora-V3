'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Code2, Compass, Bot, Check, ChevronDown, Calendar, Bell, Menu, Search, X, Home, Users, HelpCircle, FileText, Settings, Trophy, Activity, CalendarDays, FolderKanban, Upload, SlidersHorizontal, Sparkles, Map, Target, Briefcase, Plus, Play, Pause, RotateCcw, Send, PlayCircle, Lock, LogOut, FileCode2, Edit3, MessageSquare, ArrowUpRight, Brain, Clock, ChevronRight, Hash, Eye, Heart, Filter, Globe, Zap, Layers, Mic, ArrowRight, Sun, Maximize2, FolderPlus, Folder, Star, MoreVertical, ChevronLeft, Database, Bookmark, RefreshCw, CheckCircle2, Volume2, MicOff, FileUp, Cpu, Film, Image, FileSearch, CheckCircle
} from 'lucide-react';

interface UploadedDoc {
  name: string;
  size: string;
  pages: number;
  chunks: number;
  uploadedAt: string;
  subject: string;
}

export default function Page() {
  const router = useRouter();

  // RAG Uploaded PDF Document State (null by default for normal view)
  const [currentRagDoc, setCurrentRagDoc] = useState<UploadedDoc | null>(null);

  // RAG Mode Tab: 'video' | 'diagrams' | 'qa'
  const [ragTab, setRagTab] = useState<'video' | 'diagrams' | 'qa'>('video');

  // Video Player Controls
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoProgress, setVideoProgress] = useState(30);
  const [videoSpeed, setVideoSpeed] = useState('1.0x');
  const [showCaptions, setShowCaptions] = useState(true);

  // Chat State
  const [aiChatInput, setAiChatInput] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [aiChatMessages, setAiChatMessages] = useState([
    { 
      id: 1, 
      type: 'ai', 
      text: "Hello Ananya! 👋 I'm your AI Tutor. Ask me any question, type a math or coding problem, or upload a PDF document to generate AI explainer videos, visual diagrams, and quizzes!", 
      time: '10:40 AM' 
    },
  ]);

  // Voice Recording State
  const [isListeningVoice, setIsListeningVoice] = useState(false);

  // Active Tool Modal state
  const [activeToolModal, setActiveToolModal] = useState<string | null>(null);

  // Tool 1: Quiz Modal State
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Tool 2: Flashcards State
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Tool 3: Problem Solver State
  const [problemQuery, setProblemQuery] = useState('');
  const [problemResult, setProblemResult] = useState<string | null>(null);
  const [isSolving, setIsSolving] = useState(false);

  // Tool 4: File Upload State
  const [isUploading, setIsUploading] = useState(false);

  // General Flashcards Data
  const flashcardsData = [
    {
      q: "What is time complexity O(1)?",
      a: "Constant Time Complexity: Execution time remains constant regardless of dataset size.",
      category: "Computer Science • Algorithms"
    },
    {
      q: "What is the Pythagorean Theorem?",
      a: "In a right-angled triangle: a² + b² = c², where c is the hypotenuse.",
      category: "Mathematics • Geometry"
    },
    {
      q: "What is Newton's 1st Law of Motion?",
      a: "Law of Inertia: An object remains at rest or in uniform motion unless acted upon by a net external force.",
      category: "Physics • Mechanics"
    },
    {
      q: "What is Photosynthesis?",
      a: "The process by which green plants convert light energy into chemical energy (glucose) using water and CO₂.",
      category: "Biology • Life Sciences"
    },
    {
      q: "What is recursion in programming?",
      a: "A technique where a function calls itself to solve smaller instances of the same problem until reaching a base case.",
      category: "Computer Science • Data Structures"
    }
  ];

  // General Quiz Questions Data
  const quizQuestions = [
    {
      id: 1,
      question: "Which data structure operates on a Last-In, First-Out (LIFO) principle?",
      options: ["Queue", "Stack", "Array", "Linked List"],
      correct: 1,
      explanation: "A Stack pushes and pops elements from the top, adhering to LIFO order."
    },
    {
      id: 2,
      question: "What is the derivative of f(x) = x³ with respect to x?",
      options: ["3x²", "x²", "3x", "x⁴ / 4"],
      correct: 0,
      explanation: "Using the power rule: d/dx(xⁿ) = n · xⁿ⁻¹, so d/dx(x³) = 3x²."
    },
    {
      id: 3,
      question: "What is the primary function of mitochondria in a eukaryotic cell?",
      options: ["Protein Synthesis", "Cell Wall Rigidity", "ATP Energy Production", "DNA Replication"],
      correct: 2,
      explanation: "Mitochondria act as the powerhouse of the cell, generating ATP through cellular respiration."
    }
  ];

  // Send AI Chat Message
  const handleSendAiMessage = (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || aiChatInput;
    if (!textToSend.trim()) return;

    const userMsg = {
      id: Date.now(),
      type: 'user',
      text: textToSend.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setAiChatMessages(prev => [...prev, userMsg]);
    if (!customText) setAiChatInput('');
    setIsAiThinking(true);

    setTimeout(() => {
      let responseText = `Here is a clear breakdown for "${textToSend}":\n\n1. **Core Concept**: Let's analyze the foundational principles and key variables.\n2. **Step-by-Step Explanation**: Break the problem into manageable steps for easy understanding.\n3. **Practical Example**: Try applying this formula or method in your next practice session!`;

      if (currentRagDoc) {
        responseText = `📌 **RAG Response Grounded in ${currentRagDoc.name}**:\n\nReference: Section 2.1 (Chunk #104)\nRegarding "${textToSend}": The document highlights the key principles and formulas. Check the video explainer above for a 3D animated walkthrough!`;
      }

      if (textToSend.toLowerCase().includes('practice question') || textToSend.toLowerCase().includes('quiz')) {
        responseText = "📝 **Practice Question**: What is the output of `console.log(typeof null)` in JavaScript?\n\n- A) 'undefined'\n- B) 'object' (Correct)\n- C) 'null'\n- D) 'number'\n\n*Explanation: In JS, typeof null returns 'object' due to historical implementation quirks.*";
      } else if (textToSend.toLowerCase().includes('diagram') || textToSend.toLowerCase().includes('visual')) {
        responseText = "🎨 **Concept Visual Diagram**:\n\n [Input Data] ──➡️ [AI Processor] ──➡️ [Output Derivation]\n       │\n [RAG Embeddings]\n\nVisualizing concepts helps build intuitive memory!";
      } else if (textToSend.toLowerCase().includes('summary')) {
        responseText = "📋 **Key Summary Takeaways**:\n\n1. **Fundamental Rule**: Master the core definitions first.\n2. **Application**: Practice with 3-5 sample problems.\n3. **Review**: Re-visit weak areas using flashcards and practice quizzes.";
      }

      setAiChatMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          type: 'ai',
          text: responseText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsAiThinking(false);
    }, 850);
  };

  // Handle Problem Solver
  const handleSolveProblem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problemQuery.trim()) return;
    setIsSolving(true);
    setTimeout(() => {
      setProblemResult(
        "Step-by-Step Solution:\n1. Input Query: " + problemQuery + "\n2. Formula / Rule: Standard derivation applied.\n3. Step 1: Simplify terms and isolate target variables.\n4. Step 2: Substitute values and calculate step-by-step.\n5. Final Output: Verified with 99.8% mathematical precision."
      );
      setIsSolving(false);
    }, 950);
  };

  // Handle File Upload & RAG Indexing
  const handleFileUpload = (fileName: string, subjectName: string = 'General Science') => {
    setIsUploading(true);
    setTimeout(() => {
      setCurrentRagDoc({
        name: fileName,
        size: '14.8 MB',
        pages: 42,
        chunks: 1024,
        uploadedAt: 'Just now',
        subject: subjectName
      });
      setIsUploading(false);
      setActiveToolModal(null);
    }, 800);
  };

  return (
    <main className="p-6 sm:p-8 max-w-[1550px] mx-auto w-full space-y-6 pb-20">
      {/* PAGE TITLE BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFEBE4] pb-5">
        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 flex items-center gap-2">
            AI Tutor <Sparkles className="w-7 h-7 text-amber-500" />
          </h1>
          <p className="text-navy-600 text-sm font-medium">
            Your interactive AI study assistant. Ask questions, solve problems, or upload PDFs to generate explainer videos and visuals.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveToolModal('upload')}
            className="px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-extrabold text-xs flex items-center gap-2 transition-all shadow-xs"
          >
            <Upload className="w-4 h-4 text-amber-600" />
            <span>{currentRagDoc ? 'Switch PDF' : 'Upload PDF'}</span>
          </button>
          <button
            onClick={() => setActiveToolModal('voicetutor')}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs flex items-center gap-2 transition-all shadow-sm"
          >
            <Mic className="w-4 h-4" />
            <span>Voice Tutor</span>
          </button>
        </div>
      </div>

      {/* MAIN AI TUTOR DUAL PANEL GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT PANEL: NORMAL CHAT OR RAG PDF STUDIO (8 COLS) */}
        <div className="lg:col-span-8 space-y-6">
          {/* DEFAULT NORMAL WELCOME / UPLOAD PROMPT BANNER (When NO PDF Uploaded) */}
          {!currentRagDoc ? (
            <div className="bg-gradient-to-br from-white via-[#FFFDF7] to-[#FAF6EE] border border-amber-200/80 rounded-3xl p-6 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-amber-600 to-orange-500 flex items-center justify-center text-white shadow-lg shrink-0">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-navy-900 text-base sm:text-lg">
                      Welcome to your AI Tutor, Ananya! 🎓
                    </h3>
                    <p className="text-xs text-navy-600 font-medium mt-0.5">
                      Ask any study question below, or upload your own PDF or study notes to generate AI explainer videos, visual diagrams, and document search.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveToolModal('upload')}
                  className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs shadow-md flex items-center gap-2 transition-all shrink-0 self-start sm:self-auto"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Study PDF</span>
                </button>
              </div>

              {/* Clean Upload Dropzone Box */}
              <div
                onClick={() => setActiveToolModal('upload')}
                className="p-5 rounded-2xl bg-white border-2 border-dashed border-amber-200 hover:border-amber-400 cursor-pointer transition-all flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold shrink-0">
                    📤
                  </div>
                  <div>
                    <h4 className="font-extrabold text-navy-900 text-xs sm:text-sm">Upload your PDF or Study Document</h4>
                    <p className="text-[11px] text-navy-500 font-medium">Supports PDF, DOCX, and TXT files up to 25MB.</p>
                  </div>
                </div>
                <span className="px-3.5 py-1.5 rounded-xl bg-amber-50 text-amber-800 font-extrabold text-xs border border-amber-200 shrink-0">
                  Select File ↗
                </span>
              </div>
            </div>
          ) : (
            /* RAG PDF DOCUMENT STUDIO BANNER (Active when PDF is Uploaded) */
            <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F0F0EE] pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-extrabold text-base shrink-0">
                    📄
                  </div>
                  <div>
                    <h4 className="font-extrabold text-navy-900 text-sm flex items-center gap-2">
                      {currentRagDoc.name}
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-extrabold border border-emerald-200 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        RAG Vector Indexed
                      </span>
                    </h4>
                    <span className="text-[10px] text-navy-400 font-semibold">
                      {currentRagDoc.size} • {currentRagDoc.pages} Pages • {currentRagDoc.chunks} RAG Chunks
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentRagDoc(null)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-amber-200 text-navy-700 hover:bg-cream-100 font-bold text-xs"
                  >
                    Close PDF
                  </button>
                  <button
                    onClick={() => setActiveToolModal('upload')}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-xs"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Switch PDF</span>
                  </button>
                </div>
              </div>

              {/* RAG Mode Tabs */}
              <div className="flex gap-2 border-b border-[#F0F0EE] pb-2 text-xs font-extrabold">
                <button
                  onClick={() => setRagTab('video')}
                  className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                    ragTab === 'video'
                      ? 'bg-purple-100 text-purple-800 border border-purple-300 shadow-2xs font-extrabold'
                      : 'text-navy-600 hover:bg-cream-100'
                  }`}
                >
                  <Film className="w-3.5 h-3.5 text-purple-600" />
                  <span>🎥 AI Video Explainer</span>
                </button>
                <button
                  onClick={() => setRagTab('diagrams')}
                  className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                    ragTab === 'diagrams'
                      ? 'bg-purple-100 text-purple-800 border border-purple-300 shadow-2xs font-extrabold'
                      : 'text-navy-600 hover:bg-cream-100'
                  }`}
                >
                  <Image className="w-3.5 h-3.5 text-purple-600" />
                  <span>📊 Generated Visuals</span>
                </button>
                <button
                  onClick={() => setRagTab('qa')}
                  className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                    ragTab === 'qa'
                      ? 'bg-purple-100 text-purple-800 border border-purple-300 shadow-2xs font-extrabold'
                      : 'text-navy-600 hover:bg-cream-100'
                  }`}
                >
                  <FileSearch className="w-3.5 h-3.5 text-purple-600" />
                  <span>🔍 RAG Document Search</span>
                </button>
              </div>

              {/* RAG TAB 1: GENERATED AI VIDEO PLAYER */}
              {ragTab === 'video' && (
                <div className="bg-navy-950 text-white rounded-3xl p-5 shadow-2xl space-y-4 border border-navy-800 relative overflow-hidden">
                  <div className="flex items-center justify-between border-b border-navy-800/80 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-purple-500 to-amber-500 flex items-center justify-center text-white shadow-md shrink-0">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-white">
                          AI Video Explainer (Generated from {currentRagDoc.name})
                        </h3>
                        <span className="text-[10px] text-amber-400 font-semibold">
                          Subject: {currentRagDoc.subject} • Chapter 1 Overview
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="relative w-full aspect-video rounded-2xl bg-gradient-to-tr from-navy-900 via-slate-900 to-navy-950 border border-navy-700/80 flex flex-col items-center justify-center overflow-hidden shadow-inner group">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.15),transparent_70%)] pointer-events-none" />

                    <motion.div
                      animate={isPlayingVideo ? { rotate: 360 } : { rotate: 0 }}
                      transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                      className="w-28 h-28 rounded-full border-2 border-dashed border-amber-400/40 flex items-center justify-center relative z-10"
                    >
                      <motion.div
                        animate={isPlayingVideo ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-2xl"
                      >
                        <BookOpen className="w-8 h-8" />
                      </motion.div>
                    </motion.div>

                    <div className="absolute top-4 left-4 z-10 bg-navy-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-navy-700 text-xs font-extrabold text-white flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                      <span>RAG Video: {currentRagDoc.name} Explainer</span>
                    </div>

                    {showCaptions && (
                      <div className="absolute bottom-12 inset-x-6 z-10 text-center">
                        <span className="bg-navy-950/90 backdrop-blur-md px-4 py-1.5 rounded-xl border border-navy-700/80 text-xs font-semibold text-amber-200 shadow-lg inline-block">
                          "Analyzing core concepts and formulas extracted from vector embedding chunks."
                        </span>
                      </div>
                    )}

                    {!isPlayingVideo && (
                      <button
                        onClick={() => setIsPlayingVideo(true)}
                        className="absolute inset-0 z-20 flex items-center justify-center bg-navy-950/40 backdrop-blur-xs group-hover:bg-navy-950/20 transition-all"
                      >
                        <div className="w-16 h-16 rounded-full bg-amber-500 hover:bg-amber-400 text-white flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform">
                          <Play className="w-7 h-7 fill-current ml-1" />
                        </div>
                      </button>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const clickX = e.clientX - rect.left;
                        setVideoProgress(Math.round((clickX / rect.width) * 100));
                      }}
                      className="w-full h-2 rounded-full bg-navy-800 cursor-pointer overflow-hidden relative"
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all"
                        style={{ width: `${videoProgress}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs font-bold text-navy-300">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                          className="p-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white"
                        >
                          {isPlayingVideo ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                        </button>
                        <span className="font-mono text-[11px] text-navy-300">01:18 / 03:45</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setShowCaptions(!showCaptions)}
                          className={`px-2 py-0.5 rounded text-[10px] font-extrabold border ${
                            showCaptions ? 'bg-amber-500/20 border-amber-500/50 text-amber-300' : 'bg-navy-900 border-navy-700 text-navy-400'
                          }`}
                        >
                          CC
                        </button>
                        <button
                          onClick={() => {
                            const speeds = ['1.0x', '1.25x', '1.5x', '2.0x'];
                            setVideoSpeed(speeds[(speeds.indexOf(videoSpeed) + 1) % speeds.length]);
                          }}
                          className="px-2 py-0.5 rounded bg-navy-900 border border-navy-700 text-[10px] text-white font-extrabold"
                        >
                          {videoSpeed}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* RAG TAB 2: EXTRACTED VISUAL DIAGRAMS */}
              {ragTab === 'diagrams' && (
                <div className="p-4 rounded-2xl bg-[#FFF9EE] border border-[#FDE8C3] space-y-4 text-xs">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-navy-900 text-xs sm:text-sm">
                      Extracted Diagrams from {currentRagDoc.name}
                    </h4>
                    <span className="text-[10px] text-amber-700 font-extrabold">Visual Breakdown</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white border border-amber-200 space-y-3 shadow-2xs">
                      <span className="font-extrabold text-navy-900 block">Concept Diagram 1 (Page 12)</span>
                      <div className="h-32 rounded-xl bg-cream-100 border border-amber-200/80 flex items-center justify-center p-3 font-mono text-[11px] text-navy-800">
                        [Input Node] ──➡️ [RAG Pipeline] ──➡️ [Extracted Visual]
                      </div>
                      <p className="text-[10px] text-navy-600 font-medium">Extracted structure and flow diagrams from document text.</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-amber-200 space-y-3 shadow-2xs">
                      <span className="font-extrabold text-navy-900 block">Concept Diagram 2 (Page 24)</span>
                      <div className="h-32 rounded-xl bg-cream-100 border border-amber-200/80 flex items-center justify-center p-3 font-mono text-[11px] text-navy-800">
                        (Module A) &lt;──[Bridge]──&gt; (Module B)
                      </div>
                      <p className="text-[10px] text-navy-600 font-medium">Relational architecture map extracted from chapter 2.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* RAG TAB 3: DOCUMENT SEARCH */}
              {ragTab === 'qa' && (
                <div className="p-4 rounded-2xl bg-white border border-[#EFEBE4] space-y-4 text-xs">
                  <h4 className="font-extrabold text-navy-900 text-xs sm:text-sm">
                    Search Vector Embeddings in {currentRagDoc.name}
                  </h4>

                  <div className="space-y-2">
                    <div className="p-3 rounded-xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1">
                      <span className="text-[10px] font-extrabold text-purple-700 block">📌 Chunk #102 • Page 12</span>
                      <p className="text-navy-900 font-medium">"Primary definition of core principles and foundational formulas..."</p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1">
                      <span className="text-[10px] font-extrabold text-purple-700 block">📌 Chunk #204 • Page 24</span>
                      <p className="text-navy-900 font-medium">"Detailed step-by-step applications and computational methods..."</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Quick Suggestion Chips */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleSendAiMessage(undefined, 'Give me a practice question')}
              className="px-3.5 py-2 rounded-xl bg-white border border-amber-200/80 hover:bg-amber-50 text-navy-800 text-xs font-bold shadow-2xs flex items-center gap-1.5 transition-all"
            >
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>Give a practice question</span>
            </button>
            <button
              onClick={() => handleSendAiMessage(undefined, 'Explain with a detailed diagram')}
              className="px-3.5 py-2 rounded-xl bg-white border border-amber-200/80 hover:bg-amber-50 text-navy-800 text-xs font-bold shadow-2xs flex items-center gap-1.5 transition-all"
            >
              <Layers className="w-3.5 h-3.5 text-amber-500" />
              <span>Explain with diagram</span>
            </button>
            <button
              onClick={() => handleSendAiMessage(undefined, 'Provide a short 3-bullet summary')}
              className="px-3.5 py-2 rounded-xl bg-white border border-amber-200/80 hover:bg-amber-50 text-navy-800 text-xs font-bold shadow-2xs flex items-center gap-1.5 transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-amber-500" />
              <span>Short summary</span>
            </button>
          </div>

          {/* Chat Messages Stream */}
          <div className="space-y-6">
            {aiChatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.type === 'user' ? 'justify-end items-start' : 'items-start'} gap-3`}
              >
                {msg.type === 'ai' && (
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-md shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                )}
                <div
                  className={`max-w-xl p-4 rounded-2xl text-xs sm:text-sm font-medium leading-relaxed shadow-xs ${
                    msg.type === 'user'
                      ? 'bg-[#FFF9EE] border border-[#FDE8C3] text-navy-900'
                      : 'bg-white border border-[#EFEBE4] text-navy-900'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span className="text-[10px] text-navy-400 block text-right mt-1">{msg.time}</span>
                </div>
                {msg.type === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-navy-900 text-white flex items-center justify-center text-xs font-bold shrink-0">
                    👩‍🎓
                  </div>
                )}
              </div>
            ))}

            {isAiThinking && (
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-md shrink-0">
                  <Sparkles className="w-5 h-5 animate-spin" />
                </div>
                <div className="p-4 rounded-2xl bg-white border border-[#EFEBE4] text-xs text-navy-600 font-bold flex items-center gap-2 shadow-xs">
                  <RefreshCw className="w-4 h-4 text-amber-500 animate-spin" />
                  <span>Mentora AI is processing your request...</span>
                </div>
              </div>
            )}
          </div>

          {/* MAIN CHAT INPUT DOCK */}
          <form
            onSubmit={(e) => handleSendAiMessage(e)}
            className="p-3 rounded-2xl bg-white border border-amber-200/80 shadow-lg space-y-2 sticky bottom-4 z-20"
          >
            {currentRagDoc && (
              <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
                <span className="flex items-center gap-1.5">
                  📄 RAG Active: {currentRagDoc.name}
                </span>
                <button type="button" onClick={() => setCurrentRagDoc(null)} className="text-amber-700 hover:text-amber-900">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveToolModal('upload')}
                title="Upload PDF or notes"
                className="p-2 rounded-xl bg-cream-100 hover:bg-cream-200 text-navy-600 transition-colors"
              >
                <Plus className="w-4 h-4 text-amber-600" />
              </button>

              <input
                type="text"
                value={aiChatInput}
                onChange={(e) => setAiChatInput(e.target.value)}
                placeholder={currentRagDoc ? `Ask about ${currentRagDoc.name}...` : "Ask Mentora AI anything about CS, Math, Physics, Science..."}
                className="flex-1 py-2 bg-transparent text-navy-900 text-xs sm:text-sm placeholder:text-navy-400 focus:outline-none font-medium"
              />

              <button
                type="button"
                onClick={() => setActiveToolModal('voicetutor')}
                title="Voice Tutor Mode"
                className="p-2 rounded-xl text-navy-500 hover:text-navy-900 hover:bg-cream-100 transition-colors"
              >
                <Mic className="w-4 h-4 text-amber-600" />
              </button>

              <button
                type="submit"
                className="p-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-md transition-all active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[10px] text-navy-400 text-center">
              Mentora AI can make mistakes. Please verify important scientific information.
            </p>
          </form>
        </div>

        {/* RIGHT SIDEBAR (Learning Twin & Interactive Tools - 4 COLS) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Card 1: Learning Twin Summary */}
          <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-navy-900">Learning Twin</h3>
              <button onClick={() => setActiveToolModal('twin')} className="text-[11px] font-bold text-purple-600 hover:underline">
                View Details
              </button>
            </div>

            <div className="flex items-center gap-5">
              <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-gray-100"
                    strokeWidth="3.8"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-amber-500"
                    strokeDasharray="72, 100"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-base font-extrabold text-navy-900">72%</span>
                  <span className="text-[8px] text-navy-500 block">Overall Mastery</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[10px] text-navy-400 block font-medium">Lessons Completed</span>
                  <span className="font-extrabold text-navy-900">45 / 62</span>
                </div>
                <div>
                  <span className="text-[10px] text-navy-400 block font-medium">Concepts Mastered</span>
                  <span className="font-extrabold text-navy-900">128</span>
                </div>
                <div>
                  <span className="text-[10px] text-navy-400 block font-medium">Time Spent</span>
                  <span className="font-extrabold text-navy-900">32h 45m</span>
                </div>
              </div>
            </div>
          </div>



          {/* Card 3: AI Tutor Tools Grid (8 Interactive Tools) */}
          <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-navy-900">AI Tutor Tools</h3>
              <span className="text-[10px] font-extrabold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">8 Tools</span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold text-navy-800">
              <div
                onClick={() => handleSendAiMessage(undefined, 'Explain a core concept in simple terms.')}
                className="p-2.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] hover:border-purple-300 transition-all cursor-pointer space-y-1.5 flex flex-col items-center justify-center hover:scale-105"
              >
                <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                  💡
                </div>
                <span>Explain</span>
              </div>

              <div
                onClick={() => { setQuizSubmitted(false); setQuizAnswers({}); setActiveToolModal('quiz'); }}
                className="p-2.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] hover:border-amber-300 transition-all cursor-pointer space-y-1.5 flex flex-col items-center justify-center hover:scale-105"
              >
                <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  📝
                </div>
                <span>Generate Quiz</span>
              </div>

              <div
                onClick={() => handleSendAiMessage(undefined, 'Summarize key takeaways into 3 bullet points.')}
                className="p-2.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] hover:border-blue-300 transition-all cursor-pointer space-y-1.5 flex flex-col items-center justify-center hover:scale-105"
              >
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  📋
                </div>
                <span>Summarize</span>
              </div>

              <div
                onClick={() => setActiveToolModal('solver')}
                className="p-2.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] hover:border-emerald-300 transition-all cursor-pointer space-y-1.5 flex flex-col items-center justify-center hover:scale-105"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  🧮
                </div>
                <span>Solve Problem</span>
              </div>

              <div
                onClick={() => setActiveToolModal('flashcards')}
                className="p-2.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] hover:border-pink-300 transition-all cursor-pointer space-y-1.5 flex flex-col items-center justify-center hover:scale-105"
              >
                <div className="w-7 h-7 rounded-lg bg-pink-100 text-pink-600 flex items-center justify-center">
                  🎴
                </div>
                <span>Flashcards</span>
              </div>

              <div
                onClick={() => setActiveToolModal('mindmap')}
                className="p-2.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] hover:border-teal-300 transition-all cursor-pointer space-y-1.5 flex flex-col items-center justify-center hover:scale-105"
              >
                <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center">
                  🗺️
                </div>
                <span>Mind Map</span>
              </div>

              <div
                onClick={() => setActiveToolModal('voicetutor')}
                className="p-2.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] hover:border-orange-300 transition-all cursor-pointer space-y-1.5 flex flex-col items-center justify-center hover:scale-105"
              >
                <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                  🎙️
                </div>
                <span>Voice Tutor</span>
              </div>

              <div
                onClick={() => setActiveToolModal('upload')}
                className="p-2.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] hover:border-amber-300 transition-all cursor-pointer space-y-1.5 flex flex-col items-center justify-center hover:scale-105"
              >
                <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  📤
                </div>
                <span>Upload</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: QUIZ MODAL */}
      <AnimatePresence>
        {activeToolModal === 'quiz' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 border border-[#EFEBE4] max-w-xl w-full shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-3">
                <h3 className="font-extrabold text-navy-900 text-base flex items-center gap-2">
                  📝 Practice Quiz Generator
                </h3>
                <button onClick={() => setActiveToolModal(null)} className="p-1 text-navy-400 hover:text-navy-900">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-5 text-xs">
                {quizQuestions.map((q, qIndex) => (
                  <div key={q.id} className="p-4 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-3">
                    <p className="font-extrabold text-navy-900 text-xs sm:text-sm">
                      {qIndex + 1}. {q.question}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt, optIndex) => {
                        const isSelected = quizAnswers[q.id] === optIndex;
                        const isCorrect = optIndex === q.correct;
                        let optionStyle = 'bg-white border-amber-200 text-navy-900 hover:bg-cream-100';
                        if (quizSubmitted) {
                          if (isCorrect) optionStyle = 'bg-emerald-100 border-emerald-300 text-emerald-900 font-extrabold';
                          else if (isSelected && !isCorrect) optionStyle = 'bg-rose-100 border-rose-300 text-rose-900 font-bold';
                        } else if (isSelected) {
                          optionStyle = 'bg-purple-100 border-purple-400 text-purple-900 font-extrabold';
                        }

                        return (
                          <button
                            key={optIndex}
                            disabled={quizSubmitted}
                            onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: optIndex }))}
                            className={`w-full p-2.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${optionStyle}`}
                          >
                            <span>{opt}</span>
                            {quizSubmitted && isCorrect && <Check className="w-4 h-4 text-emerald-600" />}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <p className="text-[11px] text-navy-600 bg-amber-50 p-2.5 rounded-xl border border-amber-200 font-medium">
                        💡 <span className="font-extrabold">Explanation:</span> {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#F0F0EE] pt-4">
                <span className="text-xs font-bold text-navy-500">
                  {Object.keys(quizAnswers).length} of {quizQuestions.length} Answered
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveToolModal(null)}
                    className="px-4 py-2 rounded-xl bg-white border border-amber-200 text-navy-700 font-bold text-xs hover:bg-cream-100"
                  >
                    Close
                  </button>
                  {!quizSubmitted ? (
                    <button
                      onClick={() => setQuizSubmitted(true)}
                      disabled={Object.keys(quizAnswers).length < quizQuestions.length}
                      className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-extrabold text-xs shadow-sm"
                    >
                      Submit Answers
                    </button>
                  ) : (
                    <button
                      onClick={() => { setQuizSubmitted(false); setQuizAnswers({}); }}
                      className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs shadow-sm"
                    >
                      Try Again
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 2: FLASHCARDS MODAL */}
      <AnimatePresence>
        {activeToolModal === 'flashcards' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 border border-[#EFEBE4] max-w-md w-full shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-3">
                <h3 className="font-extrabold text-navy-900 text-base flex items-center gap-2">
                  🎴 Study Flashcards
                </h3>
                <button onClick={() => setActiveToolModal(null)} className="p-1 text-navy-400 hover:text-navy-900">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-center space-y-4">
                <span className="text-[10px] font-extrabold text-purple-600 uppercase tracking-wider bg-purple-50 px-3 py-1 rounded-full">
                  {flashcardsData[flashcardIndex].category}
                </span>

                <div
                  onClick={() => setIsCardFlipped(!isCardFlipped)}
                  className="w-full h-52 rounded-2xl bg-gradient-to-br from-amber-50 via-cream to-amber-100/60 border-2 border-amber-200 p-6 flex flex-col items-center justify-center cursor-pointer shadow-md transition-all hover:scale-[1.02] text-center"
                >
                  <p className="text-xs font-bold text-navy-400 mb-2">
                    {isCardFlipped ? 'ANSWER (Click to see Question)' : 'QUESTION (Click to see Answer)'}
                  </p>
                  <p className="font-extrabold text-navy-900 text-xs sm:text-sm leading-relaxed">
                    {isCardFlipped ? flashcardsData[flashcardIndex].a : flashcardsData[flashcardIndex].q}
                  </p>
                  <span className="text-[10px] text-amber-700 font-extrabold mt-3 block">
                    🔄 Click anywhere to flip
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => {
                      setIsCardFlipped(false);
                      setFlashcardIndex(prev => Math.max(0, prev - 1));
                    }}
                    disabled={flashcardIndex === 0}
                    className="px-4 py-2 rounded-xl bg-cream-100 hover:bg-cream-200 disabled:opacity-40 text-navy-800 font-bold text-xs"
                  >
                    ← Previous
                  </button>
                  <span className="text-xs font-extrabold text-navy-900">
                    {flashcardIndex + 1} of {flashcardsData.length}
                  </span>
                  <button
                    onClick={() => {
                      setIsCardFlipped(false);
                      setFlashcardIndex(prev => Math.min(flashcardsData.length - 1, prev + 1));
                    }}
                    disabled={flashcardIndex === flashcardsData.length - 1}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white font-extrabold text-xs shadow-xs"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 3: MIND MAP MODAL */}
      <AnimatePresence>
        {activeToolModal === 'mindmap' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 border border-[#EFEBE4] max-w-2xl w-full shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-3">
                <h3 className="font-extrabold text-navy-900 text-base flex items-center gap-2">
                  🗺️ Interactive Study Mind Map
                </h3>
                <button onClick={() => setActiveToolModal(null)} className="p-1 text-navy-400 hover:text-navy-900">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-[#FFF9EE] border border-[#FDE8C3] space-y-6">
                <div className="text-center">
                  <span className="px-4 py-2 rounded-2xl bg-amber-500 text-white font-extrabold text-sm shadow-md inline-block">
                    🎓 Academic Concepts & Topics
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-3.5 rounded-2xl bg-white border border-amber-200 space-y-2 shadow-2xs">
                    <span className="font-extrabold text-amber-800 block text-center">Computer Science</span>
                    <ul className="space-y-1 text-[11px] text-navy-700 font-medium">
                      <li>• Data Structures & Alg</li>
                      <li>• Time & Space Complexity</li>
                      <li>• Web & System Design</li>
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white border border-amber-200 space-y-2 shadow-2xs">
                    <span className="font-extrabold text-amber-800 block text-center">Mathematics</span>
                    <ul className="space-y-1 text-[11px] text-navy-700 font-medium">
                      <li>• Calculus & Derivatives</li>
                      <li>• Linear Algebra Vectors</li>
                      <li>• Discrete Probability</li>
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white border border-amber-200 space-y-2 shadow-2xs">
                    <span className="font-extrabold text-amber-800 block text-center">Natural Sciences</span>
                    <ul className="space-y-1 text-[11px] text-navy-700 font-medium">
                      <li>• Classical Physics Laws</li>
                      <li>• Chemical Kinetics</li>
                      <li>• Molecular Biology</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setActiveToolModal(null)}
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs shadow-sm"
                >
                  Close Mind Map
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 4: PROBLEM SOLVER MODAL */}
      <AnimatePresence>
        {activeToolModal === 'solver' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 border border-[#EFEBE4] max-w-lg w-full shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-3">
                <h3 className="font-extrabold text-navy-900 text-base flex items-center gap-2">
                  🧮 AI Step-by-Step Problem Solver
                </h3>
                <button onClick={() => setActiveToolModal(null)} className="p-1 text-navy-400 hover:text-navy-900">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSolveProblem} className="space-y-4 text-xs">
                <div>
                  <label className="font-extrabold text-navy-700 block mb-1">Enter Problem, Equation, or Code Snippet</label>
                  <textarea
                    value={problemQuery}
                    onChange={(e) => setProblemQuery(e.target.value)}
                    placeholder="e.g. Integrate x^2 dx, or solve F = 20 N, m = 5 kg, or write a binary search in JS"
                    className="w-full p-3 rounded-xl bg-cream-100 border border-amber-200 text-navy-900 font-bold text-xs focus:outline-none focus:ring-2 focus:ring-purple-400 min-h-[90px]"
                    required
                  />
                </div>

                {isSolving && (
                  <div className="p-3 rounded-xl bg-purple-50 text-purple-800 font-bold flex items-center gap-2 text-xs">
                    <RefreshCw className="w-4 h-4 animate-spin text-purple-600" />
                    <span>Calculating derivation & solution...</span>
                  </div>
                )}

                {problemResult && !isSolving && (
                  <div className="p-4 rounded-xl bg-[#FFF9EE] border border-[#FDE8C3] text-xs font-semibold text-navy-900 whitespace-pre-line">
                    {problemResult}
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveToolModal(null)}
                    className="px-4 py-2 rounded-xl bg-white border border-amber-200 text-navy-700 font-bold text-xs hover:bg-cream-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs shadow-sm"
                  >
                    Solve Problem
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 5: UPLOAD NOTES / DOCUMENT MODAL */}
      <AnimatePresence>
        {activeToolModal === 'upload' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 border border-[#EFEBE4] max-w-md w-full shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-3">
                <h3 className="font-extrabold text-navy-900 text-base flex items-center gap-2">
                  📤 Upload PDF to RAG Knowledge Base
                </h3>
                <button onClick={() => setActiveToolModal(null)} className="p-1 text-navy-400 hover:text-navy-900">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-center space-y-4">
                <label className="border-2 border-dashed border-amber-300 rounded-2xl p-6 bg-cream-100/50 hover:bg-amber-50 cursor-pointer transition-all space-y-2 block">
                  <Upload className="w-10 h-10 text-amber-500 mx-auto" />
                  <p className="font-extrabold text-navy-900 text-xs">Click to browse your device for a PDF or document</p>
                  <p className="text-[10px] text-navy-400 font-semibold">Supports PDF, DOCX, TXT up to 25MB</p>
                  <input
                    type="file"
                    accept=".pdf,.docx,.txt"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        handleFileUpload(file.name, 'Study Notes');
                      }
                    }}
                  />
                </label>

                {isUploading && (
                  <div className="p-3 rounded-xl bg-purple-50 text-purple-800 font-bold flex items-center justify-center gap-2 text-xs">
                    <RefreshCw className="w-4 h-4 animate-spin text-purple-600" />
                    <span>Chunking PDF & building RAG vector index...</span>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 6: VOICE TUTOR MODAL */}
      <AnimatePresence>
        {activeToolModal === 'voicetutor' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 border border-[#EFEBE4] max-w-md w-full shadow-2xl space-y-5 text-center"
            >
              <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-3">
                <h3 className="font-extrabold text-navy-900 text-base flex items-center gap-2">
                  🎙️ AI Voice Assistant
                </h3>
                <button onClick={() => setActiveToolModal(null)} className="p-1 text-navy-400 hover:text-navy-900">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 p-1 mx-auto flex items-center justify-center shadow-lg">
                <div className="w-full h-full rounded-full bg-amber-50 text-amber-700 flex items-center justify-center">
                  <Mic className={`w-10 h-10 ${isListeningVoice ? 'animate-bounce text-amber-600' : 'text-amber-500'}`} />
                </div>
              </div>

              <div>
                <h4 className="font-extrabold text-navy-900 text-sm">
                  {isListeningVoice ? 'Listening to Ananya...' : 'Voice Assistant Ready'}
                </h4>
                <p className="text-xs text-navy-500 font-medium mt-1">
                  {isListeningVoice ? 'Speak your study question out loud.' : 'Tap start to begin speaking with your AI Tutor.'}
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => setIsListeningVoice(!isListeningVoice)}
                  className={`px-6 py-2.5 rounded-xl font-extrabold text-xs shadow-sm transition-all ${
                    isListeningVoice ? 'bg-rose-500 hover:bg-rose-600 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'
                  }`}
                >
                  {isListeningVoice ? 'Stop Listening' : 'Start Listening 🎙️'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 7: LEARNING TWIN MODAL */}
      <AnimatePresence>
        {activeToolModal === 'twin' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 border border-[#EFEBE4] max-w-lg w-full shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-3">
                <h3 className="font-extrabold text-navy-900 text-base flex items-center gap-2">
                  🧠 Ananya's Learning Twin Profile
                </h3>
                <button onClick={() => setActiveToolModal(null)} className="p-1 text-navy-400 hover:text-navy-900">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-2xl bg-[#FFF9EE] border border-[#FDE8C3] flex items-center justify-between">
                  <div>
                    <h4 className="font-extrabold text-navy-900 text-sm">Overall Academic Mastery</h4>
                    <span className="text-xs text-amber-800 font-bold">Top 8% among Level 7 learners</span>
                  </div>
                  <span className="text-2xl font-extrabold text-amber-600">72%</span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-extrabold text-navy-900 text-xs">Subject Proficiency Breakdown</h4>
                  {[
                    { name: 'Data Structures & Algorithms', pct: '85%', bar: 'w-[85%]', color: 'bg-purple-500' },
                    { name: 'Physics & Mechanics', pct: '78%', bar: 'w-[78%]', color: 'bg-emerald-500' },
                    { name: 'Mathematics & Calculus', pct: '62%', bar: 'w-[62%]', color: 'bg-amber-500' },
                  ].map((sub) => (
                    <div key={sub.name} className="p-3 rounded-xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1.5">
                      <div className="flex justify-between font-extrabold text-navy-900 text-[11px]">
                        <span>{sub.name}</span>
                        <span>{sub.pct}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                        <div className={`h-full rounded-full ${sub.color} ${sub.bar}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setActiveToolModal(null)}
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs shadow-sm"
                >
                  Close Twin Profile
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
