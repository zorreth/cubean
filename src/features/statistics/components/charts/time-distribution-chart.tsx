'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { Solve } from '@/db/schema';
import { getPenaltyAdjustedTime } from '@/features/solves/utils';

const chartConfig = {
  count: {
    label: 'Solves',
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig;

const BUCKET_SECONDS = 5;

export function TimeDistributionChart({ solves }: { solves: Solve[] }) {
  const t = useTranslations('Stats.timeDistributionChart');
  const locale = useLocale();

  const counts = new Map<number, number>();

  for (const solve of solves) {
    const time = getPenaltyAdjustedTime(solve);
    if (time === null) continue;

    const seconds = time / 1000;
    const bucketStart = Math.floor(seconds / BUCKET_SECONDS) * BUCKET_SECONDS;

    counts.set(bucketStart, (counts.get(bucketStart) ?? 0) + 1);
  }

  const suffix = locale === 'en' ? 's' : 'с';

  const data = [...counts.entries()]
    .sort(([a], [b]) => a - b)
    .map(([start, count]) => ({
      range: `${start}–${start + BUCKET_SECONDS}${suffix}`,
      count,
    }));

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
            <XAxis dataKey="range" />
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
