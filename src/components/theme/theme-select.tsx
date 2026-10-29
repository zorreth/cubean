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
} from '../ui/select';

const items = [
  { label: 'System', value: 'system' },
  { label: 'Dark Mode', value: 'dark' },
  { label: 'Light Mode', value: 'light' },
] as const;

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeSelect() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const { setTheme, theme } = useTheme();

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
      <SelectTrigger className="w-full max-w-48">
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
