'use client';

import { authClient } from '@/lib/auth-client';
import { Button } from '../ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

export function SignOutButton() {
  const router = useRouter();

  const t = useTranslations('Settings.account.signOut');

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive" />}>
        {t('button')}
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
