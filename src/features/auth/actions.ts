'use server';

import { headers } from 'next/headers';
import { eq } from 'drizzle-orm';

import { db } from '@/db';
import { user } from '@/db/schema';

import { auth } from './auth';

export async function requestAccountDeletion() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  const now = new Date();
  const scheduledDeletionAt = new Date(
    now.getTime() + 30 * 24 * 60 * 60 * 1000,
  );

  await db
    .update(user)
    .set({
      deletionRequestedAt: now,
      scheduledDeletionAt,
    })
    .where(eq(user.id, session.user.id));
}
