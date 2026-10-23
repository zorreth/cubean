'use client';

import { Puzzle, Solve } from '@/db/schema';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { ProgressDashboard } from '@/components/progress/progress-dashboard';

export function MyProgress({
  puzzles,
  solves,
}: {
  puzzles: Puzzle[];
  solves: Solve[];
}) {
  const { selectedPuzzleId, selectPuzzle } = useSelectedPuzzleStore();

  return (
    <ProgressDashboard
      puzzles={puzzles}
      solves={solves}
      selectedPuzzleId={selectedPuzzleId}
      onPuzzleChange={selectPuzzle}
    />
  );
}
