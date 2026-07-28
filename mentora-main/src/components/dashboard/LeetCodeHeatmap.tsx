'use client';
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarDays, BookOpen, CheckCircle, Clock } from 'lucide-react';
import { StudyHistoryEntry, Exam } from '../../types/planner';
import { formatDuration } from '../../utils/plannerUtils';
import { usePlanner } from '../../context/PlannerContext';

interface LeetCodeHeatmapProps {
  history: StudyHistoryEntry[];
}

interface HeatmapDay {
  date: Date;
  seconds: number;
  entries: StudyHistoryEntry[];
}

export default function LeetCodeHeatmap({ history }: LeetCodeHeatmapProps) {
  const { state } = usePlanner();
  const { exams } = state;
  const [filter, setFilter] = useState<'365' | '180' | '90' | '30'>('365');
  const [selectedDay, setSelectedDay] = useState<HeatmapDay | null>(null);
  const [hoveredDay, setHoveredDay] = useState<HeatmapDay | null>(null);

  const daysToGenerate = parseInt(filter, 10);

  // Generate matrix
  const { weeks, maxStudySeconds } = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Start generating backwards from today
    const rawDays: HeatmapDay[] = [];
    let mx = 0;
    for (let i = daysToGenerate - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dayStart = d.getTime();
      
      const dayEntries = history.filter(h => {
        const hd = new Date(h.startTime);
        hd.setHours(0,0,0,0);
        return hd.getTime() === dayStart;
      });
      
      const daySeconds = dayEntries.reduce((acc, h) => acc + h.duration, 0);
      if (daySeconds > mx) mx = daySeconds;
      
      rawDays.push({
        date: d,
        seconds: daySeconds,
        entries: dayEntries
      });
    }

    // Align to weeks (Sunday to Saturday)
    // First day might not be a Sunday, so we pad the first week with nulls
    const alignedWeeks: (HeatmapDay | null)[][] = [];
    let currentWeek: (HeatmapDay | null)[] = [];
    
    // Pad first week
    if (rawDays.length > 0) {
      const firstDayOfWeek = rawDays[0].date.getDay(); // 0 is Sunday
      for (let i = 0; i < firstDayOfWeek; i++) {
        currentWeek.push(null);
      }
    }

    rawDays.forEach(day => {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        alignedWeeks.push(currentWeek);
        currentWeek = [];
      }
    });

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      alignedWeeks.push(currentWeek);
    }

    return { weeks: alignedWeeks, maxStudySeconds: mx };
  }, [history, daysToGenerate]);

  const getColorClass = (seconds: number) => {
    if (seconds === 0) return 'bg-[#F5F5F5] border border-[#EBEBEB]'; // 0 min
    if (seconds <= 30 * 60) return 'bg-amber-200 border border-amber-300'; // 1-30 min
    if (seconds <= 60 * 60) return 'bg-amber-400 border border-amber-500'; // 31-60 min
    if (seconds <= 120 * 60) return 'bg-amber-600 border border-amber-700'; // 61-120 min
    return 'bg-amber-800 border border-amber-900'; // 120+ min
  };

  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-extrabold text-sm text-navy-900">Study Activity</h3>
          <p className="text-[10px] font-bold text-navy-500 mt-0.5">Your study consistency over time</p>
        </div>
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value as any)}
          className="bg-cream-100 border border-amber-200 text-navy-900 text-[10px] font-bold rounded-lg px-2 py-1 outline-none"
        >
          <option value="30">Last 30 Days</option>
          <option value="90">Last 3 Months</option>
          <option value="180">Last 6 Months</option>
          <option value="365">This Year</option>
        </select>
      </div>

      <div className="overflow-x-auto pb-4 custom-scrollbar">
        <div className="flex min-w-max gap-1">
          {/* Day Labels Column */}
          <div className="flex flex-col gap-1 pr-2 pt-[14px]">
            {dayLabels.map((lbl, i) => (
              <span key={lbl} className="text-[9px] font-bold text-navy-400 h-3 leading-3">{i % 2 === 0 ? '' : lbl}</span>
            ))}
          </div>

          {/* Weeks Columns */}
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1">
              {/* Month label logic could go here, omitting for simplicity, rendering empty block to align with days */}
              <div className="h-2 mb-0.5 text-[9px] text-navy-400 font-bold">
                {wIdx % 4 === 0 && week[0] ? week[0].date.toLocaleDateString('en-US', { month: 'short' }) : ''}
              </div>
              
              {week.map((day, dIdx) => {
                if (!day) return <div key={dIdx} className="w-3 h-3 rounded-sm opacity-0" />;
                
                // Check if this day has an exam
                const dayExams = exams.filter(e => {
                  const ed = new Date(e.date);
                  return ed.getDate() === day.date.getDate() && ed.getMonth() === day.date.getMonth() && ed.getFullYear() === day.date.getFullYear();
                });
                
                return (
                  <div 
                    key={dIdx}
                    onMouseEnter={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    onClick={() => setSelectedDay(day)}
                    className={`relative w-3 h-3 rounded-sm cursor-pointer transition-all hover:ring-2 ring-navy-400 ${getColorClass(day.seconds)} flex items-center justify-center`}
                  >
                    {dayExams.length > 0 && (
                      <span className="text-[6px] absolute z-10" style={{ pointerEvents: 'none' }}>📘</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-1.5 text-[10px] text-navy-400 font-bold">
        <span>Less</span>
        <div className="w-3 h-3 rounded-sm bg-[#F5F5F5] border border-[#EBEBEB]" />
        <div className="w-3 h-3 rounded-sm bg-amber-200 border border-amber-300" />
        <div className="w-3 h-3 rounded-sm bg-amber-400 border border-amber-500" />
        <div className="w-3 h-3 rounded-sm bg-amber-600 border border-amber-700" />
        <div className="w-3 h-3 rounded-sm bg-amber-800 border border-amber-900" />
        <span>More</span>
      </div>

      {/* Hover Tooltip (Simulated as an absolute positioned floating div) */}
      {hoveredDay && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-navy-900 text-white text-[10px] py-1 px-2.5 rounded-lg font-bold shadow-xl pointer-events-none z-10 whitespace-nowrap text-center">
          <div className="mb-0.5">{hoveredDay.date.toLocaleDateString()} — {formatDuration(hoveredDay.seconds)}</div>
          {(() => {
            const dayExams = exams.filter(e => {
              const ed = new Date(e.date);
              return ed.getDate() === hoveredDay.date.getDate() && ed.getMonth() === hoveredDay.date.getMonth() && ed.getFullYear() === hoveredDay.date.getFullYear();
            });
            if (dayExams.length > 0) return <div className="text-amber-400">📘 {dayExams.map(e => e.subject).join(', ')}</div>;
            return null;
          })()}
        </div>
      )}

      {/* Click Modal */}
      <AnimatePresence>
        {selectedDay && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/40 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl border border-[#EFEBE4] space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-3">
                <div>
                  <h3 className="font-extrabold text-lg text-navy-900">
                    {selectedDay.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </h3>
                  <span className="text-xs text-amber-600 font-bold">{formatDuration(selectedDay.seconds)} Studied</span>
                </div>
                <button onClick={() => setSelectedDay(null)} className="p-1.5 rounded-xl hover:bg-gray-100 text-navy-400"><X className="w-5 h-5" /></button>
              </div>

              <div className="space-y-4">
                {selectedDay.entries.length === 0 ? (
                  <div className="text-center text-navy-400 text-xs py-8">No activity recorded on this day.</div>
                ) : (
                  <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2">
                    {selectedDay.entries.map((entry, idx) => (
                      <div key={idx} className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex flex-col gap-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-navy-900 flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                            {entry.subject || 'Focus Session'}
                          </span>
                          <span className="text-[10px] font-bold text-navy-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {formatDuration(entry.duration)}
                          </span>
                        </div>
                        {entry.notes && <p className="text-[10px] text-navy-600 ml-5">{entry.notes}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
