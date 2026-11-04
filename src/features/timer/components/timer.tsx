'use client';

import { formatSolveTime } from '@/features/solves/utils/format-time';
import { getPenaltyAdjustedTime } from '@/features/solves/utils/penalties';
import { useSettingsStore } from '@/features/settings/store';
import { useSolvesStore } from '@/features/solves/store';
import { cn } from '@/lib/cn';

import { useTimerStateStore } from '../store';
import { ClockIcon } from './clock-icon';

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
        'font-semibold font-mono text-7xl md:text-9xl lg:text-7xl xl:text-[9em] transition-colors duration-200 select-none leading-none',
        timerState === 'preparing' && 'text-orange-400',
        timerState === 'ready' && 'text-green-400',
        timerState === 'inspection' && 'text-cyan-400',
      )}
    >
      {timerState === 'inspection' ? (
        Math.floor(elapsedMs / 1000)
      ) : timerState === 'running' || isSaving ? (
        isTimeHidden ? (
          <ClockIcon />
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
