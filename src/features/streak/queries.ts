import { eq, sql } from 'drizzle-orm';
import { getTimeZone } from 'next-intl/server';

import { db } from '@/db';
import { solve } from '@/db/schema';

export async function getActivityDays(userId: string): Promise<string[]> {
  const timeZone = await getTimeZone();

  return db
    .selectDistinct({
      day: sql<string>`
          to_char(
            (
              ${solve.createdAt} AT TIME ZONE 'UTC'
              AT TIME ZONE ${timeZone}
            )::date,
            'YYYY-MM-DD'
          )
        `,
    })
    .from(solve)
    .where(eq(solve.userId, userId))
    .then((rows) => rows.map(({ day }) => day));
}
