import { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { getFormatter, getTranslations } from 'next-intl/server';
import { asc, eq } from 'drizzle-orm';

import { db } from '@/db';
import { profilePuzzle, puzzle } from '@/db/schema';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ShareButton } from '@/features/profile/components/share-button';
import { EditProfile } from '@/features/profile/components/edit-profile';
import { ProfileStats } from '@/features/profile/components/profile-stats';
import { ProfileInputs } from '@/features/profile/schema';
import { getAvailablePuzzles } from '@/features/puzzles/queries';
import { auth } from '@/features/auth/auth';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  const user = await db.query.user.findFirst({
    columns: { name: true },
    where: { OR: [{ id }, { username: id }], isAnonymous: false },
  });

  if (!user) notFound();

  return {
    title: `${user.name} – Cubean`,
    description: `${user.name}'s profile on Cubean – speedcubing timer and progress tracker.`,
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;

  const user = await db.query.user.findFirst({
    where: {
      OR: [{ id }, { username: id }],
      isAnonymous: false,
    },
    with: { solves: true },
  });

  if (!user) notFound();

  const profilePuzzles = await db
    .select({ puzzle })
    .from(profilePuzzle)
    .innerJoin(puzzle, eq(profilePuzzle.puzzleId, puzzle.id))
    .where(eq(profilePuzzle.userId, user.id))
    .orderBy(asc(profilePuzzle.position))
    .then((puzzles) => puzzles.map(({ puzzle }) => puzzle));

  const session = await auth.api.getSession({ headers: await headers() });

  const isOwner = user.id === session?.user.id;

  const puzzles = isOwner ? await getAvailablePuzzles() : [];

  const profile: ProfileInputs = {
    name: user.name,
    username: user.username || '',
    bio: user.bio || '',
    puzzles: profilePuzzles.map((puzzle) => String(puzzle.id)),
  };

  const t = await getTranslations('Profile');
  const format = await getFormatter();

  return (
    <main className="px-6 py-8">
      <div className="flex flex-col md:flex-row gap-4 items-center p-4 md:p-8 bg-card rounded-2xl border mb-4">
        <div className="flex flex-1 items-center gap-6">
          <Avatar size="xl">
            <AvatarImage src={user.image ?? undefined} />
            <AvatarFallback>{user.name.at(0)?.toUpperCase()}</AvatarFallback>
          </Avatar>

          <div>
            <h1 className="font-bold text-3xl">{user.name}</h1>
            <p className="text-muted-foreground mb-2">
              {user.username && `@${user.username} •`}{' '}
              {t('joinDate', {
                date: format.dateTime(user.createdAt, {
                  month: 'short',
                  year: 'numeric',
                }),
              })}
            </p>
            <p>{user.bio}</p>
          </div>
        </div>

        <div className="flex w-full md:w-fit gap-2">
          {isOwner && <EditProfile profile={profile} puzzles={puzzles} />}
          <ShareButton />
        </div>
      </div>

      <ProfileStats
        key={profilePuzzles.map((puzzle) => puzzle.id).join(',')}
        puzzles={profilePuzzles}
        solves={user.solves}
        username={user.name}
        isOwnProfile={isOwner}
      />
    </main>
  );
}
