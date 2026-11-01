'use client';

import { Label } from '@/components/ui/label';
import { ThemeSelector } from './theme-selector';
import { LanguageSelector } from './language-selector';
import { useTranslations } from 'next-intl';

export function AppearanceSettings() {
  const t = useTranslations('Settings.appearance');

  return (
    <div className="grid gap-2 max-w-100">
      <div className="flex justify-between items-center">
        <Label>{t('theme.title')}</Label>
        <ThemeSelector />
      </div>

      <div className="flex justify-between items-center">
        <Label>{t('language')}</Label>
        <LanguageSelector />
      </div>
    </div>
  );
}
