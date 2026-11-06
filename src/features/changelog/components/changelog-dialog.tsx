'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useSettingsStore } from '@/features/settings/store';

export function ChangelogDialog() {
  const t = useTranslations('Changelog');
  const isChangelogEnabled = useSettingsStore((s) => s.isChangelogEnabled);

  const version = process.env.version!;

  const [open, setOpen] = useState(
    () =>
      isChangelogEnabled &&
      localStorage.getItem('changelog-version') !== version,
  );

  const onOpenChange = (open: boolean) => {
    setOpen(open);

    if (!open) {
      localStorage.setItem('changelog-version', version);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant="link"
            size="sm"
            className="text-xs text-muted-foreground"
          >
            {t('button', { version })}
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('title', { version })}</DialogTitle>
        </DialogHeader>

        <p className="whitespace-pre-line">{t('description')}</p>
      </DialogContent>
    </Dialog>
  );
}
