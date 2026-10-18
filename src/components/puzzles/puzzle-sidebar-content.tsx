'use client';

import { Star } from 'lucide-react';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { toggleFavoritePuzzle } from '@/actions/puzzles';
import { puzzle } from '@/db/schema';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import { PuzzleDeleteButton } from './puzzle-delete-button';
import { PuzzleEditButton } from './puzzle-edit-button';
import { SolvesList } from '../solves/solves-list';
import { useSolvesStore } from '@/store/solves';

interface PuzzleSidebarContentProps {
  puzzle: typeof puzzle.$inferSelect;
  isFavorite: boolean;
  onClose?: () => void;
}

export function PuzzleSidebarContent({
  puzzle,
  isFavorite,
  onClose,
}: PuzzleSidebarContentProps) {
  const router = useRouter();

  const { data: session } = authClient.useSession();

  const solves = useSolvesStore((s) => s.solves);

  const stats = [
    { label: 'BEST', value: '0.91' },
    { label: 'MEAN', value: '0.91' },
    { label: 'AO5', value: '—' },
    { label: 'AO12', value: '—' },
  ];

  return (
    <div className="flex flex-1 flex-col min-h-0">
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

      <SolvesList solves={solves} />

      <div className="flex items-center justify-between border-t px-4 h-12">
        <span className="text-xs text-muted-foreground">
          {solves.length} solve
          {solves.length === 0 || (solves.length > 1 && 's')}
        </span>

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
              <Star
                className={isFavorite ? 'text-yellow-400 fill-yellow-400' : ''}
              />
            </Button>
          )}

          {puzzle.userId && (
            <>
              <PuzzleEditButton puzzle={puzzle} />
              <PuzzleDeleteButton puzzle={puzzle} onClose={onClose} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
