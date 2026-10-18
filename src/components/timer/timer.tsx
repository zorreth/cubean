'use client';

import { cn } from '@/lib/utils';
import { useTimerStateStore } from '@/store/timer-state';

interface TimerProps {
  elapsedMs: number;
}

export function Timer({ elapsedMs }: TimerProps) {
  const timerState = useTimerStateStore((s) => s.timerState);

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
