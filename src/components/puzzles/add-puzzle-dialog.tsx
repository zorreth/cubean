'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { PuzzleForm } from './puzzle-form';

interface AddPuzzleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddPuzzleDialog({ open, onOpenChange }: AddPuzzleDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add puzzle</DialogTitle>
          <DialogDescription>
            Add custom puzzle to the puzzle list. Only you will be able to use
            it, but others will see it on your public profile.
          </DialogDescription>
        </DialogHeader>

        <PuzzleForm onSuccess={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
