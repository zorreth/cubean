'use client';

import { useTranslations } from 'next-intl';

import type { Puzzle } from '@/db/schema';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Separator } from '@/components/ui/separator';

interface PuzzleSelectProps {
  puzzles: Puzzle[];
  selectedPuzzleId: number | null;
  onPuzzleChange: (puzzleId: number | null) => void;
}

export function PuzzleSelect({
  puzzles,
  selectedPuzzleId,
  onPuzzleChange,
}: PuzzleSelectProps) {
  const t = useTranslations('Stats');
  const puzzleT = useTranslations('Puzzle.names');

  return (
    <ToggleGroup
      value={[selectedPuzzleId === null ? 'all' : String(selectedPuzzleId)]}
      onValueChange={(values) => {
        if (values[0])
          onPuzzleChange(values[0] === 'all' ? null : Number(values[0]));
      }}
      variant="outline"
      className="w-full min-w-0 max-w-full overflow-x-auto scrollbar-none overflow-y-hidden md:flex-1"
    >
      <ToggleGroupItem value="all">{t('all')}</ToggleGroupItem>

      <Separator orientation="vertical" />

      {puzzles.map((puzzle) => {
        const name = puzzle.puzzleType
          ? puzzleT(puzzle.puzzleType)
          : puzzle.name;

        return (
          <ToggleGroupItem
            key={puzzle.id}
            value={String(puzzle.id)}
            className="gap-2 max-w-48 min-w-0 overflow-hidden"
          >
            <div
              className="min-h-2 min-w-2 rounded-xs"
              style={{ backgroundColor: puzzle.color }}
            ></div>
            <span className="truncate" title={name}>
              {name}
            </span>
          </ToggleGroupItem>
        );
      })}
    </ToggleGroup>
  );
}
