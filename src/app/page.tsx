import { getAvailablePuzzles, getFavoritePuzzleIds } from '@/actions/puzzles';
import { PuzzleSidebar } from '@/components/puzzles/puzzle-sidebar';

export default async function Page() {
  const puzzles = await getAvailablePuzzles();
  const favoritePuzzleIds = await getFavoritePuzzleIds();

  return (
    <div className="flex h-full">
      <div className="flex-1"></div>

      <PuzzleSidebar puzzles={puzzles} favoritePuzzleIds={favoritePuzzleIds} />
    </div>
  );
}
