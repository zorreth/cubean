'use client';

import type { Puzzle } from '@/db/schema';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

interface PuzzleSelectProps {
  puzzles: Puzzle[];
  selectedPuzzleId: number | null;
  onPuzzleChange: (puzzleId: number) => void;
}

export function PuzzleSelect({
  puzzles,
  selectedPuzzleId,
  onPuzzleChange,
}: PuzzleSelectProps) {
  return (
    <ToggleGroup
      value={[String(selectedPuzzleId)]}
      onValueChange={(values) => {
        if (values[0]) onPuzzleChange(Number(values[0]));
      }}
      variant="outline"
      className="flex-1"
    >
      {puzzles.map((puzzle) => (
        <ToggleGroupItem
          key={puzzle.id}
          value={String(puzzle.id)}
          className="gap-2 max-w-48 min-w-0 overflow-hidden"
        >
          <div
            className="size-2 rounded-xs"
            style={{ backgroundColor: puzzle.color }}
          ></div>
          <span className="truncate" title={puzzle.name}>
            {puzzle.name}
          </span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
