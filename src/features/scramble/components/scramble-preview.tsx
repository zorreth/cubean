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
  const player = useRef<TwistyPlayer | null>(null);

  const puzzleId = selectedPuzzle?.scrambleType
    ? mapPuzzleID[selectedPuzzle.scrambleType]
    : null;

  useEffect(() => {
    const twistyPlayer = new TwistyPlayer({
      background: 'none',
      controlPanel: 'none',
      visualization: '2D',
    });

    twistyPlayer.style.maxWidth = '16rem';
    twistyPlayer.style.maxHeight = '16rem';

    player.current = twistyPlayer;
    scramblePreview.current?.appendChild(twistyPlayer);

    return () => {
      twistyPlayer.remove();
      player.current = null;
    };
  }, []);

  useEffect(() => {
    if (!player.current || !puzzleId || !scramble) return;

    player.current.puzzle = puzzleId;
    player.current.alg = scramble;
  }, [puzzleId, scramble]);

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
