'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { Skeleton } from '@/components/ui/skeleton';
import type { UserStreak } from '@/features/streak/get-streak';
import { Streak } from '@/features/streak/components/streak';

import { authClient } from '../auth-client';
import { SignInButton } from './signin-button';

export function User({
  enabledProviders,
  streak,
}: {
  enabledProviders: Record<string, boolean>;
  streak: UserStreak | null;
}) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const { data: session, isPending } = authClient.useSession();

  const isAuthorized = session !== null && !session.user.isAnonymous;

  if (isPending) {
    return (
      <div className="flex gap-3 items-center p-3">
        <Skeleton className="rounded-full size-8" />
        <Skeleton className="rounded-lg flex-1 h-4" />
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <SidebarMenuItem>
        <SignInButton enabledProviders={enabledProviders} />
      </SidebarMenuItem>
    );
  }

  const username = session.user.username ?? session.user.id;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        size="lg"
        render={<Link href={`/profile/${username}`} />}
        isActive={pathname === `/profile/${username}`}
        onClick={() => setOpenMobile(false)}
        aria-label="Open profile"
      >
        <div className="flex items-center flex-1 min-w-0">
          <div className="flex flex-1 gap-3 items-center min-w-0">
            <Avatar className="shrink-0">
              <AvatarImage src={session.user.image ?? undefined} />
              <AvatarFallback>
                {session.user.name.at(0)?.toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <span className="font-semibold truncate min-w-0">
              {session.user.name}
            </span>
          </div>

          {streak && <Streak streak={streak} className="cursor-pointer" />}
        </div>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
