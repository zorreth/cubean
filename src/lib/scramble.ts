import { randomScrambleForEvent } from 'cubing/scramble';

export const scrambleGenerators = [
  { label: 'None', value: 'none' },
  { label: 'Cube 3x3', value: '333' },
  { label: 'Cube 2x2', value: '222' },
  { label: 'Cube 4x4', value: '444' },
  { label: 'Cube 5x5', value: '555' },
  { label: 'Cube 6x6', value: '666' },
  { label: 'Cube 7x7', value: '777' },
  { label: 'Square-1', value: 'sq1' },
  { label: 'Megaminx', value: 'minx' },
  { label: 'Clock', value: 'clock' },
  { label: 'Cube 3x3 Blindfolded', value: '333bf' },
  { label: 'Cube 3x3 Fewest Moves', value: '333fm' },
];

export function createScramble(event: string) {
  return randomScrambleForEvent(event);
}
