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
            Add custom puzzle to the puzzle list. Only you will be able to use
            it, but others will see it on your public profile.
          </DialogDescription>
        </DialogHeader>

        <PuzzleForm />
      </DialogContent>
    </Dialog>
  );
}
