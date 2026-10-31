'use client';

import { useTransition } from 'react';
import { useLocale } from 'next-intl';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Locale } from '@/i18n/request';

import { setUserLocale } from '../actions';

const locales = [
  { value: 'en', label: '🇬🇧 English' },
  { value: 'ru', label: '🇷🇺 Русский' },
] as const;

export function LanguageSelector() {
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();

  return (
    <Select
      items={locales}
      value={locale}
      onValueChange={(newLocale) => {
        startTransition(() => {
          setUserLocale(newLocale as Locale);
        });
      }}
      disabled={isPending}
    >
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        {locales.map((locale) => (
          <SelectItem key={locale.value} value={locale.value}>
            {locale.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
