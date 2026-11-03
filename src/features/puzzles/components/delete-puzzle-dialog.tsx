'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { Puzzle } from '@/db/schema';

import { deletePuzzle } from '../actions';
import { useSelectedPuzzleStore } from '../store';

interface DeletePuzzleDialogProps {
  puzzle: Puzzle;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeletePuzzleDialog({
  puzzle,
  open,
  onOpenChange,
}: DeletePuzzleDialogProps) {
  const router = useRouter();

  const t = useTranslations('DeletePuzzleDialog');
  const puzzleT = useTranslations('Puzzles');

  const name = puzzle.puzzleType ? puzzleT(puzzle.puzzleType) : puzzle.name;

  const selectPuzzle = useSelectedPuzzleStore((s) => s.selectPuzzle);

  const onDelete = async () => {
    await deletePuzzle(puzzle.id);

    router.refresh();
    selectPuzzle(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader className="min-w-0">
          <DialogTitle>{t('title')}</DialogTitle>
          <DialogDescription className="min-w-0">
            <b
              className="block w-full truncate text-foreground mb-2"
              title={name}
            >
              {name}
            </b>
            <span>{t('description')}</span>
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            {t('cancel')}
          </DialogClose>
          <DialogClose
            render={<Button variant="destructive" onClick={onDelete} />}
          >
            {t('delete')}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
