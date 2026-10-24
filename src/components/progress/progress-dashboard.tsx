'use client';

import { PuzzleSelect } from './puzzle-select';
import { Separator } from '@/components/ui/separator';
import { StatsCards } from './stats-cards';
import { SolvesChart } from './solves-chart';
import type { Puzzle, Solve } from '@/db/schema';
import { TimeDistributionChart } from './time-distribution-chart';
import { ActivityHeatmap } from './activity-heatmap';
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

interface ProgressDashboardProps {
  puzzles: Puzzle[];
  solves: Solve[];
  selectedPuzzleId: number | null;
  onPuzzleChange: (puzzleId: number) => void;
}

const timeRangeItems = [
  { label: 'All solves', value: 'all' },
  { label: 'Last 100', value: 'last-100' },
  { label: 'Last 50', value: 'last-50' },
  { label: 'Last 20', value: 'last-20' },
] as const;

type TimeRange = (typeof timeRangeItems)[number]['value'];

export function ProgressDashboard({
  puzzles,
  solves,
  selectedPuzzleId,
  onPuzzleChange,
}: ProgressDashboardProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>('all');

  const selectedSolves = solves
    .filter((solve) => solve.puzzleId === selectedPuzzleId)
    .sort(compareSolvesByCreation);

  const rangeSize =
    timeRange === 'all'
      ? selectedSolves.length
      : Number(timeRange.replace('last-', ''));

  const visibleSolves =
    timeRange === 'all' ? selectedSolves : selectedSolves.slice(0, rangeSize);

  return (
    <div className="flex flex-col gap-4">
      <div className="sticky top-0 z-20 -mx-6 flex gap-2 border-b bg-background/95 px-6 py-3 backdrop-blur ">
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
          <SelectTrigger className="w-full max-w-48">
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

      <StatsCards solves={visibleSolves} />
      <SolvesChart solves={visibleSolves} puzzles={puzzles} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <TimeDistributionChart solves={visibleSolves} />
        <ActivityHeatmap solves={visibleSolves} />
      </div>
    </div>
  );
}
