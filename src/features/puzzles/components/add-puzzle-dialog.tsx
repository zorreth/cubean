'use client';

import { useTranslations } from 'next-intl';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { PuzzleForm } from './puzzle-form';

interface AddPuzzleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddPuzzleDialog({ open, onOpenChange }: AddPuzzleDialogProps) {
  const t = useTranslations('AddPuzzleDialog');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('title')}</DialogTitle>
          <DialogDescription>{t('description')}</DialogDescription>
        </DialogHeader>

        <PuzzleForm onSuccess={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
