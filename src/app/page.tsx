import { getAvailablePuzzles, getFavoritePuzzleIds } from '@/actions/puzzles';
import { PuzzleSidebar } from '@/components/puzzles/puzzle-sidebar';
import { ScrambleGenerator } from '@/components/scramble/scramble-generator';
import { ScramblePreview } from '@/components/scramble/scramble-preview';
import { Timer } from '@/components/timer/timer';
import { TimerState } from '@/components/timer/timer-state';

export default async function Page() {
  const puzzles = await getAvailablePuzzles();
  const favoritePuzzleIds = await getFavoritePuzzleIds();

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col py-8 justify-between items-center">
        <ScrambleGenerator puzzles={puzzles} />
        <Timer />

        <div className="flex flex-col items-center gap-2">
          <ScramblePreview puzzles={puzzles} />
          <TimerState />
        </div>
      </div>

      <PuzzleSidebar puzzles={puzzles} favoritePuzzleIds={favoritePuzzleIds} />
    </div>
  );
}
