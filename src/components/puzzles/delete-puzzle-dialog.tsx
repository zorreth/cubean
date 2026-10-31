'use client';

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  DialogFooter,
  DialogHeader,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';
import { deletePuzzle } from '@/actions/puzzles';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { Puzzle } from '@/db/schema';
import { useTranslations } from 'next-intl';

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
              title={puzzle.name}
            >
              {puzzle.name}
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
