'use client';

import { favoritePuzzle, puzzle } from '@/db/schema';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { useSelectedPuzzle } from '@/store/selected-puzzle';
import { useEffect, useState } from 'react';

interface PuzzleSelectProps {
  puzzles: (typeof puzzle.$inferSelect)[];
  favoritePuzzles: (typeof favoritePuzzle.$inferSelect)[];
}

export function PuzzleSelect({ puzzles, favoritePuzzles }: PuzzleSelectProps) {
  const { selectedPuzzleId, selectPuzzle } = useSelectedPuzzle();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && selectedPuzzleId === null && puzzles.length > 0) {
      selectPuzzle(puzzles[0].id);
    }
  }, [mounted, selectedPuzzleId, puzzles, selectPuzzle]);

  const favoritePuzzleIds = new Set(favoritePuzzles.map((fp) => fp.puzzleId));
  const favoritePuzzleList = puzzles.filter((p) => favoritePuzzleIds.has(p.id));

  const items = puzzles.map((p) => ({
    label: p.name,
    value: String(p.id),
  }));

  const globalPuzzles = puzzles.filter((p) => p.userId === null);
  const customPuzzles = puzzles.filter((p) => p.userId !== null);

  return (
    <Select
      value={selectedPuzzleId ? String(selectedPuzzleId) : ''}
      onValueChange={(v) => selectPuzzle(Number(v))}
      items={items}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Puzzle" />
      </SelectTrigger>

      <SelectContent alignItemWithTrigger={false}>
        {favoritePuzzleList.length > 0 && (
          <SelectGroup>
            <SelectLabel>Favorites</SelectLabel>
            {favoritePuzzleList.map((p) => (
              <SelectItem key={p.id} value={String(p.id)}>
                {p.name}
              </SelectItem>
            ))}
          </SelectGroup>
        )}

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
