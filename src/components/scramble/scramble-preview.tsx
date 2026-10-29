'use client';

import { useScrambleStore } from '@/store/scramble';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { TwistyPlayer } from 'cubing/twisty';
import { useEffect, useRef } from 'react';
import type { Puzzle } from '@/db/schema';
import { mapPuzzleID } from '@/lib/scramble';
import { useTimerStateStore } from '@/store/timer-state';

interface ScramblePreviewProps {
  puzzles: Puzzle[];
}

export function ScramblePreview({ puzzles }: ScramblePreviewProps) {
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
