'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash } from 'lucide-react';

import type { Puzzle, Solve } from '@/db/schema';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/cn';

import { deleteSolve, updatePenalty } from '../actions';
import { getPenaltyAdjustedTime, Penalty } from '../utils/penalties';
import { formatSolveTime } from '../utils/format-time';
import { useSolvesStore } from '../store';
import { SolveDetails } from './solve-details';

interface SolvesListProps {
  puzzles: Puzzle[];
  bestTime: number | null;
}

export function SolvesList({ puzzles, bestTime }: SolvesListProps) {
  const { solves, removeSolve, updateSolvePenalty } = useSolvesStore();

  const [selectedSolve, setSelectedSolve] = useState<Solve | null>(null);

  const router = useRouter();

  const onDelete = async (solveId: number) => {
    try {
      await deleteSolve(solveId);
      removeSolve(solveId);

      router.refresh();
    } catch (error) {
      console.error('Failed to delete solve', error);
    }
  };

  const onPenaltyChange = async (
    e: React.MouseEvent<HTMLButtonElement>,
    penalty: Penalty,
    currentPenalty: Penalty,
    solveId: number,
  ) => {
    e.currentTarget.blur();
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
    <>
      <ul className="flex-1 p-2 overflow-y-auto min-h-0 focus:outline">
        {solves.map((solve, idx) => {
          const adjustedTime = getPenaltyAdjustedTime(solve);

          return (
            <li
              key={solve.id}
              className="flex items-center py-2 px-3 rounded-xl hover:bg-accent focus-within:bg-accent group"
            >
              <span className="text-xs text-muted-foreground font-mono mr-6">
                {solves.length - idx}
              </span>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.currentTarget.blur();
                  setSelectedSolve(solve);
                }}
                className={cn(
                  'h-auto p-0 font-mono hover:bg-transparent gap-2',
                  adjustedTime === null && 'text-muted-foreground',
                )}
                aria-label={`Show details for solve ${solves.length - idx}`}
              >
                {adjustedTime === null ? (
                  <s>DNF</s>
                ) : (
                  <>
                    {formatSolveTime(adjustedTime)}
                    {solve.penalty === 'plus_two' && '+'}
                  </>
                )}

                {adjustedTime !== null && bestTime === adjustedTime && (
                  <Badge>PB</Badge>
                )}
              </Button>

              <div className="flex gap-1.5 items-center ml-auto md:opacity-0 group-focus-within:opacity-100 group-hover:opacity-100">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={(e) =>
                    onPenaltyChange(e, 'plus_two', solve.penalty, solve.id)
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
                  onClick={(e) =>
                    onPenaltyChange(e, 'dnf', solve.penalty, solve.id)
                  }
                  className={cn(
                    'text-muted-foreground hover:bg-sidebar! text-xs',
                    solve.penalty === 'dnf' &&
                      'text-red-400 hover:text-red-400',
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
                  className="text-muted-foreground hover:bg-sidebar!"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onDelete(solve.id);
                  }}
                  aria-label="Delete solve"
                >
                  <Trash />
                </Button>
              </div>
            </li>
          );
        })}
      </ul>

      <SolveDetails
        solves={solves}
        puzzles={puzzles}
        solve={selectedSolve}
        bestTime={bestTime}
        onOpenChange={() => setSelectedSolve(null)}
      />
    </>
  );
}
