'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../ui/dialog';
import type { Puzzle } from '@/db/schema';
import { PuzzleForm } from './puzzle-form';
import { useTranslations } from 'next-intl';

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
  const t = useTranslations('EditPuzzleDialog');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader className="min-w-0">
          <DialogTitle>{t('title')}</DialogTitle>
          <DialogDescription className="min-w-0">
            <b
              className="block w-full truncate text-foreground mb-2"
              title={puzzle.name}
            >
              {puzzle.name}
            </b>
          </DialogDescription>
        </DialogHeader>

        <PuzzleForm puzzle={puzzle} onSuccess={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
