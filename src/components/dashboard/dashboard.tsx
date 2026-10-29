'use client';

import { PuzzleSelect } from './puzzle-select';
import { StatsCards } from './cards/stats-cards';
import { SolvesChart } from './charts/solves-chart';
import type { Puzzle, Solve } from '@/db/schema';
import { TimeDistributionChart } from './charts/time-distribution-chart';
import { ActivityHeatmap } from './activity-heatmap';
import { SolvesPerPuzzleChart } from './charts/solves-per-puzzle-chart';
import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from '@/components/ui/select';
import { compareSolvesByCreation } from '@/lib/solve';
import { AllPuzzleSolvesChart } from './charts/all-puzzle-solves-chart';
import { PuzzlesCards } from './cards/puzzles-cards';

interface DashboardProps {
  puzzles: Puzzle[];
  solves: Solve[];
  selectedPuzzleId: number | null;
  onPuzzleChange: (puzzleId: number | null) => void;
}

const timeRangeItems = [
  { label: 'All solves', value: 'all' },
  { label: 'Last 100', value: 'last-100' },
  { label: 'Last 50', value: 'last-50' },
  { label: 'Last 20', value: 'last-20' },
] as const;

type TimeRange = (typeof timeRangeItems)[number]['value'];

export function Dashboard({
  puzzles,
  solves,
  selectedPuzzleId,
  onPuzzleChange,
}: DashboardProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>('all');

  const activePuzzleId = puzzles.some(
    (puzzle) => puzzle.id === selectedPuzzleId,
  )
    ? selectedPuzzleId
    : null;

  const selectedSolves = solves
    .filter(
      (solve) => activePuzzleId === null || solve.puzzleId === activePuzzleId,
    )
    .sort(compareSolvesByCreation);

  const rangeSize =
    timeRange === 'all'
      ? selectedSolves.length
      : Number(timeRange.replace('last-', ''));

  const visibleSolves = selectedSolves.slice(-rangeSize);

  return (
    <div className="flex flex-col gap-4">
      <div className="sticky top-0 z-20 -mx-6 flex min-w-0 flex-col md:flex-row gap-3 border-b bg-background/95 px-6 py-3 backdrop-blur">
        <PuzzleSelect
          puzzles={puzzles}
          selectedPuzzleId={selectedPuzzleId}
          onPuzzleChange={onPuzzleChange}
        />

        <Select
          value={timeRange}
          onValueChange={(v) => setTimeRange(v as TimeRange)}
          items={timeRangeItems}
        >
          <SelectTrigger className="w-full md:max-w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {timeRangeItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      {visibleSolves.length > 0 ? (
        activePuzzleId === null ? (
          <>
            <PuzzlesCards puzzles={puzzles} solves={visibleSolves} />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <SolvesPerPuzzleChart solves={visibleSolves} puzzles={puzzles} />
              <ActivityHeatmap solves={solves} />
            </div>

            <AllPuzzleSolvesChart
              solves={solves}
              puzzles={puzzles}
              sliceEnd={rangeSize}
            />
          </>
        ) : (
          <>
            <StatsCards solves={visibleSolves} />
            <SolvesChart
              solves={selectedSolves}
              puzzles={puzzles}
              sliceEnd={rangeSize}
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <TimeDistributionChart solves={visibleSolves} />
              <ActivityHeatmap solves={selectedSolves} />
            </div>
          </>
        )
      ) : (
        <strong className="text-center">No solves found</strong>
      )}
    </div>
  );
}
