'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { PlannerState, PlannerAction, Task, Goal, StudyHistoryEntry } from '../types/planner';

const initialState: PlannerState = {
  tasks: [],
  goals: [
    { id: 'g1', title: 'Study 20 hours this week', target: 20, current: 0, emoji: '📙', colorType: 'amber' },
    { id: 'g2', title: 'Complete 50 coding problems', target: 50, current: 0, emoji: '🟩', colorType: 'emerald' },
    { id: 'g3', title: 'Read 2 chapters daily', target: 14, current: 0, emoji: '📘', colorType: 'blue' }
  ],
  history: [],
  exams: [],
  aiPlan: null,
  targetHours: 5,
  weeklyStreak: 0,
  timerMode: 'Pomodoro',
  timerRunning: false,
  timerStartTime: null,
  timerDuration: 25 * 60,
  timerRemaining: 25 * 60,
  activeSessionId: null,
  isFocusMode: false,
  showCompletionPrompt: false
};

function plannerReducer(state: PlannerState, action: PlannerAction): PlannerState {
  switch (action.type) {
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t => (t.id === action.payload.id ? action.payload : t))
      };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };
    case 'SET_TASKS':
      return { ...state, tasks: action.payload };
    case 'ADD_GOAL':
      return { ...state, goals: [...state.goals, action.payload] };
    case 'UPDATE_GOAL':
      return {
        ...state,
        goals: state.goals.map(g => (g.id === action.payload.id ? action.payload : g))
      };
    case 'DELETE_GOAL':
      return { ...state, goals: state.goals.filter(g => g.id !== action.payload) };
    case 'ADD_HISTORY':
      return { ...state, history: [action.payload, ...state.history] };
    case 'UPDATE_HISTORY_DURATION':
      // This increases the duration of the current day's focus history
      const d = action.payload.date;
      const existing = state.history.find(h => h.date === d);
      if (existing) {
        return {
          ...state,
          history: state.history.map(h => 
            h.date === d ? { ...h, duration: h.duration + action.payload.secondsAdded } : h
          )
        };
      } else {
        return {
          ...state,
          history: [{
            id: `hist_${d}`,
            date: d,
            subject: 'Daily Focus',
            duration: action.payload.secondsAdded,
            startTime: d,
            endTime: d,
            completionStatus: 'Incomplete',
            pauseCount: 0,
            resumeCount: 0,
            notes: ''
          }, ...state.history]
        };
      }
    case 'ADD_EXAM':
      return { ...state, exams: [...state.exams, action.payload].sort((a,b) => a.date - b.date) };
    case 'UPDATE_EXAM':
      return { ...state, exams: state.exams.map(e => e.id === action.payload.id ? action.payload : e).sort((a,b) => a.date - b.date) };
    case 'DELETE_EXAM':
      return { ...state, exams: state.exams.filter(e => e.id !== action.payload) };
    case 'ADD_EXAM_STUDY_TIME':
      return {
        ...state,
        exams: state.exams.map(e => {
          if (e.subject.toLowerCase() === action.payload.subject.toLowerCase()) {
            return { ...e, completedHours: e.completedHours + (action.payload.secondsAdded / 3600) };
          }
          return e;
        })
      };
    case 'SUBMIT_EXAM_FEEDBACK':
      return {
        ...state,
        exams: state.exams.map(e => e.id === action.payload.examId ? { ...e, feedback: action.payload.feedback } : e)
      };
    case 'SET_AI_PLAN':
      return { ...state, aiPlan: action.payload };
    case 'START_TIMER':
      return { 
        ...state, 
        timerRunning: true, 
        timerStartTime: action.payload 
      };
    case 'PAUSE_TIMER':
      return { 
        ...state, 
        timerRunning: false, 
        timerRemaining: action.payload.remaining,
        timerStartTime: null
      };
    case 'RESET_TIMER':
      return { 
        ...state, 
        timerRunning: false, 
        timerRemaining: state.timerDuration,
        timerStartTime: null 
      };
    case 'SET_TIMER_MODE':
      return { 
        ...state, 
        timerMode: action.payload.mode, 
        timerDuration: action.payload.duration,
        timerRemaining: action.payload.duration,
        timerRunning: false,
        timerStartTime: null
      };
    case 'SYNC_TIMER':
      return {
        ...state,
        timerRemaining: action.payload.remaining
      };
    case 'EDIT_REMAINING_TIME':
      return {
        ...state,
        timerRemaining: action.payload
      };
    case 'TOGGLE_FOCUS_MODE':
      return {
        ...state,
        isFocusMode: action.payload
      };
    case 'SET_COMPLETION_PROMPT':
      return {
        ...state,
        showCompletionPrompt: action.payload
      };
    default:
      return state;
  }
}

const PlannerContext = createContext<{
  state: PlannerState;
  dispatch: React.Dispatch<PlannerAction>;
} | null>(null);

export function PlannerProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(plannerReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('mentora_planner_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      }
    } catch (e) {
      console.error('Failed to load planner state', e);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('mentora_planner_state', JSON.stringify(state));
  }, [state]);

  return (
    <PlannerContext.Provider value={{ state, dispatch }}>
      {children}
    </PlannerContext.Provider>
  );
}

export function usePlanner() {
  const context = useContext(PlannerContext);
  if (!context) {
    throw new Error('usePlanner must be used within a PlannerProvider');
  }
  return context;
}
