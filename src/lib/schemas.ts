import { z } from 'zod';
import { scrambleTypes } from './scramble';
import { countryCodes } from './country-code';

export const puzzleSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  scrambleType: z.enum(['none', ...scrambleTypes]).nullable(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'This is not a color'),
});

export type PuzzleInputs = z.infer<typeof puzzleSchema>;

export const profileSchema = z.object({
  name: z.string().min(1, 'Name is required').max(50, 'Name is too long'),
  username: z.union([
    z
      .string()
      .max(50, 'Username is too long')
      .regex(
        /^[a-zA-Z0-9_]+$/,
        'Username must contain only letters, numbers and underscores',
      ),
    z.literal(''),
  ]),
  bio: z.string().max(500, 'Bio is too long'),
  countryCode: z.union([z.enum(countryCodes), z.literal('')]),
});

export type ProfileInputs = z.infer<typeof profileSchema>;
