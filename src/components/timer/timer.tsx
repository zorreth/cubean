'use client';

import { formatSolveTime } from '@/lib/solve';
import { cn } from '@/lib/utils';
import { useTimerStateStore } from '@/store/timer-state';

interface TimerProps {
  elapsedMs: number;
}

export function Timer({ elapsedMs }: TimerProps) {
  const timerState = useTimerStateStore((s) => s.timerState);

  return (
    <span
      className={cn(
        'font-semibold font-mono text-[12em] transition-colors duration-200 select-none absolute top-1/2 -translate-y-1/2',
        timerState === 'preparing' && 'text-orange-400',
        timerState === 'ready' && 'text-green-400',
      )}
    >
      {formatSolveTime(elapsedMs)}
    </span>
  );
}
