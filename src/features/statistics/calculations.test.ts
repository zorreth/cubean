import { describe, test, expect } from 'bun:test';

import { createSolve } from '@/test/factories/solve';

import { getTimes } from './calculations';

describe('getTimes', () => {
  test('returns an empty array if no solves provided', () => {
    expect(getTimes([])).toEqual([]);
  });

  test('returns the adjusted solve times', () => {
    expect(
      getTimes([
        createSolve({ time: 10_000 }),
        createSolve({ time: 15_000 }),
        createSolve({ time: 2_000 }),
      ]),
    ).toEqual([10_000, 15_000, 2_000]);
  });

  test('adds +2 penalty to the solve time', () => {
    expect(
      getTimes([
        createSolve({ time: 10_000, penalty: 'plus_two' }),
        createSolve({ time: 15_000 }),
        createSolve({ time: 2_000, penalty: 'plus_two' }),
      ]),
    ).toEqual([12_000, 15_000, 4_000]);
  });

  test('excludes DNF solves', () => {
    expect(
      getTimes([
        createSolve({ time: 10_000 }),
        createSolve({ time: 15_000, penalty: 'dnf' }),
        createSolve({ time: 10_000 }),
        createSolve({ time: 2_000, penalty: 'dnf' }),
        createSolve({ time: 3_000 }),
      ]),
    ).toEqual([10_000, 10_000, 3_000]);
  });
});
