import { useState, useEffect } from 'react';

/**
 * useCountdown - A custom hook for a countdown timer.
 * @param {number} initialSeconds - The starting time in seconds.
 * @returns {object} { minutes, seconds, isCritical, isExpired, resetTimer }
 */
export const useCountdown = (initialSeconds = 900) => { // 15 mins default
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  
  useEffect(() => {
    if (timeLeft <= 0) return;
    
    const intervalId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    
    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  // Critical typically means less than 1 minute remaining (user requested redness/shake)
  const isCritical = timeLeft > 0 && timeLeft <= 60;
  const isExpired = timeLeft <= 0;

  const resetTimer = () => {
    setTimeLeft(initialSeconds);
  };

  // Format as MM and SS
  const formattedMinutes = minutes.toString().padStart(2, '0');
  const formattedSeconds = seconds.toString().padStart(2, '0');

  return {
    timeLeft,
    minutes: formattedMinutes,
    seconds: formattedSeconds,
    isCritical,
    isExpired,
    resetTimer
  };
};
