import { describe, test, expect } from 'bun:test';

import { createSolveFixture } from '@/test/factories/solve';

import {
  getAverageOf,
  getBestAverageOf,
  getBestTime,
  getMeanTime,
  getTimes,
} from './calculations';

describe('getTimes', () => {
  test('returns an empty array when no solves provided', () => {
    expect(getTimes([])).toEqual([]);
  });

  test('returns the adjusted solve times', () => {
    expect(
      getTimes([
        createSolveFixture({ time: 10_000 }),
        createSolveFixture({ time: 15_000 }),
        createSolveFixture({ time: 2_000 }),
      ]),
    ).toEqual([10_000, 15_000, 2_000]);
  });

  test('adds +2 penalty to the solve time', () => {
    expect(
      getTimes([
        createSolveFixture({ time: 10_000, penalty: 'plus_two' }),
        createSolveFixture({ time: 15_000 }),
        createSolveFixture({ time: 2_000, penalty: 'plus_two' }),
      ]),
    ).toEqual([12_000, 15_000, 4_000]);
  });

  test('excludes DNF solves', () => {
    expect(
      getTimes([
        createSolveFixture({ time: 10_000 }),
        createSolveFixture({ time: 15_000, penalty: 'dnf' }),
        createSolveFixture({ time: 10_000 }),
        createSolveFixture({ time: 2_000, penalty: 'dnf' }),
        createSolveFixture({ time: 3_000 }),
      ]),
    ).toEqual([10_000, 10_000, 3_000]);
  });
});

describe('getBestTime', () => {
  test('returns null when no times provided', () => {
    expect(getBestTime([])).toBeNull();
  });

  test('returns the fastest time', () => {
    expect(getBestTime([3000, 2000, 3000, 1000])).toBe(1000);
  });
});

describe('getMeanTime', () => {
  test('returns null when no times provided', () => {
    expect(getMeanTime([])).toBeNull();
  });

  test('returns the mean time', () => {
    expect(getMeanTime([4, 9, 11])).toBe(8);
  });
});

describe('getAverageOf', () => {
  test('returns null when no solves provided', () => {
    expect(getAverageOf([], 5)).toBeNull();
  });

  test('returns null when not enough solves provided', () => {
    expect(
      getAverageOf(
        [createSolveFixture(), createSolveFixture(), createSolveFixture()],
        5,
      ),
    ).toBeNull();
  });

  test('calculates average correctly', () => {
    expect(
      getAverageOf(
        [
          createSolveFixture({ time: 1000 }),
          createSolveFixture({ time: 3000 }),
          createSolveFixture({ time: 2000 }),
          createSolveFixture({ time: 5000 }),
          createSolveFixture({ time: 4000 }),
        ],
        5,
      ),
    ).toBe(3000);
  });

  test('calculates average correctly with DNF', () => {
    expect(
      getAverageOf(
        [
          createSolveFixture({ time: 1000, penalty: 'dnf' }),
          createSolveFixture({ time: 3000 }),
          createSolveFixture({ time: 2000 }),
          createSolveFixture({ time: 5000 }),
          createSolveFixture({ time: 4000 }),
        ],
        5,
      ),
    ).toBe(4000);
  });

  test('calculates average correctly with +2 penalty', () => {
    expect(
      getAverageOf(
        [
          createSolveFixture({ time: 1000 }),
          createSolveFixture({ time: 3000 }),
          createSolveFixture({ time: 3000, penalty: 'plus_two' }),
          createSolveFixture({ time: 5000 }),
          createSolveFixture({ time: 4000 }),
        ],
        5,
      ),
    ).toBe(4000);
  });

  test('returns null when multiple solves are DNF', () => {
    expect(
      getAverageOf(
        [
          createSolveFixture(),
          createSolveFixture(),
          createSolveFixture(),
          createSolveFixture({ penalty: 'dnf' }),
          createSolveFixture({ penalty: 'dnf' }),
        ],
        5,
      ),
    ).toBeNull();
  });
});

describe('getBestAverageOf', () => {
  test('returns null when no solves provided', () => {
    expect(getBestAverageOf([], 5)).toBeNull();
  });

  test('returns null when not enough solves provided', () => {
    expect(
      getBestAverageOf([createSolveFixture(), createSolveFixture()], 5),
    ).toBeNull();
  });

  test('returns the correct average when there is one window', () => {
    expect(
      getBestAverageOf(
        [
          createSolveFixture({ time: 1000 }),
          createSolveFixture({ time: 2000 }),
          createSolveFixture({ time: 8000 }),
          createSolveFixture({ time: 3000 }),
          createSolveFixture({ time: 1000 }),
        ],
        5,
      ),
    ).toBe(2000);
  });

  test('finds the best average among multiple windows', () => {
    expect(
      getBestAverageOf(
        [
          createSolveFixture({ time: 12000 }),
          createSolveFixture({ time: 4000 }),
          createSolveFixture({ time: 3000 }),
          createSolveFixture({ time: 9000 }),
          createSolveFixture({ time: 5000 }),
          createSolveFixture({ time: 14000 }),
          createSolveFixture({ time: 10000 }),
        ],
        5,
      ),
    ).toBe(6000);
  });
});
