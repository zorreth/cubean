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
import { getAvailablePuzzles, getFavoritePuzzleIds } from '@/actions/puzzles';
import { auth, getEnabledProviders } from '@/lib/auth';
import { headers } from 'next/headers';

export async function AppSidebar() {
  const session = await auth.api.getSession({ headers: await headers() });

  const puzzles = await getAvailablePuzzles();
  const favoritePuzzleIds = await getFavoritePuzzleIds();

  const enabledProviders = getEnabledProviders();

  return (
    <Sidebar>
      <SidebarHeader className="p-0">
        <Link
          href="/"
          className="flex justify-center p-4 hover:bg-accent focus:bg-accent focus:outline-none"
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
        <SidebarGroup>
          <SidebarGroupLabel className="tracking-widest font-bold">
            PUZZLE
          </SidebarGroupLabel>

          <SidebarGroupContent className="flex flex-col gap-2">
            <PuzzleSelect
              puzzles={puzzles}
              favoritePuzzleIds={favoritePuzzleIds}
            />

            {session && <PuzzleDialog />}
          </SidebarGroupContent>
        </SidebarGroup>

        <NavButtons />
      </SidebarContent>

      <SidebarFooter>
        <User enabledProviders={enabledProviders} />
      </SidebarFooter>
    </Sidebar>
  );
}
