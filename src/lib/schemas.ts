import * as z from 'zod';

export const puzzleSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  scrambleType: z.enum(['none', 'cube-3x3', 'cube-2x2']).nullable(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'This is not a color'),
});

export type PuzzleInputs = z.infer<typeof puzzleSchema>;
