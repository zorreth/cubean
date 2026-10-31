import { headers } from 'next/headers';
import { eq, isNull, or } from 'drizzle-orm';

import { db } from '@/db';
import { favoritePuzzle, Puzzle, puzzle } from '@/db/schema';

import { auth } from '../auth/auth';

/*
 * Takes all the puzzles that are available to user.
 * If user is NOT authorized, takes the global puzzles (where puzzle.userId === null).
 * If user IS authorized, takes both the global puzzles and the custom puzzles that belong to the current user.
 */
export async function getAvailablePuzzles(): Promise<Puzzle[]> {
  const session = await auth.api.getSession({ headers: await headers() });

  return db
    .select()
    .from(puzzle)
    .where(
      or(
        isNull(puzzle.userId),
        session ? eq(puzzle.userId, session.user.id) : undefined,
      ),
    );
}

export async function getFavoritePuzzleIds(): Promise<Set<number>> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session || session.user.isAnonymous) {
    return new Set();
  }

  const favoritePuzzles = await db
    .select({ puzzleId: favoritePuzzle.puzzleId })
    .from(favoritePuzzle)
    .where(eq(favoritePuzzle.userId, session.user.id));

  return new Set(favoritePuzzles.map((fp) => fp.puzzleId));
}
