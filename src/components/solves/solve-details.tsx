'use client';

import { useState } from 'react';
import { Check, Copy, PartyPopper } from 'lucide-react';
import { Puzzle, Solve } from '@/db/schema';
import {
  compareSolvesByCreation,
  formatSolveTime,
  getPenaltyAdjustedTime,
} from '@/lib/solve';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Badge } from '../ui/badge';

interface SolveDetailsProps {
  solves: Solve[];
  puzzles: Puzzle[];
  solve?: Solve | null;
  bestTime: number | null;
  onOpenChange?: () => void;
}

export function SolveDetails({
  solves,
  puzzles,
  solve,
  bestTime,
  onOpenChange,
}: SolveDetailsProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  );

  const hasSolve = solve != null;

  const solveNumber = hasSolve
    ? [...solves]
        .sort(compareSolvesByCreation)
        .findIndex((item) => item.id === solve.id) + 1
    : null;

  const adjustedTime = hasSolve ? getPenaltyAdjustedTime(solve) : null;
  const isBestTime = bestTime !== null && adjustedTime === bestTime;

  const puzzle = hasSolve
    ? puzzles.find((puzzle) => puzzle.id === solve.puzzleId)
    : null;

  const copyScramble = async () => {
    if (!solve?.scramble) return;

    try {
      await navigator.clipboard.writeText(solve.scramble);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    } finally {
      setTimeout(() => setCopyStatus('idle'), 2000);
    }
  };

  return (
    <Dialog open={hasSolve} onOpenChange={onOpenChange}>
      {hasSolve && (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Solve #
              {solveNumber !== null && solveNumber > 0 ? solveNumber : '—'}
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 text-center">
            <span className="font-bold font-mono text-6xl">
              {adjustedTime === null ? (
                <s>DNF</s>
              ) : (
                <span>
                  {formatSolveTime(adjustedTime)}
                  {solve.penalty === 'plus_two' && '+'}
                </span>
              )}
            </span>

            <div className="flex flex-col gap-2 items-center justify-center text-base">
              <div className="flex gap-2 items-center">
                {isBestTime && (
                  <Badge>
                    <PartyPopper /> Personal Best
                  </Badge>
                )}
              </div>

              <span>
                {puzzle && <span>{puzzle.name}</span>} &bull;{' '}
                {solve.createdAt.toLocaleString(undefined, {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </span>
            </div>
          </div>

          <div className="grid gap-2">
            <span>Scramble</span>

            <div className="min-w-0 flex-1 rounded-md bg-muted p-3 font-mono text-sm break-words select-all">
              {solve.scramble ?? 'No scramble recorded.'}
            </div>

            {solve.scramble && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={copyScramble}
                disabled={!solve.scramble}
                aria-label="Copy scramble"
              >
                {copyStatus === 'copied' ? <Check /> : <Copy />}
                {copyStatus === 'copied'
                  ? 'Copied'
                  : copyStatus === 'error'
                    ? 'Copy failed'
                    : 'Copy'}
              </Button>
            )}
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
