'use server';

import { db } from '@/db';
import { puzzle } from '@/db/schema';
import { auth } from '@/lib/auth';
import { puzzleSchema } from '@/lib/schemas';
import { headers } from 'next/headers';
import { or, eq, isNull, and } from 'drizzle-orm';

/*
 * Takes all the puzzles that are available to user.
 * If user is NOT authorized, takes the global puzzles (where puzzle.userId === null).
 * If user IS authorized, takes both the global puzzles and the custom puzzles that belong to the current user.
 */
export async function getAvailablePuzzles() {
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

export async function deletePuzzle(puzzleId: number) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  await db
    .delete(puzzle)
    .where(and(eq(puzzle.id, puzzleId), eq(puzzle.userId, session.user.id)));
}

export async function createPuzzle(
  data: unknown,
): Promise<typeof puzzle.$inferSelect> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  const inputs = puzzleSchema.parse(data);

  const [newPuzzle] = await db
    .insert(puzzle)
    .values({
      ...inputs,
      userId: session.user.id,
    })
    .returning();

  return newPuzzle;
}
