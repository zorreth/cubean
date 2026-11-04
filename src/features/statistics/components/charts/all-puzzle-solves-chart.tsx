'use client';

import { useTranslations } from 'next-intl';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { compareSolvesByCreation } from '@/features/solves/utils/comparison';
import { getPenaltyAdjustedTime } from '@/features/solves/utils/penalties';
import { formatSolveTime } from '@/features/solves/utils/format-time';
import type { Puzzle, Solve } from '@/db/schema';

interface SolvesChartProps {
  solves: Solve[];
  puzzles: Puzzle[];
  sliceEnd?: number;
}

export function AllPuzzleSolvesChart({
  solves,
  puzzles,
  sliceEnd = 0,
}: SolvesChartProps) {
  const t = useTranslations('Stats.allPuzzleSolvesChart');
  const puzzleT = useTranslations('Puzzle.names');

  const sortedSolves = [...solves].sort(compareSolvesByCreation);

  const chartConfig = Object.fromEntries(
    puzzles.map((puzzle) => [
      `puzzle-${puzzle.id}`,
      { label: puzzle.name, color: puzzle.color },
    ]),
  ) satisfies ChartConfig;

  const solvesByPuzzle = new Map<number, Solve[]>();
  for (const puzzle of puzzles) {
    solvesByPuzzle.set(puzzle.id, []);
  }
  for (const solve of sortedSolves) {
    if (!solvesByPuzzle.has(solve.puzzleId)) {
      solvesByPuzzle.set(solve.puzzleId, []);
    }
    solvesByPuzzle.get(solve.puzzleId)!.push(solve);
  }

  let maxSolves = 0;
  for (const puzzleSolves of Array.from(solvesByPuzzle.values())) {
    if (puzzleSolves.length > maxSolves) {
      maxSolves = puzzleSolves.length;
    }
  }

  const data = Array.from({ length: maxSolves }, (_, i) => {
    const solveNumber = i + 1;
    const dataPoint: Record<string, number | null> = { solveNumber };

    for (const puzzle of puzzles) {
      const puzzleSolves = solvesByPuzzle.get(puzzle.id);
      const solve = puzzleSolves?.[i];
      if (solve) {
        dataPoint[`puzzle-${puzzle.id}`] = getPenaltyAdjustedTime(solve);
      }
    }
    return dataPoint;
  }).slice(-sliceEnd);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="max-h-128 w-full">
          <LineChart data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="solveNumber"
              type="number"
              scale="linear"
              domain={['dataMin', 'dataMax']}
              allowDecimals={false}
              tickCount={6}
              minTickGap={24}
              label={{
                value: t('xAxisLabel'),
                position: 'insideBottom',
                dy: 8,
              }}
            />
            <YAxis
              tickFormatter={(value) => formatSolveTime(value)}
              width={48}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(_, payload) => {
                    const point = payload?.[0]?.payload;
                    if (!point) return '';

                    return t('tooltipTitle', {
                      solveNumber: point.solveNumber,
                    });
                  }}
                  formatter={(value, name) => (
                    <>
                      <span className="text-muted-foreground">{name}</span>
                      <span className="font-mono font-medium tabular-nums ml-auto">
                        {typeof value === 'number'
                          ? formatSolveTime(value)
                          : '—'}
                      </span>
                    </>
                  )}
                />
              }
            />
            {puzzles.map((puzzle) => (
              <Line
                key={puzzle.id}
                dataKey={`puzzle-${puzzle.id}`}
                name={
                  puzzle.puzzleType ? puzzleT(puzzle.puzzleType) : puzzle.name
                }
                type="monotone"
                stroke={`var(--color-puzzle-${puzzle.id})`}
                strokeWidth={2}
                dot={false}
              />
            ))}
            <ChartLegend content={<ChartLegendContent />} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
