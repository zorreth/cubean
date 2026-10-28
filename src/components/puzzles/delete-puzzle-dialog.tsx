'use client';

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  DialogFooter,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';
import { deletePuzzle } from '@/actions/puzzles';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { Puzzle } from '@/db/schema';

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

  const selectPuzzle = useSelectedPuzzleStore((s) => s.selectPuzzle);

  const onDelete = async () => {
    await deletePuzzle(puzzle.id);

    router.refresh();
    selectPuzzle(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>Delete puzzle?</DialogTitle>
        <DialogDescription className="min-w-0">
          <b
            className="block w-full truncate text-foreground mb-2"
            title={puzzle.name}
          >
            {puzzle.name}
          </b>
          <span>
            All results for this puzzle will be permanently removed. You cannot
            revert this action.
          </span>
        </DialogDescription>

        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <DialogClose
            render={<Button variant="destructive" onClick={onDelete} />}
          >
            Delete
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
