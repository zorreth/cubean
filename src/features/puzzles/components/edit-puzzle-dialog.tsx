'use client';

import { useTranslations } from 'next-intl';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Puzzle } from '@/db/schema';

import { PuzzleForm } from './puzzle-form';

interface EditPuzzleDialogProps {
  puzzle: Puzzle;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditPuzzleDialog({
  puzzle,
  open,
  onOpenChange,
}: EditPuzzleDialogProps) {
  const t = useTranslations('Puzzle.edit');
  const puzzleT = useTranslations('Puzzle.names');

  const name = puzzle.puzzleType ? puzzleT(puzzle.puzzleType) : puzzle.name;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader className="min-w-0">
          <DialogTitle>{t('title')}</DialogTitle>
          <DialogDescription className="min-w-0">
            <b
              className="block w-full truncate text-foreground mb-2"
              title={name}
            >
              {name}
            </b>
          </DialogDescription>
        </DialogHeader>

        <PuzzleForm puzzle={puzzle} onSuccess={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
