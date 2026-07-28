'use client';

import { useState, useEffect } from 'react';

export function useRealTime() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  // Format like "May 24, 2024"
  const dateString = now.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return {
    now,
    timeString,
    dateString,
    day: now.getDate(),
    month: now.getMonth(),
    year: now.getFullYear(),
  };
}
