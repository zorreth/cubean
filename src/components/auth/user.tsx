import { SignInDialog } from './signin-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { SignOutButton } from './signout-button';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { getEnabledProviders } from '@/lib/utils';

export async function User() {
  const session = await auth.api.getSession({ headers: await headers() });

  const enabledProviders = getEnabledProviders();

  if (!session) {
    return <SignInDialog enabledProviders={enabledProviders} />;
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
