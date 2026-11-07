import { getRequestConfig } from 'next-intl/server';
import { cookies, headers } from 'next/headers';
import { match } from '@formatjs/intl-localematcher';
import Negotiator from 'negotiator';

export const locales = ['en', 'ru'] as const;
export type Locale = (typeof locales)[number];

const defaultLocale: Locale = 'en';

function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  let locale = cookieStore.get('locale')?.value;

  if (!locale || !isLocale(locale)) {
    const headersList = await headers();
    const languages = new Negotiator({
      headers: {
        'accept-language': headersList.get('accept-language') ?? undefined,
      },
    })
      .languages()
      .filter((language) => language !== '*');

    locale = languages.length
      ? match(languages, locales, defaultLocale)
      : defaultLocale;
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
