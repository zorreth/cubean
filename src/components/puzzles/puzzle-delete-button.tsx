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
