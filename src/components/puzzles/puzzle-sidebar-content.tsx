'use client';

import { Star } from 'lucide-react';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { toggleFavoritePuzzle } from '@/actions/puzzles';
import type { Puzzle } from '@/db/schema';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import { SolvesList } from '../solves/solves-list';
import { useSolvesStore } from '@/store/solves';
import { getAverageOf, getBestTime, getMeanTime, getTimes } from '@/lib/stats';
import { formatSolveTime } from '@/lib/solve';
import { PuzzleSelect } from './puzzle-select';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { PuzzleActions } from './puzzle-actions';
import { useTranslations } from 'next-intl';

interface PuzzleSidebarContentProps {
  puzzles: Puzzle[];
  favoritePuzzleIds: Set<number>;
}

export function PuzzleSidebarContent({
  puzzles,
  favoritePuzzleIds,
}: PuzzleSidebarContentProps) {
  const router = useRouter();

  const t = useTranslations('PuzzleSidebar');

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
      label: t('best'),
      value: bestTime === null ? '—' : formatSolveTime(bestTime),
    },
    {
      label: t('mean'),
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
        <div className="flex gap-1 min-w-0">
          <PuzzleSelect
            puzzles={puzzles}
            favoritePuzzleIds={favoritePuzzleIds}
          />

          {puzzle && session && !session.user.isAnonymous && (
            <>
              <Button
                variant="secondary"
                size="icon"
                onClick={async () => {
                  await toggleFavoritePuzzle(puzzle.id);
                  router.refresh();
                }}
                aria-label={
                  isFavorite ? t('removeFavorites') : t('addFavorites')
                }
              >
                <Star
                  className={
                    isFavorite ? 'text-yellow-400 fill-yellow-400' : ''
                  }
                />
              </Button>

              <PuzzleActions puzzle={puzzle} />
            </>
          )}
        </div>
      </div>

      <Separator />

      <SolvesList bestTime={bestTime} puzzles={puzzles} />

      <span className="p-3 border-t text-xs text-muted-foreground">
        {t('solves', { count: solves.length })}
      </span>
    </div>
  );
}
