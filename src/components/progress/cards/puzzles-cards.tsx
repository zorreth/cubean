'use client';

import type { Puzzle, Solve } from '@/db/schema';
import { formatRelativeTime } from '@/lib/solve';
import { DashboardCard, DashboardCards } from './dashboard-cards';
import { useTranslations, useLocale } from 'next-intl';
import { Locale } from '@/i18n/request';

interface PuzzlesCardsProps {
  puzzles: Puzzle[];
  solves: Solve[];
}

export function PuzzlesCards({ puzzles, solves }: PuzzlesCardsProps) {
  const t = useTranslations('Progress.statsCards');
  const locale = useLocale();

  const solveCounts = solves.reduce<Record<string, number>>((counts, solve) => {
    counts[solve.puzzleId] = (counts[solve.puzzleId] || 0) + 1;
    return counts;
  }, {});

  const favoritePuzzleId = Object.keys(solveCounts).reduce(
    (a, b) => (solveCounts[a] > solveCounts[b] ? a : b),
    '',
  );

  const favoritePuzzle = puzzles.find(
    (p) => String(p.id) === String(favoritePuzzleId),
  );

  const dnfs = solves.filter((solve) => solve.penalty === 'dnf').length;

  const totalTimeMs = solves.reduce((total, solve) => total + solve.time, 0);
  const totalTime = formatRelativeTime(totalTimeMs, locale as Locale);

  const cards: DashboardCard[] = [
    {
      label: t('favoritePuzzle'),
      value: favoritePuzzle?.name ?? '—',
      subvalue: t('favoritePuzzleSolves', {
        count: solveCounts[favoritePuzzleId] ?? '—',
      }),
      valueSize: 'lg',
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
