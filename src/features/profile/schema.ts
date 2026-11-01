import { z } from 'zod';

export const profileSchema = z.object({
  name: z.string().min(1, 'Name is required').max(50, 'Name is too long'),
  username: z
    .string()
    .max(50, 'Username is too long')
    .regex(
      /^[a-zA-Z0-9_]+$/,
      'Username must contain only letters, numbers and underscores',
    )
    .or(z.literal('')),
  bio: z.string().max(500, 'Bio is too long'),
  puzzles: z.array(z.string()),
});

export type ProfileInputs = z.infer<typeof profileSchema>;
