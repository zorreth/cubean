import { getAvailablePuzzles } from '@/actions/puzzles';
import { getAllSolves } from '@/actions/solves';
import { Metadata } from 'next';
import { PuzzleSelect } from './puzzle-select';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: 'Progress – Cubean',
  description:
    'Track your puzzle-solving progress with charts that show how your solve times change over time.',
};

export default async function Page() {
  const puzzles = await getAvailablePuzzles();
  const solves = await getAllSolves();

  return (
    <div className="px-6 py-8">
      <h1 className="font-bold text-2xl mb-2">Progress</h1>

      <p className="text-muted-foreground text-sm mb-6">
        {solves.length} {solves.length === 1 ? 'solve' : 'solves'} tracked
        &bull; improving over time
      </p>

      <PuzzleSelect puzzles={puzzles} />

      <Separator />
    </div>
  );
}
