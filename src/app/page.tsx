import { getAvailablePuzzles, getFavoritePuzzleIds } from '@/actions/puzzles';
import { PuzzleSidebar } from '@/components/puzzles/puzzle-sidebar';
import { TimerArea } from '@/components/timer/timer-area';

export default async function Page() {
  const puzzles = await getAvailablePuzzles();
  const favoritePuzzleIds = await getFavoritePuzzleIds();

  return (
    <div className="flex h-screen">
      <TimerArea puzzles={puzzles} />

      <PuzzleSidebar puzzles={puzzles} favoritePuzzleIds={favoritePuzzleIds} />
    </div>
  );
}
