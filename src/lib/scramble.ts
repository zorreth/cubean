export const scrambleGenerators = [
  { label: 'None', value: 'none' },
  { label: 'Cube 3x3', value: '333' },
  { label: 'Cube 2x2', value: '222' },
] as const;

export type ScrambleType = (typeof scrambleGenerators)[number]['value'];

const cubeMoves = ['U', 'D', 'R', 'L', 'F', 'B'];
const cubeSuffixes = ['', '2', "'"];

export function generateScramble(scrambleType: ScrambleType): string {
  switch (scrambleType) {
    case '333':
      return generateCubeScramble(20);

    case '222':
      return generateCubeScramble(12);

    default:
      throw new Error(`${scrambleType} is not a known scrambleType`);
  }
}

function generateCubeScramble(moveCount: number): string {
  const generatedMoves = [];

  let lastMove = '';

  for (let i = 0; i < moveCount; i++) {
    const availableMoves = cubeMoves.filter((m) => m !== lastMove);

    const move =
      availableMoves[Math.floor(Math.random() * availableMoves.length)];

    const suffix =
      cubeSuffixes[Math.floor(Math.random() * cubeSuffixes.length)];

    lastMove = move;
    generatedMoves.push(move + suffix);
  }

  return generatedMoves.join(' ');
}
