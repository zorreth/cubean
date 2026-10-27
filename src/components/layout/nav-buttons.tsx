'use client';

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '../ui/sidebar';
import Link from 'next/link';
import { Timer, ChartNoAxesColumn, User, Settings } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

export function NavButtons() {
  const pathname = usePathname();

  const { data: session } = authClient.useSession();

  return (
    <SidebarGroup>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            size="lg"
            render={<Link href="/" />}
            isActive={pathname === '/'}
          >
            <Timer />
            <span>Timer</span>
          </SidebarMenuButton>
        </SidebarMenuItem>

        {session !== null && !session.user.isAnonymous && (
          <>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                render={<Link href="/dashboard" />}
                isActive={pathname === '/dashboard'}
              >
                <ChartNoAxesColumn />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                render={
                  <Link
                    href={`/profile/${session.user.username || session.user.id}`}
                  />
                }
                isActive={
                  pathname ===
                  `/profile/${session.user.username || session.user.id}`
                }
              >
                <User />
                <span>Profile</span>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                render={<Link href="/settings" />}
                isActive={pathname === '/settings'}
              >
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </>
        )}
      </SidebarMenu>
    </SidebarGroup>
  );
}
