'use client';

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  DialogFooter,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Trash } from 'lucide-react';
import { puzzle } from '@/db/schema';
import { useRouter } from 'next/navigation';
import { deletePuzzle } from '@/actions/puzzles';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';

interface PuzzleDeleteButtonProps {
  puzzle: typeof puzzle.$inferSelect;
  onClose?: () => void;
}

export function PuzzleDeleteButton({
  puzzle,
  onClose,
}: PuzzleDeleteButtonProps) {
  const router = useRouter();

  const selectPuzzle = useSelectedPuzzleStore((s) => s.selectPuzzle);

  const onDelete = async () => {
    await deletePuzzle(puzzle.id);

    router.refresh();
    selectPuzzle(null);

    onClose?.();
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            variant="destructive"
            size="icon-sm"
            aria-label="Delete puzzle"
          />
        }
      >
        <Trash />
      </DialogTrigger>

      <DialogContent>
        <DialogTitle>
          Delete <b>{puzzle.name}</b>?
        </DialogTitle>
        <DialogDescription>
          The <b>{puzzle.name}</b> puzzle and all your results on it will be
          permanently removed. You cannot revert this action.
        </DialogDescription>

        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <DialogClose
            render={<Button variant="destructive" onClick={onDelete} />}
          >
            Delete {puzzle.name}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
