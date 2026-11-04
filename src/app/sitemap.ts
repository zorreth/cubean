import type { MetadataRoute } from 'next';
import { and, eq } from 'drizzle-orm';

import { db } from '@/db';
import { user } from '@/db/schema';

const BASE_URL = 'https://cubean.net';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const profiles = await db
    .select({
      username: user.username,
      id: user.id,
      updatedAt: user.updatedAt,
    })
    .from(user)
    .where(and(eq(user.isProfilePublic, true), eq(user.isAnonymous, false)));

  return [
    {
      url: BASE_URL,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...profiles.map((profile) => ({
      url: `${BASE_URL}/profile/${profile.username ?? profile.id}`,
      lastModified: profile.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ];
}
