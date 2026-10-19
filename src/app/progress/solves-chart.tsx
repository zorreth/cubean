'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { CartesianGrid, LineChart, XAxis, YAxis, Line } from 'recharts';
import { solve } from '@/db/schema';
import { getAverageOf } from '@/lib/stats';

const chartConfig = {
  single: { label: 'Single', color: 'var(--chart-1)' },
  ao12: { label: 'Ao12', color: 'var(--chart-2)' },
  ao100: { label: 'Ao100', color: 'var(--chart-3)' },
} satisfies ChartConfig;

interface SolvesChartProps {
  solves: (typeof solve.$inferSelect)[];
}

export function SolvesChart({ solves }: SolvesChartProps) {
  const orderedSolves = [...solves].sort(
    (a, b) => a.createdAt.getTime() - b.createdAt.getTime() || a.id - b.id,
  );

  const data = orderedSolves.map((solve, index) => {
    const ao12 =
      index >= 11
        ? getAverageOf(orderedSolves.slice(index - 11, index + 1), 12)
        : null;

    const ao100 =
      index >= 99
        ? getAverageOf(orderedSolves.slice(index - 99, index + 1), 100)
        : null;

    return {
      date: solve.createdAt.getTime(),
      single:
        solve.penalty === 'dnf'
          ? null
          : (solve.time + (solve.penalty === 'plus_two' ? 2000 : 0)) / 1000,
      ao12: ao12 === null ? null : ao12 / 1000,
      ao100: ao100 === null ? null : ao100 / 1000,
    };
  });

  const dailyTicks: number[] = [];
  if (data.length > 0) {
    const date = new Date(data[0].date);
    date.setHours(0, 0, 0, 0);

    const lastDate = new Date(data[data.length - 1].date);
    lastDate.setHours(0, 0, 0, 0);

    while (date <= lastDate) {
      dailyTicks.push(date.getTime());
      date.setDate(date.getDate() + 1);
    }
  }

  return (
    <ChartContainer config={chartConfig} className="mt-4 min-h-64 w-full">
      <LineChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          type="number"
          scale="time"
          domain={['dataMin', 'dataMax']}
          ticks={dailyTicks}
          interval={0}
          tickFormatter={(value) =>
            new Date(value).toLocaleDateString(undefined, {
              day: 'numeric',
              month: 'short',
            })
          }
        />
        <YAxis tickFormatter={(value) => `${value}s`} width={48} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          dataKey="single"
          type="monotone"
          stroke="var(--color-single)"
          strokeWidth={3}
          dot={false}
          connectNulls={false}
        />
      </LineChart>
    </ChartContainer>
  );
}
