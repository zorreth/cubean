'use client';

import { cn } from '@/lib/utils';
import { deleteSolve } from '@/actions/solves';
import { Button } from '../ui/button';
import { formatSolveTime } from '@/lib/solve';
import { Trash } from 'lucide-react';
import { useSolvesStore } from '@/store/solves';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';

export function SolvesList() {
  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);
  const { solves, loadSolves } = useSolvesStore();

  const onDelete = async (solveId: number) => {
    try {
      await deleteSolve(solveId);
    } catch (error) {
      console.error('Failed to delete solve', error);
    }

    if (selectedPuzzleId) {
      try {
        await loadSolves(selectedPuzzleId);
      } catch (error) {
        console.error('Failed to load solves', error);
      }
    }
  };

  if (solves.length === 0) {
    return (
      <div className="flex-1 text-muted-foreground text-sm text-center py-8">
        <p>No solves yet.</p>
        <p>Hold space to begin your session.</p>
      </div>
    );
  }

  return (
    <ul className="flex-1 p-2 overflow-y-auto min-h-0">
      {solves.map((s, idx) => (
        <li
          key={s.id}
          className="flex items-center py-2 px-3 rounded-xl hover:bg-accent group"
        >
          <span className="text-xs text-muted-foreground font-mono mr-6">
            {solves.length - idx}
          </span>

          <span className="font-mono">{formatSolveTime(s.time)}</span>

          <div className="flex gap-1.5 items-center ml-auto md:opacity-0 md:group-hover:opacity-100">
            <Button
              variant="ghost"
              size="icon-sm"
              className={cn(
                'text-muted-foreground hover:bg-sidebar! text-xs',
                s.penalty === 'plus_two' &&
                  'text-orange-400 hover:text-orange-400',
              )}
              aria-label="Mark solve as +2"
            >
              +2
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              className={cn(
                'text-muted-foreground hover:bg-sidebar! text-xs',
                s.penalty === 'dnf' && 'text-red-400 hover:text-red-400',
              )}
              aria-label="Mark solve as DNF"
            >
              DNF
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:bg-sidebar! text-xs"
              onClick={() => onDelete(s.id)}
              aria-label="Delete solve"
            >
              <Trash />
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
