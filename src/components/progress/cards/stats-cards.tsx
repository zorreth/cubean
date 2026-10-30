'use client';

import type { Solve } from '@/db/schema';
import { formatSolveTime, formatTotalTime } from '@/lib/solve';
import {
  getAverageOf,
  getBestAverageOf,
  getBestTime,
  getMeanTime,
  getTimes,
} from '@/lib/stats';
import { DashboardCard, DashboardCards } from './dashboard-cards';

interface StatsCardsProps {
  solves: Solve[];
}

export function StatsCards({ solves }: StatsCardsProps) {
  const times = getTimes(solves);

  const best = getBestTime(times);
  const bestAo5 = getBestAverageOf(solves, 5);
  const bestAo12 = getBestAverageOf(solves, 12);
  const mean = getMeanTime(times);
  const ao100 = getAverageOf(solves, 100);

  const dnfs = solves.filter((solve) => solve.penalty === 'dnf').length;

  const totalTimeMs = solves.reduce((total, solve) => total + solve.time, 0);
  const totalTime = formatTotalTime(totalTimeMs);

  const cards: DashboardCard[] = [
    {
      label: 'BEST SINGLE',
      value: best ? formatSolveTime(best) : '—',
      valueSize: 'lg',
      valueFont: 'mono',
    },
    {
      label: 'BEST AO5',
      value: bestAo5 ? formatSolveTime(bestAo5) : '—',
      valueFont: 'mono',
    },
    {
      label: 'BEST AO12',
      value: bestAo12 ? formatSolveTime(bestAo12) : '—',
      valueFont: 'mono',
    },
    {
      label: 'MEAN',
      value: mean ? formatSolveTime(mean) : '—',
      valueFont: 'mono',
    },
    {
      label: 'CURRENT AO100',
      value: ao100 ? formatSolveTime(ao100) : '—',
      valueFont: 'mono',
    },
    {
      label: 'TOTAL SOLVES',
      value: String(solves.length),
      valueFont: 'mono',
      subvalue: `${dnfs} DNF • ${totalTime} total`,
    },
  ];

  return <DashboardCards cards={cards} />;
}
