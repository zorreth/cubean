'use client';

import { useState } from 'react';
import { Puzzle, Solve } from '@/db/schema';
import { ProgressDashboard } from '@/components/progress/progress-dashboard';

export function ProfileProgress({
  puzzles,
  solves,
}: {
  puzzles: Puzzle[];
  solves: Solve[];
}) {
  const [selectedPuzzleId, setSelectedPuzzleId] = useState<number | null>(
    puzzles[0]?.id ?? null,
  );

  const activePuzzleId = puzzles.some(
    (puzzle) => puzzle.id === selectedPuzzleId,
  )
    ? selectedPuzzleId
    : (puzzles[0]?.id ?? null);

  if (activePuzzleId === null) {
    return <span>No puzzle selected</span>;
  }

  return (
    <ProgressDashboard
      puzzles={puzzles}
      solves={solves}
      selectedPuzzleId={selectedPuzzleId}
      onPuzzleChange={setSelectedPuzzleId}
    />
  );
}
