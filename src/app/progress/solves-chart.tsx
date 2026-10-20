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
import type { Solve } from '@/db/schema';
import {
  Card,
  CardTitle,
  CardDescription,
  CardHeader,
  CardContent,
} from '@/components/ui/card';
import { getAverageOf } from '@/lib/stats';
import { formatSolveTime } from '@/lib/solve';

const chartConfig = {
  single: { label: 'single', color: 'var(--chart-1)' },
  ao12: { label: 'ao12', color: 'var(--chart-2)' },
  ao100: { label: 'ao100', color: 'var(--chart-3)' },
} satisfies ChartConfig;

interface SolvesChartProps {
  solves: Solve[];
}

export function SolvesChart({ solves }: SolvesChartProps) {
  const sortedSolves = [...solves].sort(
    (a, b) => a.createdAt.getTime() - b.createdAt.getTime() || a.id - b.id,
  );

  const rollingAverage = (count: number, index: number) => {
    const window = sortedSolves.slice(
      Math.max(0, index - count + 1),
      index + 1,
    );

    const average =
      window.length === count ? getAverageOf(window, count) : null;

    return average === null ? null : average;
  };

  const data = sortedSolves.map((solve, index) => ({
    solveNumber: index + 1,
    date: solve.createdAt.getTime(),
    single:
      solve.penalty === 'dnf'
        ? null
        : solve.time + (solve.penalty === 'plus_two' ? 2000 : 0),
    ao12: rollingAverage(12, index),
    ao100: rollingAverage(100, index),
  }));

  return (
    <Card>
      <CardHeader className="flex items-center gap-2 sm:flex-row">
        <div className="grid flex-1 gap-0.5">
          <CardTitle>Solve time improvement</CardTitle>
          <CardDescription>
            Single solves with Ao12 & Ao100 trend
          </CardDescription>
        </div>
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
              tickCount={6}
              minTickGap={24}
              label={{ value: 'Solve #', position: 'insideBottom' }}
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
              strokeWidth={3}
              dot={false}
            />
            <Line
              dataKey="ao12"
              type="monotone"
              stroke="var(--color-ao12)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="ao100"
              type="monotone"
              stroke="var(--color-ao100)"
              strokeWidth={2}
              dot={false}
            />
            <ChartLegend content={<ChartLegendContent />} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
