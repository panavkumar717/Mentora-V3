import { Task, StudyHistoryEntry } from '../types/planner';

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  
  if (h > 0) {
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function getTaskProgress(tasks: Task[]): { completed: number; total: number; percentage: number } {
  const total = tasks.length;
  if (total === 0) return { completed: 0, total: 0, percentage: 0 };
  const completed = tasks.filter(t => t.status === 'Completed').length;
  return {
    completed,
    total,
    percentage: Math.round((completed / total) * 100)
  };
}

export function getTodayStudyTime(history: StudyHistoryEntry[]): { seconds: number; formatted: string } {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  
  const todayEntries = history.filter(h => h.date >= startOfDay.getTime());
  const totalSeconds = todayEntries.reduce((acc, h) => acc + h.duration, 0);
  
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  
  return {
    seconds: totalSeconds,
    formatted: h > 0 ? `${h}h ${m}m` : `${m}m`
  };
}

// Generates weekly data array like [ {day: 'Mon', p: 100, c: 80 }, ... ]
export function getWeeklyChartData(history: StudyHistoryEntry[], targetHours: number) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const currentDay = today.getDay(); // 0 is Sunday
  
  const targetSeconds = targetHours * 3600;

  const result = [];
  
  // Go back to the start of the week (Monday-based for this UI)
  // Let's make Monday = 1, Sunday = 0
  const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;
  
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + mondayOffset + i);
    d.setHours(0, 0, 0, 0);
    const dayStart = d.getTime();
    
    // Find history for this day
    const dayEntries = history.filter(h => {
      const hd = new Date(h.startTime);
      hd.setHours(0,0,0,0);
      return hd.getTime() === dayStart;
    });
    
    const daySeconds = dayEntries.reduce((acc, h) => acc + h.duration, 0);
    const completedPct = targetSeconds > 0 ? Math.min(100, Math.round((daySeconds / targetSeconds) * 100)) : 0;
    
    result.push({
      day: days[d.getDay()],
      p: 100, // Always 100% planned bar for now, or could make it dynamic based on tasks
      c: completedPct
    });
  }
  
  return result;
}

export function getHeatmapData(history: StudyHistoryEntry[], daysToGenerate = 365) {
  const result = [];
  const today = new Date();
  today.setHours(0,0,0,0);
  
  for (let i = daysToGenerate - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    d.setHours(0,0,0,0);
    const dayStart = d.getTime();
    
    const dayEntries = history.filter(h => {
      const hd = new Date(h.startTime);
      hd.setHours(0,0,0,0);
      return hd.getTime() === dayStart;
    });
    
    const daySeconds = dayEntries.reduce((acc, h) => acc + h.duration, 0);
    
    result.push({
      date: dayStart,
      seconds: daySeconds
    });
  }
  return result;
}

export function getDaysLeft(timestamp: number): string {
  const today = new Date();
  today.setHours(0,0,0,0);
  const target = new Date(timestamp);
  target.setHours(0,0,0,0);
  
  const diffTime = target.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return 'Passed';
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  return `${diffDays} Days Left`;
}

