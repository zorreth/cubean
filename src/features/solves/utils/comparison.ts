import type { Solve } from '@/db/schema';

export function compareSolvesByCreation(
  a: Pick<Solve, 'createdAt' | 'id'>,
  b: Pick<Solve, 'createdAt' | 'id'>,
): number {
  return a.createdAt.getTime() - b.createdAt.getTime() || a.id - b.id;
}
