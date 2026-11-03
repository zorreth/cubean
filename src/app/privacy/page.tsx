import { getLocale } from 'next-intl/server';

import { PrivacyRu } from '@/features/legal/privacy-ru';
import { PrivacyEn } from '@/features/legal/privacy-en';

export default async function Page() {
  const locale = await getLocale();

  const Privacy = locale === 'ru' ? PrivacyRu : PrivacyEn;

  return (
    <main className="container mx-auto max-w-4xl px-4 py-8">
      <Privacy />
    </main>
  );
}
