'use client';

import { useEffect } from 'react';
import { Shuffle } from 'lucide-react';
import { Button } from '../ui/button';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { useScrambleStore } from '@/store/scramble';
import { ScrambleType } from '@/lib/scramble';
import { Skeleton } from '../ui/skeleton';
import { puzzle } from '@/db/schema';

interface ScrambleGeneratorProps {
  puzzles: (typeof puzzle.$inferSelect)[];
}

export function ScrambleGenerator({ puzzles }: ScrambleGeneratorProps) {
  const { scramble, updateScramble } = useScrambleStore();
  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);

  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const onScrambleUpdate = async () => {
    if (selectedPuzzle?.scrambleType) {
      await updateScramble(selectedPuzzle.scrambleType as ScrambleType);
    }
  };

  useEffect(() => {
    if (selectedPuzzle) {
      onScrambleUpdate();
    }
  }, [selectedPuzzle]);

  if (!selectedPuzzle) {
    return <Skeleton />;
  }

  if (!selectedPuzzle.scrambleType) {
    return null;
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <span className="font-mono font-semibold text-xl">{scramble}</span>

      <Button variant="ghost" onClick={onScrambleUpdate}>
        <Shuffle /> New scramble
      </Button>
    </div>
  );
}
