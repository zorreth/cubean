import Image from 'next/image';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from '../ui/sidebar';
import Link from 'next/link';
import { NavButtons } from './nav-buttons';
import { User } from '../auth/user';
import { getEnabledProviders } from '@/lib/auth';
import { SignUpCTA } from '../auth/signup-cta';

export async function AppSidebar() {
  const enabledProviders = getEnabledProviders();

  return (
    <Sidebar>
      <SidebarHeader className="p-0">
        <Link
          href="/"
          className="flex justify-center py-4 hover:bg-accent focus:bg-accent focus:outline-none"
        >
          <Image
            src="/logo.svg"
            alt="Logo"
            className="w-32 h-auto"
            loading="eager"
            width={669}
            height={220}
          />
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
