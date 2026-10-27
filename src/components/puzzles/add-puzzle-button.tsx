'use client';

import { Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { PuzzleForm } from './puzzle-form';
import { useState } from 'react';

export function AddPuzzleButton() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="secondary" size="icon" aria-label="Add new puzzle" />
        }
      >
        <Plus />
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add puzzle</DialogTitle>
          <DialogDescription>
            Add custom puzzle to the puzzle list. Only you will be able to use
            it, but others will see it on your public profile.
          </DialogDescription>
        </DialogHeader>

        <PuzzleForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
