'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronsUpDown, Shuffle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useSelectedPuzzleStore } from '@/features/puzzles/store';
import { useTimerStateStore } from '@/features/timer/store';
import type { Puzzle } from '@/db/schema';
import { cn } from '@/lib/cn';

import { useScrambleStore } from '../store';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';

const LENGTH_THRESHOLD = 80;

export function ScrambleGenerator({ puzzles }: { puzzles: Puzzle[] }) {
  const { scramble, isLoading, updateScramble } = useScrambleStore();

  const timerState = useTimerStateStore((s) => s.timerState);

  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);
  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);
  const scrambleType = selectedPuzzle?.scrambleType ?? null;

  const t = useTranslations('Timer');

  useEffect(() => {
    updateScramble(scrambleType).catch((error) =>
      console.error('Failed to generate scramble', error),
    );
  }, [scrambleType, updateScramble]);

  if (!scrambleType) {
    return null;
  }

  const isLong = scramble ? scramble.length > LENGTH_THRESHOLD : false;

  return (
    <div
      className={cn(
        'flex flex-col items-center gap-4',
        (timerState === 'running' || timerState === 'inspection') && 'hidden',
      )}
    >
      {isLoading ? (
        <Skeleton className="h-7 w-full rounded-lg" />
      ) : (
        scramble && (
          <span className="font-mono font-semibold text-xl text-center px-4 select-none">
            {isLong ? scramble.substring(0, LENGTH_THRESHOLD) + '…' : scramble}
          </span>
        )
      )}

      <div className="flex gap-1">
        <Button
          variant="ghost"
          onClick={() => updateScramble(scrambleType)}
          onPointerDown={(e) => e.stopPropagation()}
          disabled={isLoading}
        >
          <Shuffle /> {t('newScramble')}
        </Button>

        {isLong && (
          <Dialog>
            <DialogTrigger
              render={
                <Button
                  variant="ghost"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <ChevronsUpDown /> {t('expand')}
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('scramble')}</DialogTitle>
              </DialogHeader>

              <div className="min-w-0 flex-1 rounded-md bg-muted border p-3 font-mono text-sm wrap-break-word select-all">
                {scramble}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}
