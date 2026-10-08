import { getAvailablePuzzles } from '@/actions/puzzles';
import { PuzzleSidebar } from '@/components/puzzles/puzzle-sidebar';

export default async function Page() {
  const puzzles = await getAvailablePuzzles();

  return (
    <div className="flex h-full">
      <div className="flex-1"></div>

      <PuzzleSidebar puzzles={puzzles} />
    </div>
  );
}
