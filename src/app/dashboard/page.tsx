import { Metadata } from 'next';
import { getAvailablePuzzles } from '@/actions/puzzles';
import { getAllSolves } from '@/actions/solves';
import { MyDashboard } from './my-dashboard';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Dashboard – Cubean',
  description:
    'Track your puzzle-solving progress with charts that show how your solve times change over time.',
};

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session || session.user.isAnonymous) notFound();

  const puzzles = await getAvailablePuzzles();
  const solves = await getAllSolves();

  return (
    <main className="px-6 py-8">
      <h1 className="font-bold text-2xl mb-2">Dashboard</h1>

      <p className="text-muted-foreground text-sm mb-6">
        Track your puzzle-solving progress with charts that show how your solve
        times change over time.
      </p>

      <MyDashboard puzzles={puzzles} solves={solves} />
    </main>
  );
}
