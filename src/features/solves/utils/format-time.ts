type SupportedLocale = 'en' | 'ru';

const units = {
  en: [
    { value: 31_536_000_000, label: 'y' },
    { value: 2_592_000_000, label: 'mo' },
    { value: 86_400_000, label: 'd' },
    { value: 3_600_000, label: 'h' },
    { value: 60_000, label: 'm' },
    { value: 1_000, label: 's' },
  ],
  ru: [
    { value: 31_536_000_000, label: ' г' },
    { value: 2_592_000_000, label: ' мес' },
    { value: 86_400_000, label: ' д' },
    { value: 3_600_000, label: ' ч' },
    { value: 60_000, label: ' мин' },
    { value: 1_000, label: ' с' },
  ],
} as const;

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

export function formatRelativeTime(
  ms: number,
  locale: SupportedLocale,
): string {
  const unit = units[locale].find((unit) => ms >= unit.value);

  if (!unit) return locale === 'ru' ? '0 с' : '0s';

  return `${Math.floor(ms / unit.value)}${unit.label}`;
}
