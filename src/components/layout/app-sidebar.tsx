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
import { getAvailablePuzzles, getFavoritePuzzles } from '@/actions/puzzles';

export async function AppSidebar() {
  const puzzles = await getAvailablePuzzles();
  const favoritePuzzles = await getFavoritePuzzles();

  return (
    <Sidebar>
      <SidebarHeader className="p-0">
        <Link href="/" className="flex justify-center p-4 hover:bg-accent">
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
            <PuzzleSelect puzzles={puzzles} favoritePuzzles={favoritePuzzles} />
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
