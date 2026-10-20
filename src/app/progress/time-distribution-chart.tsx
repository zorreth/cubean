'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartConfig,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { BarChart, CartesianGrid, XAxis, YAxis, Bar } from 'recharts';
import { Solve } from '@/db/schema';

const chartConfig = {
  count: {
    label: 'Solves',
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig;

const BUCKET_SECONDS = 5;

interface TimeDistributionChartProps {
  solves: Solve[];
}

export function TimeDistributionChart({ solves }: TimeDistributionChartProps) {
  const counts = new Map<number, number>();

  for (const solve of solves) {
    if (solve.penalty === 'dnf') continue;

    const time = solve.time + (solve.penalty === 'plus_two' ? 2000 : 0);
    const seconds = time / 1000;
    const bucketStart = Math.floor(seconds / BUCKET_SECONDS) * BUCKET_SECONDS;

    counts.set(bucketStart, (counts.get(bucketStart) ?? 0) + 1);
  }

  const data = [...counts.entries()]
    .sort(([a], [b]) => a - b)
    .map(([start, count]) => ({
      range: `${start}–${start + BUCKET_SECONDS}s`,
      count,
    }));

  return (
    <Card className="flex-1">
      <CardHeader className="gap-0.5">
        <CardTitle>Time distribution</CardTitle>
        <CardDescription>Where your solves land</CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="max-h-80 w-full">
          <BarChart width={600} height={300} data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="range" />
            <YAxis allowDecimals={false} />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="count" name="Solves" fill="var(--color-count)" />
          </BarChart>
          <ChartLegend content={<ChartLegendContent />} />
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
