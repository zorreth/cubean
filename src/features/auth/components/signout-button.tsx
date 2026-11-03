'use client';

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

  const t = useTranslations('Settings.account.signOut');

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive" />}>
        <LogOut /> {t('button')}
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('dialog.title')}</DialogTitle>
          <DialogDescription>{t('dialog.description')}</DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            {t('dialog.cancel')}
          </DialogClose>
          <DialogClose
            render={
              <Button
                variant="destructive"
                onClick={async () => {
                  await authClient.signOut();
                  router.refresh();
                  router.push('/');
                }}
              />
            }
          >
            {t('dialog.submit')}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
