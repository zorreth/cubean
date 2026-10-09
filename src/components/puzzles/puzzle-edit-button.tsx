'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Pencil } from 'lucide-react';
import { puzzle } from '@/db/schema';
import { PuzzleForm } from './puzzle-form';
import { useState } from 'react';

interface PuzzleEditButtonProps {
  puzzle: typeof puzzle.$inferSelect;
}

export function PuzzleEditButton({ puzzle }: PuzzleEditButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline" size="icon-sm" aria-label="Edit puzzle" />
        }
      >
        <Pencil />
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit {puzzle.name}</DialogTitle>
        </DialogHeader>

        <PuzzleForm puzzle={puzzle} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
