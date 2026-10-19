'use client';

import { cn } from '@/lib/utils';
import { deleteSolve, updatePenalty } from '@/actions/solves';
import { Button } from '../ui/button';
import { formatSolveTime, Penalty } from '@/lib/solve';
import { Trash } from 'lucide-react';
import { useSolvesStore } from '@/store/solves';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';

export function SolvesList() {
  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);
  const { solves, loadSolves, updateSolvePenalty } = useSolvesStore();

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

  const onPenaltyChange = async (
    penalty: Penalty,
    currentPenalty: Penalty,
    solveId: number,
  ) => {
    const newPenalty = penalty === currentPenalty ? null : penalty;

    try {
      await updatePenalty(solveId, newPenalty);
      updateSolvePenalty(solveId, newPenalty);
    } catch (error) {
      console.error('Failed to update penalty', error);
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
      {solves.map((solve, idx) => (
        <li
          key={solve.id}
          className="flex items-center py-2 px-3 rounded-xl hover:bg-accent group"
        >
          <span className="text-xs text-muted-foreground font-mono mr-6">
            {solves.length - idx}
          </span>

          <span className="font-mono">{formatSolveTime(solve.time)}</span>

          <div className="flex gap-1.5 items-center ml-auto md:opacity-0 md:group-hover:opacity-100">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() =>
                onPenaltyChange('plus_two', solve.penalty, solve.id)
              }
              className={cn(
                'text-muted-foreground hover:bg-sidebar! text-xs',
                solve.penalty === 'plus_two' &&
                  'text-orange-400 hover:text-orange-400',
              )}
              aria-label={
                solve.penalty === 'plus_two'
                  ? 'Unmark solve as +2'
                  : 'Mark solve as +2'
              }
            >
              +2
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => onPenaltyChange('dnf', solve.penalty, solve.id)}
              className={cn(
                'text-muted-foreground hover:bg-sidebar! text-xs',
                solve.penalty === 'dnf' && 'text-red-400 hover:text-red-400',
              )}
              aria-label={
                solve.penalty === 'dnf'
                  ? 'Unmark solve as DNF'
                  : 'Mark solve as DNF'
              }
            >
              DNF
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:bg-sidebar! text-xs"
              onClick={() => onDelete(solve.id)}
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
