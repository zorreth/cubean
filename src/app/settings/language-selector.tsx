'use client';

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from '@/components/ui/select';
import { useLocale } from 'next-intl';
import { useTransition } from 'react';
import { setUserLocale, type Locale } from '@/i18n/locale';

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
