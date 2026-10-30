'use client';

import { Label } from '@/components/ui/label';
import { ThemeSelector } from './theme-selector';
import { LanguageSelector } from './language-selector';

export function AppearanceSettings() {
  return (
    <div className="grid gap-2 max-w-80">
      <div className="flex justify-between items-center">
        <Label>Color Theme</Label>
        <ThemeSelector />
      </div>

      <div className="flex justify-between items-center">
        <Label>Language</Label>
        <LanguageSelector />
      </div>
    </div>
  );
}
