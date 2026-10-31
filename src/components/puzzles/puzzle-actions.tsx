'use client';

import { useState } from 'react';
import { Menu, Pencil, Plus, Trash } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { AddPuzzleDialog } from './add-puzzle-dialog';
import { Puzzle } from '@/db/schema';
import { Button } from '../ui/button';
import { DeletePuzzleDialog } from './delete-puzzle-dialog';
import { EditPuzzleDialog } from './edit-puzzle-dialog';
import { useTranslations } from 'next-intl';

export function PuzzleActions({ puzzle }: { puzzle: Puzzle }) {
  const [addPuzzleDialogOpen, setAddPuzzleDialogOpen] = useState(false);
  const [editPuzzleDialogOpen, setEditPuzzleDialogOpen] = useState(false);
  const [deletePuzzleDialogOpen, setDeletePuzzleDialogOpen] = useState(false);

  const t = useTranslations('PuzzleSidebar');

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
