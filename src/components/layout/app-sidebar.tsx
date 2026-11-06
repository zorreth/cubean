import { headers } from 'next/headers';
import { getTimeZone } from 'next-intl/server';

import { auth, getEnabledProviders } from '@/features/auth/auth';
import { User } from '@/features/auth/components/user';
import { SignUpCTA } from '@/features/auth/components/signup-cta';
import { getActivityDays } from '@/features/streak/queries';
import { getStreak, type UserStreak } from '@/features/streak/get-streak';
import { Changelog } from '@/features/changelog';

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
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  let streak: UserStreak | null = null;

  if (session && !session.user.isAnonymous) {
    const [timeZone, activityDays] = await Promise.all([
      getTimeZone(),
      getActivityDays(session.user.id),
    ]);

    streak = getStreak(activityDays, timeZone);
  }

  return (
    <Sidebar>
      <SidebarHeader className="p-0">
        <Logo />
      </SidebarHeader>

      <SidebarContent>
        <NavButtons />
      </SidebarContent>

      <SidebarFooter>
        <SignUpCTA />
        <Changelog />
        <User enabledProviders={enabledProviders} streak={streak} />
      </SidebarFooter>
    </Sidebar>
  );
}
