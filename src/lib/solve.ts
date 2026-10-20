import type { Solve } from '@/db/schema';

export const penalties = ['plus_two', 'dnf'] as const;

export type Penalty = (typeof penalties)[number] | null;

export function getPenaltyAdjustedTime(
  solve: Pick<Solve, 'time' | 'penalty'>,
): number | null {
  if (solve.penalty === 'dnf') return null;
  return solve.time + (solve.penalty === 'plus_two' ? 2000 : 0);
}

export function compareSolvesByCreation(
  a: Pick<Solve, 'createdAt' | 'id'>,
  b: Pick<Solve, 'createdAt' | 'id'>,
): number {
  return a.createdAt.getTime() - b.createdAt.getTime() || a.id - b.id;
}

export function formatSolveTime(time: number): string {
  const roundedMs = Math.ceil(time / 10) * 10;

  const minutes = Math.floor(roundedMs / 60_000);
  const seconds = Math.floor((roundedMs % 60_000) / 1_000);
  const centiseconds = Math.floor((roundedMs % 1_000) / 10);

  const formattedSeconds = String(seconds).padStart(2, '0');
  const formattedCentiseconds = String(centiseconds).padStart(2, '0');

  const minutesSeconds =
    minutes > 0
      ? `${String(minutes).padStart(2, '0')}:${formattedSeconds}`
      : String(seconds);

  return `${minutesSeconds}.${formattedCentiseconds}`;
}

export function formatTotalTime(ms: number): string {
  const units = [
    { size: 365 * 24 * 60 * 60 * 1000, label: 'y' },
    { size: 24 * 60 * 60 * 1000, label: 'd' },
    { size: 60 * 60 * 1000, label: 'h' },
    { size: 60 * 1000, label: 'm' },
    { size: 1000, label: 's' },
  ];

  const unit = units.find(({ size }) => ms >= size);
  if (!unit) return '0s';

  return `${Math.floor(ms / unit.size)}${unit.label}`;
}
