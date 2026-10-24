'use client';

import { useState } from 'react';
import { Puzzle, Solve } from '@/db/schema';
import { Dashboard } from '@/components/dashboard/dashboard';

export function MyDashboard({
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
    <Dashboard
      puzzles={puzzles}
      solves={solves}
      selectedPuzzleId={selectedPuzzleId}
      onPuzzleChange={setSelectedPuzzleId}
    />
  );
}
