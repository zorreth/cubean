'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Settings } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { buttonVariants } from '@/components/ui/button';

import { authClient } from '../auth-client';
import { SignInButton } from './signin-button';

export function User({
  enabledProviders,
}: {
  enabledProviders: Record<string, boolean>;
}) {
  const { data: session, isPending } = authClient.useSession();

  const t = useTranslations('Sidebar');

  if (isPending) return null;

  if (!session || session.user.isAnonymous) {
    return (
      <div className="flex gap-2">
        <SignInButton enabledProviders={enabledProviders} />

        <Link
          href="/settings"
          className={buttonVariants({ variant: 'outline', size: 'icon-lg' })}
          aria-label={t('settingsLabel')}
        >
          <Settings />
        </Link>
      </div>
    );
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

      <Link
        href="/settings"
        className={buttonVariants({ variant: 'outline', size: 'icon' })}
        aria-label={t('settingsLabel')}
      >
        <Settings />
      </Link>
    </div>
  );
}
