'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, Brain, ArrowRight, Filter
} from 'lucide-react';
import { CATEGORIES, PROBLEMS_DB } from '@/data/problems';

export default function CodingPlatformCatalogPage() {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');

  const allProblems = Object.values(PROBLEMS_DB);

  const filteredProblems = allProblems.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDifficulty = selectedDifficulty === 'All' || p.difficulty === selectedDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <main className="p-6 sm:p-8 max-w-[1550px] mx-auto w-full space-y-7 pb-20">
      <div className="space-y-8">
        {/* HEADER BANNER */}
        <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/5 p-6 sm:p-8 rounded-3xl border border-amber-200/60 shadow-sm relative overflow-hidden">
          <div className="space-y-2 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-bold">
              <Brain className="w-3.5 h-3.5" />
              <span>AI Coding Platform</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
              Explore Coding Topics
            </h1>
            <p className="text-navy-600 text-sm max-w-2xl font-medium leading-relaxed">
              Browse topics below and select a challenge to launch its dedicated coding environment with real-time test execution, AI hints, and multi-language IDE support.
            </p>
          </div>
        </div>

        {/* SEARCH & DIFFICULTY FILTER BAR */}
        <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-navy-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search problem by name, topic, or tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] text-navy-900 text-xs font-medium placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-navy-500 flex items-center gap-1.5 mr-1">
              <Filter className="w-3.5 h-3.5 text-amber-500" />
              <span>Difficulty:</span>
            </span>
            {(['All', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedDifficulty === diff
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'bg-cream-100 text-navy-600 hover:bg-cream-200'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* TOPICS CATEGORY SECTIONS GRID */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => {
              const categoryProblems = filteredProblems.filter(
                p => p.category.toLowerCase() === cat.name.toLowerCase()
              );

              return (
                <div
                  key={cat.id}
                  className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4 hover:shadow-md hover:border-amber-300 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Topic Category Header */}
                    <div className="flex items-center gap-3 pb-3 border-b border-[#F0F0EE]">
                      <div className="w-10 h-10 rounded-2xl bg-amber-100/80 text-amber-700 flex items-center justify-center font-bold text-lg shadow-2xs border border-amber-200/60">
                        {cat.icon}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-base text-navy-900">{cat.name}</h3>
                        <span className="text-[10px] text-navy-400 font-semibold block">
                          {categoryProblems.length} Challenge{categoryProblems.length !== 1 ? 's' : ''} Available
                        </span>
                      </div>
                    </div>

                    {/* Problem Cards List for this Category */}
                    <div className="space-y-3">
                      {categoryProblems.length > 0 ? (
                        categoryProblems.map((prob) => (
                          <div
                            key={prob.id}
                            onClick={() => router.push(`/dashboard/coding-platform/${prob.id}`)}
                            className="p-4 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] hover:bg-amber-50/60 hover:border-amber-300 cursor-pointer transition-all space-y-2.5 group"
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="font-extrabold text-sm text-navy-900 group-hover:text-amber-700 transition-colors">
                                {prob.title}
                              </h4>
                              <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                                prob.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {prob.difficulty}
                              </span>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex flex-wrap gap-1.5 text-[9px] font-bold text-navy-500">
                                {prob.tags.map((t, idx) => (
                                  <span key={idx} className="px-2 py-0.5 rounded-md bg-white border border-[#EFEBE4]">
                                    {t}
                                  </span>
                                ))}
                              </div>
                              <div className="flex items-center gap-1 text-xs font-extrabold text-amber-600 group-hover:translate-x-1 transition-transform">
                                <span>Solve Challenge</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-4 rounded-2xl bg-[#FAFAFA] border border-dashed border-[#F0F0EE] text-center text-xs text-navy-400 font-medium">
                          No matching problems in this category.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
