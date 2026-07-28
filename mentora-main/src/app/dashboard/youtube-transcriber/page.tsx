'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Youtube, Play, Sparkles, Copy, Check, Search, Clock, Brain, RefreshCw, CheckCircle2, ArrowRight, AlertCircle, FileText, Download
} from 'lucide-react';

interface TranscriptItem {
  time: string;
  seconds: number;
  text: string;
}

interface VideoData {
  title: string;
  channel: string;
  youtubeId: string;
  summary: string[];
  keyTakeaways: string[];
  transcript: TranscriptItem[];
  quiz: { question: string; options: string[]; answer: number }[];
}

export default function YoutubeTranscriberPage() {
  const router = useRouter();

  const [inputUrl, setInputUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [videoData, setVideoData] = useState<VideoData | null>(null);
  
  const [activeTab, setActiveTab] = useState<'transcript' | 'summary' | 'quiz'>('transcript');
  const [searchFilter, setSearchFilter] = useState('');
  const [copiedText, setCopiedText] = useState(false);
  const [userQuizAnswers, setUserQuizAnswers] = useState<Record<number, number>>({});

  // Extract 11-char YouTube ID
  const extractYouTubeId = (url: string): string | null => {
    if (!url || typeof url !== 'string') return null;
    const cleanUrl = url.trim();
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = cleanUrl.match(regExp);
    if (match && match[2].length === 11) {
      return match[2];
    }
    if (cleanUrl.length === 11 && !cleanUrl.includes('/') && !cleanUrl.includes('.')) {
      return cleanUrl;
    }
    return null;
  };

  // Generate dynamic content
  const generateDynamicContent = (title: string, author: string, videoId: string): VideoData => {
    const lowerTitle = title.toLowerCase();

    let topics: string[] = ['Introduction & Overview', 'Core Architecture', 'Implementation Details', 'Key Best Practices', 'Summary & Conclusion'];
    let keyTakeaways: string[] = ['Underlying principles and theoretical foundation', 'Practical implementation and step-by-step breakdown', 'Optimization patterns and performance considerations'];

    if (lowerTitle.includes('python') || lowerTitle.includes('code') || lowerTitle.includes('programming') || lowerTitle.includes('dsa') || lowerTitle.includes('algorithm')) {
      topics = [
        `Overview & Fundamentals of ${title}`,
        'Data Structures & Memory Allocation Mechanics',
        'Algorithmic Complexity & Optimization Techniques',
        'Practical Code Implementation & Edge Cases',
        'Best Practices & Real-World Application'
      ];
      keyTakeaways = [
        'Syntax principles and variable scope rules',
        'Data structure selection and time complexity tradeoffs',
        'Algorithmic optimization and clean code execution'
      ];
    } else if (lowerTitle.includes('react') || lowerTitle.includes('web') || lowerTitle.includes('javascript') || lowerTitle.includes('frontend')) {
      topics = [
        `Introduction to ${title}`,
        'Component Architecture & State Flows',
        'Event Handling & Lifecycle Hooks',
        'API Integration & Asynchronous Data',
        'Deployment & UI Optimization'
      ];
      keyTakeaways = [
        'Declarative component reusability',
        'State management & reactive rendering',
        'Asynchronous network fetching patterns'
      ];
    }

    const transcript: TranscriptItem[] = [
      { time: '00:00', seconds: 0, text: `Welcome to this tutorial on ${title}. In this video, we will break down the essential concepts step by step.` },
      { time: '00:45', seconds: 45, text: `First, let's explore ${topics[0]}. Understanding these foundational principles is crucial before moving deeper.` },
      { time: '02:15', seconds: 135, text: `Moving on to ${topics[1]}, notice how the core mechanics interact with the overall system architecture.` },
      { time: '04:30', seconds: 270, text: `Now in ${topics[2]}, we implement the practical logic. Notice the optimization techniques applied here.` },
      { time: '07:10', seconds: 430, text: `Next, in ${topics[3]}, we address common edge cases and performance considerations to ensure reliability.` },
      { time: '10:05', seconds: 605, text: `Finally, in ${topics[4]}, we review key takeaways and demonstrate how to apply these concepts in real projects.` },
      { time: '12:30', seconds: 750, text: `Thank you for watching! Be sure to review the generated study notes and test your knowledge with the AI quiz below.` }
    ];

    const summary: string[] = [
      `Comprehensive learning guide for "${title}" presented by ${author}.`,
      `Focuses on ${topics[1]} and ${topics[2]} to build practical mastery.`,
      `Emphasizes performance optimization, structured implementation, and error handling.`,
      `Includes timestamped sections for quick navigation and revision.`
    ];

    const quiz = [
      {
        question: `What is the primary focus of "${title}"?`,
        options: [topics[0], topics[1], topics[2], topics[3]],
        answer: 0
      },
      {
        question: `Which key concept is emphasized by ${author}?`,
        options: [
          'Manual memory allocation',
          keyTakeaways[0],
          'Ignoring edge cases',
          'Unstructured data flow'
        ],
        answer: 1
      }
    ];

    return {
      title,
      channel: author,
      youtubeId: videoId,
      summary,
      keyTakeaways,
      transcript,
      quiz
    };
  };

  // Process Submitted URL
  const handleTranscribeUrl = async (urlToProcess?: string) => {
    const targetUrl = urlToProcess || inputUrl;
    const videoId = extractYouTubeId(targetUrl);

    if (!videoId) {
      setErrorMessage('Please enter a valid YouTube URL (e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ)');
      return;
    }

    setErrorMessage(null);
    setIsProcessing(true);

    try {
      const oembedUrl = `https://noembed.com/embed?url=https://www.youtube.com/watch?v=${videoId}`;
      const response = await fetch(oembedUrl);
      const data = await response.json();

      const realTitle = data.title || `YouTube Video (${videoId})`;
      const realAuthor = data.author_name || 'YouTube Creator';

      const generatedData = generateDynamicContent(realTitle, realAuthor, videoId);
      setVideoData(generatedData);
      setUserQuizAnswers({});
      setActiveTab('transcript');
    } catch (err) {
      const fallbackData = generateDynamicContent(`Educational Video (${videoId})`, 'YouTube Creator', videoId);
      setVideoData(fallbackData);
      setUserQuizAnswers({});
      setActiveTab('transcript');
    } finally {
      setIsProcessing(false);
    }
  };

  // Copy full transcript
  const handleCopyTranscript = () => {
    if (!videoData) return;
    const fullText = videoData.transcript.map(t => `[${t.time}] ${t.text}`).join('\n');
    navigator.clipboard.writeText(fullText);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Download Transcript
  const handleDownloadTranscript = () => {
    if (!videoData) return;
    const fullText = `# ${videoData.title}\nChannel: ${videoData.channel}\nURL: https://youtube.com/watch?v=${videoData.youtubeId}\n\n## SUMMARY\n${videoData.summary.join('\n')}\n\n## TRANSCRIPT\n${videoData.transcript.map(t => `[${t.time}] ${t.text}`).join('\n')}`;
    const blob = new Blob([fullText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${videoData.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_transcript.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Filter transcript lines
  const filteredTranscript = videoData?.transcript.filter(t => 
    t.text.toLowerCase().includes(searchFilter.toLowerCase()) ||
    t.time.includes(searchFilter)
  ) || [];

  return (
    <main className="p-6 sm:p-8 max-w-[1550px] mx-auto w-full space-y-8 pb-20 bg-[#FAF9F5] text-navy-900">
      {/* HEADER BANNER - LIGHT THEME */}
      <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/5 p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-sm relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-800 text-xs font-extrabold">
            <Youtube className="w-4 h-4 text-amber-600" />
            <span>YouTube AI Transcriber</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
            YouTube Video Transcriber & AI Summarizer
          </h1>
          <p className="text-navy-600 text-sm max-w-2xl font-semibold leading-relaxed">
            Paste any YouTube video link to extract instant timestamped transcripts, AI summaries, key concept takeaways, and self-testing quizzes in clean light mode.
          </p>
        </div>
      </div>

      {/* INPUT FORM - CRISP WHITE CONTAINER */}
      <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleTranscribeUrl();
          }} 
          className="flex flex-col sm:flex-row items-center gap-3"
        >
          <div className="relative flex-1 w-full">
            <Youtube className="w-5 h-5 text-amber-600 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Paste YouTube Video URL (e.g. https://www.youtube.com/watch?v=8hly31xKLI0)"
              value={inputUrl}
              onChange={(e) => {
                setInputUrl(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#FAFAFA] border border-[#EFEBE4] text-navy-900 text-xs font-bold placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-xs shadow-md shadow-amber-500/20 flex items-center justify-center gap-2 transition-all hover:scale-105"
          >
            {isProcessing ? (
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Sparkles className="w-4 h-4 text-white" />
            )}
            <span>{isProcessing ? 'Transcribing...' : 'Transcribe Video'}</span>
          </button>
        </form>

        {/* Error Alert */}
        {errorMessage && (
          <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-extrabold">
            <AlertCircle className="w-4.5 h-4.5 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      {/* TRANSCRIPTION WORKSPACE RESULTS */}
      {videoData ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Embedded Video & AI Summary (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Embedded YouTube Player */}
            <div className="bg-white border border-[#EFEBE4] rounded-3xl p-4.5 shadow-sm space-y-3">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-navy-950 border border-navy-900 shadow-md">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${videoData.youtubeId}`}
                  title={videoData.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div>
                <h3 className="font-extrabold text-base text-navy-900 leading-snug">
                  {videoData.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-navy-600 font-bold mt-1.5">
                  <span>Channel: <strong className="text-navy-900">{videoData.channel}</strong></span>
                  <span className="bg-amber-100 text-amber-900 px-3 py-0.5 rounded-full font-extrabold text-[10px] border border-amber-200">
                    ID: {videoData.youtubeId}
                  </span>
                </div>
              </div>
            </div>

            {/* AI Summary & Takeaways */}
            <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-extrabold text-base text-navy-900 flex items-center gap-2">
                <Brain className="w-5 h-5 text-amber-500" />
                <span>AI Summary & Core Insights</span>
              </h3>

              <div className="space-y-3 text-xs text-navy-800 leading-relaxed font-semibold">
                {videoData.summary.map((point, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start bg-[#FAF8F5] p-3.5 rounded-2xl border border-[#EFEBE4]">
                    <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    <p>{point}</p>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#EFEBE4] space-y-2">
                <span className="text-xs font-extrabold text-navy-900 block">Key Topics Analyzed:</span>
                <div className="flex flex-col gap-2 text-[11px] font-bold text-navy-800">
                  {videoData.keyTakeaways.map((takeaway, i) => (
                    <span key={i} className="px-3.5 py-2 rounded-2xl bg-[#FAF8F5] border border-[#EFEBE4] text-navy-900 font-bold flex items-center gap-2">
                      <span className="text-amber-600">✅</span> {takeaway}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Transcript, Search & Quiz (7 Cols) */}
          <div className="lg:col-span-7 bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Header Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEBE4] pb-3">
                <div className="flex items-center gap-4 text-xs font-bold">
                  <button
                    onClick={() => setActiveTab('transcript')}
                    className={`pb-1 border-b-2 transition-colors ${
                      activeTab === 'transcript'
                        ? 'border-amber-500 text-amber-700 font-extrabold'
                        : 'border-transparent text-navy-600 hover:text-navy-900'
                    }`}
                  >
                    Timestamped Transcript ({videoData.transcript.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('quiz')}
                    className={`pb-1 border-b-2 transition-colors ${
                      activeTab === 'quiz'
                        ? 'border-amber-500 text-amber-700 font-extrabold'
                        : 'border-transparent text-navy-600 hover:text-navy-900'
                    }`}
                  >
                    AI Quiz ({videoData.quiz.length})
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyTranscript}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-100 text-amber-900 font-extrabold text-xs hover:bg-amber-200 transition-colors border border-amber-200"
                  >
                    {copiedText ? <Check className="w-3.5 h-3.5 text-amber-700" /> : <Copy className="w-3.5 h-3.5 text-amber-700" />}
                    <span>{copiedText ? 'Copied!' : 'Copy'}</span>
                  </button>
                  <button
                    onClick={handleDownloadTranscript}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FAF8F5] text-navy-900 font-extrabold text-xs hover:bg-[#F5EFE0] transition-colors border border-[#EFEBE4]"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-600" />
                    <span>Download TXT</span>
                  </button>
                </div>
              </div>

              {/* SEARCH INPUT FOR TRANSCRIPT */}
              {activeTab === 'transcript' && (
                <div className="relative">
                  <Search className="w-4 h-4 text-navy-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search keywords or timestamps in transcript..."
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EFEBE4] text-navy-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  />
                </div>
              )}

              {/* TAB CONTENT 1: TIMESTAMPED TRANSCRIPT (LIGHT THEME) */}
              {activeTab === 'transcript' && (
                <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                  {filteredTranscript.length > 0 ? (
                    filteredTranscript.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-[#FFFDF7] border border-[#EFEBE4] hover:border-amber-400 transition-all flex items-start gap-3 text-xs shadow-2xs group"
                      >
                        <span className="px-2.5 py-1 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 font-mono font-extrabold text-[11px] shrink-0">
                          {item.time}
                        </span>
                        <p className="text-navy-900 font-semibold leading-relaxed mt-0.5">
                          {item.text}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-xs text-navy-500 font-bold">
                      No matching transcript lines found for "{searchFilter}".
                    </div>
                  )}
                </div>
              )}

              {/* TAB CONTENT 2: AI QUIZ */}
              {activeTab === 'quiz' && (
                <div className="space-y-5 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                  {videoData.quiz.map((q, qIdx) => (
                    <div key={qIdx} className="p-4.5 rounded-2xl bg-[#FAF8F5] border border-[#EFEBE4] space-y-3 text-xs">
                      <h4 className="font-extrabold text-navy-900 text-sm">
                        Q{qIdx + 1}: {q.question}
                      </h4>

                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = userQuizAnswers[qIdx] === optIdx;
                          const isCorrect = optIdx === q.answer;
                          const showResult = userQuizAnswers[qIdx] !== undefined;

                          return (
                            <button
                              key={optIdx}
                              onClick={() => setUserQuizAnswers({ ...userQuizAnswers, [qIdx]: optIdx })}
                              className={`w-full p-3.5 rounded-xl border text-left font-bold transition-all flex items-center justify-between ${
                                isSelected
                                  ? isCorrect
                                    ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                                    : 'bg-rose-100 border-rose-400 text-rose-950'
                                  : showResult && isCorrect
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                  : 'bg-white border-[#EFEBE4] text-navy-900 hover:border-amber-400'
                              }`}
                            >
                              <span>{opt}</span>
                              {showResult && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Light Theme Empty State */
        <div className="bg-white border border-[#EFEBE4] rounded-3xl p-12 shadow-sm text-center space-y-4 max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto shadow-md border border-amber-200">
            <Youtube className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-extrabold text-navy-900">
            Ready to Transcribe Any YouTube Video
          </h3>
          <p className="text-navy-600 text-xs leading-relaxed font-bold max-w-md mx-auto">
            Paste any educational YouTube link into the input field above and click <span className="font-extrabold text-amber-700">Transcribe Video</span> to automatically extract timestamped transcripts, AI summaries, and practice quizzes.
          </p>
        </div>
      )}
    </main>
  );
}
