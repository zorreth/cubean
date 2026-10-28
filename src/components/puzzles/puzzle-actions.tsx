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

export function PuzzleActions({ puzzle }: { puzzle: Puzzle }) {
  const [addPuzzleDialogOpen, setAddPuzzleDialogOpen] = useState(false);
  const [editPuzzleDialogOpen, setEditPuzzleDialogOpen] = useState(false);
  const [deletePuzzleDialogOpen, setDeletePuzzleDialogOpen] = useState(false);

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
                <Plus /> Add puzzle
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setEditPuzzleDialogOpen(true)}>
                <Pencil /> Edit puzzle
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setDeletePuzzleDialogOpen(true)}
                variant="destructive"
              >
                <Trash /> Delete puzzle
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
