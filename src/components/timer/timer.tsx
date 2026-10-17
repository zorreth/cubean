'use client';

import { cn } from '@/lib/utils';
import { useTimerStateStore } from '@/store/timer-state';
import { useEffect, useRef, useState } from 'react';

// How long (in ms) user has to press spacebar until the timer could start
const READY_TIME = 600;

export function Timer() {
  const [elapsedMs, setElapsedMs] = useState(0);

  const startedAt = useRef<Date | null>(null);
  const pressedAt = useRef<Date | null>(null);
  const pressTimeout = useRef<NodeJS.Timeout | null>(null);
  const timerInterval = useRef<NodeJS.Timeout | null>(null);

  const { timerState, setTimerState } = useTimerStateStore();

  useEffect(() => {
    const onKeydown = (e: KeyboardEvent) => {
      if (e.repeat || e.altKey || e.metaKey || e.ctrlKey) return;

      e.preventDefault();

      if (timerState === 'running' && timerInterval.current) {
        clearInterval(timerInterval.current);
        setTimerState('idle');
        return;
      }

      if (e.code === 'Space' && timerState === 'idle') {
        pressedAt.current = new Date();
        setTimerState('preparing');

        pressTimeout.current = setTimeout(() => {
          setTimerState('ready');
        }, READY_TIME);
      }
    };

    const onKeyup = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || !pressedAt.current) return;

      if (
        timerState === 'preparing' &&
        Date.now() - pressedAt.current.getTime() < READY_TIME &&
        pressTimeout.current
      ) {
        clearTimeout(pressTimeout.current);
        setTimerState('idle');
      }

      if (timerState === 'ready') {
        startedAt.current = new Date();
        setTimerState('running');

        timerInterval.current = setInterval(() => {
          if (startedAt.current) {
            setElapsedMs(Date.now() - startedAt.current?.getTime());
          }
        }, 10);
      }
    };

    window.addEventListener('keydown', onKeydown);
    window.addEventListener('keyup', onKeyup);

    return () => {
      window.removeEventListener('keydown', onKeydown);
      window.removeEventListener('keyup', onKeyup);
    };
  }, [timerState, pressedAt, startedAt, pressTimeout]);

  const roundedMs = Math.ceil(elapsedMs / 10) * 10;

  const minutes = Math.floor(roundedMs / 60_000);
  const seconds = Math.floor((roundedMs % 60_000) / 1_000);
  const milliseconds = Math.floor((roundedMs % 1_000) / 10);

  return (
    <span
      className={cn(
        'font-semibold font-mono text-[12em] transition-colors duration-200 pointer-events-none absolute top-1/2 -translate-y-1/2',
        timerState === 'preparing' && 'text-orange-400',
        timerState === 'ready' && 'text-green-400',
      )}
    >
      {minutes > 0 ? `${minutes}:${String(seconds).padStart(2, '0')}` : seconds}
      .{String(milliseconds).padStart(2, '0')}
    </span>
  );
}
