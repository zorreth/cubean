'use server';

import { db } from '@/db';
import { solve } from '@/db/schema';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import { eq } from 'drizzle-orm';
import { z } from 'zod';

const createSolveSchema = z
  .object({
    time: z.number().int().positive(),
    puzzleId: z.number().int().positive(),
  })
  .strict();

export async function createSolve(data: unknown) {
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

export async function getSolves(): Promise<(typeof solve.$inferSelect)[]> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  return db.select().from(solve).where(eq(solve.userId, session.user.id));
}
