import { Metadata } from 'next';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { SignOutButton } from '@/components/auth/signout-button';
import { TimerSettings } from './timer-settings';
import { AppearanceSettings } from './appearance-settings';
import { getTranslations } from 'next-intl/server';

export const metadata: Metadata = {
  title: 'Settings – Cubean',
  description: 'Update user settings and set up your Cubean experience.',
};

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() });

  const t = await getTranslations('Settings');

  const isAuthorized = session && !session.user.isAnonymous;

  return (
    <main className="px-6 py-8">
      <h1 className="font-bold text-2xl mb-2">{t('title')}</h1>

      <p className="text-muted-foreground text-sm mb-6">{t('description')}</p>

      <div className="space-y-8">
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
            <SignOutButton />
          </section>
        )}
      </div>
    </main>
  );
}
