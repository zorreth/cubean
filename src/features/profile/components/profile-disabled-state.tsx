'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { User } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { updateProfilePrivacy } from '../actions';

export function ProfileDisabledState() {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  const t = useTranslations('Profile.disabledState');

  const onEnableClick = () => {
    startTransition(async () => {
      try {
        await updateProfilePrivacy(true);
        router.refresh();
      } catch (error) {
        console.error('Failed to enable public profile', error);
      }
    });
  };

  return (
    <main className="flex flex-col gap-8 items-center justify-center flex-1 px-8">
      <User size={80} />

      <div className="grid gap-4 text-center max-w-2xl">
        <h1 className="font-bold text-xl">{t('title')}</h1>
        <p>{t('description')}</p>
      </div>

      <Button size="lg" onClick={onEnableClick} disabled={isPending}>
        {t('enableButton')}
      </Button>

      <Link
        href="/privacy"
        className="text-muted-foreground text-sm hover:underline"
      >
        {t('privacy')}
      </Link>
    </main>
  );
}
