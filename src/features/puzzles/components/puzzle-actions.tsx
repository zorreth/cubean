'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu, Pencil, Plus, Trash } from 'lucide-react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import type { Puzzle } from '@/db/schema';

import { AddPuzzleDialog } from './add-puzzle-dialog';
import { EditPuzzleDialog } from './edit-puzzle-dialog';
import { DeletePuzzleDialog } from './delete-puzzle-dialog';

export function PuzzleActions({ puzzle }: { puzzle: Puzzle }) {
  const [addPuzzleDialogOpen, setAddPuzzleDialogOpen] = useState(false);
  const [editPuzzleDialogOpen, setEditPuzzleDialogOpen] = useState(false);
  const [deletePuzzleDialogOpen, setDeletePuzzleDialogOpen] = useState(false);

  const t = useTranslations('SolvesSidebar');

  return (
    <>
      {puzzle.userId !== null ? (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="secondary" size="icon" />}
          >
            <Menu />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => setAddPuzzleDialogOpen(true)}>
                <Plus /> {t('addPuzzle')}
              </DropdownMenuItem>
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
      ) : (
        <Button
          variant="secondary"
          size="icon"
          onClick={() => setAddPuzzleDialogOpen(true)}
        >
          <Plus />
        </Button>
      )}

      <AddPuzzleDialog
        open={addPuzzleDialogOpen}
        onOpenChange={setAddPuzzleDialogOpen}
      />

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
