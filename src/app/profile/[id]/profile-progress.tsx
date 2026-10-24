'use client';

import { useState } from 'react';
import { Puzzle, Solve } from '@/db/schema';
import { ProgressDashboard } from '@/components/progress/progress-dashboard';

interface ProfileProgressProps {
  puzzles: Puzzle[];
  solves: Solve[];
  username: string;
  isOwnProfile: boolean;
}

export function ProfileProgress({
  puzzles,
  solves,
  username,
  isOwnProfile,
}: ProfileProgressProps) {
  const [selectedPuzzleId, setSelectedPuzzleId] = useState<number | null>(
    puzzles[0]?.id ?? null,
  );

  const activePuzzleId = puzzles.some(
    (puzzle) => puzzle.id === selectedPuzzleId,
  )
    ? selectedPuzzleId
    : (puzzles[0]?.id ?? null);

  if (activePuzzleId === null) {
    return (
      <div className="grid gap-2 text-center py-4">
        <strong className="text-xl">{username} has no public puzzles</strong>
        {isOwnProfile && (
          <p className="text-sm text-muted-foreground">
            Click &quot;Edit profile&quot; to add them to your profile.
          </p>
        )}
      </div>
    );
  }

  return (
    <ProgressDashboard
      puzzles={puzzles}
      solves={solves}
      selectedPuzzleId={selectedPuzzleId}
      onPuzzleChange={setSelectedPuzzleId}
    />
  );
}
