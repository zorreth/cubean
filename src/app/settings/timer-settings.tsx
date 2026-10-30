'use client';

import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useSettingsStore } from '@/store/settings';
import { useTranslations } from 'next-intl';

export function TimerSettings() {
  const settings = useSettingsStore();

  const t = useTranslations('Settings.timer');

  return (
    <div className="grid gap-2 max-w-100">
      <div className="flex justify-between items-center">
        <Label htmlFor="inspection-timer">{t('inspection')}</Label>
        <Switch
          id="inspection-timer"
          checked={settings.isInspectionEnabled}
          onCheckedChange={settings.setIsInspectionEnabled}
        />
      </div>

      <div className="flex justify-between items-center">
        <Label htmlFor="hide-time">{t('hideTime')}</Label>
        <Switch
          id="hide-time"
          checked={settings.isTimeHidden}
          onCheckedChange={settings.setIsTimeHidden}
        />
      </div>

      <div className="flex justify-between items-center">
        <Label htmlFor="pb-confetti">{t('disableConfetti')}</Label>
        <Switch
          id="pb-confetti"
          checked={settings.isPBEffectDisabled}
          onCheckedChange={settings.setIsPBEffectDisabled}
        />
      </div>
    </div>
  );
}
