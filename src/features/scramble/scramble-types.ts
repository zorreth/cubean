import { PuzzleID } from 'cubing/twisty';

export const scrambleTypes = [
  '333',
  '222',
  '444',
  '555',
  '666',
  '777',
  '333bf',
  '333oh',
  'clock',
  'minx',
  'pyram',
  'skewb',
  'sq1',
] as const;

export type ScrambleType = (typeof scrambleTypes)[number];

export const mapPuzzleID: Record<ScrambleType, PuzzleID> = {
  '333': '3x3x3',
  '222': '2x2x2',
  '444': '4x4x4',
  '555': '5x5x5',
  '666': '6x6x6',
  '777': '7x7x7',
  '333bf': '3x3x3',
  '333oh': '3x3x3',
  clock: 'clock',
  minx: 'megaminx',
  pyram: 'pyraminx',
  skewb: 'skewb',
  sq1: 'square1',
};
