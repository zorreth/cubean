'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Box } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { authClient } from '@/features/auth/auth-client';
import { useSelectedPuzzleStore } from '@/features/puzzles/store';
import type { Puzzle } from '@/db/schema';

import { useSolvesStore } from '../store';
import { SolvesSidebarContent } from './solves-sidebar-content';

interface SolvesSidebarProps {
  puzzles: Puzzle[];
  favoritePuzzleIds: Set<number>;
}

export function SolvesSidebar({
  puzzles,
  favoritePuzzleIds,
}: SolvesSidebarProps) {
  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);
  const { loadSolves, clearSolves } = useSolvesStore();

  const { data: session } = authClient.useSession();

  const t = useTranslations('SolvesSidebar');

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
        <SolvesSidebarContent
          puzzles={puzzles}
          favoritePuzzleIds={favoritePuzzleIds}
        />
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
            <SheetHeader className="pt-4 pb-0">
              <SheetTitle>{t('title')}</SheetTitle>
            </SheetHeader>

            <SolvesSidebarContent
              puzzles={puzzles}
              favoritePuzzleIds={favoritePuzzleIds}
            />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
