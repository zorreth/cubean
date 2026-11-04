import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

import { buttonVariants } from '@/components/ui/button';

export const metadata: Metadata = {
  title: '404 Not Found',
};

export default async function NotFound() {
  const t = await getTranslations('NotFound');

  return (
    <div className="flex flex-col gap-4 items-center justify-center flex-1">
      <h1 className="font-bold text-3xl">404 Not Found</h1>
      <p>{t('description')}</p>
      <div>
        <Link href="/" className={buttonVariants({ variant: 'link' })}>
          {t('back')}
        </Link>
      </div>
    </div>
  );
}
