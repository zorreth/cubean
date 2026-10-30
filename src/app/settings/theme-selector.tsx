'use client';

import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectItem,
} from '@/components/ui/select';
import { useTranslations } from 'next-intl';

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeSelector() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const { setTheme, theme } = useTheme();

  const t = useTranslations('Settings.appearance.theme');

  const items = [
    { label: t('system'), value: 'system' },
    { label: t('dark'), value: 'dark' },
    { label: t('light'), value: 'light' },
  ];

  // Always pass a defined string so the Select stays controlled.
  // Before mount we fall back to the same defaultTheme you use in ThemeProvider.
  const value = mounted ? (theme ?? 'system') : 'system';

  return (
    <Select
      items={items}
      value={value}
      onValueChange={(v) => setTheme(v ?? 'system')}
      disabled={!mounted}
    >
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
