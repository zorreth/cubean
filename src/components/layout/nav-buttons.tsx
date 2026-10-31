'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ChartNoAxesColumn, Timer, User } from 'lucide-react';

import { authClient } from '@/features/auth/auth-client';

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '../ui/sidebar';

export function NavButtons() {
  const t = useTranslations('Sidebar');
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
            <span>{t('timer')}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>

        {session !== null && !session.user.isAnonymous && (
          <>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                render={<Link href="/stats" />}
                isActive={pathname === '/stats'}
              >
                <ChartNoAxesColumn />
                <span>{t('stats')}</span>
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
                <span>{t('profile')}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </>
        )}
      </SidebarMenu>
    </SidebarGroup>
  );
}
