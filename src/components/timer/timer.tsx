'use client';

import { formatSolveTime } from '@/lib/solve';
import { cn } from '@/lib/utils';
import { useSolvesStore } from '@/store/solves';
import { useTimerStateStore } from '@/store/timer-state';

interface TimerProps {
  elapsedMs: number;
  hasCompletedSolve: boolean;
  isSaving: boolean;
}

export function Timer({ elapsedMs, hasCompletedSolve, isSaving }: TimerProps) {
  const timerState = useTimerStateStore((s) => s.timerState);
  const solves = useSolvesStore((s) => s.solves);

  const latestSolve = hasCompletedSolve ? solves[0] : null;

  return (
    <span
      className={cn(
        'font-semibold font-mono text-[12em] transition-colors duration-200 select-none absolute top-1/2 -translate-y-1/2',
        timerState === 'preparing' && 'text-orange-400',
        timerState === 'ready' && 'text-green-400',
      )}
    >
      {timerState === 'running' || isSaving ? (
        formatSolveTime(elapsedMs)
      ) : latestSolve ? (
        latestSolve.penalty === 'dnf' ? (
          <s>DNF</s>
        ) : (
          <>
            {formatSolveTime(
              latestSolve.penalty === 'plus_two'
                ? latestSolve.time + 2000
                : latestSolve.time,
            )}
            {latestSolve.penalty === 'plus_two' && '+'}
          </>
        )
      ) : (
        '0.00'
      )}
    </span>
  );
}
