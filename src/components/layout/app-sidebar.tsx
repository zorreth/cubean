import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

import { getEnabledProviders } from '@/features/auth/auth';
import { User } from '@/features/auth/components/user';
import { SignUpCTA } from '@/features/auth/components/signup-cta';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from '../ui/sidebar';
import { Separator } from '../ui/separator';
import { NavButtons } from './nav-buttons';
import { Logo } from './logo';

export async function AppSidebar() {
  const enabledProviders = getEnabledProviders();

  const t = await getTranslations('Sidebar');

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

        <Separator />

        <div className="grid text-[10px] text-muted-foreground">
          <Link href="/terms" className="hover:underline">
            {t('terms')}
          </Link>
          <Link href="/privacy" className="hover:underline">
            {t('privacy')}
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
