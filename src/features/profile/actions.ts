'use server';

import { and, eq, inArray, isNull, or } from 'drizzle-orm';
import { getTranslations } from 'next-intl/server';
import { headers } from 'next/headers';

import { db } from '@/db';
import { profilePuzzle, puzzle, user } from '@/db/schema';
import { auth } from '@/features/auth/auth';

import { createProfileSchema } from './schema';

type UpdateProfileResult =
  | { ok: true; user: { id: string; username: string | null } }
  | { ok: false; field: 'username'; code: 'USERNAME_TAKEN' };

export async function updateProfilePrivacy(isProfilePublic: boolean) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session || session.user.isAnonymous) {
    throw new Error('Unauthorized');
  }

  await db
    .update(user)
    .set({ isProfilePublic })
    .where(eq(user.id, session.user.id));
}

export async function updateProfile(
  data: unknown,
): Promise<UpdateProfileResult> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session || session.user.isAnonymous) {
    throw new Error('Unauthorized');
  }

  const t = await getTranslations('Profile.edit.validation');
  const schema = createProfileSchema(t);

  const inputs = schema.parse(data);
  const puzzleIds = inputs.puzzles.map(Number);

  if (puzzleIds.some((id) => !Number.isSafeInteger(id) || id <= 0)) {
    throw new Error('Invalid puzzle selection');
  }

  const availablePuzzles = puzzleIds.length
    ? await db
        .select({ id: puzzle.id })
        .from(puzzle)
        .where(
          and(
            inArray(puzzle.id, puzzleIds),
            or(isNull(puzzle.userId), eq(puzzle.userId, session.user.id)),
          ),
        )
    : [];

  if (availablePuzzles.length !== puzzleIds.length) {
    throw new Error('One or more selected puzzles are unavailable');
  }

  try {
    const updatedUser = await db.transaction(async (tx) => {
      const [updatedUser] = await tx
        .update(user)
        .set({
          name: inputs.name,
          username: inputs.username === '' ? null : inputs.username,
          bio: inputs.bio,
        })
        .where(eq(user.id, session.user.id))
        .returning({ id: user.id, username: user.username });

      await tx
        .delete(profilePuzzle)
        .where(eq(profilePuzzle.userId, session.user.id));

      if (puzzleIds.length) {
        await tx.insert(profilePuzzle).values(
          puzzleIds.map((puzzleId, position) => ({
            userId: session.user.id,
            puzzleId,
            position,
          })),
        );
      }

      return updatedUser;
    });

    if (!updatedUser) {
      throw new Error('Failed to update user profile');
    }

    return { ok: true, user: updatedUser };
  } catch (error) {
    const dbError = error as { cause?: { code?: string }; code?: string };

    if (dbError.cause?.code === '23505' || dbError.code === '23505') {
      return {
        ok: false,
        field: 'username',
        code: 'USERNAME_TAKEN',
      };
    } else {
      throw error;
    }
  }
}
