'use client';

import { Box } from 'lucide-react';
import { Button } from '../ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet';
import { PuzzleSidebarContent } from './puzzle-sidebar-content';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import type { Puzzle } from '@/db/schema';
import { useEffect, useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { useSolvesStore } from '@/store/solves';

interface PuzzleSidebarProps {
  puzzles: Puzzle[];
  favoritePuzzleIds: Set<number>;
}

export function PuzzleSidebar({
  puzzles,
  favoritePuzzleIds,
}: PuzzleSidebarProps) {
  const [open, setOpen] = useState(false);

  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);
  const { loadSolves, clearSolves } = useSolvesStore();

  const { data: session } = authClient.useSession();

  useEffect(() => {
    if (selectedPuzzleId !== null && session) {
      loadSolves(selectedPuzzleId).catch((error) => {
        console.log('Failed to load solves', error);
      });
    } else {
      clearSolves();
    }
  }, [selectedPuzzleId, session, loadSolves, clearSolves]);

  return (
    <>
      <div className="hidden lg:flex flex-col bg-sidebar h-full min-h-0 w-80 border-l">
        <PuzzleSidebarContent
          puzzles={puzzles}
          favoritePuzzleIds={favoritePuzzleIds}
          onClose={() => setOpen(false)}
        />
      </div>

      <div className="block lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon-lg"
                className="fixed bottom-4 right-4"
                aria-label="Open solves bar"
              />
            }
          >
            <Box />
          </SheetTrigger>

          <SheetContent>
            <SheetHeader className="pt-4 pb-0">
              <SheetTitle>Puzzle</SheetTitle>
            </SheetHeader>

            <PuzzleSidebarContent
              puzzles={puzzles}
              favoritePuzzleIds={favoritePuzzleIds}
              onClose={() => setOpen(false)}
            />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
