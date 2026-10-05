import * as z from 'zod';
import { scrambleGenerators } from './scramble';

// Take only the value parts of the scramblers.
// For example, `cube-3x3`, `pyraminx`, etc.
const scrambleTypeValues = scrambleGenerators.map((t) => t.value);

export const puzzleSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  scrambleType: z.enum(scrambleTypeValues).nullable(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'This is not a color'),
});

export type PuzzleInputs = z.infer<typeof puzzleSchema>;
