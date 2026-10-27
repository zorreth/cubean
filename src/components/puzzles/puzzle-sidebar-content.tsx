'use client';

import { Star } from 'lucide-react';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { toggleFavoritePuzzle } from '@/actions/puzzles';
import type { Puzzle } from '@/db/schema';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import { PuzzleDeleteButton } from './puzzle-delete-button';
import { PuzzleEditButton } from './puzzle-edit-button';
import { SolvesList } from '../solves/solves-list';
import { useSolvesStore } from '@/store/solves';
import { getAverageOf, getBestTime, getMeanTime, getTimes } from '@/lib/stats';
import { formatSolveTime } from '@/lib/solve';
import { AddPuzzleButton } from './add-puzzle-button';
import { PuzzleSelect } from './puzzle-select';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';

interface PuzzleSidebarContentProps {
  puzzles: Puzzle[];
  favoritePuzzleIds: Set<number>;
  onClose?: () => void;
}

export function PuzzleSidebarContent({
  puzzles,
  favoritePuzzleIds,
  onClose,
}: PuzzleSidebarContentProps) {
  const router = useRouter();

  const { data: session } = authClient.useSession();

  const solves = useSolvesStore((s) => s.solves);
  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);

  const puzzle = puzzles.find((puzzle) => puzzle.id === selectedPuzzleId);

  const isFavorite = puzzle ? favoritePuzzleIds.has(puzzle.id) : false;

  const times = getTimes(solves);

  const bestTime = getBestTime(times);
  const meanTime = getMeanTime(times);
  const ao5Time = getAverageOf(solves, 5);
  const ao12Time = getAverageOf(solves, 12);

  const stats = [
    {
      label: 'BEST',
      value: bestTime === null ? '—' : formatSolveTime(bestTime),
    },
    {
      label: 'MEAN',
      value: meanTime === null ? '—' : formatSolveTime(meanTime),
    },
    { label: 'AO5', value: ao5Time === null ? '—' : formatSolveTime(ao5Time) },
    {
      label: 'AO12',
      value: ao12Time === null ? '—' : formatSolveTime(ao12Time),
    },
  ];

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <div className="grid grid-cols-2 gap-2 p-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col gap-1 p-2 rounded-lg border bg-accent"
          >
            <span className="font-bold text-xs tracking-widest text-muted-foreground">
              {s.label}
            </span>
            <span className="text-lg font-mono">{s.value}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-2 px-4 pb-4">
        <div className="flex gap-1">
          <PuzzleSelect
            puzzles={puzzles}
            favoritePuzzleIds={favoritePuzzleIds}
          />

          {puzzle && session && !session.user.isAnonymous && (
            <>
              <AddPuzzleButton />

              <Button
                variant="secondary"
                size="icon"
                onClick={async () => {
                  await toggleFavoritePuzzle(puzzle.id);
                  router.refresh();
                }}
                aria-label={
                  isFavorite
                    ? 'Remove from favorites'
                    : 'Mark puzzle as favorite'
                }
              >
                <Star
                  className={
                    isFavorite ? 'text-yellow-400 fill-yellow-400' : ''
                  }
                />
              </Button>
            </>
          )}
        </div>
      </div>

      <Separator />

      <SolvesList bestTime={bestTime} puzzles={puzzles} />

      <div className="flex items-center justify-between border-t px-4 h-12">
        <span className="text-xs text-muted-foreground">
          {solves.length} solve
          {(solves.length === 0 || solves.length > 1) && 's'}
        </span>

        <div className="flex gap-2">
          {puzzle?.userId && (
            <>
              <PuzzleEditButton puzzle={puzzle} />
              <PuzzleDeleteButton puzzle={puzzle} onClose={onClose} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
