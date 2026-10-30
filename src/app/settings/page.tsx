import { Metadata } from 'next';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { SignOutButton } from '@/components/auth/signout-button';
import { TimerSettings } from './timer-settings';
import { AppearanceSettings } from './appearance-settings';

export const metadata: Metadata = {
  title: 'Settings – Cubean',
  description: 'Update user settings and set up your Cubean experience.',
};

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() });

  const isAuthorized = session && !session.user.isAnonymous;

  return (
    <main className="px-6 py-8">
      <h1 className="font-bold text-2xl mb-2">Settings</h1>

      <p className="text-muted-foreground text-sm mb-6">
        Update user settings and set up your Cubean experience.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="font-bold text-xl mb-2">Timer</h2>
          <TimerSettings />
        </section>

        <section>
          <h2 className="font-bold text-xl mb-2">Appearance & Language</h2>
          <AppearanceSettings />
        </section>

        {isAuthorized && (
          <section>
            <h2 className="font-bold text-xl mb-2">Danger Zone</h2>
            <SignOutButton />
          </section>
        )}
      </div>
    </main>
  );
}
