'use client';
import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, Check, CalendarDays, Sparkles, SlidersHorizontal, Plus, X, Edit3, MoreVertical, ChevronRight, Zap, Maximize, Edit2, BookOpen, UploadCloud, ChevronDown, Calendar, Clock, MapPin, Building, GraduationCap, Target, Loader2, Trash2
} from 'lucide-react';
import { usePlanner } from '../../../context/PlannerContext';
import { useRealTime } from '../../../hooks/useRealTime';
import { useTimer } from '../../../hooks/useTimer';
import { getTaskProgress, getTodayStudyTime, formatDuration, generateId, getDaysLeft } from '../../../utils/plannerUtils';
import { Task, Exam } from '../../../types/planner';
import FullscreenFocusMode from '../../../components/dashboard/FullscreenFocusMode';
import LeetCodeHeatmap from '../../../components/dashboard/LeetCodeHeatmap';

export default function Page() {
  const router = useRouter();

  const { state, dispatch } = usePlanner();
  const { toggleTimer, setMode, formattedTime, timerRunning, timerMode } = useTimer();
  const { timeString, dateString } = useRealTime();
  
  const { tasks, history, targetHours, weeklyStreak, goals, exams, aiPlan, timerRemaining, showCompletionPrompt } = state;
  const progress = getTaskProgress(tasks);
  const todayStudy = getTodayStudyTime(history);
  const studyTimePct = Math.min(100, Math.round((todayStudy.seconds / (targetHours * 3600)) * 100));
  
  // Tasks Logic
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskForm, setTaskForm] = useState({ title: '', tag: 'Study', detail: '', status: 'Upcoming', startTime: '09:00', endTime: '10:00' });
  
  // AI Logic
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Custom Timer Logic
  const [showCustomTimer, setShowCustomTimer] = useState(false);
  const [customTimerIsBreak, setCustomTimerIsBreak] = useState(false);
  const [customMinutes, setCustomMinutes] = useState('25');
  const [isEditingTime, setIsEditingTime] = useState(false);
  const [editMinutes, setEditMinutes] = useState('');
  const [editSeconds, setEditSeconds] = useState('');

  // Exam Planner Logic
  const [examPlannerOpen, setExamPlannerOpen] = useState(false);
  const [showExamForm, setShowExamForm] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editingExam, setEditingExam] = useState<Exam | null>(null);
  const [examForm, setExamForm] = useState({ subject: '', date: '', time: '', venue: '', semester: '', department: '', targetHours: '10', topics: '' });

  // Post Exam Feedback Logic
  const [examNeedingFeedback, setExamNeedingFeedback] = useState<Exam | null>(null);

  // Divide Exams
  const upcomingExams = exams.filter(e => {
    const endOfDay = new Date(e.date);
    endOfDay.setHours(23, 59, 59, 999);
    return endOfDay.getTime() >= Date.now();
  }).sort((a,b) => a.date - b.date);

  const pastExams = exams.filter(e => {
    const endOfDay = new Date(e.date);
    endOfDay.setHours(23, 59, 59, 999);
    return endOfDay.getTime() < Date.now();
  }).sort((a,b) => b.date - a.date);

  // Check for missing feedback on mount
  useEffect(() => {
    const missingFeedback = pastExams.find(e => !e.feedback);
    if (missingFeedback) {
      setExamNeedingFeedback(missingFeedback);
    }
  }, [pastExams]);

  const handleFeedbackSubmit = (feedback: 'Excellent' | 'Good' | 'Average' | 'Bad') => {
    if (examNeedingFeedback) {
      dispatch({ type: 'SUBMIT_EXAM_FEEDBACK', payload: { examId: examNeedingFeedback.id, feedback } });
      setExamNeedingFeedback(null);
    }
  };

  const handleSaveTask = () => {
    const sTime = new Date();
    const [sh, sm] = taskForm.startTime.split(':');
    sTime.setHours(parseInt(sh, 10), parseInt(sm, 10), 0, 0);
    const eTime = new Date();
    const [eh, em] = taskForm.endTime.split(':');
    eTime.setHours(parseInt(eh, 10), parseInt(em, 10), 0, 0);
    
    const newTask: Task = {
      id: editingTask ? editingTask.id : generateId(),
      title: taskForm.title,
      tag: taskForm.tag,
      detail: taskForm.detail,
      status: taskForm.status as any,
      startTime: sTime.getTime(),
      endTime: eTime.getTime(),
      color: 'bg-emerald-500',
      badge: 'text-emerald-700 bg-emerald-50 border-emerald-200'
    };
    
    if (editingTask) dispatch({ type: 'UPDATE_TASK', payload: newTask });
    else dispatch({ type: 'ADD_TASK', payload: newTask });
    setShowTaskModal(false);
  };

  const handleGeneratePlan = () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);

    const examContext = upcomingExams.map(e => `${e.subject} in ${getDaysLeft(e.date)}`).join(', ');
    const fullPrompt = `Upcoming Exams: ${examContext}. User request: ${aiPrompt}`;
    console.log("Sending to AI:", fullPrompt); // Simulated context injection

    setTimeout(() => {
      dispatch({
        type: 'SET_AI_PLAN',
        payload: {
          prompt: aiPrompt,
          motivation: examContext ? "I've prioritized your upcoming exams. Let's conquer them!" : "You've got this! Focus on the key concepts first.",
          tips: ["Take a 5-minute break after every 25 minutes", "Hydrate!"],
          schedule: [
            { id: generateId(), title: upcomingExams.length > 0 ? `Priority: ${upcomingExams[0].subject}` : "Deep Dive", topic: aiPrompt, duration: 60, priority: 'High' },
            { id: generateId(), title: "Practice Questions", topic: aiPrompt, duration: 45, priority: 'Medium' }
          ]
        }
      });
      setIsGenerating(false);
      setAiPrompt('');
    }, 1500);
  };

  const handleEditTimeSave = () => {
    const m = parseInt(editMinutes || '0', 10);
    const s = parseInt(editSeconds || '0', 10);
    if (!isNaN(m) && !isNaN(s)) {
      dispatch({ type: 'EDIT_REMAINING_TIME', payload: (m * 60) + s });
    }
    setIsEditingTime(false);
  };

  const handleExamFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await fetch('/api/extract-exam', { method: 'POST', body: fd });
      const data = await res.json();
      if (data.data) {
        setExamForm({
          ...examForm,
          subject: data.data.subject || '',
          date: data.data.date || '',
          time: data.data.time || '',
          venue: data.data.venue || '',
          semester: data.data.semester || '',
          department: data.data.department || '',
        });
        setShowExamForm(true);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to parse document. Please enter manually.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleExamSave = () => {
    const dateObj = new Date(examForm.date);
    const newExam: Exam = {
      id: editingExam ? editingExam.id : generateId(),
      subject: examForm.subject,
      date: dateObj.getTime(),
      time: examForm.time,
      venue: examForm.venue,
      semester: examForm.semester,
      department: examForm.department,
      targetHours: parseInt(examForm.targetHours, 10) || 10,
      completedHours: editingExam ? editingExam.completedHours : 0,
      topics: examForm.topics.split(',').map(t => t.trim()).filter(Boolean)
    };
    if (editingExam) dispatch({ type: 'UPDATE_EXAM', payload: newExam });
    else dispatch({ type: 'ADD_EXAM', payload: newExam });
    
    setShowExamForm(false);
    setEditingExam(null);
    setExamForm({ subject: '', date: '', time: '', venue: '', semester: '', department: '', targetHours: '10', topics: '' });
  };

  const openExamEdit = (ex: Exam) => {
    setEditingExam(ex);
    setExamForm({
      subject: ex.subject,
      date: new Date(ex.date).toISOString().split('T')[0],
      time: ex.time,
      venue: ex.venue,
      semester: ex.semester,
      department: ex.department,
      targetHours: ex.targetHours.toString(),
      topics: ex.topics.join(', ')
    });
    setShowExamForm(true);
  };

  return (
          <main className="p-6 sm:p-8 max-w-[1550px] mx-auto w-full space-y-7 pb-20">
            <FullscreenFocusMode />
            
            {/* SESSION COMPLETION PROMPT */}
            <AnimatePresence>
              {showCompletionPrompt && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-900/40 backdrop-blur-sm p-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-[#EFEBE4] text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-500 flex items-center justify-center mx-auto shadow-sm">
                      <Sparkles className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-xl text-navy-900">Session Complete!</h3>
                      <p className="text-sm text-navy-500 mt-1 font-medium">Great work. What would you like to do next?</p>
                    </div>
                    <div className="space-y-3">
                      <button onClick={() => { setMode('25'); dispatch({ type: 'SET_COMPLETION_PROMPT', payload: false }); toggleTimer(); }} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-navy-950 font-extrabold text-xs shadow-md hover:scale-[1.02]">Start Another Session</button>
                      <button onClick={() => { setMode('Short Break'); dispatch({ type: 'SET_COMPLETION_PROMPT', payload: false }); toggleTimer(); }} className="w-full py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 font-extrabold text-xs hover:bg-blue-100">Take a Short Break</button>
                      <button onClick={() => dispatch({ type: 'SET_COMPLETION_PROMPT', payload: false })} className="w-full py-2.5 rounded-xl bg-[#FAFAFA] border border-[#F0F0EE] text-navy-600 font-extrabold text-xs hover:bg-gray-100">End Study Session</button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* POST-EXAM FEEDBACK PROMPT */}
            <AnimatePresence>
              {examNeedingFeedback && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-900/60 backdrop-blur-md p-4">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }}
                    className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl border-2 border-purple-100 text-center space-y-6"
                  >
                    <div>
                      <h3 className="font-black text-2xl text-navy-900">How did it go?</h3>
                      <p className="text-sm text-navy-500 mt-2 font-medium leading-relaxed">
                        Your <span className="font-bold text-purple-600">{examNeedingFeedback.subject}</span> exam is finished! Rate your performance.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button onClick={() => handleFeedbackSubmit('Excellent')} className="p-4 rounded-2xl bg-cream-50 border border-cream-200 hover:bg-emerald-50 hover:border-emerald-200 transition-all group">
                        <span className="text-3xl block mb-1 group-hover:scale-110 transition-transform">😄</span>
                        <span className="text-[10px] font-bold text-navy-600">Excellent</span>
                      </button>
                      <button onClick={() => handleFeedbackSubmit('Good')} className="p-4 rounded-2xl bg-cream-50 border border-cream-200 hover:bg-blue-50 hover:border-blue-200 transition-all group">
                        <span className="text-3xl block mb-1 group-hover:scale-110 transition-transform">🙂</span>
                        <span className="text-[10px] font-bold text-navy-600">Good</span>
                      </button>
                      <button onClick={() => handleFeedbackSubmit('Average')} className="p-4 rounded-2xl bg-cream-50 border border-cream-200 hover:bg-amber-50 hover:border-amber-200 transition-all group">
                        <span className="text-3xl block mb-1 group-hover:scale-110 transition-transform">😐</span>
                        <span className="text-[10px] font-bold text-navy-600">Average</span>
                      </button>
                      <button onClick={() => handleFeedbackSubmit('Bad')} className="p-4 rounded-2xl bg-cream-50 border border-cream-200 hover:bg-rose-50 hover:border-rose-200 transition-all group">
                        <span className="text-3xl block mb-1 group-hover:scale-110 transition-transform">😞</span>
                        <span className="text-[10px] font-bold text-navy-600">Bad</span>
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* HERO HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 flex items-center gap-2">
                  <CalendarDays className="w-8 h-8 text-amber-500" /> Study Planner
                </h1>
                <p className="text-navy-600 text-sm max-w-2xl font-medium">
                  Plan, focus and achieve your academic goals with AI.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 rounded-xl bg-[#FFF9EE] border border-[#FDE8C3] text-amber-900 font-extrabold text-xs shadow-2xs hover:bg-amber-100 transition-all flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>AI Optimize Plan</span>
                </button>
                <button className="p-2 rounded-xl bg-white border border-amber-200 text-navy-700 hover:bg-cream-100 shadow-2xs">
                  <SlidersHorizontal className="w-4 h-4 text-amber-500" />
                </button>
              </div>
            </div>

            {/* STATS ROW (3 Stat Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">⏱️</div>
                  <span className="text-[10px] font-bold text-navy-400">Target: {targetHours}h</span>
                </div>
                <div>
                  <span className="text-[11px] text-navy-500 font-semibold block">Study Time Today</span>
                  <div className="text-2xl font-extrabold text-navy-900 mt-0.5">
                    {todayStudy.formatted} <span className="text-xs font-medium text-navy-400">of {targetHours}h goal</span>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: studyTimePct === 0 ? '0%' : `${studyTimePct}%` }} />
                </div>
              </div>

              <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">✅</div>
                  <span className="text-[10px] font-bold text-emerald-600">{progress.percentage}% completed</span>
                </div>
                <div>
                  <span className="text-[11px] text-navy-500 font-semibold block">Tasks Completed</span>
                  <div className="text-2xl font-extrabold text-navy-900 mt-0.5">{progress.completed} / {progress.total}</div>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: progress.percentage === 0 ? '0%' : `${progress.percentage}%` }} />
                </div>
              </div>

              <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold">👑</div>
                  <span className="text-[10px] font-bold text-emerald-600">+{weeklyStreak} streak</span>
                </div>
                <div>
                  <span className="text-[11px] text-navy-500 font-semibold block">Weekly Progress</span>
                  <div className="text-2xl font-extrabold text-navy-900 mt-0.5">
                    {weeklyStreak} Days <span className="text-xs font-semibold text-amber-600">Keep it up! 💪</span>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all" style={{ width: weeklyStreak === 0 ? '0%' : '70%' }} />
                </div>
              </div>
            </div>

            {/* DUAL WORKSPACE GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* LEFT 8 COLS WORKSPACE */}
              <div className="lg:col-span-8 space-y-6">
                {/* SECTION 1: TODAY'S PLAN + CALENDAR + TIMER + GOALS */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  {/* Left Timeline Tasks (7 Cols) */}
                  <div className="md:col-span-7 bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-extrabold text-sm text-navy-900">Today's Plan</h3>
                        <span className="text-[10px] text-navy-400 font-semibold">{dateString} - {timeString}</span>
                      </div>
                      <button className="text-[11px] font-bold text-amber-600 hover:underline">View Full Calendar</button>
                    </div>

                    <div className="space-y-3 pt-1">
                      {tasks.length === 0 && <div className="text-center text-xs text-navy-400 p-4">No tasks yet. Add one to get started!</div>}
                      {tasks.map((task) => (
                        <div key={task.id} className="group relative">
                        <div  className="flex items-center justify-between p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] hover:border-amber-200 transition-all text-xs">
                          <div className="flex items-center gap-3">
                            <span className={`w-2.5 h-2.5 rounded-full ${task.color} shrink-0`} />
                            <div>
                              <span className="text-[10px] text-navy-400 font-bold block">{new Date(task.startTime).toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})} - {new Date(task.endTime).toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})}</span>
                              <div className="flex items-center gap-2 mt-0.5">
                                <h4 className="font-extrabold text-navy-900">{task.title}</h4>
                                <span className="px-1.5 py-0.2 rounded bg-cream-100 text-navy-600 text-[9px] font-bold">{task.tag}</span>
                              </div>
                              <p className="text-[10px] text-navy-500 font-medium">{task.detail}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded-full border text-[9px] font-extrabold ${task.badge}`}>
                              {task.status === 'Completed' ? '✓ Completed' : task.status === 'In Progress' ? '⚙️ In Progress' : task.status === 'Break' ? '☕ Break' : '🕒 Upcoming'}
                            </span>
                            <div className="hidden group-hover:flex items-center gap-1">
                              <button onClick={() => {
                                setEditingTask(task);
                                const st = new Date(task.startTime);
                                const et = new Date(task.endTime);
                                setTaskForm({ title: task.title, tag: task.tag, detail: task.detail, status: task.status, startTime: `${st.getHours().toString().padStart(2,'0')}:${st.getMinutes().toString().padStart(2,'0')}`, endTime: `${et.getHours().toString().padStart(2,'0')}:${et.getMinutes().toString().padStart(2,'0')}`});
                                setShowTaskModal(true);
                              }} className="p-1 rounded hover:bg-amber-100 text-amber-600"><Edit3 className="w-3 h-3" /></button>
                              <button onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })} className="p-1 rounded hover:bg-rose-100 text-rose-600"><X className="w-3 h-3" /></button>
                            </div>
                            <button className="text-navy-400 hover:text-navy-900 group-hover:hidden"><MoreVertical className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      </div>
                      ))}
                    </div>

                    <button onClick={() => { setEditingTask(null); setTaskForm({ title: '', tag: 'Study', detail: '', status: 'Upcoming', startTime: '09:00', endTime: '10:00' }); setShowTaskModal(true); }} className="w-full py-2.5 rounded-2xl border-2 border-dashed border-amber-200 hover:border-amber-400 text-amber-700 font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all">
                      <span>+ Add Task</span>
                    </button>
                  </div>

                  {/* Right Column: Calendar & Focus Timer & Study Goals (5 Cols) */}
                  <div className="md:col-span-5 space-y-4">
                    {/* Widget 2: Focus Timer */}
                    <div className="bg-white border border-[#EFEBE4] rounded-3xl p-4 shadow-sm space-y-3 text-center relative overflow-hidden group">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <h3 className="font-extrabold text-xs text-navy-900">Focus Timer</h3>
                          <button onClick={() => dispatch({ type: 'TOGGLE_FOCUS_MODE', payload: true })} className="text-amber-500 hover:bg-amber-50 p-1 rounded-md transition-all">
                            <Maximize className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="flex gap-1 items-center">
                          {showCustomTimer ? (
                            <div className="flex items-center gap-1">
                              <input type="number" min="1" value={customMinutes} onChange={(e) => setCustomMinutes(e.target.value)} className="w-12 bg-cream-100 border border-amber-200 text-navy-900 text-[10px] font-bold rounded-lg px-2 py-0.5 outline-none" placeholder="min" />
                              <button onClick={() => { setMode(customTimerIsBreak ? `Break ${customMinutes}` : customMinutes); setShowCustomTimer(false); }} className="bg-amber-500 text-white text-[10px] font-bold rounded-lg px-2 py-0.5">Set</button>
                            </div>
                          ) : (
                            <select value={timerMode.startsWith('Break ') ? 'custom-break' : (!isNaN(Number(timerMode)) ? 'custom' : timerMode)} onChange={(e) => { 
                               if (e.target.value === 'custom') { setCustomTimerIsBreak(false); setShowCustomTimer(true); } 
                               else if (e.target.value === 'custom-break') { setCustomTimerIsBreak(true); setShowCustomTimer(true); } 
                               else setMode(e.target.value); 
                            }} className="bg-cream-100 border border-amber-200 text-navy-900 text-[10px] font-bold rounded-lg px-2 py-0.5 outline-none">
                              <optgroup label="Focus">
                                <option value="15">15 min</option>
                                <option value="20">20 min</option>
                                <option value="25">25 min</option>
                                <option value="30">30 min</option>
                                <option value="45">45 min</option>
                                <option value="60">60 min</option>
                                <option value="90">90 min</option>
                                <option value="120">120 min</option>
                                <option value="custom">Custom Focus...</option>
                              </optgroup>
                              <optgroup label="Breaks">
                                <option value="Short Break">5 min (Short)</option>
                                <option value="Long Break">15 min (Long)</option>
                                <option value="custom-break">Custom Break...</option>
                              </optgroup>
                            </select>
                          )}
                        </div>
                      </div>

                      <div className="relative w-28 h-28 mx-auto flex items-center justify-center rounded-full border-4 border-amber-400 border-t-amber-100">
                        <div className="text-center group-hover:opacity-100 transition-all">
                          {isEditingTime ? (
                            <div className="flex items-center justify-center gap-1 relative z-10">
                              <input value={editMinutes} onChange={e => setEditMinutes(e.target.value)} className="w-8 text-center bg-transparent border-b border-navy-300 outline-none font-extrabold text-navy-900" placeholder="MM" autoFocus/>:
                              <input value={editSeconds} onChange={e => setEditSeconds(e.target.value)} className="w-8 text-center bg-transparent border-b border-navy-300 outline-none font-extrabold text-navy-900" placeholder="SS" />
                              <button onClick={handleEditTimeSave} className="absolute -bottom-5 text-[9px] text-emerald-600 font-bold bg-emerald-50 px-2 rounded-full border border-emerald-200">Save</button>
                            </div>
                          ) : (
                            <>
                              <span className="text-2xl font-extrabold text-navy-900 block tracking-tight">{formattedTime()}</span>
                              <span className="text-[9px] text-navy-400 font-bold block uppercase mt-1">{timerMode.includes('Break') ? 'Break Time' : 'Focus Time'}</span>
                              {!timerRunning && (
                                <button onClick={() => { setEditMinutes(Math.floor(timerRemaining / 60).toString()); setEditSeconds((timerRemaining % 60).toString()); setIsEditingTime(true); }} className="absolute -right-2 top-0 p-1 text-navy-400 hover:text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-full shadow-sm">
                                  <Edit2 className="w-3 h-3" />
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </div>

                      <button onClick={toggleTimer} disabled={isEditingTime} className="w-full py-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400 text-navy-950 font-extrabold text-xs shadow-xs hover:scale-105 transition-all disabled:opacity-50">
                        {timerRunning ? '⏸ Pause' : '▷ Start'}
                      </button>
                    </div>

                    {/* Widget 3: Study Goals */}
                    <div className="bg-white border border-[#EFEBE4] rounded-3xl p-4 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-extrabold text-xs text-navy-900">Study Goals</h3>
                        <button className="text-[10px] font-bold text-amber-600 hover:underline">+ Add Goal</button>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        {goals.map((goal) => {
                          const pct = goal.target > 0 ? Math.min(100, Math.round((goal.current / goal.target) * 100)) : 0;
                          // Link goal to exam if names match
                          const linkedExam = upcomingExams.find(e => e.subject.toLowerCase() === goal.title.split(' ')[1]?.toLowerCase() || goal.title.toLowerCase().includes(e.subject.toLowerCase()));
                          return (
                            <div key={goal.id} className="space-y-1">
                              <div className="flex items-center justify-between">
                                <div className="flex flex-col">
                                  <div className="flex items-center gap-2">
                                    <span className={`p-1 rounded bg-${goal.colorType}-100 text-${goal.colorType}-600 text-xs`}>{goal.emoji}</span>
                                    <span className="font-bold text-navy-900 text-[11px]">{goal.title}</span>
                                  </div>
                                  {linkedExam && (
                                    <span className="text-[9px] text-purple-600 font-bold ml-6 mt-0.5">Linked Exam: {getDaysLeft(linkedExam.date)}</span>
                                  )}
                                </div>
                                <span className="text-[10px] text-navy-400 font-bold">{goal.current} / {goal.target} &nbsp; {pct}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mt-1">
                                <div className={`h-full bg-${goal.colorType}-500 rounded-full transition-all`} style={{width: pct === 0 ? '0%' : `${pct}%`}} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* SECTION 2: HEATMAP */}
                <LeetCodeHeatmap history={history} />
              </div>

              {/* RIGHT 4 COLS WORKSPACE PANEL */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* EXAM PLANNER COLLAPSIBLE */}
                <div className="bg-white border border-purple-200 rounded-3xl overflow-hidden shadow-sm">
                  <button 
                    onClick={() => setExamPlannerOpen(!examPlannerOpen)}
                    className="w-full p-4 flex items-center justify-between bg-purple-50 hover:bg-purple-100 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-purple-900 font-extrabold text-sm">
                      <BookOpen className="w-5 h-5 text-purple-600" />
                      📚 Exam Planner
                    </div>
                    <ChevronDown className={`w-5 h-5 text-purple-600 transition-transform ${examPlannerOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {examPlannerOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-purple-100"
                      >
                        <div className="p-5 space-y-5">
                          {/* Upload Buttons */}
                          <div className="grid grid-cols-2 gap-2">
                            <input type="file" accept="image/*,.pdf" className="hidden" ref={fileInputRef} onChange={handleExamFileUpload} />
                            <button onClick={() => fileInputRef.current?.click()} disabled={isUploading} className="py-2.5 bg-purple-100 border border-purple-200 text-purple-700 font-extrabold text-[10px] rounded-xl flex items-center justify-center gap-1 hover:bg-purple-200 transition-colors disabled:opacity-50">
                              {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
                              Upload Timetable
                            </button>
                            <button onClick={() => { setEditingExam(null); setExamForm({subject:'',date:'',time:'',venue:'',semester:'',department:'',targetHours:'10',topics:''}); setShowExamForm(true); }} className="py-2.5 bg-[#FAFAFA] border border-[#F0F0EE] text-navy-600 font-extrabold text-[10px] rounded-xl flex items-center justify-center gap-1 hover:bg-gray-100 transition-colors">
                              <Plus className="w-4 h-4" /> Add Manually
                            </button>
                          </div>

                          {/* UPCOMING EXAMS INLINE */}
                          {upcomingExams.length > 0 && (
                            <div className="space-y-3">
                              <h4 className="font-extrabold text-xs text-navy-900">Upcoming Exams</h4>
                              {upcomingExams.map(ex => {
                                const prepPct = ex.targetHours > 0 ? Math.min(100, Math.round((ex.completedHours / ex.targetHours) * 100)) : 0;
                                return (
                                  <div key={ex.id} className="p-3 bg-[#FAFAFA] border border-purple-100 rounded-2xl group">
                                    <div className="flex justify-between items-start">
                                      <div>
                                        <h5 className="font-extrabold text-sm text-navy-900">{ex.subject}</h5>
                                        <div className="text-[9px] text-navy-500 font-bold mt-1 space-x-2">
                                          <span>📅 {new Date(ex.date).toLocaleDateString()}</span>
                                          <span>🕒 {ex.time}</span>
                                        </div>
                                      </div>
                                      <div className="text-right">
                                        <span className="font-black text-purple-600 text-sm block">{getDaysLeft(ex.date)}</span>
                                        <div className="flex gap-1 justify-end mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                          <button onClick={() => openExamEdit(ex)} className="text-navy-400 hover:text-blue-500"><Edit2 className="w-3 h-3" /></button>
                                          <button onClick={() => dispatch({type: 'DELETE_EXAM', payload: ex.id})} className="text-navy-400 hover:text-rose-500"><Trash2 className="w-3 h-3" /></button>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="mt-3 pt-3 border-t border-[#F0F0EE]">
                                      <div className="flex justify-between text-[10px] font-bold mb-1">
                                        <span className="text-navy-600">Preparation</span>
                                        <span className="text-navy-500">{ex.completedHours.toFixed(1)}/{ex.targetHours}h ({prepPct}%)</span>
                                      </div>
                                      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                        <div className="h-full bg-purple-500 rounded-full transition-all" style={{ width: prepPct === 0 ? '0%' : `${prepPct}%` }} />
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* PAST EXAMS INLINE */}
                          {pastExams.length > 0 && (
                            <div className="space-y-3 pt-3 border-t border-[#F0F0EE]">
                              <h4 className="font-extrabold text-xs text-navy-900">Past Exams</h4>
                              {pastExams.map(ex => (
                                <div key={ex.id} className="p-3 bg-cream-50 border border-cream-200 rounded-2xl flex items-center justify-between">
                                  <div>
                                    <h5 className="font-extrabold text-xs text-navy-900 line-through">{ex.subject}</h5>
                                    <span className="text-[9px] text-navy-400 font-bold">{new Date(ex.date).toLocaleDateString()}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    {ex.feedback && (
                                      <span className="text-lg" title={`Feedback: ${ex.feedback}`}>
                                        {ex.feedback === 'Excellent' ? '😄' : ex.feedback === 'Good' ? '🙂' : ex.feedback === 'Average' ? '😐' : '😞'}
                                      </span>
                                    )}
                                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {upcomingExams.length === 0 && pastExams.length === 0 && (
                            <p className="text-xs text-navy-400 text-center py-4 font-medium italic">No exams recorded. Upload a timetable to begin.</p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* AI Study Planner Bot */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-navy-900 text-amber-400 flex items-center justify-center shadow-md shrink-0">
                      <Bot className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-navy-900">AI Study Planner</h3>
                      <p className="text-[10px] text-navy-500 font-medium leading-tight">
                        Tell me what you need to study, and I'll generate a plan prioritizing upcoming exams.
                      </p>
                    </div>
                  </div>

                  {!aiPlan ? (
                    <div className="space-y-3 pt-2">
                      <textarea 
                        value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="e.g. I have a DBMS exam tomorrow..."
                        className="w-full h-24 bg-[#FAFAFA] border border-[#F0F0EE] rounded-2xl p-3 text-xs text-navy-900 focus:outline-none focus:border-amber-400 resize-none"
                      />
                      <button onClick={handleGeneratePlan} disabled={isGenerating || !aiPrompt.trim()} className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400 text-navy-950 font-extrabold text-xs shadow-md hover:scale-105 transition-all disabled:opacity-60 flex items-center justify-center gap-2">
                        {isGenerating ? 'Generating...' : <><Sparkles className="w-4 h-4"/> Generate Plan</>}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3 pt-2">
                      <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1">
                        <span className="text-[10px] font-bold text-navy-900 block">Motivation</span>
                        <p className="text-[11px] text-navy-600 leading-relaxed font-medium">🎯 {aiPlan.motivation}</p>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-2">
                        <span className="text-[10px] font-bold text-navy-900 block">Schedule</span>
                        {aiPlan.schedule.map(item => (
                          <div key={item.id} className="flex justify-between items-center text-[10px]">
                            <span className="font-bold text-navy-900">{item.title}</span>
                            <span className="text-navy-500">{item.duration} min - <span className={item.priority === 'High' ? 'text-rose-500' : 'text-amber-500'}>{item.priority}</span></span>
                          </div>
                        ))}
                      </div>
                      <div className="p-3 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-1">
                        <span className="text-[10px] font-bold text-navy-900 block">Smart Tips</span>
                        <ul className="text-[11px] text-navy-600 leading-relaxed font-medium list-disc pl-4 space-y-1">
                          {aiPlan.tips.map((tip, i) => <li key={i}>{tip}</li>)}
                        </ul>
                      </div>
                      <button onClick={() => dispatch({type: 'SET_AI_PLAN', payload: null})} className="w-full py-2.5 rounded-2xl bg-cream-100 text-navy-900 font-extrabold text-xs shadow-sm hover:bg-cream-200 transition-all">
                        Reset Plan
                      </button>
                    </div>
                  )}
                </div>

              </div>
            </div>
          
            {/* TASK FORM MODAL */}
            <AnimatePresence>
              {showTaskModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/40 backdrop-blur-sm p-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl border border-[#EFEBE4] space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-extrabold text-lg text-navy-900">{editingTask ? 'Edit Task' : 'Add Task'}</h3>
                      <button onClick={() => setShowTaskModal(false)} className="p-1 rounded-lg hover:bg-gray-100 text-navy-400"><X className="w-5 h-5" /></button>
                    </div>
                    
                    <div className="space-y-3 text-sm font-medium">
                      <div>
                        <label className="block text-[11px] text-navy-500 font-bold mb-1">Title</label>
                        <input value={taskForm.title} onChange={e => setTaskForm({...taskForm, title: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2 text-navy-900 focus:outline-none focus:border-amber-400" placeholder="e.g. Data Structures" />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] text-navy-500 font-bold mb-1">Tag</label>
                          <select value={taskForm.tag} onChange={e => setTaskForm({...taskForm, tag: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2 text-navy-900 focus:outline-none focus:border-amber-400">
                            <option>Study</option>
                            <option>Learn</option>
                            <option>Practice</option>
                            <option>Break</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] text-navy-500 font-bold mb-1">Status</label>
                          <select value={taskForm.status} onChange={e => setTaskForm({...taskForm, status: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2 text-navy-900 focus:outline-none focus:border-amber-400">
                            <option>Upcoming</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] text-navy-500 font-bold mb-1">Start Time</label>
                          <input type="time" value={taskForm.startTime} onChange={e => setTaskForm({...taskForm, startTime: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2 text-navy-900 focus:outline-none focus:border-amber-400" />
                        </div>
                        <div>
                          <label className="block text-[11px] text-navy-500 font-bold mb-1">End Time</label>
                          <input type="time" value={taskForm.endTime} onChange={e => setTaskForm({...taskForm, endTime: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2 text-navy-900 focus:outline-none focus:border-amber-400" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-navy-500 font-bold mb-1">Details</label>
                        <input value={taskForm.detail} onChange={e => setTaskForm({...taskForm, detail: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2 text-navy-900 focus:outline-none focus:border-amber-400" placeholder="e.g. Arrays & Linked Lists" />
                      </div>
                    </div>

                    <button onClick={handleSaveTask} disabled={!taskForm.title} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-navy-950 font-extrabold text-xs shadow-md disabled:opacity-50 transition-all hover:scale-[1.02]">
                      Save Task
                    </button>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* EXAM FORM MODAL */}
            <AnimatePresence>
              {showExamForm && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-900/40 backdrop-blur-sm p-4 overflow-y-auto">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl border border-[#EFEBE4] space-y-5 my-8"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-extrabold text-xl text-navy-900">{editingExam ? 'Edit Exam' : 'Add Exam'}</h3>
                      <button onClick={() => setShowExamForm(false)} className="p-1.5 rounded-xl hover:bg-gray-100 text-navy-400"><X className="w-5 h-5" /></button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 text-sm font-medium">
                      <div>
                        <label className="block text-[11px] text-navy-500 font-bold mb-1 flex items-center gap-1"><BookOpen className="w-3 h-3"/> Subject Name</label>
                        <input value={examForm.subject} onChange={e => setExamForm({...examForm, subject: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2.5 text-navy-900 focus:outline-none focus:border-purple-400 font-bold" placeholder="e.g. Database Management Systems" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] text-navy-500 font-bold mb-1 flex items-center gap-1"><Calendar className="w-3 h-3"/> Date</label>
                          <input type="date" value={examForm.date} onChange={e => setExamForm({...examForm, date: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2.5 text-navy-900 focus:outline-none focus:border-purple-400" />
                        </div>
                        <div>
                          <label className="block text-[11px] text-navy-500 font-bold mb-1 flex items-center gap-1"><Clock className="w-3 h-3"/> Time</label>
                          <input type="time" value={examForm.time} onChange={e => setExamForm({...examForm, time: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2.5 text-navy-900 focus:outline-none focus:border-purple-400" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] text-navy-500 font-bold mb-1 flex items-center gap-1"><MapPin className="w-3 h-3"/> Venue / Room</label>
                        <input value={examForm.venue} onChange={e => setExamForm({...examForm, venue: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2.5 text-navy-900 focus:outline-none focus:border-purple-400" placeholder="e.g. Hall A" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] text-navy-500 font-bold mb-1 flex items-center gap-1"><GraduationCap className="w-3 h-3"/> Semester</label>
                          <input value={examForm.semester} onChange={e => setExamForm({...examForm, semester: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2.5 text-navy-900 focus:outline-none focus:border-purple-400" placeholder="e.g. 6th Sem" />
                        </div>
                        <div>
                          <label className="block text-[11px] text-navy-500 font-bold mb-1 flex items-center gap-1"><Building className="w-3 h-3"/> Department</label>
                          <input value={examForm.department} onChange={e => setExamForm({...examForm, department: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2.5 text-navy-900 focus:outline-none focus:border-purple-400" placeholder="e.g. Computer Science" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 border-t border-[#F0F0EE] pt-4 mt-2">
                        <div>
                          <label className="block text-[11px] text-navy-500 font-bold mb-1 flex items-center gap-1"><Target className="w-3 h-3 text-blue-500"/> Target Prep Hours</label>
                          <input type="number" min="1" value={examForm.targetHours} onChange={e => setExamForm({...examForm, targetHours: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2.5 text-navy-900 focus:outline-none focus:border-purple-400" />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-[11px] text-navy-500 font-bold mb-1">Topics (comma separated)</label>
                          <input value={examForm.topics} onChange={e => setExamForm({...examForm, topics: e.target.value})} className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2.5 text-navy-900 focus:outline-none focus:border-purple-400" placeholder="e.g. Normalization, SQL, Transactions" />
                        </div>
                      </div>
                    </div>

                    <button onClick={handleExamSave} disabled={!examForm.subject || !examForm.date} className="w-full py-3 rounded-xl bg-purple-600 text-white font-extrabold text-xs shadow-md disabled:opacity-50 transition-all hover:bg-purple-700">
                      Save Exam
                    </button>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

          </main>
  );
}
