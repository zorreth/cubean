'use client';

import { useSettingsStore } from '@/features/settings/store';
import { ChangelogDialog } from './changelog-dialog';

export function Changelog() {
  const hasHydrated = useSettingsStore((s) => s.hasHydrated);

  if (!hasHydrated) return null;

  return <ChangelogDialog />;
}
