'use client';

import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { SignInButton } from './signin-button';
import { authClient } from '@/lib/auth-client';
import { SignOutButton } from './signout-button';

interface UserProps {
  enabledProviders: Record<string, boolean>;
}

export function User({ enabledProviders }: UserProps) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return null;

  if (!session || session.user.isAnonymous) {
    return <SignInButton enabledProviders={enabledProviders} />;
  }

  return (
    <div className="flex items-center justify-between gap-2 p-2">
      <div className="flex gap-3 items-center min-w-0">
        <Avatar>
          <AvatarImage src={session.user.image ?? undefined} />
          <AvatarFallback>
            {session.user.name.at(0)?.toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <span className="font-semibold truncate">{session.user.name}</span>
      </div>

      <SignOutButton />
    </div>
  );
}
