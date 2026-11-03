'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { ChartNoAxesColumn, Settings, Timer } from 'lucide-react';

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

  const isAuthorized = session !== null && !session.user.isAnonymous;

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

        {isAuthorized && (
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
        )}

        <SidebarMenuItem>
          <SidebarMenuButton
            size="lg"
            render={<Link href="/settings" />}
            isActive={pathname === '/settings'}
          >
            <Settings />
            <span>{t('settings')}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
