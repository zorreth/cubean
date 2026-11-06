import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { getFormatter, getTimeZone, getTranslations } from 'next-intl/server';
import { asc, eq } from 'drizzle-orm';

import { db } from '@/db';
import { profilePuzzle, puzzle } from '@/db/schema';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ShareButton } from '@/features/profile/components/share-button';
import { EditProfile } from '@/features/profile/components/edit-profile';
import { ProfileStats } from '@/features/profile/components/profile-stats';
import { ProfileInputs } from '@/features/profile/schema';
import { auth } from '@/features/auth/auth';
import { getUserPuzzles } from '@/features/puzzles/queries';
import { ProfileDisabledState } from '@/features/profile/components/profile-disabled-state';
import { getActivityDays } from '@/features/streak/queries';
import { getStreak } from '@/features/streak/get-streak';
import { Streak } from '@/features/streak/components/streak';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  const user = await db.query.user.findFirst({
    columns: { name: true, username: true },
    where: {
      OR: [{ id }, { username: id }],
      scheduledDeletionAt: { isNull: true },
      isProfilePublic: true,
      isAnonymous: false,
    },
  });

  const t = await getTranslations('Profile');

  if (user) {
    const name = user.username ?? user.name;

    return {
      title: name,
      description: t('metaDescription', { name }),
    };
  }

  return {};
}

export default async function Page({ params }: Props) {
  const { id } = await params;

  const [session, user] = await Promise.all([
    auth.api.getSession({ headers: await headers() }),

    db.query.user.findFirst({
      where: {
        OR: [{ id }, { username: id }],
        scheduledDeletionAt: { isNull: true },
        isAnonymous: false,
      },
      with: { solves: true },
    }),
  ]);

  if (!user) notFound();

  const isOwner = user.id === session?.user.id;

  if (!user.isProfilePublic) {
    return isOwner ? <ProfileDisabledState /> : notFound();
  }

  const [profilePuzzles, puzzles, activityDays, t, format, timeZone] =
    await Promise.all([
      db
        .select({ puzzle })
        .from(profilePuzzle)
        .innerJoin(puzzle, eq(profilePuzzle.puzzleId, puzzle.id))
        .where(eq(profilePuzzle.userId, user.id))
        .orderBy(asc(profilePuzzle.position))
        .then((rows) => rows.map(({ puzzle }) => puzzle)),

      isOwner ? getUserPuzzles(session.user.id) : Promise.resolve([]),

      getActivityDays(user.id),

      getTranslations('Profile'),
      getFormatter(),
      getTimeZone(),
    ]);

  const streak = getStreak(activityDays, timeZone);

  const profile: ProfileInputs = {
    name: user.name,
    username: user.username || '',
    bio: user.bio || '',
    puzzles: profilePuzzles.map((puzzle) => String(puzzle.id)),
  };

  return (
    <main className="px-6 py-8">
      <div className="flex flex-col md:flex-row gap-4 items-center p-4 md:p-8 bg-card rounded-2xl border mb-4">
        <div className="flex w-full md:flex-1 min-w-0 items-center gap-6">
          <Avatar size="xl" className="shrink-0">
            <AvatarImage src={user.image ?? undefined} />
            <AvatarFallback>{user.name.at(0)?.toUpperCase()}</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <h1 className="font-bold text-3xl leading-snug truncate">
                {user.name}
              </h1>

              <Streak streak={streak} />
            </div>

            <p className="text-muted-foreground mb-2">
              {user.username && `@${user.username} •`}{' '}
              {t('joinDate', {
                date: format.dateTime(user.createdAt, {
                  month: 'short',
                  year: 'numeric',
                }),
              })}
            </p>

            <p className="wrap-break-word">{user.bio}</p>
          </div>
        </div>

        <div className="flex w-full md:w-fit md:shrink-0 gap-2">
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
