import Image from 'next/image';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
} from '../ui/sidebar';
import Link from 'next/link';
import { NavButtons } from './nav-buttons';
import { User } from '../auth/user';
import { PuzzleSelect } from '../puzzles/puzzle-select';
import { PuzzleDialog } from '../puzzles/puzzle-dialog';
import { db } from '@/db';
import { puzzle } from '@/db/schema';
import { eq, isNull, or } from 'drizzle-orm';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

export async function AppSidebar() {
  const session = await auth.api.getSession({ headers: await headers() });

  // Takes all the puzzles that are available to user.
  // If user is NOT authorized, take the global puzzles (where puzzle.userId === null).
  // If user IS authorized, take both the global puzzles and the custom puzzles that belong to the current user.
  const puzzles = await db
    .select()
    .from(puzzle)
    .where(
      or(
        isNull(puzzle.userId),
        session ? eq(puzzle.userId, session.user.id) : undefined,
      ),
    );

  return (
    <Sidebar>
      <SidebarHeader className="p-0">
        <Link href="/" className="flex justify-center p-3 hover:bg-accent">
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
        <SidebarGroup>
          <SidebarGroupLabel className="tracking-widest font-bold">
            PUZZLE
          </SidebarGroupLabel>

          <SidebarGroupContent className="flex flex-col gap-2">
            <PuzzleSelect puzzles={puzzles} />
            <PuzzleDialog />
          </SidebarGroupContent>
        </SidebarGroup>

        <NavButtons />
      </SidebarContent>

      <SidebarFooter>
        <User />
      </SidebarFooter>
    </Sidebar>
  );
}
