import { solve } from '@/db/schema';

export function getTimes(solves: (typeof solve.$inferSelect)[]): number[] {
  return solves
    .filter((solve) => solve.penalty !== 'dnf')
    .map((solve) =>
      solve.penalty === 'plus_two' ? solve.time + 2000 : solve.time,
    );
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

export function getAverageOf(
  solves: (typeof solve.$inferSelect)[],
  count: number,
): number | null {
  if (solves.length < count) return null;

  const times = solves.slice(0, count).map((solve) => {
    if (solve.penalty === 'dnf') return null;
    if (solve.penalty === 'plus_two') return solve.time + 2000;
    return solve.time;
  });

  const sortedTimes = times.sort(
    (first, second) => (first ?? Infinity) - (second ?? Infinity),
  );
  const middleTimes = sortedTimes.slice(1, -1).filter((time) => time !== null);

  if (middleTimes.length !== count - 2) return null;

  const totalTime = middleTimes.reduce((sum, time) => sum + time, 0);
  return totalTime / middleTimes.length;
}

export function getBestAverageOf(
  solves: (typeof solve.$inferSelect)[],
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
