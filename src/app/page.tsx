import { getAvailablePuzzles, getFavoritePuzzleIds } from '@/actions/puzzles';
import { PuzzleSidebar } from '@/components/puzzles/puzzle-sidebar';
import { ScrambleGenerator } from '@/components/scramble/scramble-generator';
import { ScramblePreview } from '@/components/scramble/scramble-preview';
import { Timer } from '@/components/timer/timer';

export default async function Page() {
  const puzzles = await getAvailablePuzzles();
  const favoritePuzzleIds = await getFavoritePuzzleIds();

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col py-8 justify-between items-center">
        <ScrambleGenerator puzzles={puzzles} />
        <Timer />
        <ScramblePreview puzzles={puzzles} />
      </div>

      <PuzzleSidebar puzzles={puzzles} favoritePuzzleIds={favoritePuzzleIds} />
    </div>
  );
}
