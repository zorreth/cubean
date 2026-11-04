import { z } from 'zod';

export const signInSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(128),
});

export const signUpSchema = signInSchema.extend({
  name: z.string().min(1),
});

export type SignInInputs = z.infer<typeof signInSchema>;
export type SignUpInputs = z.infer<typeof signUpSchema>;
