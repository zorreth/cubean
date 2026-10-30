'use client';

import { useState } from 'react';
import { Puzzle, Solve } from '@/db/schema';
import { Stats } from '@/components/stats/stats';

export function MyStats({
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
    <Stats
      puzzles={puzzles}
      solves={solves}
      selectedPuzzleId={selectedPuzzleId}
      onPuzzleChange={setSelectedPuzzleId}
    />
  );
}
