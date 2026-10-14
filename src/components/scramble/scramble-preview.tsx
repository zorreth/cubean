'use client';

import 'cubing/twisty';
import { useScrambleStore } from '@/store/scramble';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { TwistyPlayer } from 'cubing/twisty';
import { useEffect, useRef } from 'react';
import { puzzle } from '@/db/schema';

type ScrambleType = '3x3x3' | '2x2x2';

const mapScrambleType: Record<string, ScrambleType> = {
  '333': '3x3x3',
  '222': '2x2x2',
};

interface ScramblePreviewProps {
  puzzles: (typeof puzzle.$inferSelect)[];
}

export function ScramblePreview({ puzzles }: ScramblePreviewProps) {
  const scramble = useScrambleStore((s) => s.scramble);

  const selectedPuzzleId = useSelectedPuzzleStore((s) => s.selectedPuzzleId);
  const selectedPuzzle = puzzles.find((p) => p.id === selectedPuzzleId);

  const scramblePreview = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!scramble || !selectedPuzzle?.scrambleType || !scramblePreview.current)
      return;

    const puzzleType = mapScrambleType[selectedPuzzle.scrambleType];

    const player = new TwistyPlayer({
      puzzle: puzzleType,
      alg: scramble,
      background: 'none',
      controlPanel: 'none',
      visualization: '2D',
    });

    player.style.maxWidth = '14rem';
    player.style.maxHeight = '14rem';

    scramblePreview.current.innerHTML = '';
    scramblePreview.current.appendChild(player);
  }, [scramble, selectedPuzzle, scramblePreview]);

  return <div ref={scramblePreview}></div>;
}
