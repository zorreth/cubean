import { desc, eq, max } from 'drizzle-orm';

import { db } from '@/db';
import { type Puzzle, puzzle, solve } from '@/db/schema';

export async function getUserPuzzles(userId: string): Promise<Puzzle[]> {
  const latestSolves = db
    .select({
      puzzleId: solve.puzzleId,
      latestSolve: max(solve.createdAt).as('latestSolve'),
    })
    .from(solve)
    .where(eq(solve.userId, userId))
    .groupBy(solve.puzzleId)
    .as('latestSolves');

  return db
    .select()
    .from(puzzle)
    .innerJoin(latestSolves, eq(puzzle.id, latestSolves.puzzleId))
    .orderBy(desc(latestSolves.latestSolve))
    .then((rows) => rows.map(({ puzzle }) => puzzle));
}
