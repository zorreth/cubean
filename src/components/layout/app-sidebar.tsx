import Link from 'next/link';
import { headers } from 'next/headers';
import { getTimeZone, getTranslations } from 'next-intl/server';

import { auth, getEnabledProviders } from '@/features/auth/auth';
import { User } from '@/features/auth/components/user';
import { SignUpCTA } from '@/features/auth/components/signup-cta';
import { getActivityDays } from '@/features/streak/queries';
import { getStreak, type UserStreak } from '@/features/streak/get-streak';
import { Changelog } from '@/features/changelog';
import { cn } from '@/lib/cn';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from '../ui/sidebar';
import { buttonVariants } from '../ui/button';
import { NavButtons } from './nav-buttons';
import { Logo } from './logo';

export async function AppSidebar() {
  const enabledProviders = getEnabledProviders();

  const headersList = await headers();

  const [session, t] = await Promise.all([
    auth.api.getSession({ headers: headersList }),
    getTranslations('Sidebar'),
  ]);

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
        <div className="grid">
          <Link
            href="https://forms.gle/D9ModtQPHNuym7Su8"
            className={cn(
              buttonVariants({ variant: 'link', size: 'sm' }),
              'text-xs text-muted-foreground',
            )}
          >
            {t('helpImprove')}
          </Link>

          <Changelog />
        </div>

        <SignUpCTA />
        <User enabledProviders={enabledProviders} streak={streak} />
      </SidebarFooter>
    </Sidebar>
  );
}
