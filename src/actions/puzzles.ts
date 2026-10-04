'use server';

import { db } from '@/db';
import { puzzle } from '@/db/schema';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

interface Puzzle {
  name: string;
  scrambleType: string | null;
  color: string;
}

export async function createPuzzle({ name, scrambleType, color }: Puzzle) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return;

  await db.insert(puzzle).values({
    name,
    scrambleType,
    color,
    userId: session.user.id,
  });
}
