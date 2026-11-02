'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { Plus } from 'lucide-react';

import type { Puzzle } from '@/db/schema';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { authClient } from '@/features/auth/auth-client';

import { useSelectedPuzzleStore } from '../store';
import { PuzzleItem } from './puzzle-item';
import { AddPuzzleDialog } from './add-puzzle-dialog';

interface PuzzleSelectProps {
  puzzles: Puzzle[];
  favoritePuzzleIds: Set<number>;
}

export function PuzzleSelect({
  puzzles,
  favoritePuzzleIds,
}: PuzzleSelectProps) {
  const { selectedPuzzleId, selectPuzzle, isSelectorDisabled } =
    useSelectedPuzzleStore();

  const [isAddPuzzleDialogOpen, setAddPuzzleDialogOpen] = useState(false);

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

  const { data: session } = authClient.useSession();

  const t = useTranslations('SolvesSidebar.selector');
  const puzzleT = useTranslations('Puzzles');

  const favoritePuzzles = puzzles.filter((p) => favoritePuzzleIds.has(p.id));

  const globalPuzzles = puzzles.filter((p) => p.userId === null);
  const customPuzzles = puzzles.filter((p) => p.userId !== null);

  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const items = puzzles.map((p) => ({
    label: p.name ?? puzzleT(p.puzzleType!),
    value: String(p.id),
  }));

  return (
    <>
      <Select
        value={selectedPuzzleId ? String(selectedPuzzleId) : ''}
        onValueChange={(v, event) => {
          if (event.reason !== 'item-press') return;

          if (v === 'new') {
            setAddPuzzleDialogOpen(true);
            return;
          }
          selectPuzzle(Number(v));
        }}
        items={items}
        disabled={isSelectorDisabled}
      >
        <SelectTrigger className="w-full min-w-0 gap-2 overflow-hidden border-none">
          <div
            className="size-2 shrink-0 rounded-xs"
            style={{ backgroundColor: selectedPuzzle?.color }}
          ></div>
          <SelectValue
            placeholder={t('placeholder')}
            className="min-w-0 flex-1 overflow-hidden truncate"
          />
        </SelectTrigger>

        <SelectContent alignItemWithTrigger={false} finalFocus={false}>
          {favoritePuzzles.length > 0 && (
            <SelectGroup>
              <SelectLabel>{t('favorites')}</SelectLabel>
              {favoritePuzzles.map((p) => (
                <SelectItem key={p.id} value={String(p.id)}>
                  <PuzzleItem
                    color={p.color}
                    name={p.name || puzzleT(p.puzzleType!)}
                  />
                </SelectItem>
              ))}
            </SelectGroup>
          )}

          <SelectGroup>
            <SelectLabel>{t('global')}</SelectLabel>
            {globalPuzzles.map((p) => (
              <SelectItem key={p.id} value={String(p.id)}>
                <PuzzleItem
                  color={p.color}
                  name={p.name || puzzleT(p.puzzleType!)}
                />
              </SelectItem>
            ))}
          </SelectGroup>

          {session && !session.user.isAnonymous && (
            <SelectGroup>
              <SelectLabel>{t('custom')}</SelectLabel>
              {customPuzzles.map((p) => (
                <SelectItem key={p.id} value={String(p.id)}>
                  <PuzzleItem
                    color={p.color}
                    name={p.name ?? puzzleT(p.puzzleType!)}
                  />
                </SelectItem>
              ))}

              <SelectItem value="new" className="flex items-center gap-1">
                <div className="flex flex-1 items-center gap-2">
                  <Plus className="size-4" /> {t('addPuzzle')}
                </div>
              </SelectItem>
            </SelectGroup>
          )}
        </SelectContent>
      </Select>

      <AddPuzzleDialog
        open={isAddPuzzleDialogOpen}
        onOpenChange={setAddPuzzleDialogOpen}
      />
    </>
  );
}
