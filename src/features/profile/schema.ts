import { z } from 'zod';
import type { useTranslations } from 'next-intl';

type Translator = ReturnType<typeof useTranslations<'Profile.edit.validation'>>;

export const createProfileSchema = (t: Translator) =>
  z.object({
    name: z
      .string()
      .min(1, t('name.required'))
      .max(32, t('name.max', { max: 32 })),
    username: z
      .string()
      .min(3, t('username.min', { min: 3 }))
      .max(20, t('username.max', { max: 20 }))
      .or(z.literal('')),
    bio: z.string().max(160, t('bio.max', { max: 160 })),
    puzzles: z.array(z.string()),
  });

export type ProfileInputs = z.infer<ReturnType<typeof createProfileSchema>>;
