'use client';

import { TimerIcon } from 'lucide-react';

import {
  formatSolveTime,
  getPenaltyAdjustedTime,
} from '@/features/solves/utils';
import { useSettingsStore } from '@/features/settings/store';
import { useSolvesStore } from '@/features/solves/store';
import { cn } from '@/lib/cn';

import { useTimerStateStore } from '../store';

export function Timer({
  elapsedMs,
  isSaving,
}: {
  elapsedMs: number;
  isSaving: boolean;
}) {
  const timerState = useTimerStateStore((s) => s.timerState);
  const solves = useSolvesStore((s) => s.solves);

  const isTimeHidden = useSettingsStore((s) => s.isTimeHidden);

  const latestSolve = solves[0] ?? null;
  const adjustedLatestTime = latestSolve
    ? getPenaltyAdjustedTime(latestSolve)
    : null;

  return (
    <span
      className={cn(
        'font-semibold font-mono text-9xl xl:text-[12em] transition-colors duration-200 select-none leading-none',
        timerState === 'preparing' && 'text-orange-400',
        timerState === 'ready' && 'text-green-400',
        timerState === 'inspection' && 'text-cyan-400',
      )}
    >
      {timerState === 'inspection' ? (
        Math.floor(elapsedMs / 1000)
      ) : timerState === 'running' || isSaving ? (
        isTimeHidden ? (
          <TimerIcon size={140} />
        ) : (
          formatSolveTime(elapsedMs)
        )
      ) : latestSolve ? (
        adjustedLatestTime === null ? (
          <s>DNF</s>
        ) : (
          <>
            {formatSolveTime(adjustedLatestTime)}
            {latestSolve.penalty === 'plus_two' && '+'}
          </>
        )
      ) : (
        '0.00'
      )}
    </span>
  );
}
