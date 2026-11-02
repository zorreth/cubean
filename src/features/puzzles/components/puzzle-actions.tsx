'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu, Pencil, Trash } from 'lucide-react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import type { Puzzle } from '@/db/schema';

import { EditPuzzleDialog } from './edit-puzzle-dialog';
import { DeletePuzzleDialog } from './delete-puzzle-dialog';

export function PuzzleActions({ puzzle }: { puzzle: Puzzle }) {
  const [editPuzzleDialogOpen, setEditPuzzleDialogOpen] = useState(false);
  const [deletePuzzleDialogOpen, setDeletePuzzleDialogOpen] = useState(false);

  const t = useTranslations('SolvesSidebar');

  if (puzzle.userId === null) {
    return null;
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="secondary" size="icon" />}
        >
          <Menu />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => setEditPuzzleDialogOpen(true)}>
              <Pencil /> {t('editPuzzle')}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => setDeletePuzzleDialogOpen(true)}
              variant="destructive"
            >
              <Trash /> {t('deletePuzzle')}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditPuzzleDialog
        puzzle={puzzle}
        open={editPuzzleDialogOpen}
        onOpenChange={setEditPuzzleDialogOpen}
      />

      <DeletePuzzleDialog
        puzzle={puzzle}
        open={deletePuzzleDialogOpen}
        onOpenChange={setDeletePuzzleDialogOpen}
      />
    </>
  );
}
