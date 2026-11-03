import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';

import { TermsRu } from '@/features/legal/terms-ru';
import { TermsEn } from '@/features/legal/terms-en';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Common');

  return {
    title: t('terms'),
  };
}

export default async function Page() {
  const locale = await getLocale();

  const Terms = locale === 'ru' ? TermsRu : TermsEn;

  return (
    <main className="container mx-auto max-w-4xl px-4 py-8">
      <Terms />
    </main>
  );
}
