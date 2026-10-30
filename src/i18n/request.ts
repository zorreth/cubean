import { getRequestConfig } from 'next-intl/server';
import { cookies, headers } from 'next/headers';
import { match } from '@formatjs/intl-localematcher';
import Negotiator from 'negotiator';

export const locales = ['en', 'ru'];
const defaultLocale = 'en';

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  let locale = cookieStore.get('locale')?.value;

  if (!locale || !locales.includes(locale)) {
    const headersList = await headers();
    const languages = new Negotiator({
      headers: {
        'accept-language': headersList.get('accept-language') ?? undefined,
      },
    }).languages();
    locale = match(languages, locales, defaultLocale);
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
