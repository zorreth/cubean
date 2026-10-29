'use server';

import { z } from 'zod';
import { db } from '@/db';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import { and, desc, eq } from 'drizzle-orm';
import { penalties, Penalty } from '@/lib/solve';
import { type Solve, solve } from '@/db/schema';

const newestSolvesFirst = [desc(solve.createdAt), desc(solve.id)] as const;

const createSolveSchema = z.object({
  time: z.number().int().positive(),
  scramble: z.string().nullable(),
  puzzleId: z.number().int().positive(),
  penalty: z.enum(penalties).nullable(),
});

type CreateSolveInputs = z.infer<typeof createSolveSchema>;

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
    .orderBy(...newestSolvesFirst);
}

export async function getAllSolves() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  return db
    .select()
    .from(solve)
    .where(eq(solve.userId, session.user.id))
    .orderBy(...newestSolvesFirst);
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
