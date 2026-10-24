import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { ShareButton } from './share-button';
import { EditProfile } from './edit-profile';
import { ProfileInputs } from '@/lib/schemas';
import { Metadata } from 'next';
import { db } from '@/db';
import { ProfileProgress } from './profile-progress';
import { getAvailablePuzzles } from '@/actions/puzzles';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  const user = await db.query.user.findFirst({
    columns: { name: true },
    where: { OR: [{ id }, { username: id }] },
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
    where: { OR: [{ id }, { username: id }] },
    with: { profilePuzzles: true, solves: true },
  });

  if (!user) notFound();

  const session = await auth.api.getSession({ headers: await headers() });

  const isOwner = user.id === session?.user.id;

  const puzzles = isOwner ? await getAvailablePuzzles() : [];

  const profile: ProfileInputs = {
    name: user.name,
    username: user.username || '',
    bio: user.bio || '',
    puzzles: user.profilePuzzles.map((puzzle) => String(puzzle.id)),
  };

  return (
    <main className="px-6 py-8">
      <div className="flex items-center p-8 bg-card rounded-2xl border mb-4">
        <div className="flex flex-1 items-center gap-6">
          <Avatar size="xl">
            <AvatarImage src={user.image ?? undefined} />
            <AvatarFallback>{user.name.at(0)?.toUpperCase()}</AvatarFallback>
          </Avatar>

          <div>
            <h1 className="font-bold text-3xl">{user.name}</h1>
            <p className="text-muted-foreground mb-2">
              {user.username && `@${user.username} •`} joined{' '}
              {user.createdAt.toLocaleDateString(undefined, {
                month: 'short',
                year: 'numeric',
              })}
            </p>
            <p>{user.bio}</p>
          </div>
        </div>

        <div className="flex gap-2">
          {isOwner && <EditProfile profile={profile} puzzles={puzzles} />}
          <ShareButton />
        </div>
      </div>

      <ProfileProgress
        key={user.profilePuzzles.map((puzzle) => puzzle.id).join(',')}
        puzzles={user.profilePuzzles}
        solves={user.solves}
      />
    </main>
  );
}
