'use client';

import { cn } from '@/lib/utils';
import { solve } from '@/db/schema';
import { formatSolveTime, formatTotalTime } from '@/lib/solve';
import {
  getAverageOf,
  getBestAverageOf,
  getBestTime,
  getMeanTime,
  getTimes,
} from '@/lib/stats';

interface StatsCardsProps {
  solves: (typeof solve.$inferSelect)[];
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

  const cards = [
    {
      label: 'BEST SINGLE',
      value: best ? formatSolveTime(best) : '—',
      isBig: true,
    },
    {
      label: 'BEST AO5',
      value: bestAo5 ? formatSolveTime(bestAo5) : '—',
    },
    {
      label: 'BEST AO12',
      value: bestAo12 ? formatSolveTime(bestAo12) : '—',
    },
    {
      label: 'MEAN',
      value: mean ? formatSolveTime(mean) : '—',
    },
    {
      label: 'CURRENT AO100',
      value: ao100 ? formatSolveTime(ao100) : '—',
    },
    {
      label: 'TOTAL SOLVES',
      value: solves.length,
      subvalue: `${dnfs} DNF • ${totalTime} total`,
    },
  ];

  return (
    <div className="flex gap-4 mb-4 overflow-x-auto scrollbar-none">
      {cards.map((card) => (
        <div
          key={card.label}
          className="flex flex-1 flex-col gap-1 p-4 rounded-lg min-w-36 border bg-card"
        >
          <span className="font-bold text-xs tracking-widest text-muted-foreground">
            {card.label}
          </span>
          <span
            className={cn(
              'text-2xl font-mono font-bold',
              card.isBig ? 'text-3xl text-accent-foreground' : 'text-xl',
            )}
          >
            {card.value}
          </span>
          {card.subvalue && (
            <span className="text-xs text-muted-foreground">
              {card.subvalue}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
