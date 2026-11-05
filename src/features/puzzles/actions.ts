'use server';

import { headers } from 'next/headers';
import { and, eq } from 'drizzle-orm';
import { getTranslations } from 'next-intl/server';

import { db } from '@/db';
import { favoritePuzzle, puzzle, type Puzzle } from '@/db/schema';

import { auth } from '../auth/auth';
import { createPuzzleSchema } from './schema';

export async function createPuzzle(data: unknown): Promise<Puzzle> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session || session.user.isAnonymous) {
    throw new Error('Unauthorized');
  }

  const t = await getTranslations('Puzzle.form.validation');
  const schema = createPuzzleSchema(t);

  const inputs = schema.parse(data);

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

  const t = await getTranslations('Puzzle.form.validation');
  const schema = createPuzzleSchema(t);

  const inputs = schema.parse(data);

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

export async function deletePuzzle(puzzleId: number) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session || session.user.isAnonymous) {
    throw new Error('Unauthorized');
  }

  await db
    .delete(puzzle)
    .where(and(eq(puzzle.id, puzzleId), eq(puzzle.userId, session.user.id)));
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
