'use client';

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '../ui/sidebar';
import Link from 'next/link';
import { Timer, ChartNoAxesColumn, User } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function NavButtons() {
  const pathname = usePathname();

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

        <SidebarMenuItem>
          <SidebarMenuButton
            size="lg"
            render={<Link href="/progress" />}
            isActive={pathname === '/progress'}
          >
            <ChartNoAxesColumn />
            <span>Progress</span>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton
            size="lg"
            render={<Link href="/profile" />}
            isActive={pathname === '/profile'}
          >
            <User />
            <span>Profile</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
