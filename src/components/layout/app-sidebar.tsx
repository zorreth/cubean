import Link from 'next/link';

import { getEnabledProviders } from '@/features/auth/auth';
import { User } from '@/features/auth/components/user';
import { SignUpCTA } from '@/features/auth/components/signup-cta';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from '../ui/sidebar';
import { NavButtons } from './nav-buttons';
import { Logo } from './logo';

export async function AppSidebar() {
  const enabledProviders = getEnabledProviders();

  return (
    <Sidebar>
      <SidebarHeader className="p-0">
        <Link
          href="/"
          className="flex justify-center py-4 hover:bg-accent focus:bg-accent focus:outline-none"
        >
          <Logo />
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <NavButtons />
      </SidebarContent>

      <SidebarFooter>
        <SignUpCTA />
        <User enabledProviders={enabledProviders} />
      </SidebarFooter>
    </Sidebar>
  );
}
