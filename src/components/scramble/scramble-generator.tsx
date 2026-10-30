'use client';

import { useEffect } from 'react';
import { Shuffle } from 'lucide-react';
import { Button } from '../ui/button';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { Skeleton } from '../ui/skeleton';
import type { Puzzle } from '@/db/schema';
import { useScrambleStore } from '@/store/scramble';
import { useTimerStateStore } from '@/store/timer-state';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

interface ScrambleGeneratorProps {
  puzzles: Puzzle[];
}

export function ScrambleGenerator({ puzzles }: ScrambleGeneratorProps) {
  const { scramble, updateScramble, isLoading } = useScrambleStore();

  const timerState = useTimerStateStore((s) => s.timerState);

  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);
  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const t = useTranslations('Timer');

  useEffect(() => {
    updateScramble(selectedPuzzle?.scrambleType ?? null).catch((error) =>
      console.log('Failed to generate scramble', error),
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
      >
        <Shuffle /> {t('newScramble')}
      </Button>
    </div>
  );
}
