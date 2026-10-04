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

export function PuzzleDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>
        <Plus /> Add Puzzle
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add puzzle</DialogTitle>
          <DialogDescription>
            Add custom puzzle to your list. It will only be visible to you.
          </DialogDescription>
        </DialogHeader>

        <PuzzleForm />
      </DialogContent>
    </Dialog>
  );
}
