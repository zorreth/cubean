'use server';

import { randomScrambleForEvent } from 'cubing/scramble';

import { ScrambleType } from './scramble-types';

export async function generateScramble(event: ScrambleType) {
  const alg = await randomScrambleForEvent(event);
  return alg.toString();
}
