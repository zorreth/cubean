'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { User } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { updateProfilePrivacy } from '../actions';

export function ProfileDisabledState() {
  const router = useRouter();

  const t = useTranslations('Profile.disabledState');

  return (
    <main className="flex flex-col gap-8 items-center justify-center flex-1 px-8">
      <User size={80} />

      <div className="grid gap-4 text-center max-w-2xl">
        <h1 className="font-bold text-xl">{t('title')}</h1>
        <p>{t('description')}</p>
      </div>

      <Button
        size="lg"
        onClick={async () => {
          await updateProfilePrivacy(true);
          router.refresh();
        }}
      >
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
