import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { desc, eq } from 'drizzle-orm';

import { db } from '@/db';
import { solve } from '@/db/schema';
import { MyStats } from '@/features/statistics/components/my-stats';
import { auth } from '@/features/auth/auth';
import { getUserPuzzles } from '@/features/puzzles/queries';

export const metadata: Metadata = {
  title: 'Statistics – Cubean',
  description:
    'Track your puzzle-solving progress with charts that show how your solve times change over time.',
};

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || session.user.isAnonymous) notFound();

  const [puzzles, solves, t] = await Promise.all([
    getUserPuzzles(session.user.id),

    db
      .select()
      .from(solve)
      .where(eq(solve.userId, session.user.id))
      .orderBy(desc(solve.createdAt), desc(solve.id)),

    getTranslations('Stats'),
  ]);

  return (
    <main className="px-6 py-8">
      <h1 className="font-bold text-2xl mb-2">{t('title')}</h1>

      <p className="text-muted-foreground text-sm mb-6">{t('description')}</p>

      <MyStats puzzles={puzzles} solves={solves} />
    </main>
  );
}
