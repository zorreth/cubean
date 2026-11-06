import { eq, sql } from 'drizzle-orm';
import { headers } from 'next/headers';
import { getTimeZone } from 'next-intl/server';

import { auth, getEnabledProviders } from '@/features/auth/auth';
import { User } from '@/features/auth/components/user';
import { SignUpCTA } from '@/features/auth/components/signup-cta';
import { getStreak, type UserStreak } from '@/features/solves/utils/get-streak';
import { Changelog } from '@/features/changelog';
import { db } from '@/db';
import { solve } from '@/db/schema';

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
    const timeZone = await getTimeZone();

    const activityDays = await db
      .selectDistinct({
        day: sql<string>`
          to_char(
            (
              ${solve.createdAt} AT TIME ZONE 'UTC'
              AT TIME ZONE ${timeZone}
            )::date,
            'YYYY-MM-DD'
          )
        `,
      })
      .from(solve)
      .where(eq(solve.userId, session.user.id));

    streak = getStreak(
      activityDays.map(({ day }) => day),
      timeZone,
    );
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
