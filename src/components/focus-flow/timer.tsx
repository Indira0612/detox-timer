'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CircularProgress } from '@/components/focus-flow/circular-progress';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface TimerProps {
  initialMinutes: number;
}

export function Timer({ initialMinutes }: TimerProps) {
  const [totalSeconds, setTotalSeconds] = useState(initialMinutes * 60);
  const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  
  const notificationPermission = useRef<string>('default');

  useEffect(() => {
    if ('Notification' in window && Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        notificationPermission.current = permission;
      });
    }
  }, []);

  useEffect(() => {
    const newTotalSeconds = initialMinutes * 60;
    if (!isActive) { // Only reset if timer is not active
        setTotalSeconds(newTotalSeconds);
        setSecondsLeft(newTotalSeconds);
    } else {
        // If timer is active and duration is changed, update totalSeconds
        // and adjust secondsLeft proportionally.
        const progress = secondsLeft / totalSeconds;
        setTotalSeconds(newTotalSeconds);
        setSecondsLeft(Math.round(newTotalSeconds * progress));
    }
  }, [initialMinutes]);

  const showNotification = useCallback(() => {
    if (notificationPermission.current === 'granted') {
      new Notification('FocusFlow', {
        body: 'Your focus session has ended. Well done!',
      });
    }
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft <= 0 && isActive) {
      showNotification();
      setIsActive(false);
      // Ensure secondsLeft doesn't go negative and stops at 0
      setSecondsLeft(0);
    }

    const hours = Math.floor(secondsLeft / 3600);
    const minutes = Math.floor((secondsLeft % 3600) / 60);
    const seconds = secondsLeft % 60;

    if (hours > 0) {
        document.title = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} - FocusFlow`;
    } else {
        document.title = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} - FocusFlow`;
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, secondsLeft, showNotification]);

  const toggleTimer = useCallback(() => {
    if (secondsLeft <= 0) {
      setSecondsLeft(totalSeconds);
    }
    setIsActive(!isActive);
  }, [isActive, secondsLeft, totalSeconds]);
  
  const resetTimer = () => {
    setIsActive(false);
    setSecondsLeft(totalSeconds);
  };
  
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'Space' && event.target === document.body) {
        event.preventDefault();
        toggleTimer();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [toggleTimer]);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;
  const progress = totalSeconds > 0 ? (secondsLeft / totalSeconds) * 100 : 0;

  const displayTime = () => {
    if (totalSeconds >= 3600) {
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  return (
    <div className="relative w-64 h-64 flex flex-col items-center justify-center">
        <CircularProgress progress={progress} />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className="relative">
                <span className={`font-bold font-mono text-foreground tabular-nums tracking-tighter ${totalSeconds >= 3600 ? 'text-4xl' : 'text-6xl'}`}>
                    {displayTime()}
                </span>
            </div>
            <div className="mt-4 flex items-center gap-4">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 text-muted-foreground hover:text-foreground" onClick={resetTimer}>
                            <RotateCcw className="h-6 w-6" />
                            <span className="sr-only">Reset</span>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Reset</p>
                    </TooltipContent>
                </Tooltip>
                
                <Tooltip>
                    <TooltipTrigger asChild>
                         <Button
                            aria-label={isActive ? 'Pause timer' : 'Start timer'}
                            size="icon"
                            className="rounded-full h-20 w-20 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg scale-100 hover:scale-105 active:scale-100 transition-transform duration-200"
                            onClick={toggleTimer}
                        >
                            {isActive ? <Pause className="h-8 w-8 fill-primary-foreground" /> : <Play className="h-8 w-8 fill-primary-foreground ml-1" />}
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{isActive ? 'Pause' : 'Start'}</p>
                    </TooltipContent>
                </Tooltip>
            </div>
        </div>
    </div>
  );
}
