'use client';

import type { Puzzle } from '@/db/schema';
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
import { useEffect, useSyncExternalStore } from 'react';
import { PuzzleItem } from './puzzle-item';

interface PuzzleSelectProps {
  puzzles: Puzzle[];
  favoritePuzzleIds: Set<number>;
}

export function PuzzleSelect({
  puzzles,
  favoritePuzzleIds,
}: PuzzleSelectProps) {
  const { selectedPuzzleId, selectPuzzle, disabled } = useSelectedPuzzleStore();

  const hasHydrated = useSyncExternalStore(
    (onStoreChange) =>
      useSelectedPuzzleStore.persist.onFinishHydration(onStoreChange),
    () => useSelectedPuzzleStore.persist.hasHydrated(),
    () => false,
  );

  useEffect(() => {
    if (hasHydrated && selectedPuzzleId === null && puzzles.length > 0) {
      selectPuzzle(puzzles[0].id);
    }
  }, [hasHydrated, selectedPuzzleId, puzzles, selectPuzzle]);

  const favoritePuzzles = puzzles.filter((p) => favoritePuzzleIds.has(p.id));

  const globalPuzzles = puzzles.filter((p) => p.userId === null);
  const customPuzzles = puzzles.filter((p) => p.userId !== null);

  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const items = puzzles.map((p) => ({
    label: p.name,
    value: String(p.id),
  }));

  return (
    <Select
      value={selectedPuzzleId ? String(selectedPuzzleId) : ''}
      onValueChange={(v) => selectPuzzle(Number(v))}
      items={items}
      disabled={disabled}
    >
      <SelectTrigger className="w-full min-w-0 gap-2 overflow-hidden min-h-11 text-base">
        <div
          className="size-2 shrink-0 rounded-xs"
          style={{ backgroundColor: selectedPuzzle?.color }}
        ></div>
        <SelectValue
          placeholder="Puzzle"
          className="min-w-0 flex-1 overflow-hidden truncate"
        />
      </SelectTrigger>

      <SelectContent alignItemWithTrigger={false}>
        {favoritePuzzles.length > 0 && (
          <SelectGroup>
            <SelectLabel>Favorites</SelectLabel>
            {favoritePuzzles.map((p) => (
              <SelectItem key={p.id} value={String(p.id)}>
                <PuzzleItem color={p.color} name={p.name} />
              </SelectItem>
            ))}
          </SelectGroup>
        )}

        <SelectGroup>
          <SelectLabel>Global</SelectLabel>
          {globalPuzzles.map((p) => (
            <SelectItem key={p.id} value={String(p.id)}>
              <PuzzleItem color={p.color} name={p.name} />
            </SelectItem>
          ))}
        </SelectGroup>

        {customPuzzles.length > 0 && (
          <SelectGroup>
            <SelectLabel>Custom</SelectLabel>
            {customPuzzles.map((p) => (
              <SelectItem key={p.id} value={String(p.id)}>
                <PuzzleItem color={p.color} name={p.name} />
              </SelectItem>
            ))}
          </SelectGroup>
        )}
      </SelectContent>
    </Select>
  );
}
