import type { Solve } from '@/db/schema';

export const penalties = ['plus_two', 'dnf'] as const;
export type Penalty = (typeof penalties)[number] | null;

export function getPenaltyAdjustedTime(
  solve: Pick<Solve, 'time' | 'penalty'>,
): number | null {
  if (solve.penalty === 'dnf') return null;
  return solve.time + (solve.penalty === 'plus_two' ? 2000 : 0);
}
