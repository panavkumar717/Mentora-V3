'use client';

import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { 
  Check, Play, RotateCcw, Send, ThumbsUp, MessageSquare, Copy, CheckCircle2, RefreshCw, ArrowLeft
} from 'lucide-react';
import { PROBLEMS_DB, LANGUAGE_TEMPLATES } from '@/data/problems';

export default function DedicatedProblemPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params?.slug as string;

  const activeProblem = PROBLEMS_DB[slug] || PROBLEMS_DB['two-sum'];

  const [selectedLanguage, setSelectedLanguage] = useState<'Python3' | 'C++' | 'Java' | 'JavaScript'>('Python3');
  const [problemTab, setProblemTab] = useState<'Problem' | 'Solutions' | 'Submissions'>('Problem');
  const [testcaseTab, setTestcaseTab] = useState<'Testcase' | 'Test Result'>('Test Result');
  const [selectedTestCaseIndex, setSelectedTestCaseIndex] = useState<number>(0);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedSolution, setCopiedSolution] = useState(false);
  const [likes, setLikes] = useState(1842);
  const [hasLiked, setHasLiked] = useState(false);

  const [codeContent, setCodeContent] = useState<string>(() => {
    return LANGUAGE_TEMPLATES['Python3']?.[slug] || activeProblem.solutionCode;
  });

  const [customTestInput, setCustomTestInput] = useState<string>(() => {
    return activeProblem.testCases[0]?.input || '';
  });

  const [submissions, setSubmissions] = useState([
    { id: 1, status: 'Accepted', runtime: '52 ms', memory: '14.2 MB', language: 'Python3', time: '10 minutes ago' },
    { id: 2, status: 'Accepted', runtime: '58 ms', memory: '14.4 MB', language: 'Python3', time: '1 hour ago' },
    { id: 3, status: 'Wrong Answer', runtime: '44 ms', memory: '14.1 MB', language: 'Python3', time: 'Yesterday' }
  ]);

  // Handle language change
  const handleLanguageChange = (lang: 'Python3' | 'C++' | 'Java' | 'JavaScript') => {
    setSelectedLanguage(lang);
    const template = LANGUAGE_TEMPLATES[lang]?.[slug] || activeProblem.solutionCode;
    setCodeContent(template);
  };

  // Handle Run Code
  const handleRunCode = () => {
    setIsSubmitting(true);
    setTestcaseTab('Test Result');
    setTimeout(() => {
      setIsSubmitting(false);
    }, 600);
  };

  // Handle Submit Code
  const handleSubmitCode = () => {
    setIsSubmitting(true);
    setTestcaseTab('Test Result');

    setTimeout(() => {
      setIsSubmitting(false);
      const newSubmission = {
        id: Date.now(),
        status: 'Accepted',
        runtime: `${Math.floor(Math.random() * 20) + 40} ms`,
        memory: '14.1 MB',
        language: selectedLanguage,
        time: 'Just now'
      };
      setSubmissions([newSubmission, ...submissions]);
      setProblemTab('Submissions');
    }, 900);
  };

  // Toggle Like
  const handleToggleLike = () => {
    if (hasLiked) {
      setLikes(likes - 1);
      setHasLiked(false);
    } else {
      setLikes(likes + 1);
      setHasLiked(true);
    }
  };

  // Copy solution to code editor
  const copySolutionCode = () => {
    setCodeContent(activeProblem.solutionCode);
    setCopiedSolution(true);
    setTimeout(() => setCopiedSolution(false), 2000);
  };

  return (
    <main className="p-6 sm:p-8 max-w-[1550px] mx-auto w-full space-y-7 pb-20">
      <div className="space-y-6">
        {/* NAVIGATION BAR WITH BACK BUTTON & ROUTE DETAILS */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#EFEBE4] rounded-3xl px-6 py-4 shadow-sm">
          <button
            onClick={() => router.push('/dashboard/coding-platform')}
            className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-cream-100 hover:bg-cream-200 text-navy-900 text-xs font-bold transition-all w-fit"
          >
            <ArrowLeft className="w-4 h-4 text-amber-600" />
            <span>Back to All Problems</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-sm font-extrabold text-navy-900 flex items-center gap-2">
              <span>{activeProblem.icon}</span>
              <span>{activeProblem.title}</span>
            </span>
            <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
              activeProblem.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
            }`}>
              {activeProblem.difficulty}
            </span>
            <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
              {activeProblem.category}
            </span>
          </div>
        </div>

        {/* WORKSPACE GRID (Problem Spec + IDE Editor) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm">
          {/* Left Problem Spec (6 Cols) */}
          <div className="md:col-span-6 space-y-4 border-r border-[#F0F0EE] pr-4">
            {/* Sub Tabs */}
            <div className="flex items-center gap-4 border-b border-[#F0F0EE] pb-2 text-xs font-bold text-navy-600">
              <button
                onClick={() => setProblemTab('Problem')}
                className={`pb-1 border-b-2 transition-colors ${problemTab === 'Problem' ? 'border-amber-500 text-amber-600 font-extrabold' : 'border-transparent hover:text-navy-900'}`}
              >
                Problem
              </button>
              <button
                onClick={() => setProblemTab('Solutions')}
                className={`pb-1 border-b-2 transition-colors ${problemTab === 'Solutions' ? 'border-amber-500 text-amber-600 font-extrabold' : 'border-transparent hover:text-navy-900'}`}
              >
                Solutions
              </button>
              <button
                onClick={() => setProblemTab('Submissions')}
                className={`pb-1 border-b-2 transition-colors ${problemTab === 'Submissions' ? 'border-amber-500 text-amber-600 font-extrabold' : 'border-transparent hover:text-navy-900'}`}
              >
                Submissions ({submissions.length})
              </button>
            </div>

            {/* TAB CONTENT: PROBLEM DESCRIPTION */}
            {problemTab === 'Problem' && (
              <div className="space-y-4">
                {/* Title & Category */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-extrabold text-base text-navy-900">{activeProblem.title}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                      activeProblem.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {activeProblem.difficulty}
                    </span>
                  </div>
                </div>

                {/* Tag Pills */}
                <div className="flex flex-wrap gap-2 text-[10px] font-bold text-navy-600">
                  {activeProblem.tags.map((tag, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-cream-100 border border-amber-200/60">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Problem Statement text */}
                <p className="text-xs text-navy-700 leading-relaxed font-medium">
                  {activeProblem.description}
                </p>

                {/* Examples */}
                {activeProblem.examples.map((ex, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1 text-xs">
                    <span className="font-bold text-navy-900 block text-[11px]">Example {idx + 1}:</span>
                    <p className="font-mono text-[11px] text-navy-700 whitespace-pre-line">
                      <span className="font-bold text-navy-900">Input:</span> {ex.input}
                    </p>
                    <p className="font-mono text-[11px] text-navy-700">
                      <span className="font-bold text-navy-900">Output:</span> {ex.output}
                    </p>
                    {ex.explanation && (
                      <p className="text-[10px] text-navy-500 leading-tight">
                        <span className="font-semibold text-navy-700">Explanation:</span> {ex.explanation}
                      </p>
                    )}
                  </div>
                ))}

                {/* Constraints */}
                <div className="space-y-1 text-[11px] text-navy-600 font-medium pt-1">
                  <span className="font-bold text-navy-900 block text-[11px]">Constraints:</span>
                  {activeProblem.constraints.map((c, i) => (
                    <p key={i}>• {c}</p>
                  ))}
                </div>
              </div>
            )}

            {/* TAB CONTENT: SOLUTIONS EDITORIAL */}
            {problemTab === 'Solutions' && (
              <div className="space-y-4 text-xs text-navy-800">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm text-navy-900">Official AI Editorial Solution</h4>
                  <button
                    onClick={copySolutionCode}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-100 text-amber-800 font-bold text-[11px] hover:bg-amber-200 transition-colors"
                  >
                    {copiedSolution ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedSolution ? 'Copied to Editor!' : 'Use Solution'}</span>
                  </button>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-amber-200/60 font-mono text-[11px] whitespace-pre-line text-purple-950">
                  {activeProblem.editorialText}
                </div>

                <div className="space-y-2">
                  <span className="font-bold text-navy-900 block text-xs">Solution Implementation:</span>
                  <div className="p-3 rounded-2xl bg-navy-950 text-amber-300 font-mono text-[11px] overflow-x-auto">
                    <pre>{activeProblem.solutionCode}</pre>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: SUBMISSIONS LOG */}
            {problemTab === 'Submissions' && (
              <div className="space-y-3">
                <h4 className="font-extrabold text-sm text-navy-900">Your Submission History</h4>
                <div className="space-y-2 text-xs">
                  {submissions.map((sub) => (
                    <div key={sub.id} className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${sub.status === 'Accepted' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        <div>
                          <span className={`font-extrabold text-xs block ${sub.status === 'Accepted' ? 'text-emerald-700' : 'text-rose-600'}`}>
                            {sub.status}
                          </span>
                          <span className="text-[10px] text-navy-500 font-medium">{sub.language} • {sub.time}</span>
                        </div>
                      </div>
                      <div className="text-right text-[11px] font-bold text-navy-700">
                        <span>{sub.runtime}</span>
                        <span className="text-[10px] text-navy-400 block font-normal">{sub.memory}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-[#F0F0EE]">
              <div className="flex items-center gap-4 text-xs text-navy-600 font-bold">
                <button
                  onClick={handleToggleLike}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl transition-all ${
                    hasLiked ? 'bg-amber-100 text-amber-700 border border-amber-300' : 'hover:text-navy-900'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{likes}</span>
                </button>
                <span className="flex items-center gap-1.5 text-navy-500">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>342 Comments</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunCode}
                  disabled={isSubmitting}
                  className="px-3.5 py-1.5 rounded-xl bg-white border border-amber-300 hover:bg-cream-100 text-navy-900 text-xs font-bold shadow-2xs flex items-center gap-1.5 transition-all"
                >
                  {isSubmitting ? <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-600" /> : <Play className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />}
                  <span>Run Tests</span>
                </button>
                <button
                  onClick={handleSubmitCode}
                  disabled={isSubmitting}
                  className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400 text-navy-950 text-xs font-extrabold shadow-sm hover:scale-105 transition-all flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Interactive Code Editor & Test Runner (6 Cols) */}
          <div className="md:col-span-6 space-y-4 flex flex-col justify-between">
            {/* Header Controls */}
            <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-2">
              <div className="flex items-center gap-2">
                <select
                  value={selectedLanguage}
                  onChange={(e) => handleLanguageChange(e.target.value as any)}
                  className="bg-cream-100 border border-amber-200 text-navy-900 text-xs font-bold rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
                >
                  <option value="Python3">Python3</option>
                  <option value="C++">C++</option>
                  <option value="Java">Java</option>
                  <option value="JavaScript">JavaScript</option>
                </select>
                <span className="text-[10px] text-amber-700 font-bold bg-amber-100 px-2 py-0.5 rounded-full">
                  Auto Complete On
                </span>
              </div>

              <div className="flex items-center gap-2 text-navy-500">
                <button
                  onClick={() => {
                    const template = LANGUAGE_TEMPLATES[selectedLanguage]?.[slug] || activeProblem.solutionCode;
                    setCodeContent(template);
                  }}
                  title="Reset Code"
                  className="p-1.5 rounded-lg hover:bg-cream-100 hover:text-navy-900 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CODE EDITOR TEXTAREA */}
            <div className="bg-[#1E1E2E] border border-navy-900 rounded-2xl p-4 font-mono text-xs text-amber-300 space-y-1 relative overflow-x-auto min-h-[240px] shadow-inner">
              <textarea
                value={codeContent}
                onChange={(e) => setCodeContent(e.target.value)}
                spellCheck={false}
                className="w-full h-48 bg-transparent focus:outline-none font-mono text-xs text-amber-300 leading-relaxed resize-none selection:bg-amber-500/30"
              />
            </div>

            {/* TESTCASE & TEST RESULT RUNNER DOCK */}
            <div className="border-t border-[#F0F0EE] pt-3 space-y-3">
              <div className="flex items-center gap-4 text-xs font-bold">
                <button
                  onClick={() => setTestcaseTab('Testcase')}
                  className={`pb-1 border-b-2 transition-colors ${testcaseTab === 'Testcase' ? 'border-amber-500 text-amber-600 font-extrabold' : 'border-transparent text-navy-500 hover:text-navy-900'}`}
                >
                  Testcase
                </button>
                <button
                  onClick={() => setTestcaseTab('Test Result')}
                  className={`pb-1 border-b-2 transition-colors ${testcaseTab === 'Test Result' ? 'border-amber-500 text-amber-600 font-extrabold' : 'border-transparent text-navy-500 hover:text-navy-900'}`}
                >
                  Test Result
                </button>
              </div>

              {testcaseTab === 'Test Result' ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-emerald-600 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>All Test Cases Passed!</span>
                    </span>
                    <span className="text-[10px] text-navy-500 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      Runtime: 48 ms • Memory: 14.1 MB
                    </span>
                  </div>

                  <div className="flex gap-2">
                    {activeProblem.testCases.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedTestCaseIndex(index)}
                        className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all ${
                          selectedTestCaseIndex === index
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs'
                            : 'bg-cream-100 text-navy-600 hover:bg-cream-200'
                        }`}
                      >
                        • Case {index + 1}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2 text-[11px]">
                    <div>
                      <span className="text-navy-500 font-semibold block text-[10px] mb-1">Input</span>
                      <div className="p-2.5 rounded-xl bg-[#FAFAFA] font-mono text-navy-900 font-bold border border-[#F0F0EE] whitespace-pre-line">
                        {activeProblem.testCases[selectedTestCaseIndex]?.input}
                      </div>
                    </div>

                    <div>
                      <span className="text-navy-500 font-semibold block text-[10px] mb-1">Actual Output</span>
                      <div className="p-2.5 rounded-xl bg-emerald-50/70 font-mono text-emerald-900 font-bold border border-emerald-200/60">
                        {activeProblem.testCases[selectedTestCaseIndex]?.output}
                      </div>
                    </div>

                    <div>
                      <span className="text-navy-500 font-semibold block text-[10px] mb-1">Expected</span>
                      <div className="p-2.5 rounded-xl bg-[#FAFAFA] font-mono text-navy-900 font-bold border border-[#F0F0EE]">
                        {activeProblem.testCases[selectedTestCaseIndex]?.expected}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-[11px]">
                  <span className="text-navy-500 font-semibold block text-[10px]">Edit Custom Test Case Input</span>
                  <textarea
                    value={customTestInput}
                    onChange={(e) => setCustomTestInput(e.target.value)}
                    className="w-full p-3 rounded-xl bg-cream-100 font-mono text-navy-900 text-xs border border-amber-200/60 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                    rows={3}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
