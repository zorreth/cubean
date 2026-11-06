'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { LogOut } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

import { authClient } from '../auth-client';

export function SignOutButton() {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const t = useTranslations('Settings.account.signOut');

  const onClick = () => {
    startTransition(async () => {
      try {
        await authClient.signOut();
        router.refresh();

        setOpen(false);
        router.push('/');
      } catch (error) {
        console.error('Failed to log out', error);
      }
    });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!isPending) setOpen(value);
      }}
    >
      <DialogTrigger render={<Button variant="destructive" />}>
        <LogOut /> {t('button')}
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('dialog.title')}</DialogTitle>
          <DialogDescription>{t('dialog.description')}</DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose
            render={<Button variant="outline" disabled={isPending} />}
          >
            {t('dialog.cancel')}
          </DialogClose>
          <Button variant="destructive" onClick={onClick} disabled={isPending}>
            {t('dialog.submit')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
