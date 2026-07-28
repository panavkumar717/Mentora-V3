'use client';

import { useEffect, useRef, useCallback } from 'react';
import { usePlanner } from '../context/PlannerContext';

export function useTimer() {
  const { state, dispatch } = usePlanner();
  const { timerRunning, timerStartTime, timerRemaining, timerDuration, tasks } = state;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const requestNotificationPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  };

  const showNotification = (title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body });
    } else {
      console.log(`Notification: ${title} - ${body}`);
    }
  };

  const playChime = () => {
    try {
      const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
      audio.volume = 0.5;
      audio.play().catch(e => console.error("Audio play failed:", e));
    } catch (e) {
      console.error(e);
    }
  };

  const syncTimer = useCallback(() => {
    if (!timerRunning || !timerStartTime) return;
    
    const now = Date.now();
    const elapsedSeconds = Math.floor((now - timerStartTime) / 1000);
    if (elapsedSeconds <= 0) return;

    const newRemaining = Math.max(0, timerRemaining - elapsedSeconds);
    
    // Only accumulate study time if it's not a break
    if (!state.timerMode.includes('Break')) {
      const d = new Date();
      d.setHours(0,0,0,0);
      dispatch({ 
        type: 'UPDATE_HISTORY_DURATION', 
        payload: { date: d.getTime(), secondsAdded: elapsedSeconds } 
      });

      const activeTask = tasks.find(t => t.status === 'In Progress');
      if (activeTask) {
        dispatch({
          type: 'ADD_EXAM_STUDY_TIME',
          payload: { subject: activeTask.title, secondsAdded: elapsedSeconds }
        });
        // Try tag as well just in case
        dispatch({
          type: 'ADD_EXAM_STUDY_TIME',
          payload: { subject: activeTask.tag, secondsAdded: elapsedSeconds }
        });
      }
    }
    
    if (newRemaining === 0) {
      // Timer finished
      playChime();
      showNotification('Timer Finished!', 'Your focus session is complete.');
      dispatch({ type: 'PAUSE_TIMER', payload: { now, remaining: 0 } });
      dispatch({ type: 'SET_COMPLETION_PROMPT', payload: true });
    } else {
      dispatch({ type: 'SYNC_TIMER', payload: { remaining: newRemaining } });
      dispatch({ type: 'START_TIMER', payload: now });
    }
  }, [timerRunning, timerStartTime, timerRemaining, tasks, dispatch]);

  useEffect(() => {
    if (timerRunning) {
      intervalRef.current = setInterval(syncTimer, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [timerRunning, syncTimer]);

  const toggleTimer = async () => {
    await requestNotificationPermission();
    if (timerRunning) {
      dispatch({ 
        type: 'PAUSE_TIMER', 
        payload: { now: Date.now(), remaining: timerRemaining } 
      });
    } else {
      dispatch({ type: 'START_TIMER', payload: Date.now() });
    }
  };

  const setMode = (mode: string) => {
    let duration = 25 * 60;
    if (mode === 'Pomodoro') duration = 25 * 60;
    else if (mode === 'Short Break') duration = 5 * 60;
    else if (mode === 'Long Break') duration = 15 * 60;
    else if (mode.startsWith('Break ')) duration = Number(mode.split(' ')[1]) * 60;
    else if (!isNaN(Number(mode))) duration = Number(mode) * 60;
    
    dispatch({ type: 'SET_TIMER_MODE', payload: { mode, duration } });
  };

  const formattedTime = () => {
    const m = Math.floor(timerRemaining / 60);
    const s = timerRemaining % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return {
    toggleTimer,
    setMode,
    formattedTime,
    timerRunning,
    timerMode: state.timerMode
  };
}
