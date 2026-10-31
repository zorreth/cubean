'use client';

import { useEffect, useRef } from 'react';
import { TwistyPlayer } from 'cubing/twisty';

import type { Puzzle } from '@/db/schema';
import { useSelectedPuzzleStore } from '@/features/puzzles/store';
import { useTimerStateStore } from '@/features/timer/store';

import { useScrambleStore } from '../store';
import { mapPuzzleID } from '../scramble-types';

export function ScramblePreview({ puzzles }: { puzzles: Puzzle[] }) {
  const { scramble, isLoading } = useScrambleStore();
  const timerState = useTimerStateStore((s) => s.timerState);

  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);
  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const scramblePreview = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!scramble || !scramblePreview.current) return;

    if (!selectedPuzzle?.scrambleType) {
      scramblePreview.current.innerHTML = '';
      return;
    }

    const player = new TwistyPlayer({
      puzzle: mapPuzzleID[selectedPuzzle.scrambleType],
      alg: scramble,
      background: 'none',
      controlPanel: 'none',
      visualization: '2D',
    });

    player.style.maxWidth = '16rem';
    player.style.maxHeight = '16rem';

    scramblePreview.current.innerHTML = '';
    scramblePreview.current.appendChild(player);
  }, [scramble, selectedPuzzle, scramblePreview]);

  return (
    <div
      ref={scramblePreview}
      className={
        timerState === 'running' || timerState === 'inspection' || isLoading
          ? 'hidden'
          : undefined
      }
    ></div>
  );
}
