'use server';

import { cookies } from 'next/headers';

import { Locale, locales } from '@/i18n/request';

export async function setUserLocale(locale: Locale) {
  if (!locales.includes(locale)) {
    throw new Error('Invalid locale!');
  }

  const cookieStore = await cookies();
  cookieStore.set('locale', locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });
}
