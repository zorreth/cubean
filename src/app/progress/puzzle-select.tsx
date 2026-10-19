'use client';

import { puzzle } from '@/db/schema';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';

interface PuzzleSelectProps {
  puzzles: (typeof puzzle.$inferSelect)[];
}

export function PuzzleSelect({ puzzles }: PuzzleSelectProps) {
  const { selectedPuzzleId, selectPuzzle } = useSelectedPuzzleStore();

  return (
    <ToggleGroup
      value={selectedPuzzleId === null ? [] : [String(selectedPuzzleId)]}
      onValueChange={(values) => {
        if (values[0]) selectPuzzle(Number(values[0]));
      }}
      variant="outline"
      className="mb-2"
    >
      {puzzles.map((puzzle) => (
        <ToggleGroupItem
          key={puzzle.id}
          value={String(puzzle.id)}
          className="max-w-48 min-w-0 overflow-hidden"
        >
          <span className="truncate" title={puzzle.name}>
            {puzzle.name}
          </span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
