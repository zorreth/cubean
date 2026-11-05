import { z } from 'zod';
import type { useTranslations } from 'next-intl';

import { scrambleTypes } from '@/features/scramble/scramble-types';

type Translator = ReturnType<typeof useTranslations<'Puzzle.form.validation'>>;

export const createPuzzleSchema = (t: Translator) =>
  z.object({
    scrambleType: z.enum(['none', ...scrambleTypes]).nullable(),
    name: z
      .string()
      .min(1, t('name.required'))
      .max(100, t('name.max', { max: 100 })),
    color: z.string().regex(/^#[0-9a-fA-F]{6}$/, t('color.invalid')),
  });

export const puzzleTypes = [
  '3x3x3',
  '2x2x2',
  '4x4x4',
  '5x5x5',
  '6x6x6',
  '7x7x7',
  'clock',
  'megaminx',
  'pyraminx',
  'skewb',
  'square1',
] as const;

export type PuzzleType = (typeof puzzleTypes)[number];
