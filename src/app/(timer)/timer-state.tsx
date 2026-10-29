'use client';

import { useTimerStateStore } from '@/store/timer-state';
import { cn } from '@/lib/utils';

export function TimerState() {
  const timerState = useTimerStateStore((s) => s.timerState);

  let state = '';

  switch (timerState) {
    case 'idle':
      state = 'hold SPACE / tap & hold to start';
      break;
    case 'inspection':
      state = 'inspection...';
      break;
    case 'preparing':
      state = 'keep holding...';
      break;
    case 'ready':
      state = 'release!';
      break;
  }

  return (
    <span
      className={cn(
        'font-mono text-xs text-muted-foreground select-none',
        timerState === 'running' && 'hidden',
      )}
    >
      {state}
    </span>
  );
}
