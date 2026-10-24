'use client';

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { CartesianGrid, LineChart, XAxis, YAxis, Line } from 'recharts';
import { Puzzle, Solve } from '@/db/schema';
import {
  Card,
  CardTitle,
  CardDescription,
  CardHeader,
  CardContent,
} from '@/components/ui/card';
import { getTimes, getBestTime, getAverageOf } from '@/lib/stats';
import {
  compareSolvesByCreation,
  formatSolveTime,
  getPenaltyAdjustedTime,
} from '@/lib/solve';
import { useState } from 'react';
import { SolveDetails } from '@/components/solves/solve-details';

const chartConfig = {
  single: { label: 'single', color: 'var(--chart-2)' },
  ao12: { label: 'ao12', color: 'var(--chart-1)' },
  ao100: { label: 'ao100', color: 'var(--chart-3)' },
} satisfies ChartConfig;

interface SolvesChartProps {
  solves: Solve[];
  puzzles: Puzzle[];
  sliceEnd?: number;
}

export function SolvesChart({
  solves,
  puzzles,
  sliceEnd = 0,
}: SolvesChartProps) {
  const [selectedSolve, setSelectedSolve] = useState<Solve | null>(null);

  const sortedSolves = [...solves].sort(compareSolvesByCreation);

  const rollingAverage = (count: number, index: number) => {
    const window = sortedSolves.slice(
      Math.max(0, index - count + 1),
      index + 1,
    );

    const average =
      window.length === count ? getAverageOf(window, count) : null;

    return average === null ? null : average;
  };

  const data = sortedSolves
    .map((solve, index) => ({
      solve,
      solveNumber: index + 1,
      date: solve.createdAt.getTime(),
      single: getPenaltyAdjustedTime(solve),
      ao12: rollingAverage(12, index),
      ao100: rollingAverage(100, index),
    }))
    .slice(-sliceEnd);

  const times = getTimes(solves);
  const bestTime = getBestTime(times);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Solve times over time</CardTitle>
          <CardDescription>
            Single solve times with rolling Ao12 and Ao100 averages. Click a
            point to view that solve.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ChartContainer config={chartConfig} className="max-h-128 w-full">
            <LineChart
              data={data}
              onClick={(state) => {
                const solveNumber = Number(state?.activeLabel);
                const point = data.find(
                  (item) => item.solveNumber === solveNumber,
                );
                setSelectedSolve(point?.solve ?? null);
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="solveNumber"
                type="number"
                scale="linear"
                domain={['dataMin', 'dataMax']}
                allowDecimals={false}
                tickCount={6}
                minTickGap={24}
                label={{ value: 'Solve #', position: 'insideBottom', dy: 8 }}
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

                      return `Solve #${point.solveNumber} · ${new Date(point.date).toLocaleString()}`;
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
              <Line
                dataKey="single"
                type="monotone"
                stroke="var(--color-single)"
                strokeWidth={2}
                dot={{ r: 2 }}
              />
              <Line
                dataKey="ao12"
                type="monotone"
                stroke="var(--color-ao12)"
                strokeWidth={3}
                dot={{ r: 3 }}
              />
              <Line
                dataKey="ao100"
                type="monotone"
                stroke="var(--color-ao100)"
                strokeWidth={4}
                dot={{ r: 4 }}
              />
              <ChartLegend content={<ChartLegendContent />} />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <SolveDetails
        solves={solves}
        puzzles={puzzles}
        solve={selectedSolve}
        bestTime={bestTime}
        onOpenChange={() => setSelectedSolve(null)}
      />
    </>
  );
}
