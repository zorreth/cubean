import { randomScrambleForEvent } from 'cubing/scramble';

export const scrambleGenerators = [
  { label: 'None', value: 'none' },
  { label: 'Cube 3x3', value: '333' },
  { label: 'Cube 2x2', value: '222' },
];

export function createScramble(event: string) {
  return randomScrambleForEvent(event);
}
