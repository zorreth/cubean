'use client';

import { useState } from 'react';
import { Puzzle, Solve } from '@/db/schema';
import { Progress } from '@/components/progress/progress';

export function MyProgress({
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
    <Progress
      puzzles={puzzles}
      solves={solves}
      selectedPuzzleId={selectedPuzzleId}
      onPuzzleChange={setSelectedPuzzleId}
    />
  );
}
