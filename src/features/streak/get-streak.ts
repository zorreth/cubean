import { getDateKey } from '@/features/solves/utils/get-date-key';

export type UserStreak = {
  currentStreak: number;
  solvedToday: boolean;
};

function getPreviousDate(dateKey: string): string {
  const date = new Date(`${dateKey}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

export function getStreak(
  activityDays: string[],
  timeZone: string,
  now = new Date(),
): UserStreak {
  const todayKey = getDateKey(now, timeZone);
  const yesterdayKey = getPreviousDate(todayKey);

  const days = new Set(activityDays);
  const solvedToday = days.has(todayKey);

  if (!solvedToday && !days.has(yesterdayKey)) {
    return { currentStreak: 0, solvedToday: false };
  }

  let currentStreak = 0;
  let dateKey = solvedToday ? todayKey : yesterdayKey;

  while (days.has(dateKey)) {
    currentStreak++;
    dateKey = getPreviousDate(dateKey);
  }

  return { currentStreak, solvedToday };
}
