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
    if (!isActive) { // Only reset if timer is not active
        const newTotalSeconds = initialMinutes * 60;
        setTotalSeconds(newTotalSeconds);
        setSecondsLeft(newTotalSeconds);
    }
  }, [initialMinutes, isActive]);

  const showNotification = useCallback(() => {
    if (notificationPermission.current === 'granted') {
      new Notification('FocusFlow', {
        body: 'Your detox session has ended. Well done!',
      });
    }
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isActive) {
      showNotification();
      setIsActive(false);
    }

    document.title = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')} - FocusFlow`;

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, secondsLeft, showNotification]);

  const toggleTimer = useCallback(() => {
    if (secondsLeft === 0) {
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

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const progress = totalSeconds > 0 ? (secondsLeft / totalSeconds) * 100 : 0;

  return (
    <div className="relative w-64 h-64 flex flex-col items-center justify-center">
        <CircularProgress progress={progress} />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className="relative">
                <span className="text-6xl font-bold font-mono text-foreground tabular-nums tracking-tighter">
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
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
