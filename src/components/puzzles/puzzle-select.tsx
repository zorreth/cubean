'use client';

import { puzzle } from '@/db/schema';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { useEffect, useState } from 'react';

interface PuzzleSelectProps {
  puzzles: (typeof puzzle.$inferSelect)[];
}

export function PuzzleSelect({ puzzles }: PuzzleSelectProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { selectedPuzzleId, selectPuzzle } = useSelectedPuzzleStore();

  const activePuzzle =
    puzzles.find((p) => p.id === selectedPuzzleId) ?? puzzles[0];

  useEffect(() => {
    if (mounted && activePuzzle?.id !== selectedPuzzleId) {
      selectPuzzle(activePuzzle?.id);
    }
  }, [mounted, activePuzzle?.id, selectedPuzzleId, selectPuzzle]);

  const items = puzzles.map((p) => ({
    label: p.name,
    value: String(p.id),
  }));

  const globalPuzzles = puzzles.filter((p) => p.userId === null);
  const customPuzzles = puzzles.filter((p) => p.userId !== null);

  return (
    <Select
      value={activePuzzle ? String(activePuzzle.id) : ''}
      onValueChange={(v) => selectPuzzle(Number(v))}
      items={items}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Puzzle" />
      </SelectTrigger>

      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectLabel>Global</SelectLabel>
          {globalPuzzles.map((p) => (
            <SelectItem key={p.id} value={String(p.id)}>
              {p.name}
            </SelectItem>
          ))}
        </SelectGroup>

        {customPuzzles.length > 0 && (
          <SelectGroup>
            <SelectLabel>Custom</SelectLabel>
            {customPuzzles.map((p) => (
              <SelectItem key={p.id} value={String(p.id)}>
                {p.name}
              </SelectItem>
            ))}
          </SelectGroup>
        )}
      </SelectContent>
    </Select>
  );
}
