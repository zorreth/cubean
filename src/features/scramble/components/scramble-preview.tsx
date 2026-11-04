'use client';

import { useEffect, useRef } from 'react';
import { TwistyPlayer } from 'cubing/twisty';

import type { Puzzle } from '@/db/schema';

import { mapPuzzleID } from '../scramble-types';

interface ScramblePreviewProps {
  puzzle: Puzzle | null;
  scramble: string | null;
  size?: 'md' | 'sm';
  className?: string;
}

export function ScramblePreview({
  puzzle,
  scramble,
  size = 'md',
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

    switch (size) {
      case 'md':
        twistyPlayer.style.width = 'clamp(14rem, 40vw, 18rem)';
        twistyPlayer.style.height = 'clamp(14rem, 40vw, 18rem)';
        break;
      case 'sm':
        twistyPlayer.style.width = 'clamp(8rem, 40vw, 14rem)';
        twistyPlayer.style.height = 'clamp(8rem, 40vw, 14rem)';
        break;
    }

    player.current = twistyPlayer;
    scramblePreview.current?.appendChild(twistyPlayer);

    return () => {
      twistyPlayer.remove();
      player.current = null;
    };
  }, [size]);

  useEffect(() => {
    if (!player.current || !puzzleId || !scramble) return;

    player.current.puzzle = puzzleId;
    player.current.alg = scramble;
  }, [puzzleId, scramble]);

  return <div ref={scramblePreview} className={className} />;
}
