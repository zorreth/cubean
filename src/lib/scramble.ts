export const scrambleGenerators = [
  { label: 'None', value: 'none' },
  { label: 'Cube 3x3', value: '333' },
  { label: 'Cube 2x2', value: '222' },
] as const;

export type ScrambleType = (typeof scrambleGenerators)[number]['value'];
