'use client';

import { Box } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from '../ui/sheet';
import { PuzzleSidebarContent } from './puzzle-sidebar-content';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import type { Puzzle } from '@/db/schema';
import { Skeleton } from '../ui/skeleton';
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
  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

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

  const isFavorite =
    selectedPuzzleId !== null ? favoritePuzzleIds.has(selectedPuzzleId) : false;

  return (
    <>
      <div className="hidden lg:flex flex-col bg-sidebar h-full min-h-0 w-80 border-l">
        <div className="min-w-0 px-4 pt-4">
          {selectedPuzzle ? (
            <strong className="block truncate" title={selectedPuzzle.name}>
              {selectedPuzzle.name}
            </strong>
          ) : (
            <Skeleton className="h-5 w-20" />
          )}
        </div>

        {selectedPuzzle && (
          <PuzzleSidebarContent
            puzzle={selectedPuzzle}
            puzzles={puzzles}
            isFavorite={isFavorite}
            onClose={() => setOpen(false)}
          />
        )}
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
            <SheetHeader className="pb-2">
              <strong>{selectedPuzzle?.name}</strong>
            </SheetHeader>

            {selectedPuzzle && (
              <PuzzleSidebarContent
                puzzle={selectedPuzzle}
                puzzles={puzzles}
                isFavorite={isFavorite}
                onClose={() => setOpen(false)}
              />
            )}
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
