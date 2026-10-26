'use server';

import { db } from '@/db';
import { favoritePuzzle, Puzzle, puzzle } from '@/db/schema';
import { auth } from '@/lib/auth';
import { puzzleSchema } from '@/lib/schemas';
import { headers } from 'next/headers';
import { or, eq, isNull, and } from 'drizzle-orm';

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

export async function deletePuzzle(puzzleId: number) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session || session.user.isAnonymous) {
    throw new Error('Unauthorized');
  }

  await db
    .delete(puzzle)
    .where(and(eq(puzzle.id, puzzleId), eq(puzzle.userId, session.user.id)));
}

export async function createPuzzle(data: unknown): Promise<Puzzle> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session || session.user.isAnonymous) {
    throw new Error('Unauthorized');
  }

  const inputs = puzzleSchema.parse(data);

  const [newPuzzle] = await db
    .insert(puzzle)
    .values({
      ...inputs,
      scrambleType: inputs.scrambleType !== 'none' ? inputs.scrambleType : null,
      userId: session.user.id,
    })
    .returning();

  if (!newPuzzle) {
    throw new Error('Failed to create a puzzle');
  }

  return newPuzzle;
}

export async function updatePuzzle(puzzleId: number, data: unknown) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session || session.user.isAnonymous) {
    throw new Error('Unauthorized');
  }

  const inputs = puzzleSchema.parse(data);

  const [updatedPuzzle] = await db
    .update(puzzle)
    .set({
      ...inputs,
      scrambleType: inputs.scrambleType !== 'none' ? inputs.scrambleType : null,
    })
    .where(and(eq(puzzle.userId, session.user.id), eq(puzzle.id, puzzleId)))
    .returning();

  return updatedPuzzle;
}

export async function toggleFavoritePuzzle(puzzleId: number) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session || session.user.isAnonymous) {
    throw new Error('Unauthorized');
  }

  const [favPuzzle] = await db
    .select()
    .from(favoritePuzzle)
    .where(
      and(
        eq(favoritePuzzle.userId, session.user.id),
        eq(favoritePuzzle.puzzleId, puzzleId),
      ),
    );

  if (favPuzzle) {
    await db
      .delete(favoritePuzzle)
      .where(
        and(
          eq(favoritePuzzle.userId, session.user.id),
          eq(favoritePuzzle.puzzleId, puzzleId),
        ),
      );
  } else {
    await db.insert(favoritePuzzle).values({
      userId: session.user.id,
      puzzleId,
    });
  }
}
