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

  return (
    <ProgressDashboard
      puzzles={puzzles}
      solves={solves}
      selectedPuzzleId={selectedPuzzleId}
      onPuzzleChange={setSelectedPuzzleId}
    />
  );
}
