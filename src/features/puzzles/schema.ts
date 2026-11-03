import { z } from 'zod';

import { scrambleTypes } from '@/features/scramble/scramble-types';

export const puzzleSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  scrambleType: z.enum(['none', ...scrambleTypes]).nullable(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'This is not a color'),
});

export type PuzzleInputs = z.infer<typeof puzzleSchema>;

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
