import { headers } from 'next/headers';
import { eq, or, isNull, desc } from 'drizzle-orm';

import { db } from '@/db';
import { favoritePuzzle, puzzle } from '@/db/schema';
import { auth } from '@/features/auth/auth';
import { SolvesSidebar } from '@/features/solves/components/solves-sidebar';
import { TimerArea } from '@/features/timer/components/timer-area';

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() });

  const [puzzles, favoritePuzzles] = await Promise.all([
    db
      .select()
      .from(puzzle)
      .where(
        session
          ? or(isNull(puzzle.userId), eq(puzzle.userId, session.user.id))
          : isNull(puzzle.userId),
      )
      .orderBy(desc(puzzle.id)),

    session
      ? db
          .select({ puzzleId: favoritePuzzle.puzzleId })
          .from(favoritePuzzle)
          .where(eq(favoritePuzzle.userId, session.user.id))
      : Promise.resolve([]),
  ]);

  const favoritePuzzleIds = new Set(favoritePuzzles.map((fp) => fp.puzzleId));

  return (
    <div className="flex h-screen">
      <TimerArea puzzles={puzzles} />
      <SolvesSidebar puzzles={puzzles} favoritePuzzleIds={favoritePuzzleIds} />
    </div>
  );
}
