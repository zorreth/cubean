'use client';

import { useState } from 'react';
import { Puzzle, Solve } from '@/db/schema';
import { Dashboard } from '@/components/dashboard/dashboard';

interface ProfileDashboardProps {
  puzzles: Puzzle[];
  solves: Solve[];
  username: string;
  isOwnProfile: boolean;
}

export function ProfileDashboard({
  puzzles,
  solves,
  username,
  isOwnProfile,
}: ProfileDashboardProps) {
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
    <Dashboard
      puzzles={puzzles}
      solves={solves}
      selectedPuzzleId={selectedPuzzleId}
      onPuzzleChange={setSelectedPuzzleId}
    />
  );
}
