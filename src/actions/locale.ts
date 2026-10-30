'use server';

import { Locale } from '@/i18n/request';
import { cookies } from 'next/headers';

export async function setUserLocale(locale: Locale) {
  const cookieStore = await cookies();
  cookieStore.set('locale', locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });
}
