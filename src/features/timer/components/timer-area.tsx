'use client';

import { useTranslations } from 'next-intl';
import { Trophy } from 'lucide-react';

import { cn } from '@/lib/cn';
import type { Puzzle } from '@/db/schema';
import { Badge } from '@/components/ui/badge';
import { ScrambleGenerator } from '@/features/scramble/components/scramble-generator';
import { ScramblePreview } from '@/features/scramble/components/scramble-preview';
import { useScrambleStore } from '@/features/scramble/store';
import { useSelectedPuzzleStore } from '@/features/puzzles/store';

import { TimerState } from './timer-state';
import { Timer } from './timer';
import { useTimer } from '../use-timer';

export function TimerArea({ puzzles }: { puzzles: Puzzle[] }) {
  const { selectedPuzzleId } = useSelectedPuzzleStore();
  const { scramble, isLoading } = useScrambleStore();

  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const {
    elapsedMs,
    timerState,
    isSaving,
    showBestBadge,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
  } = useTimer({
    scrambleType: selectedPuzzle?.scrambleType ?? null,
  });

  const t = useTranslations('Timer');

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      className="flex-1 flex flex-col py-8 justify-between items-center relative"
    >
      <ScrambleGenerator puzzles={puzzles} />

      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2">
        <Timer elapsedMs={elapsedMs} isSaving={isSaving} />

        {timerState !== 'running' && (
          <Badge
            className={cn(
              'absolute top-full left-1/2 -translate-x-1/2 mt-4 text-sm transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none',
              showBestBadge
                ? 'translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-2 opacity-0',
            )}
          >
            <Trophy /> {t('newBest')}
          </Badge>
        )}
      </div>

      <div className="flex flex-col gap-2 items-center mt-auto">
        <ScramblePreview
          puzzle={selectedPuzzle ?? null}
          scramble={scramble}
          size="md"
          className={
            timerState === 'running' || timerState === 'inspection' || isLoading
              ? 'hidden'
              : undefined
          }
        />
        <TimerState />
      </div>
    </div>
  );
}
