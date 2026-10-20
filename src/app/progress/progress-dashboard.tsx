'use client';

import { useSyncExternalStore, useEffect } from 'react';
import { PuzzleSelect } from './puzzle-select';
import { Separator } from '@/components/ui/separator';
import { StatsCards } from './stats-cards';
import { SolvesChart } from './solves-chart';
import type { Puzzle, Solve } from '@/db/schema';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { TimeDistributionChart } from './time-distribution-chart';
import { ActivityHeatmap } from './activity-heatmap';

interface ProgressDashboardProps {
  puzzles: Puzzle[];
  solves: Solve[];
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
    <div className="flex flex-col gap-4">
      <PuzzleSelect puzzles={puzzles} />
      <Separator />
      <StatsCards solves={selectedSolves} />
      <SolvesChart solves={selectedSolves} puzzles={puzzles} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <TimeDistributionChart solves={selectedSolves} />
        <ActivityHeatmap solves={selectedSolves} />
      </div>
    </div>
  );
}
