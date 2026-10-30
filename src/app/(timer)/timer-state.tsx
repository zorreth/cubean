'use client';

import { useTimerStateStore } from '@/store/timer-state';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

export function TimerState() {
  const timerState = useTimerStateStore((s) => s.timerState);

  const t = useTranslations('Timer.state');

  return (
    <span
      className={cn(
        'font-mono text-xs text-muted-foreground select-none',
        timerState === 'running' && 'hidden',
      )}
    >
      {timerState !== 'running' && t(timerState)}
    </span>
  );
}
