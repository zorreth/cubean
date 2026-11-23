'use client';

import { useEffect, useRef } from 'react';
import { TwistyPlayer } from 'cubing/twisty';

import { cn } from '@/lib/cn';
import type { Puzzle } from '@/db/schema';

import { mapPuzzleID } from '../scramble-types';

interface ScramblePreviewProps {
  puzzle: Puzzle | null;
  scramble: string | null;
  className?: string;
}

export function ScramblePreview({
  puzzle,
  scramble,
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

    twistyPlayer.style.width = '100%';
    twistyPlayer.style.aspectRatio = '1';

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

  return <div ref={scramblePreview} className={cn('w-full', className)} />;
}
