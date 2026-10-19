'use server';

import { z } from 'zod';
import { db } from '@/db';
import { solve } from '@/db/schema';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { and, desc, eq } from 'drizzle-orm';
import { Penalty } from '@/lib/solve';

const createSolveSchema = z.object({
  time: z.number().int().positive(),
  scramble: z.string().nullable(),
  puzzleId: z.number().int().positive(),
});

type CreateSolveInputs = z.infer<typeof createSolveSchema>;

export async function createSolve(
  data: CreateSolveInputs,
): Promise<typeof solve.$inferSelect> {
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

export async function getSolves(
  puzzleId: number,
): Promise<(typeof solve.$inferSelect)[]> {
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

export async function getAllSolves() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect('/');
  }

  return db
    .select()
    .from(solve)
    .where(eq(solve.userId, session.user.id))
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
