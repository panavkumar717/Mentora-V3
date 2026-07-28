import re

with open('d:\\projects\\mentora-1\\src\\app\\dashboard\\study-planner\\page.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Imports
imports = """import React from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Code2, Compass, Bot, Check, ChevronDown, Calendar, Bell, Menu, Search, X, Home, Users, HelpCircle, FileText, Settings, Trophy, Activity, CalendarDays, FolderKanban, Upload, SlidersHorizontal, Sparkles, Map, Target, Briefcase, Plus, Play, Pause, RotateCcw, Send, PlayCircle, Lock, LogOut, FileCode2, Edit3, MessageSquare, ArrowUpRight, Brain, Clock, ChevronRight, Hash, Eye, Heart, Filter, Globe, Zap, Layers, Mic, ArrowRight, Sun, Maximize2, FolderPlus, Folder, Star, MoreVertical, ChevronLeft, Database, Bookmark
} from 'lucide-react';
import { usePlanner } from '../../../context/PlannerContext';
import { useRealTime } from '../../../hooks/useRealTime';
import { useTimer } from '../../../hooks/useTimer';
import { getTaskProgress, getTodayStudyTime, getWeeklyChartData, formatDuration, generateId } from '../../../utils/plannerUtils';
import { Task } from '../../../types/planner';"""

content = re.sub(r"import React from 'react';.*?from 'lucide-react';", imports, content, flags=re.DOTALL)

# 2. Hooks and State
hooks = """  const [studyPlannerTab, setStudyPlannerTab] = React.useState('My Plan');
  const { state, dispatch } = usePlanner();
  const { toggleTimer, setMode, formattedTime, timerRunning, timerMode } = useTimer();
  const { timeString, dateString } = useRealTime();
  
  const { tasks, history, targetHours, weeklyStreak, goals } = state;
  const progress = getTaskProgress(tasks);
  const todayStudy = getTodayStudyTime(history);
  const chartData = getWeeklyChartData(history, targetHours);
  const studyTimePct = Math.min(100, Math.round((todayStudy.seconds / (targetHours * 3600)) * 100));
  
  const [showTaskModal, setShowTaskModal] = React.useState(false);
  const [editingTask, setEditingTask] = React.useState<Task | null>(null);
  
  const [taskForm, setTaskForm] = React.useState({ title: '', tag: 'Study', detail: '', status: 'Upcoming', startTime: '09:00', endTime: '10:00' });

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
    
    if (editingTask) {
      dispatch({ type: 'UPDATE_TASK', payload: newTask });
    } else {
      dispatch({ type: 'ADD_TASK', payload: newTask });
    }
    setShowTaskModal(false);
  };
"""

content = re.sub(r"  const \[studyPlannerTab, setStudyPlannerTab\].*?const \[focusTimeLeft, setFocusTimeLeft\] = React\.useState\(1500\);", hooks, content, flags=re.DOTALL)

# 3. Card 1: Target Hours
content = content.replace('Target: 5h', 'Target: {targetHours}h')
content = content.replace('2h 45m <span className="text-xs font-medium text-navy-400">of 5h goal</span>', '{todayStudy.formatted} <span className="text-xs font-medium text-navy-400">of {targetHours}h goal</span>')
content = content.replace('w-[55%]', 'w-[${studyTimePct}%]')

# 4. Card 2: Tasks
content = content.replace('58% completed', '{progress.percentage}% completed')
content = content.replace('7 / 12', '{progress.completed} / {progress.total}')
content = content.replace('w-[58%]', 'w-[${progress.percentage}%]')

# 5. Card 3: Focus Score (Keep as mock or derive from breaks, leave as 82% or make it dynamic if we had focus score logic)

# 6. Card 4: Streak
content = content.replace('+2 streak', '+{weeklyStreak} streak')
content = content.replace('14 Days <span', '{weeklyStreak} Days <span')

# 7. Today's Plan date
content = content.replace('May 24, 2024', '{dateString} - {timeString}')

# 8. Tasks Mapping
task_old = """                    {/* Task Timeline Items */}
                    <div className="space-y-3 pt-1">
                      {[
                        { time: '08:00 AM - 09:00 AM', title: 'Data Structures', tag: 'Learn', detail: 'Arrays & Linked Lists', status: 'Completed', color: 'bg-emerald-500', badge: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
                        { time: '09:15 AM - 10:30 AM', title: 'Operating Systems', tag: 'Study', detail: 'Process Scheduling', status: 'In Progress', color: 'bg-blue-500', badge: 'text-blue-700 bg-blue-50 border-blue-200' },
                        { time: '10:45 AM - 11:15 AM', title: 'Break Time', tag: 'Break', detail: 'Relax & Refresh', status: 'Break', color: 'bg-amber-500', badge: 'text-amber-800 bg-amber-50 border-amber-200' },
                        { time: '11:15 AM - 12:30 PM', title: 'Database Management Systems', tag: 'Learn', detail: 'Normalization', status: 'Upcoming', color: 'bg-purple-500', badge: 'text-purple-700 bg-purple-50 border-purple-200' },
                        { time: '02:00 PM - 03:00 PM', title: 'Machine Learning', tag: 'Practice', detail: 'Linear Regression', status: 'Upcoming', color: 'bg-rose-500', badge: 'text-purple-700 bg-purple-50 border-purple-200' },
                        { time: '04:00 PM - 05:00 PM', title: 'Solve Coding Problems', tag: 'Practice', detail: 'LeetCode - Easy', status: 'Upcoming', color: 'bg-emerald-500', badge: 'text-purple-700 bg-purple-50 border-purple-200' },
                      ].map((task, idx) => ("""

task_new = """                    {/* Task Timeline Items */}
                    <div className="space-y-3 pt-1">
                      {tasks.length === 0 && <div className="text-center text-xs text-navy-400 p-4">No tasks yet.</div>}
                      {tasks.map((task, idx) => (
                        <div key={task.id} className="group relative">"""

content = content.replace(task_old, task_new)

# Inside task mapping
content = content.replace('key={idx}', '')
content = content.replace('{task.time}', '{new Date(task.startTime).toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})} - {new Date(task.endTime).toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})}')

# Task dropdown replacement
dropdown_old = """                            <button className="text-navy-400 hover:text-navy-900"><MoreVertical className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      ))}"""

dropdown_new = """                            <div className="hidden group-hover:flex items-center gap-1">
                              <button onClick={() => {
                                setEditingTask(task);
                                const st = new Date(task.startTime);
                                const et = new Date(task.endTime);
                                setTaskForm({
                                  title: task.title,
                                  tag: task.tag,
                                  detail: task.detail,
                                  status: task.status,
                                  startTime: `${st.getHours().toString().padStart(2,'0')}:${st.getMinutes().toString().padStart(2,'0')}`,
                                  endTime: `${et.getHours().toString().padStart(2,'0')}:${et.getMinutes().toString().padStart(2,'0')}`
                                });
                                setShowTaskModal(true);
                              }} className="p-1 rounded hover:bg-amber-100 text-amber-600"><Edit3 className="w-3 h-3" /></button>
                              <button onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })} className="p-1 rounded hover:bg-rose-100 text-rose-600"><X className="w-3 h-3" /></button>
                            </div>
                            <button className="text-navy-400 hover:text-navy-900 group-hover:hidden"><MoreVertical className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      </div>
                      ))}"""
content = content.replace(dropdown_old, dropdown_new)

# Add Task button
btn_old = """                    <button className="w-full py-2.5 rounded-2xl border-2 border-dashed border-amber-200 hover:border-amber-400 text-amber-700 font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all">
                      <span>+ Add Task</span>
                    </button>"""
btn_new = """                    <button onClick={() => { setEditingTask(null); setTaskForm({ title: '', tag: 'Study', detail: '', status: 'Upcoming', startTime: '09:00', endTime: '10:00' }); setShowTaskModal(true); }} className="w-full py-2.5 rounded-2xl border-2 border-dashed border-amber-200 hover:border-amber-400 text-amber-700 font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all">
                      <span>+ Add Task</span>
                    </button>"""
content = content.replace(btn_old, btn_new)

# Timer logic
content = content.replace('onClick={() => setFocusTimerRunning(!focusTimerRunning)}', 'onClick={toggleTimer}')
content = content.replace("{focusTimerRunning ? '⏸ Pause' : '▷ Start'}", "{timerRunning ? '⏸ Pause' : '▷ Start'}")
content = content.replace('25:00', '{formattedTime()}')
content = content.replace('<option>Pomodoro ▾</option>', """<option value="Pomodoro">Pomodoro ▾</option>
                          <option value="Short Break">Short Break</option>
                          <option value="Long Break">Long Break</option>""")
content = content.replace('<select className="bg-cream-100', '<select value={timerMode} onChange={(e) => setMode(e.target.value as any)} className="bg-cream-100')

# Goals logic
goals_old = """                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="p-1 rounded bg-amber-100 text-amber-600 text-xs">📙</span>
                              <span className="font-bold text-navy-900 text-[11px]">Study 20 hours this week</span>
                            </div>
                            <span className="text-[10px] text-navy-400 font-bold">14 / 20 &nbsp; 70%</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full w-[70%]" />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="p-1 rounded bg-emerald-100 text-emerald-600 text-xs">🟩</span>
                              <span className="font-bold text-navy-900 text-[11px]">Complete 50 coding problems</span>
                            </div>
                            <span className="text-[10px] text-navy-400 font-bold">28 / 50 &nbsp; 56%</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full w-[56%]" />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="p-1 rounded bg-blue-100 text-blue-600 text-xs">📘</span>
                              <span className="font-bold text-navy-900 text-[11px]">Read 2 chapters daily</span>
                            </div>
                            <span className="text-[10px] text-navy-400 font-bold">9 / 14 &nbsp; 64%</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full w-[64%]" />
                          </div>
                        </div>"""

goals_new = """                        {goals.map((goal) => {
                          const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
                          return (
                            <div key={goal.id} className="space-y-1">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className={`p-1 rounded bg-${goal.colorType}-100 text-${goal.colorType}-600 text-xs`}>{goal.emoji}</span>
                                  <span className="font-bold text-navy-900 text-[11px]">{goal.title}</span>
                                </div>
                                <span className="text-[10px] text-navy-400 font-bold">{goal.current} / {goal.target} &nbsp; {pct}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className={`h-full bg-${goal.colorType}-500 rounded-full`} style={{width: `${pct}%`}} />
                              </div>
                            </div>
                          );
                        })}"""
content = content.replace(goals_old, goals_new)

# Weekly Plan overview chart
chart_old = """                    {[
                      { day: 'Mon', p: 70, c: 50 },
                      { day: 'Tue', p: 80, c: 60 },
                      { day: 'Wed', p: 60, c: 65 },
                      { day: 'Thu', p: 75, c: 45 },
                      { day: 'Fri', p: 90, c: 70 },
                      { day: 'Sat', p: 65, c: 55 },
                      { day: 'Sun', p: 30, c: 35 },
                    ].map((bar, idx) => ("""
chart_new = """                    {chartData.map((bar, idx) => ("""
content = content.replace(chart_old, chart_new)

# Modals appending before </main>
modals = """
            <AnimatePresence>
              {showTaskModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/40 backdrop-blur-sm p-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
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
"""

content = content.replace('</main>', modals + '\n          </main>')

with open('d:\\projects\\mentora-1\\src\\app\\dashboard\\study-planner\\page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Refactored successfully")
