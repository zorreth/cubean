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
import Link from 'next/link';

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
            {t('title', { version })}
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('title', { version })}</DialogTitle>
        </DialogHeader>

        <p className="whitespace-pre-line">
          {t.rich('description', {
            oss: (chunks) => (
              <Link
                href="https://github.com/zorreth/cubean"
                className="font-semibold hover:underline"
              >
                {chunks}
              </Link>
            ),
            form: (chunks) => (
              <Link
                href="https://forms.gle/D9ModtQPHNuym7Su8"
                className="font-semibold hover:underline"
              >
                {chunks}
              </Link>
            ),
          })}
        </p>
      </DialogContent>
    </Dialog>
  );
}
