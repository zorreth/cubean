'use client';

import 'cubing/twisty';
import { useScrambleStore } from '@/store/scramble';
import { useSelectedPuzzleStore } from '@/store/selected-puzzle';
import { TwistyPlayer } from 'cubing/twisty';
import { useEffect, useRef } from 'react';
import { puzzle } from '@/db/schema';
import { mapPuzzleID } from '@/lib/scramble';

interface ScramblePreviewProps {
  puzzles: (typeof puzzle.$inferSelect)[];
}

export function ScramblePreview({ puzzles }: ScramblePreviewProps) {
  const scramble = useScrambleStore((s) => s.scramble);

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

    player.style.maxWidth = '14rem';
    player.style.maxHeight = '14rem';

    scramblePreview.current.innerHTML = '';
    scramblePreview.current.appendChild(player);
  }, [scramble, selectedPuzzle, scramblePreview]);

  return <div className="mt-auto" ref={scramblePreview}></div>;
}
