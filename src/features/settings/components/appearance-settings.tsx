'use client';

import { useTranslations } from 'next-intl';

import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

import { ThemeSelector } from './theme-selector';
import { LanguageSelector } from './language-selector';
import { useSettingsStore } from '../store';

export function AppearanceSettings() {
  const t = useTranslations('Settings.appearance');

  const settings = useSettingsStore();

  return (
    <div className="grid gap-2">
      <div className="flex justify-between items-center">
        <Label>{t('theme.title')}</Label>
        <ThemeSelector />
      </div>

      <div className="flex justify-between items-center">
        <Label>{t('language')}</Label>
        <LanguageSelector />
      </div>

      <div className="flex justify-between items-center">
        <Label htmlFor="changelog">{t('changelog')}</Label>
        <Switch
          id="changelog"
          checked={settings.isChangelogEnabled}
          onCheckedChange={settings.setIsChangelogEnabled}
        />
      </div>
    </div>
  );
}
