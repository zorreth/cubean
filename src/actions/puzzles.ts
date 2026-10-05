'use server';

import { db } from '@/db';
import { puzzle } from '@/db/schema';
import { auth } from '@/lib/auth';
import { puzzleSchema } from '@/lib/schemas';
import { headers } from 'next/headers';

export async function createPuzzle(data: unknown) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  const inputs = puzzleSchema.parse(data);

  await db.insert(puzzle).values({
    ...inputs,
    userId: session.user.id,
  });
}
