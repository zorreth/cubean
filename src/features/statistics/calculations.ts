import type { Solve } from '@/db/schema';
import { getPenaltyAdjustedTime } from '@/features/solves/utils/penalties';

export function getTimes(solves: Solve[]): number[] {
  return solves.flatMap((solve) => {
    const time = getPenaltyAdjustedTime(solve);
    return time === null ? [] : [time];
  });
}

export function getBestTime(times: number[]): number | null {
  if (times.length === 0) return null;
  return Math.min(...times);
}

export function getMeanTime(times: number[]): number | null {
  if (times.length === 0) return null;

  const total = times.reduce((sum, time) => sum + time, 0);
  return total / times.length;
}

export function getAverageOf(solves: Solve[], count: number): number | null {
  if (solves.length < count) return null;

  const times = solves.slice(0, count).map(getPenaltyAdjustedTime);

  const sortedTimes = times.sort(
    (first, second) => (first ?? Infinity) - (second ?? Infinity),
  );
  const middleTimes = sortedTimes.slice(1, -1).filter((time) => time !== null);

  if (middleTimes.length !== count - 2) return null;

  const totalTime = middleTimes.reduce((sum, time) => sum + time, 0);
  return totalTime / middleTimes.length;
}

export function getBestAverageOf(
  solves: Solve[],
  count: number,
): number | null {
  let best: number | null = null;

  for (let start = 0; start <= solves.length - count; start++) {
    const average = getAverageOf(solves.slice(start, start + count), count);

    if (average !== null && (best === null || average < best)) {
      best = average;
    }
  }

  return best;
}
