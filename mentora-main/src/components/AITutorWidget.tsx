'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageSquare, X, Send, Bot, User, ChevronRight, RefreshCw } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

const PRESET_QUESTIONS = [
  'How does my AI Learning Twin adapt to me?',
  'Explain Integration by Parts socratically',
  'What features do teachers get?',
];

export default function AITutorWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Hello! I am MENTORA AI, your personal tutor. Ask me any STEM or learning question, or try a preset below!',
      timestamp: 'Just now',
    },
  ]);

  const chatContainerRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let aiReply = '';
      const queryLower = text.toLowerCase();

      if (queryLower.includes('twin') || queryLower.includes('adapt')) {
        aiReply =
          'Your AI Learning Twin maintains a dynamic memory matrix of your conceptual mastery, learning velocity, and mistake patterns. Instead of standard tests, it continually calibrates difficulty so you remain in optimal flow.';
      } else if (queryLower.includes('integration') || queryLower.includes('calculus')) {
        aiReply =
          'Let’s break down Integration by Parts using the Socratic method! Recall the product rule: d/dx[uv] = u(dv/dx) + v(du/dx). If we integrate both sides, what formula emerges when we isolate ∫ u dv?';
      } else if (queryLower.includes('teacher') || queryLower.includes('dashboard')) {
        aiReply =
          'Teachers gain real-time diagnostic heatmaps of class understanding, automated rubric grading, and intervention alerts before exams occur!';
      } else {
        aiReply = `Great question! As your personal AI tutor, I adapt my explanation to your cognitive style. For "${text}", I would guide you step-by-step through the core intuition, test your understanding with mini-prompts, and update your Learning Twin graph.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: aiReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Trigger Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center gap-3 px-5 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 text-white font-semibold text-sm shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105 transition-all"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-200 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            <Bot className="w-5 h-5" />
            <span>Try Live AI Tutor</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-[360px] sm:w-[400px] h-[520px] glass-card bg-white/95 rounded-3xl border border-amber-200/60 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="p-4 bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-amber-100" />
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-none">MENTORA AI Tutor</h4>
                  <div className="flex items-center gap-1.5 text-[11px] text-amber-100/90 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Adaptive Socratic Mode</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message Body */}
            <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-3 bg-cream-100/40">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'ai' && (
                    <div className="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-navy-900 text-white rounded-br-none shadow-sm'
                        : 'bg-white text-navy-900 border border-amber-200/50 rounded-bl-none shadow-sm'
                    }`}
                  >
                    {msg.text}
                    <div
                      className={`text-[9px] mt-1 text-right ${
                        msg.sender === 'user' ? 'text-white/60' : 'text-navy-500/60'
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-navy-500 text-xs pl-2">
                  <Bot className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span className="italic text-[11px]">MENTORA is thinking socratically...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Preset Questions Chips */}
            <div className="p-2.5 bg-cream-100/80 border-t border-amber-100 flex flex-col gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Quick Prompts</span>
              <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {PRESET_QUESTIONS.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(q)}
                    className="px-2.5 py-1 rounded-full bg-white border border-amber-200 text-[11px] text-navy-700 hover:border-amber-400 hover:bg-amber-50 shrink-0 transition-all flex items-center gap-1"
                  >
                    <span>{q}</span>
                    <ChevronRight className="w-3 h-3 text-amber-500" />
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-white border-t border-amber-100 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask MENTORA a question..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-cream-100/80 border border-amber-200/50 text-xs text-navy-900 placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
