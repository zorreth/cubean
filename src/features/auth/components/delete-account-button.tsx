'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Trash } from 'lucide-react';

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

import { requestAccountDeletion } from '../actions';
import { authClient } from '../auth-client';

export function DeleteAccountButton() {
  const router = useRouter();

  const t = useTranslations('Settings.account.deleteAccount');

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive" />}>
        <Trash /> {t('button')}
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
                  await requestAccountDeletion();
                  await authClient.signOut();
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
