'use client';

import { useEffect, useRef } from 'react';
import { TwistyPlayer } from 'cubing/twisty';

import type { Puzzle } from '@/db/schema';

import { mapPuzzleID } from '../scramble-types';

interface ScramblePreviewProps {
  puzzle: Puzzle | null;
  scramble: string | null;
  maxHeight?: string;
  className?: string;
}

export function ScramblePreview({
  puzzle,
  scramble,
  maxHeight,
  className,
}: ScramblePreviewProps) {
  const scramblePreview = useRef<HTMLDivElement | null>(null);
  const player = useRef<TwistyPlayer | null>(null);

  const puzzleId = puzzle?.scrambleType
    ? mapPuzzleID[puzzle.scrambleType]
    : null;

  useEffect(() => {
    const twistyPlayer = new TwistyPlayer({
      background: 'none',
      controlPanel: 'none',
      visualization: '2D',
    });

    if (maxHeight) {
      twistyPlayer.style.maxHeight = maxHeight;
    }

    player.current = twistyPlayer;
    scramblePreview.current?.appendChild(twistyPlayer);

    return () => {
      twistyPlayer.remove();
      player.current = null;
    };
  }, [maxHeight]);

  useEffect(() => {
    if (!player.current || !puzzleId || !scramble) return;

    player.current.puzzle = puzzleId;
    player.current.alg = scramble;
  }, [puzzleId, scramble]);

  return <div ref={scramblePreview} className={className} />;
}
