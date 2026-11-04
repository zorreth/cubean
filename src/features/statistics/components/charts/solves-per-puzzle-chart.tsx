'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { useTranslations } from 'next-intl';

import type { Puzzle, Solve } from '@/db/schema';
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

const chartConfig = {
  count: { label: 'solves', color: 'var(--chart-1)' },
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
  const puzzleT = useTranslations('Puzzle.names');

  const data = puzzles
    .map((puzzle) => ({
      name: puzzle.puzzleType ? puzzleT(puzzle.puzzleType) : puzzle.name,
      count: solves.filter((solve) => solve.puzzleId === puzzle.id).length,
      fill: puzzle.color,
    }))
    .filter((puzzle) => puzzle.count > 0)
    .sort((a, b) => b.count - a.count);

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
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" name={t('solves')} fill="var(--color-count)" />
          </BarChart>
          <ChartLegend content={<ChartLegendContent />} />
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
