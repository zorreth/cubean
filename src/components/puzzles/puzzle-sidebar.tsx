'use client';

import { Box } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from '../ui/sheet';
import { PuzzleSidebarContent } from './puzzle-sidebar-content';
import { useSelectedPuzzle } from '@/store/selected-puzzle';
import { favoritePuzzle, puzzle } from '@/db/schema';
import { Skeleton } from '../ui/skeleton';

interface PuzzleSidebarProps {
  puzzles: (typeof puzzle.$inferSelect)[];
  favoritePuzzles: (typeof favoritePuzzle.$inferSelect)[];
}

export function PuzzleSidebar({
  puzzles,
  favoritePuzzles,
}: PuzzleSidebarProps) {
  const { selectedPuzzleId } = useSelectedPuzzle();

  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const isFavorite = Boolean(
    favoritePuzzles.find((fp) => fp.puzzleId === selectedPuzzleId),
  );

  return (
    <>
      <div className="hidden lg:flex flex-col bg-sidebar h-full w-80 border-l">
        <div className="px-4 pt-4">
          {selectedPuzzle ? (
            <strong>{selectedPuzzle.name}</strong>
          ) : (
            <Skeleton className="h-5 w-20" />
          )}
        </div>

        {selectedPuzzle && (
          <PuzzleSidebarContent
            puzzle={selectedPuzzle}
            isFavorite={isFavorite}
          />
        )}
      </div>

      <div className="block lg:hidden">
        <Sheet>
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
                isFavorite={isFavorite}
              />
            )}
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
