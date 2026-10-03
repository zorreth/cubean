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
import { Button } from '../ui/button';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { NavButtons } from './nav-buttons';
import { SignInDialog } from '../auth/signin-dialog';

const puzzles = [
  { label: 'Cube 3x3', value: 'cube3x3' },
  { label: 'Cube 2x2', value: 'cube2x2' },
  { label: 'Pyraminx', value: 'pyraminx' },
];

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="p-0">
        <Link href="/" className="flex justify-center p-2 hover:bg-accent">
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

          <SidebarGroupContent>
            <Select items={puzzles}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Puzzle" />
              </SelectTrigger>

              <SelectContent>
                <SelectGroup>
                  {puzzles.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </SidebarGroupContent>
        </SidebarGroup>

        <NavButtons />
      </SidebarContent>

      <SidebarFooter>
        <SignInDialog />
      </SidebarFooter>
    </Sidebar>
  );
}
