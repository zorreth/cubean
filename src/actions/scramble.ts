'use server';

import { randomScrambleForEvent } from 'cubing/scramble';

export async function generateScramble(event: string) {
  const alg = await randomScrambleForEvent(event);
  return alg.toString();
}
