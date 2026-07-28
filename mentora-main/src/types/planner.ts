export type TaskStatus = 'Upcoming' | 'In Progress' | 'Completed' | 'Break';

export interface Task {
  id: string;
  title: string;
  tag: string;
  detail: string;
  status: TaskStatus;
  
  // Stored as Unix timestamps (ms)
  startTime: number; 
  endTime: number;
  
  // UI colors
  color: string;
  badge: string;
}

export interface Goal {
  id: string;
  title: string;
  target: number; // e.g. 20 (hours)
  current: number; // e.g. 14
  emoji: string;
  colorType: 'amber' | 'emerald' | 'blue';
}

export interface StudyHistoryEntry {
  id: string;
  date: number; // Start of day timestamp
  subject: string;
  duration: number; // Seconds
  startTime: number; // Timestamp
  endTime: number; // Timestamp
  completionStatus: 'Completed' | 'Incomplete';
  pauseCount: number;
  resumeCount: number;
  notes: string;
}

export interface Exam {
  id: string;
  subject: string;
  date: number; // Timestamp of the exam day
  time: string; // e.g., "10:00 AM"
  venue: string;
  semester: string;
  department: string;
  targetHours: number;
  completedHours: number;
  topics: string[];
  feedback?: 'Excellent' | 'Good' | 'Average' | 'Bad';
}

export interface AIPlanItem {
  id: string;
  title: string;
  topic: string;
  duration: number; // minutes
  priority: 'High' | 'Medium' | 'Low';
}

export interface AIPlan {
  prompt: string;
  motivation: string;
  schedule: AIPlanItem[];
  tips: string[];
}

export interface PlannerState {
  tasks: Task[];
  goals: Goal[];
  history: StudyHistoryEntry[];
  exams: Exam[];
  aiPlan: AIPlan | null;
  targetHours: number; // e.g. 5
  weeklyStreak: number;
  
  // Timer State
  timerMode: string;
  timerRunning: boolean;
  timerStartTime: number | null; // When the current stretch started
  timerDuration: number; // e.g., 25 * 60 for 25 mins
  timerRemaining: number; 
  activeSessionId: string | null;
  isFocusMode: boolean;
  showCompletionPrompt: boolean;
}

export type PlannerAction = 
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_GOAL'; payload: Goal }
  | { type: 'UPDATE_GOAL'; payload: Goal }
  | { type: 'DELETE_GOAL'; payload: string }
  | { type: 'ADD_HISTORY'; payload: StudyHistoryEntry }
  | { type: 'UPDATE_HISTORY_DURATION'; payload: { date: number, secondsAdded: number } }
  | { type: 'ADD_EXAM'; payload: Exam }
  | { type: 'UPDATE_EXAM'; payload: Exam }
  | { type: 'DELETE_EXAM'; payload: string }
  | { type: 'ADD_EXAM_STUDY_TIME'; payload: { subject: string, secondsAdded: number } }
  | { type: 'SUBMIT_EXAM_FEEDBACK'; payload: { examId: string, feedback: 'Excellent' | 'Good' | 'Average' | 'Bad' } }
  | { type: 'SET_AI_PLAN'; payload: AIPlan | null }
  | { type: 'START_TIMER'; payload: number } // passing current Date.now()
  | { type: 'PAUSE_TIMER'; payload: { now: number, remaining: number } }
  | { type: 'RESET_TIMER' }
  | { type: 'SET_TIMER_MODE'; payload: { mode: string, duration: number } }
  | { type: 'SYNC_TIMER'; payload: { remaining: number } }
  | { type: 'EDIT_REMAINING_TIME'; payload: number }
  | { type: 'TOGGLE_FOCUS_MODE'; payload: boolean }
  | { type: 'SET_COMPLETION_PROMPT'; payload: boolean }
  | { type: 'LOAD_STATE'; payload: Partial<PlannerState> };
