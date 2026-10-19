export const penalties = ['plus_two', 'dnf'] as const;

export type Penalty = (typeof penalties)[number] | null;

export function formatSolveTime(time: number): string {
  const roundedMs = Math.ceil(time / 10) * 10;

  const minutes = Math.floor(roundedMs / 60_000);
  const seconds = Math.floor((roundedMs % 60_000) / 1_000);
  const centiseconds = Math.floor((roundedMs % 1_000) / 10);

  const formattedSeconds = String(seconds).padStart(2, '0');
  const formattedCentiseconds = String(centiseconds).padStart(2, '0');

  const minutesSeconds =
    minutes > 0
      ? `${String(minutes).padStart(2, '0')}:${formattedSeconds}`
      : String(seconds);

  return `${minutesSeconds}.${formattedCentiseconds}`;
}
