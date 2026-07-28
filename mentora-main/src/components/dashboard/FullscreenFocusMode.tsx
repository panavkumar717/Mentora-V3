'use client';
import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize, Minimize, Play, Pause, X, RotateCcw } from 'lucide-react';
import { usePlanner } from '../../context/PlannerContext';
import { useTimer } from '../../hooks/useTimer';
import { getTodayStudyTime, formatDuration } from '../../utils/plannerUtils';

export default function FullscreenFocusMode() {
  const { state, dispatch } = usePlanner();
  const { isFocusMode, timerRemaining, timerDuration, timerRunning, history, weeklyStreak } = state;
  const { toggleTimer, formattedTime } = useTimer();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const todayStudy = getTodayStudyTime(history);

  // Handle Fullscreen API
  useEffect(() => {
    if (isFocusMode && containerRef.current) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(err => console.error(err));
      }
    } else {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(err => console.error(err));
      }
    }
  }, [isFocusMode]);

  // Handle ESC key or native fullscreen exit
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && isFocusMode) {
        dispatch({ type: 'TOGGLE_FOCUS_MODE', payload: false });
      }
    };
    
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [isFocusMode, dispatch]);

  if (!isFocusMode) return null;

  const progressPct = timerDuration > 0 ? ((timerDuration - timerRemaining) / timerDuration) * 100 : 0;

  return (
    <AnimatePresence>
      <motion.div 
        ref={containerRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] bg-navy-950 text-white flex flex-col items-center justify-center font-sans"
      >
        <button 
          onClick={() => dispatch({ type: 'TOGGLE_FOCUS_MODE', payload: false })}
          className="absolute top-8 right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all flex items-center gap-2 font-bold text-sm"
        >
          <Minimize className="w-5 h-5" /> Exit Focus
        </button>

        <div className="absolute top-8 left-8">
          <span className="text-xl font-extrabold text-amber-500 tracking-wider">MENTORA</span>
        </div>

        <div className="text-center space-y-12 w-full max-w-2xl relative">
          
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-300">Deep Work Session</h2>
            <p className="text-sm text-gray-500 font-medium">Block out distractions and focus</p>
          </div>

          <div className="relative w-96 h-96 mx-auto flex items-center justify-center">
            {/* Minimal SVG Progress Ring */}
            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />
              <circle 
                cx="50" cy="50" r="48" 
                fill="none" 
                stroke="#F59E0B" // amber-500
                strokeWidth="1.5"
                strokeDasharray="301.59" // 2 * pi * 48
                strokeDashoffset={301.59 - (301.59 * progressPct) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-linear"
              />
            </svg>

            <div className="text-center z-10">
              <span className="text-[6rem] font-black tracking-tighter text-white leading-none block drop-shadow-2xl">
                {formattedTime()}
              </span>
              <span className="text-lg text-amber-400 font-bold uppercase tracking-widest mt-2 block">
                Remaining
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6">
            <button 
              onClick={() => {
                dispatch({ type: 'RESET_TIMER' });
                if (!timerRunning) toggleTimer();
              }}
              className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 transition-all shadow-lg"
              title="Restart Session"
            >
              <RotateCcw className="w-6 h-6" />
            </button>

            <button 
              onClick={toggleTimer}
              className="w-24 h-24 rounded-full bg-amber-500 hover:bg-amber-400 text-navy-950 flex items-center justify-center transition-all shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:shadow-[0_0_60px_rgba(245,158,11,0.5)] transform hover:scale-105"
            >
              {timerRunning ? <Pause className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current ml-2" />}
            </button>

            <button 
              onClick={() => {
                dispatch({ type: 'RESET_TIMER' });
                dispatch({ type: 'TOGGLE_FOCUS_MODE', payload: false });
              }}
              className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 transition-all shadow-lg"
              title="End Session"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="absolute -bottom-24 left-0 right-0 flex justify-center gap-12 text-gray-400">
            <div className="text-center">
              <span className="text-xs uppercase tracking-widest font-bold block opacity-60">Today's Focus</span>
              <span className="text-lg font-bold text-gray-200 mt-1 block">{todayStudy.formatted}</span>
            </div>
            <div className="text-center">
              <span className="text-xs uppercase tracking-widest font-bold block opacity-60">Weekly Streak</span>
              <span className="text-lg font-bold text-gray-200 mt-1 block">{weeklyStreak} Days</span>
            </div>
          </div>
          
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
