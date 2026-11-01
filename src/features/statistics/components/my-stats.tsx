'use client';

import { useState } from 'react';

import type { Puzzle, Solve } from '@/db/schema';

import { Statistics } from './statistics';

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
    <Statistics
      puzzles={puzzles}
      solves={solves}
      selectedPuzzleId={selectedPuzzleId}
      onPuzzleChange={setSelectedPuzzleId}
    />
  );
}
