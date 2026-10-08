import { getAvailablePuzzles } from '@/actions/puzzles';
import { Solves } from '@/components/solves/solves';

export default async function Page() {
  const puzzles = await getAvailablePuzzles();

  return (
    <div className="flex h-full">
      <div className="flex-1"></div>

      <Solves puzzles={puzzles} />
    </div>
  );
}
