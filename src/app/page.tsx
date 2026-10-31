import {
  getAvailablePuzzles,
  getFavoritePuzzleIds,
} from '@/features/puzzles/queries';
import { SolvesSidebar } from '@/features/solves/components/solves-sidebar';
import { TimerArea } from '@/features/timer/components/timer-area';

export default async function Page() {
  const puzzles = await getAvailablePuzzles();
  const favoritePuzzleIds = await getFavoritePuzzleIds();

  return (
    <div className="flex h-screen">
      <TimerArea puzzles={puzzles} />
      <SolvesSidebar puzzles={puzzles} favoritePuzzleIds={favoritePuzzleIds} />
    </div>
  );
}
