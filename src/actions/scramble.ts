'use server';

import { ScrambleType } from '@/lib/scramble';
import { randomScrambleForEvent } from 'cubing/scramble';

export async function generateScramble(event: ScrambleType) {
  const alg = await randomScrambleForEvent(event);
  return alg.toString();
}
