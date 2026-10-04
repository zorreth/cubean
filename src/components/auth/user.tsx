'use client';

import { SignInDialog } from './signin-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { SignOutButton } from './signout-button';
import { authClient } from '@/lib/auth-client';
import { Skeleton } from '../ui/skeleton';

export function User() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="flex gap-3 items-center p-2">
        <Skeleton className="size-8 rounded-full" />
        <Skeleton className="flex-1 h-4" />
      </div>
    );
  }

  if (!session) {
    return <SignInDialog />;
  }

  return (
    <div className="flex items-center justify-between p-2">
      <div className="flex gap-3 items-center">
        <Avatar>
          <AvatarImage src={session.user.image ?? undefined} />
          <AvatarFallback>
            {session.user.name.at(0)?.toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <span className="font-semibold">{session.user.name}</span>
      </div>

      <SignOutButton />
    </div>
  );
}
