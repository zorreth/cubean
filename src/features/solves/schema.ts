import { z } from 'zod';
import { penalties } from './utils/penalties';

export const createSolveSchema = z.object({
  time: z.number().int().positive(),
  scramble: z.string().nullable(),
  puzzleId: z.number().int().positive(),
  penalty: z.enum(penalties).nullable(),
});

export type CreateSolveInputs = z.infer<typeof createSolveSchema>;
