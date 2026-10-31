'use client';

import { useTranslations } from 'next-intl';

import { cn } from '@/lib/cn';

import { useTimerStateStore } from '../store';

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
