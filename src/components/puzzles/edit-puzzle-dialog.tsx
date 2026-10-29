'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import type { Puzzle } from '@/db/schema';
import { PuzzleForm } from './puzzle-form';

interface EditPuzzleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  puzzle: Puzzle;
}

export function EditPuzzleDialog({
  open,
  onOpenChange,
  puzzle,
}: EditPuzzleDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit {puzzle.name}</DialogTitle>
        </DialogHeader>

        <PuzzleForm puzzle={puzzle} onSuccess={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
