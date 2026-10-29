'use client';

import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useSettingsStore } from '@/store/settings';

export function TimerSettings() {
  const settings = useSettingsStore();

  return (
    <div className="grid gap-2 max-w-fit">
      <div className="flex justify-between items-center gap-6">
        <Label htmlFor="zen-mode">Enable Zen mode</Label>
        <Switch
          id="zen-mode"
          checked={settings.isZenModeEnabled}
          onCheckedChange={settings.setIsZenModeEnabled}
        />
      </div>

      <div className="flex justify-between items-center gap-6">
        <Label htmlFor="pb-confetti">Disable PB confetti effect</Label>
        <Switch
          id="pb-confetti"
          checked={settings.isPBEffectDisabled}
          onCheckedChange={settings.setIsPBEffectDisabled}
        />
      </div>

      <div className="flex justify-between items-center gap-6">
        <Label htmlFor="hide-time">Hide time during solve</Label>
        <Switch
          id="hide-time"
          checked={settings.isTimeHidden}
          onCheckedChange={settings.setIsTimeHidden}
        />
      </div>

      <div className="flex justify-between items-center gap-6">
        <Label htmlFor="inspection-timer">Enable inspection timer</Label>
        <Switch
          id="inspection-timer"
          checked={settings.isInspectionEnabled}
          onCheckedChange={settings.setIsInspectionEnabled}
        />
      </div>
    </div>
  );
}
