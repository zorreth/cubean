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

interface PuzzleSelectProps {
  puzzles: (typeof puzzle.$inferSelect)[];
}

export function PuzzleSelect({ puzzles }: PuzzleSelectProps) {
  const globalPuzzles = puzzles.filter((p) => p.userId === null);
  const customPuzzles = puzzles.filter((p) => p.userId !== null);

  const items = puzzles.map((p) => ({
    label: p.name,
    value: p.slug,
  }));

  const defaultValue = items.at(0)?.value;

  return (
    <Select defaultValue={defaultValue} items={items}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Puzzle" />
      </SelectTrigger>

      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectLabel>Global</SelectLabel>
          {globalPuzzles.map((p) => (
            <SelectItem key={p.id} value={p.slug}>
              {p.name}
            </SelectItem>
          ))}
        </SelectGroup>

        {customPuzzles.length > 0 && (
          <SelectGroup>
            <SelectLabel>Custom</SelectLabel>
            {customPuzzles.map((p) => (
              <SelectItem key={p.id} value={p.slug}>
                {p.name}
              </SelectItem>
            ))}
          </SelectGroup>
        )}
      </SelectContent>
    </Select>
  );
}
