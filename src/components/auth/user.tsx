'use client';

import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { SignOutButton } from './signout-button';
import { SignInButton } from './signin-button';
import { authClient } from '@/lib/auth-client';

interface UserProps {
  enabledProviders: Record<string, boolean>;
}

export function User({ enabledProviders }: UserProps) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return null;

  if (!session) {
    return <SignInButton enabledProviders={enabledProviders} />;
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
