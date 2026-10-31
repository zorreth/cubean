'use client';

import { useLocale, useTranslations } from 'next-intl';

import type { Solve } from '@/db/schema';
import { Locale } from '@/i18n/request';
import { formatRelativeTime, formatSolveTime } from '@/features/solves/utils';

import {
  getAverageOf,
  getBestAverageOf,
  getBestTime,
  getMeanTime,
  getTimes,
} from '../../calculations';
import { DashboardCard, DashboardCards } from './dashboard-cards';

interface StatsCardsProps {
  solves: Solve[];
}

export function StatsCards({ solves }: StatsCardsProps) {
  const t = useTranslations('Stats.statsCards');
  const locale = useLocale();

  const times = getTimes(solves);

  const best = getBestTime(times);
  const bestAo5 = getBestAverageOf(solves, 5);
  const bestAo12 = getBestAverageOf(solves, 12);
  const mean = getMeanTime(times);
  const ao100 = getAverageOf(solves, 100);

  const dnfs = solves.filter((solve) => solve.penalty === 'dnf').length;

  const totalTimeMs = solves.reduce((total, solve) => total + solve.time, 0);
  const totalTime = formatRelativeTime(totalTimeMs, locale as Locale);

  const cards: DashboardCard[] = [
    {
      label: t('bestSingle'),
      value: best ? formatSolveTime(best) : '—',
      valueSize: 'lg',
      valueFont: 'mono',
    },
    {
      label: t('bestAo5'),
      value: bestAo5 ? formatSolveTime(bestAo5) : '—',
      valueFont: 'mono',
    },
    {
      label: t('bestAo12'),
      value: bestAo12 ? formatSolveTime(bestAo12) : '—',
      valueFont: 'mono',
    },
    {
      label: t('mean'),
      value: mean ? formatSolveTime(mean) : '—',
      valueFont: 'mono',
    },
    {
      label: t('currentAo100'),
      value: ao100 ? formatSolveTime(ao100) : '—',
      valueFont: 'mono',
    },
    {
      label: t('totalSolves'),
      value: String(solves.length),
      valueFont: 'mono',
      subvalue: t('totalSolvesDescription', { dnfs, totalTime }),
    },
  ];

  return <DashboardCards cards={cards} />;
}
