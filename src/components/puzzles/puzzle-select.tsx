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

interface PuzzleSelectProps {
  puzzles: (typeof puzzle.$inferSelect)[];
}

export function PuzzleSelect({ puzzles }: PuzzleSelectProps) {
  const globalPuzzles = puzzles.filter((p) => p.userId === null);
  const customPuzzles = puzzles.filter((p) => p.userId !== null);

  const { selectedPuzzleId, selectPuzzle } = useSelectedPuzzleStore();

  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const items = puzzles.map((p) => ({
    label: p.name,
    value: p.id,
  }));

  return (
    <Select
      value={selectedPuzzle?.id ?? null}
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
            <SelectItem key={p.id} value={p.id}>
              {p.name}
            </SelectItem>
          ))}
        </SelectGroup>

        {customPuzzles.length > 0 && (
          <SelectGroup>
            <SelectLabel>Custom</SelectLabel>
            {customPuzzles.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
          </SelectGroup>
        )}
      </SelectContent>
    </Select>
  );
}
