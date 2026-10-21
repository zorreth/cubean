import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { db } from '@/db';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { ShareButton } from './share-button';
import { EditProfile } from './edit-profile';
import { ProfileInputs } from '@/lib/schemas';

function getFlagEmoji(countryCode: string): string {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => char.codePointAt(0)! + 127397);
  return String.fromCodePoint(...codePoints);
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await db.query.user.findFirst({
    where: { OR: [{ id }, { username: id }] },
  });

  if (!user) notFound();

  const session = await auth.api.getSession({ headers: await headers() });

  const isOwner = user.id === session?.user.id;

  const profile: ProfileInputs = {
    name: user.name,
    username: user.username || '',
    bio: user.bio || '',
  };

  return (
    <main className="p-12">
      <div className="flex items-center p-8 bg-card rounded-2xl border">
        <div className="flex flex-1 items-center gap-6">
          <Avatar size="xl">
            <AvatarImage src={user.image ?? undefined} />
            <AvatarFallback>{user.name.at(0)?.toUpperCase()}</AvatarFallback>
          </Avatar>

          <div className="grid gap-1">
            <h1 className="font-bold text-3xl">
              {user.name} {user.countryCode && getFlagEmoji(user.countryCode)}
            </h1>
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
          {isOwner && <EditProfile profile={profile} />}
          <ShareButton />
        </div>
      </div>
    </main>
  );
}
