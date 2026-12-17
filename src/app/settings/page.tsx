import { Metadata } from 'next';
import { headers } from 'next/headers';
import { getTranslations } from 'next-intl/server';
import { count, sql } from 'drizzle-orm';
import Link from 'next/link';

import { auth } from '@/features/auth/auth';
import { SignOutButton } from '@/features/auth/components/signout-button';
import { TimerSettings } from '@/features/settings/components/timer-settings';
import { AppearanceSettings } from '@/features/settings/components/appearance-settings';
import { DeleteAccountButton } from '@/features/auth/components/delete-account-button';
import { db } from '@/db';
import { user } from '@/db/schema';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Settings');

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function Page() {
  const headersList = await headers();

  const [session, t, commonT] = await Promise.all([
    auth.api.getSession({ headers: headersList }),

    getTranslations('Settings'),
    getTranslations('Common'),
  ]);

  const isAuthorized = session !== null && !session.user.isAnonymous;
  const isAdmin = session !== null && session.user.isAdmin;

  let stats = {
    totalUsers: 0,
    anonymousUsers: 0,
  };

  if (isAdmin) {
    const [users] = await db
      .select({
        totalUsers: count(),
        anonymousUsers: sql<number>`count(*) FILTER (WHERE ${user.isAnonymous})`,
      })
      .from(user);

    stats = users;
  }

  return (
    <main className="container mx-auto max-w-2xl px-4 py-8 flex flex-col flex-1">
      <h1 className="font-bold text-2xl mb-2">{t('title')}</h1>

      <p className="text-muted-foreground text-sm mb-6">{t('description')}</p>

      <div className="flex-1 space-y-8">
        <section>
          <h2 className="font-bold text-xl mb-2">{t('timer.title')}</h2>
          <TimerSettings />
        </section>

        <section>
          <h2 className="font-bold text-xl mb-2">{t('appearance.title')}</h2>
          <AppearanceSettings />
        </section>

        {isAuthorized && (
          <section>
            <h2 className="font-bold text-xl mb-2">{t('account.title')}</h2>
            <div className="grid gap-2">
              <SignOutButton />
              <DeleteAccountButton />
            </div>
          </section>
        )}

        {isAdmin && (
          <section>
            <h2 className="font-bold text-xl mb-2">Admin</h2>
            <div className="grid gap-2">
              <p>Total users: {stats.totalUsers}</p>
              <p>Guests: {stats.anonymousUsers}</p>
            </div>
          </section>
        )}
      </div>

      <div className="flex flex-col items-center gap-1 text-sm text-center">
        <span className="font-bold text-foreground">&copy; 2026 Cubean</span>
        <div className="flex flex-col md:flex-row md:gap-2 text-muted-foreground">
          <Link href="/terms" className="hover:underline">
            {commonT('terms')}
          </Link>
          <Link href="/privacy" className="hover:underline">
            {commonT('privacy')}
          </Link>
        </div>
      </div>
    </main>
  );
}
