'use client';

import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import Image from 'next/image';
import Link from 'next/link';

import { useSidebar } from '../ui/sidebar';

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function Logo() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const { theme, systemTheme } = useTheme();
  const { setOpenMobile } = useSidebar();

  const selectedTheme = mounted
    ? theme === 'system'
      ? systemTheme
      : theme
    : 'system';

  return (
    <Link
      href="/"
      className="flex justify-center py-4 hover:bg-accent focus:bg-accent focus:outline-none"
      onClick={() => setOpenMobile(false)}
    >
      <Image
        src={selectedTheme === 'light' ? '/logo-dark.svg' : '/logo.svg'}
        alt="Logo"
        className="w-32 h-auto"
        loading="eager"
        width={669}
        height={220}
        priority
      />
    </Link>
  );
}
