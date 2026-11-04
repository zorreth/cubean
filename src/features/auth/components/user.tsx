'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';

import { authClient } from '../auth-client';
import { SignInButton } from './signin-button';
import { Skeleton } from '@/components/ui/skeleton';

export function User({
  enabledProviders,
}: {
  enabledProviders: Record<string, boolean>;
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
        <div className="flex gap-3 items-center min-w-0">
          <Avatar>
            <AvatarImage src={session.user.image ?? undefined} />
            <AvatarFallback>
              {session.user.name.at(0)?.toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <span className="font-semibold truncate">{session.user.name}</span>
        </div>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
