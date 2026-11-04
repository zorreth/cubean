'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import type { Puzzle, Solve } from '@/db/schema';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { compareSolvesByCreation } from '@/features/solves/utils/comparison';

import { ActivityHeatmap } from './activity-heatmap';
import { PuzzleSelect } from './puzzle-select';
import { StatsCards } from './cards/stats-cards';
import { PuzzlesCards } from './cards/puzzles-cards';
import { SolvesChart } from './charts/solves-chart';
import { AllPuzzleSolvesChart } from './charts/all-puzzle-solves-chart';
import { TimeDistributionChart } from './charts/time-distribution-chart';
import { SolvesPerPuzzleChart } from './charts/solves-per-puzzle-chart';

interface StatisticsProps {
  puzzles: Puzzle[];
  solves: Solve[];
  selectedPuzzleId: number | null;
  onPuzzleChange: (puzzleId: number | null) => void;
}

export function Statistics({
  puzzles,
  solves,
  selectedPuzzleId,
  onPuzzleChange,
}: StatisticsProps) {
  const [timeRange, setTimeRange] = useState('all');

  const t = useTranslations('Stats');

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

  const timeRangeItems = [
    { label: t('filter.all'), value: 'all' },
    { label: t('filter.last100'), value: 'last-100' },
    { label: t('filter.last50'), value: 'last-50' },
    { label: t('filter.last20'), value: 'last-20' },
  ];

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
          onValueChange={(v) => setTimeRange(v || '')}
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

            <div className="grid grid-cols-1 gap-y-4 xl:gap-x-4 xl:grid-cols-3">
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

            <div className="grid grid-cols-1 gap-y-4 xl:gap-x-4 xl:grid-cols-3">
              <TimeDistributionChart solves={visibleSolves} />
              <ActivityHeatmap solves={selectedSolves} />
            </div>
          </>
        )
      ) : (
        <span className="text-center text-muted-foreground text-sm font-medium py-4">
          {t('noSolves')}
        </span>
      )}
    </div>
  );
}
