'use client';

import { Pencil, Star, Trash } from 'lucide-react';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '../ui/dialog';
import { deletePuzzle, toggleFavoritePuzzle } from '@/actions/puzzles';
import { puzzle } from '@/db/schema';
import { useRouter } from 'next/navigation';
import { useSelectedPuzzle } from '@/store/selected-puzzle';
import { authClient } from '@/lib/auth-client';

interface PuzzleSidebarContentProps {
  puzzle: typeof puzzle.$inferSelect;
  isFavorite: boolean;
}

export function PuzzleSidebarContent({
  puzzle,
  isFavorite,
}: PuzzleSidebarContentProps) {
  const router = useRouter();

  const { data: session } = authClient.useSession();

  const selectPuzzle = useSelectedPuzzle((s) => s.selectPuzzle);

  const stats = [
    { label: 'BEST', value: '0.91' },
    { label: 'MEAN', value: '0.91' },
    { label: 'AO5', value: '—' },
    { label: 'AO12', value: '—' },
  ];

  return (
    <div className="flex flex-1 flex-col">
      <div className="grid grid-cols-2 gap-2 p-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col gap-1 p-2 rounded-lg border bg-accent"
          >
            <span className="font-bold text-xs tracking-widest text-muted-foreground">
              {s.label}
            </span>
            <span className="text-lg font-mono">{s.value}</span>
          </div>
        ))}
      </div>

      <Separator />

      <div className="flex-1"></div>

      <div className="flex items-center justify-between border-t px-4 h-12">
        <span className="text-xs text-muted-foreground">0 solves</span>

        <div className="flex gap-2">
          {session && (
            <Button
              variant="outline"
              size="icon-sm"
              onClick={async () => {
                await toggleFavoritePuzzle(puzzle.id);
                router.refresh();
              }}
              aria-label={
                isFavorite ? 'Remove from favorites' : 'Mark puzzle as favorite'
              }
            >
              <Star fill={isFavorite ? 'currentColor' : 'none'} />
            </Button>
          )}

          {puzzle.userId && (
            <>
              <Button variant="outline" size="icon-sm" aria-label="Edit puzzle">
                <Pencil />
              </Button>

              <Dialog>
                <DialogTrigger
                  render={
                    <Button
                      variant="destructive"
                      size="icon-sm"
                      aria-label="Delete puzzle"
                    />
                  }
                >
                  <Trash />
                </DialogTrigger>

                <DialogContent>
                  <DialogTitle>
                    Delete <b>{puzzle.name}</b>?
                  </DialogTitle>
                  <DialogDescription>
                    The <b>{puzzle.name}</b> puzzle and all your results on it
                    will be permanently removed. You cannot revert this action.
                  </DialogDescription>

                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" />}>
                      Cancel
                    </DialogClose>
                    <DialogClose
                      render={
                        <Button
                          variant="destructive"
                          onClick={async () => {
                            await deletePuzzle(puzzle.id);
                            router.refresh();
                            selectPuzzle(null);
                          }}
                        />
                      }
                    >
                      Delete {puzzle.name}
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
