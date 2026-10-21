'use server';

import { eq } from 'drizzle-orm';
import { db } from '@/db';
import { user } from '@/db/schema';
import { auth } from '@/lib/auth';
import { profileSchema } from '@/lib/schemas';
import { headers } from 'next/headers';

type UpdateUserResult =
  | { ok: true; user: { id: string; username: string | null } }
  | { ok: false; field: 'username'; message: string };

export async function updateUser(data: unknown): Promise<UpdateUserResult> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error('Unauthorized');
  }

  const inputs = profileSchema.parse(data);

  try {
    const [createdUser] = await db
      .update(user)
      .set({
        ...inputs,
        username: inputs.username === '' ? null : inputs.username,
        countryCode: inputs.countryCode === '' ? null : inputs.countryCode,
      })
      .where(eq(user.id, session.user.id))
      .returning({ id: user.id, username: user.username });

    return { ok: true, user: createdUser };
  } catch (error) {
    const dbError = error as { cause: { code?: string } };

    if (dbError.cause.code === '23505') {
      return {
        ok: false,
        field: 'username',
        message: 'Username is already taken',
      };
    } else {
      throw error;
    }
  }
}
