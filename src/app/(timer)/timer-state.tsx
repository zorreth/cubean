'use client';

import { useTimerStateStore } from '@/store/timer-state';
import { cn } from '@/lib/utils';

export function TimerState() {
  const timerState = useTimerStateStore((s) => s.timerState);

  return (
    <span
      className={cn(
        'font-mono text-xs text-muted-foreground select-none',
        timerState === 'running' && 'hidden',
      )}
    >
      {timerState === 'idle'
        ? 'hold SPACE / tap & hold to start'
        : timerState === 'preparing'
          ? 'keep holding...'
          : 'release!'}
    </span>
  );
}
