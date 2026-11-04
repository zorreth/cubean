'use server';

import { headers } from 'next/headers';
import { and, desc, eq } from 'drizzle-orm';

import { db } from '@/db';
import { type Solve, solve } from '@/db/schema';
import { auth } from '@/features/auth/auth';

import { type CreateSolveInputs, createSolveSchema } from './schema';
import type { Penalty } from './utils/penalties';

export async function createSolve(data: CreateSolveInputs): Promise<Solve> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  const inputs = createSolveSchema.parse(data);

  const [createdSolve] = await db
    .insert(solve)
    .values({
      ...inputs,
      userId: session.user.id,
    })
    .returning();

  if (!createdSolve) {
    throw new Error('Failed to create solve');
  }

  return createdSolve;
}

export async function updatePenalty(solveId: number, penalty: Penalty) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  await db
    .update(solve)
    .set({ penalty })
    .where(and(eq(solve.userId, session.user.id), eq(solve.id, solveId)));
}

export async function getPuzzleSolves(puzzleId: number): Promise<Solve[]> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  return db
    .select()
    .from(solve)
    .where(and(eq(solve.userId, session.user.id), eq(solve.puzzleId, puzzleId)))
    .orderBy(desc(solve.createdAt), desc(solve.id));
}

export async function deleteSolve(solveId: number) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  await db
    .delete(solve)
    .where(and(eq(solve.userId, session.user.id), eq(solve.id, solveId)));
}
