'use client';

import { useState } from 'react';
import { Check, Copy, PartyPopper } from 'lucide-react';
import { useFormatter, useTranslations } from 'next-intl';

import type { Puzzle, Solve } from '@/db/schema';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ScramblePreview } from '@/features/scramble/components/scramble-preview';

import { formatSolveTime } from '../utils/format-time';
import { compareSolvesByCreation } from '../utils/comparison';
import { getPenaltyAdjustedTime } from '../utils/penalties';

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

  const t = useTranslations('Solve.details');
  const puzzleT = useTranslations('Puzzle.names');
  const format = useFormatter();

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

  const puzzleName = puzzle?.puzzleType
    ? puzzleT(puzzle.puzzleType)
    : puzzle?.name;

  return (
    <Dialog open={hasSolve} onOpenChange={onOpenChange}>
      {hasSolve && (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {t('title', { solveNumber: solveNumber ?? '—' })}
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
              {isBestTime && (
                <Badge>
                  <PartyPopper /> {t('personalBest')}
                </Badge>
              )}

              <span>
                {puzzleName} &bull;{' '}
                {format.dateTime(solve.createdAt, {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </span>
            </div>
          </div>

          <div className="grid gap-2">
            <span>{t('scramble')}</span>

            <div className="p-2 flex justify-center bg-muted rounded-md border">
              <ScramblePreview
                puzzle={puzzle ?? null}
                scramble={solve.scramble}
                size="sm"
              />
            </div>

            <div className="min-w-0 flex-1 rounded-md bg-muted border p-3 font-mono text-sm wrap-break-word select-all">
              {solve.scramble ?? t('noScramble')}
            </div>

            {solve.scramble && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={copyScramble}
                disabled={!solve.scramble}
                aria-label={t('copyLabel')}
              >
                {copyStatus === 'copied' ? <Check /> : <Copy />}
                {copyStatus === 'copied'
                  ? t('copyDone')
                  : copyStatus === 'error'
                    ? t('copyError')
                    : t('copyButton')}
              </Button>
            )}
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
