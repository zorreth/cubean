'use client';

import { formatSolveTime, getPenaltyAdjustedTime } from '@/lib/solve';
import { cn } from '@/lib/utils';
import { useSettingsStore } from '@/store/settings';
import { useSolvesStore } from '@/store/solves';
import { useTimerStateStore } from '@/store/timer-state';

interface TimerProps {
  elapsedMs: number;
  isSaving: boolean;
}

export function Timer({ elapsedMs, isSaving }: TimerProps) {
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
      )}
    >
      {timerState === 'running' || isSaving ? (
        isTimeHidden ? (
          'Solve!'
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
