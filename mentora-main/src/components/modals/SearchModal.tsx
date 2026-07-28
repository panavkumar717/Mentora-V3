'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface SearchModalProps {
  showSearchModal: boolean;
  closeSearchModal: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function SearchModal({
  showSearchModal,
  closeSearchModal,
  searchQuery,
  setSearchQuery
}: SearchModalProps) {
  const router = useRouter();

  return (
    <AnimatePresence>
      {showSearchModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearchModal}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-xl bg-white border border-amber-200/80 rounded-2xl p-4 z-10 shadow-2xl space-y-4"
          >
            <div className="flex items-center gap-3 border-b border-amber-100 pb-3">
              <Search className="w-5 h-5 text-amber-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses, notes, AI tutors, coding problems..."
                className="w-full bg-transparent text-navy-900 text-sm focus:outline-none placeholder:text-navy-400"
                autoFocus
              />
              <button onClick={closeSearchModal} className="text-navy-400 hover:text-navy-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <p className="text-[10px] font-bold text-navy-500 uppercase">Quick Jump</p>
              <div className="space-y-1">
                {['Two Sum - Easy Problem', 'Data Structures & Algorithms', 'Machine Learning Basics', 'Python LeetCode Sprint', 'AI Tutor Socratic Chat', 'AI Career Guide']
                  .filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((item, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        closeSearchModal();
                        if (item.includes('Two Sum')) router.push('/dashboard/coding-platform');
                        else if (item === 'AI Career Guide') router.push('/dashboard/career-guide');
                        else router.push('/dashboard/ai-tutor');
                      }}
                      className="p-2.5 rounded-xl hover:bg-amber-50 text-navy-900 flex items-center justify-between cursor-pointer transition-colors font-semibold"
                    >
                      <span>{item}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-amber-600" />
                    </div>
                  ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
