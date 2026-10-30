'use server';

import { cookies } from 'next/headers';
import { locales } from './request';

export type Locale = (typeof locales)[number];

export async function setUserLocale(locale: Locale) {
  const cookieStore = await cookies();
  cookieStore.set('locale', locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });
}
