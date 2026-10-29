import { Metadata } from 'next';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { SignOutButton } from '@/components/auth/signout-button';
import { ThemeSelect } from '@/components/theme/theme-select';
import { TimerSettings } from './timer-settings';

export const metadata: Metadata = {
  title: 'Settings – Cubean',
  description: 'Update user settings and set up your Cubean experience.',
};

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || session.user.isAnonymous) notFound();

  return (
    <main className="px-6 py-8">
      <h1 className="font-bold text-2xl mb-2">Settings</h1>

      <p className="text-muted-foreground text-sm mb-6">
        Update user settings and set up your Cubean experience.
      </p>

      <section className="mb-4">
        <h2 className="font-bold text-xl mb-2">Timer</h2>
        <TimerSettings />
      </section>

      <section className="mb-4">
        <h2 className="font-bold text-xl mb-2">Theme</h2>
        <ThemeSelect />
      </section>

      <section>
        <h2 className="font-bold text-xl mb-2">Danger Zone</h2>
        <SignOutButton />
      </section>
    </main>
  );
}
