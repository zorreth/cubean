'use client';

import { Box } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from '../ui/sheet';
import { PuzzleSidebarContent } from './puzzle-sidebar-content';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { puzzle, solve } from '@/db/schema';
import { Skeleton } from '../ui/skeleton';
import { useEffect, useState } from 'react';
import { getSolves } from '@/actions/solves';
import { authClient } from '@/lib/auth-client';

interface PuzzleSidebarProps {
  puzzles: (typeof puzzle.$inferSelect)[];
  favoritePuzzleIds: Set<number>;
}

export function PuzzleSidebar({
  puzzles,
  favoritePuzzleIds,
}: PuzzleSidebarProps) {
  const [open, setOpen] = useState(false);

  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);
  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const [solves, setSolves] = useState<(typeof solve.$inferSelect)[]>([]);

  const { data: session } = authClient.useSession();

  useEffect(() => {
    let active = true;

    if (selectedPuzzleId === null || !session) {
      setSolves([]);
    } else {
      getSolves(selectedPuzzleId)
        .then((rows) => {
          if (active) setSolves(rows);
        })
        .catch((error) => {
          console.error('Could not load solves', error);
          if (active) setSolves([]);
        });
    }

    return () => {
      active = false;
    };
  }, [selectedPuzzleId, session]);

  const isFavorite =
    selectedPuzzleId !== null ? favoritePuzzleIds.has(selectedPuzzleId) : false;

  return (
    <>
      <div className="hidden lg:flex flex-col bg-sidebar h-full min-h-0 w-80 border-l">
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
            solves={solves}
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
                solves={solves}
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
