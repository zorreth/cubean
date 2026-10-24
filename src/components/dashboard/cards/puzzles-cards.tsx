'use client';

import type { Puzzle, Solve } from '@/db/schema';
import { formatTotalTime } from '@/lib/solve';
import { DashboardCard, DashboardCards } from './dashboard-cards';

interface PuzzlesCardsProps {
  puzzles: Puzzle[];
  solves: Solve[];
}

export function PuzzlesCards({ puzzles, solves }: PuzzlesCardsProps) {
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
  const totalTime = formatTotalTime(totalTimeMs);

  const cards: DashboardCard[] = [
    {
      label: 'FAVORITE PUZZLE',
      value: favoritePuzzle?.name ?? '—',
      subvalue: `${solveCounts[favoritePuzzleId] ?? '—'} solves`,
      valueSize: 'lg',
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
