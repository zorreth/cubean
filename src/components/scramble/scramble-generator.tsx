'use client';

import { useCallback, useEffect } from 'react';
import { Shuffle } from 'lucide-react';
import { Button } from '../ui/button';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { Skeleton } from '../ui/skeleton';
import { puzzle } from '@/db/schema';
import { generateScramble } from '@/actions/scramble';
import { useScrambleStore } from '@/store/scramble';
import { useTimerStateStore } from '@/store/timer-state';
import { cn } from '@/lib/utils';

interface ScrambleGeneratorProps {
  puzzles: (typeof puzzle.$inferSelect)[];
}

export function ScrambleGenerator({ puzzles }: ScrambleGeneratorProps) {
  const { scramble, setScramble, isLoading, setIsLoading } = useScrambleStore();

  const timerState = useTimerStateStore((s) => s.timerState);

  const updateScramble = useCallback(
    async (event: string | null) => {
      if (!event) {
        setScramble(null);
        return;
      }

      setIsLoading(true);

      try {
        const nextScramble = await generateScramble(event);
        setScramble(nextScramble);
      } catch (error) {
        console.error(error);
      }

      setIsLoading(false);
    },
    [setIsLoading, setScramble],
  );

  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);
  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  useEffect(() => {
    updateScramble(selectedPuzzle?.scrambleType ?? null);
  }, [selectedPuzzle?.scrambleType, updateScramble]);

  if (!selectedPuzzle?.scrambleType) {
    return null;
  }

  return (
    <div
      className={cn(
        'flex flex-col items-center gap-4',
        timerState === 'running' && 'hidden',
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
        <Shuffle /> New scramble
      </Button>
    </div>
  );
}
