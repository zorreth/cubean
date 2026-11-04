'use client';

import { useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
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
import { getPenaltyAdjustedTime } from '@/features/solves/utils/penalties';
import { compareSolvesByCreation } from '@/features/solves/utils/comparison';
import { formatSolveTime } from '@/features/solves/utils/format-time';
import { SolveDetails } from '@/features/solves/components/solve-details';
import type { Puzzle, Solve } from '@/db/schema';

import { getAverageOf, getBestTime, getTimes } from '../../calculations';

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

  const t = useTranslations('Stats.solvesChart');
  const format = useFormatter();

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
          <CardTitle>{t('title')}</CardTitle>
          <CardDescription>{t('description')}</CardDescription>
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

                      const { solveNumber, date } = point;

                      return t('tooltipTitle', {
                        solveNumber,
                        date: format.dateTime(date, {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        }),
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
              <Line
                dataKey="single"
                type="monotone"
                stroke="var(--color-single)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                dataKey="ao12"
                type="monotone"
                stroke="var(--color-ao12)"
                strokeWidth={3}
                dot={false}
              />
              <Line
                dataKey="ao100"
                type="monotone"
                stroke="var(--color-ao100)"
                strokeWidth={4}
                dot={false}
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
