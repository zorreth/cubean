'use client';

import {
  useFormatter,
  useLocale,
  useTimeZone,
  useTranslations,
} from 'next-intl';
import { enUS, ru } from 'date-fns/locale';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { Solve } from '@/db/schema';
import { getDateKey } from '@/features/solves/utils/get-date-key';

import {
  CalendarHeatmap,
  CalendarHeatmapBlock,
  CalendarHeatmapBody,
  CalendarHeatmapFooter,
  CalendarHeatmapLegend,
} from './calendar-heatmap';

export function ActivityHeatmap({ solves }: { solves: Solve[] }) {
  const t = useTranslations('Stats.activityHeatmap');
  const format = useFormatter();
  const locale = useLocale();
  const timeZone = useTimeZone() ?? 'UTC';

  const dateFnsLocale = locale === 'ru' ? ru : enUS;

  // Count solves by the user's calendar date.
  const counts = new Map<string, number>();

  for (const solve of solves) {
    const key = getDateKey(new Date(solve.createdAt), timeZone);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  // Generate calendar dates from the beginning of the year until today.
  const todayKey = getDateKey(new Date(), timeZone);
  const year = Number(todayKey.slice(0, 4));

  const data = [];
  const date = new Date(Date.UTC(year, 0, 1));

  while (date.toISOString().slice(0, 10) <= todayKey) {
    const key = date.toISOString().slice(0, 10);

    data.push({
      date: key,
      value: counts.get(key) ?? 0,
    });

    date.setUTCDate(date.getUTCDate() + 1);
  }

  return (
    <Card className="md:col-span-2">
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>

      <CardContent className="min-w-0">
        <div className="flex justify-center w-full min-w-0 overflow-x-auto">
          <TooltipProvider delay={0}>
            <CalendarHeatmap
              data={data}
              weekStart={1}
              blockSize={12}
              locale={dateFnsLocale}
              labels={{
                cellLabel: t.raw('labels.cellLabel'),
                heatmapLabel: t.raw('labels.heatmapLabel'),
                legendLabel: t('labels.legendLabel'),
                legendLevelLabel: t.raw('labels.legendLevelLabel'),
              }}
            >
              <CalendarHeatmapBody hideYearLabels>
                {({ activity, dayIndex, weekIndex }) => {
                  // This is a calendar date, not an actual timestamp.
                  const date = new Date(`${activity.date}T00:00:00.000Z`);

                  const formattedDate = format.dateTime(date, {
                    dateStyle: 'medium',
                    timeZone: 'UTC',
                  });

                  return (
                    <Tooltip>
                      <TooltipTrigger
                        render={
                          <CalendarHeatmapBlock
                            activity={activity}
                            dayIndex={dayIndex}
                            weekIndex={weekIndex}
                          />
                        }
                      />

                      <TooltipContent
                        side="top"
                        className="flex flex-col justify-center gap-0 pointer-events-none text-xs"
                        sideOffset={6}
                      >
                        <p>{formattedDate}</p>
                        <p>{t('tooltipSolves', { count: activity.value })}</p>
                      </TooltipContent>
                    </Tooltip>
                  );
                }}
              </CalendarHeatmapBody>

              <CalendarHeatmapFooter>
                <CalendarHeatmapLegend
                  labels={{
                    less: t('labels.less'),
                    more: t('labels.more'),
                  }}
                />
              </CalendarHeatmapFooter>
            </CalendarHeatmap>
          </TooltipProvider>
        </div>
      </CardContent>
    </Card>
  );
}
