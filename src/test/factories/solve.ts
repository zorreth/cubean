import type { Solve } from '@/db/schema';

export function createSolveFixture(overrides: Partial<Solve> = {}): Solve {
  return {
    id: 1,
    time: 10000,
    scramble: "B2 D' R2 L U2 L' F' U R F B2 D2 R2 L2 B' L2 B D2 B' L2 F2",
    penalty: null,
    puzzleId: 1,
    userId: 'test-user-id',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  };
}
