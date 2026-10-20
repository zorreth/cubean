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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from '@/components/ui/select';
import { useState } from 'react';

const chartConfig = {
  single: { label: 'single', color: 'var(--chart-1)' },
  ao12: { label: 'ao12', color: 'var(--chart-2)' },
  ao100: { label: 'ao100', color: 'var(--chart-3)' },
} satisfies ChartConfig;

const timeRangeItems = [
  { label: 'All solves', value: 'all' },
  { label: 'Last 100', value: 'last-100' },
  { label: 'Last 50', value: 'last-50' },
  { label: 'Last 20', value: 'last-20' },
];

interface SolvesChartProps {
  solves: Solve[];
}

export function SolvesChart({ solves }: SolvesChartProps) {
  const [timeRange, setTimeRange] = useState('all');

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

  const rangeSize =
    timeRange === 'all' ? data.length : Number(timeRange.replace('last-', ''));

  const visibleData = timeRange === 'all' ? data : data.slice(-rangeSize);

  return (
    <Card>
      <CardHeader className="flex items-center">
        <div className="grid gap-0.5 flex-1">
          <CardTitle>Solve time improvement</CardTitle>
          <CardDescription>
            Single solves with Ao12 & Ao100 trend
          </CardDescription>
        </div>

        <Select
          value={timeRange}
          onValueChange={(v) => setTimeRange(v as string)}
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
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="max-h-128 w-full">
          <LineChart data={visibleData}>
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
