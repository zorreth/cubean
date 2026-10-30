'use client';

import type { Puzzle, Solve } from '@/db/schema';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from '@/components/ui/chart';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { useTranslations } from 'next-intl';

const chartConfig = {
  count: { label: 'Solves', color: 'var(--chart-1)' },
} satisfies ChartConfig;

interface SolvesPerPuzzleChartProps {
  solves: Solve[];
  puzzles: Puzzle[];
}

export function SolvesPerPuzzleChart({
  solves,
  puzzles,
}: SolvesPerPuzzleChartProps) {
  const t = useTranslations('Stats.solvesPerPuzzleChart');

  const data = puzzles
    .map((puzzle) => ({
      name: puzzle.name,
      count: solves.filter((solve) => solve.puzzleId === puzzle.id).length,
      fill: puzzle.color,
    }))
    .filter((puzzle) => puzzle.count > 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="max-h-80 w-full">
          <BarChart width={600} height={300} data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} width={24} />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="count" name={t('solves')} fill="var(--color-count)" />
          </BarChart>
          <ChartLegend content={<ChartLegendContent />} />
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
