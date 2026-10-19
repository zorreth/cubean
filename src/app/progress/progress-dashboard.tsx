'use client';

import { PuzzleSelect } from './puzzle-select';
import { Separator } from '@/components/ui/separator';
import { StatsCards } from './stats-cards';
import { SolvesChart } from './solves-chart';
import { puzzle, solve } from '@/db/schema';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { useSyncExternalStore, useEffect } from 'react';

interface ProgressDashboardProps {
  puzzles: (typeof puzzle.$inferSelect)[];
  solves: (typeof solve.$inferSelect)[];
}

export function ProgressDashboard({ puzzles, solves }: ProgressDashboardProps) {
  const { selectedPuzzleId, selectPuzzle } = useSelectedPuzzleStore();

  const hasHydrated = useSyncExternalStore(
    (onStoreChange) =>
      useSelectedPuzzleStore.persist.onFinishHydration(onStoreChange),
    () => useSelectedPuzzleStore.persist.hasHydrated(),
    () => false,
  );

  useEffect(() => {
    if (hasHydrated && selectedPuzzleId === null && puzzles.length > 0) {
      selectPuzzle(puzzles[0].id);
    }
  }, [hasHydrated, selectedPuzzleId, puzzles, selectPuzzle]);

  const selectedSolves = solves.filter(
    (solve) => solve.puzzleId === selectedPuzzleId,
  );

  return (
    <>
      <PuzzleSelect puzzles={puzzles} />
      <Separator className="mb-4" />
      <StatsCards solves={selectedSolves} />
      <SolvesChart solves={selectedSolves} />
    </>
  );
}
