'use server';

import { db } from '@/db';
import { solve } from '@/db/schema';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import { and, desc, eq } from 'drizzle-orm';
import { z } from 'zod';

const createSolveSchema = z.object({
  time: z.number().int().positive(),
  scramble: z.string().nullable(),
  puzzleId: z.number().int().positive(),
});

type CreateSolveInputs = z.infer<typeof createSolveSchema>;

export async function createSolve(data: CreateSolveInputs) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  const inputs = createSolveSchema.parse(data);

  await db.insert(solve).values({
    ...inputs,
    userId: session.user.id,
  });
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
    .orderBy(desc(solve.createdAt));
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
