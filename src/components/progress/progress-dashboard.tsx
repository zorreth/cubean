'use client';

import { PuzzleSelect } from './puzzle-select';
import { Separator } from '@/components/ui/separator';
import { StatsCards } from './stats-cards';
import { SolvesChart } from './solves-chart';
import type { Puzzle, Solve } from '@/db/schema';
import { TimeDistributionChart } from './time-distribution-chart';
import { ActivityHeatmap } from './activity-heatmap';

interface ProgressDashboardProps {
  puzzles: Puzzle[];
  solves: Solve[];
  selectedPuzzleId: number | null;
  onPuzzleChange: (puzzleId: number) => void;
}

export function ProgressDashboard({
  puzzles,
  solves,
  selectedPuzzleId,
  onPuzzleChange,
}: ProgressDashboardProps) {
  const selectedSolves = solves.filter(
    (solve) => solve.puzzleId === selectedPuzzleId,
  );

  return (
    <div className="flex flex-col gap-4">
      <PuzzleSelect
        puzzles={puzzles}
        selectedPuzzleId={selectedPuzzleId}
        onPuzzleChange={onPuzzleChange}
      />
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
