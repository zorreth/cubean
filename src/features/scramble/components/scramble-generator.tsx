'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Shuffle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useSelectedPuzzleStore } from '@/features/puzzles/store';
import { useTimerStateStore } from '@/features/timer/store';
import type { Puzzle } from '@/db/schema';
import { cn } from '@/lib/cn';

import { useScrambleStore } from '../store';

export function ScrambleGenerator({ puzzles }: { puzzles: Puzzle[] }) {
  const { scramble, isLoading, updateScramble } = useScrambleStore();

  const timerState = useTimerStateStore((s) => s.timerState);

  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);
  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const t = useTranslations('Timer');

  useEffect(() => {
    updateScramble(selectedPuzzle?.scrambleType ?? null).catch((error) =>
      console.error('Failed to generate scramble', error),
    );
  }, [selectedPuzzle?.scrambleType, updateScramble]);

  if (!selectedPuzzle?.scrambleType) {
    return null;
  }

  return (
    <div
      className={cn(
        'flex flex-col items-center gap-4',
        (timerState === 'running' || timerState === 'inspection') && 'hidden',
      )}
    >
      {isLoading ? (
        <Skeleton className="w-40 h-7" />
      ) : (
        <span className="font-mono font-semibold text-xl text-center px-4 select-none">
          {scramble}
        </span>
      )}

      <Button
        variant="ghost"
        onClick={() => updateScramble(selectedPuzzle.scrambleType)}
        onPointerDown={(e) => e.stopPropagation()}
        disabled={isLoading}
      >
        <Shuffle /> {t('newScramble')}
      </Button>
    </div>
  );
}
