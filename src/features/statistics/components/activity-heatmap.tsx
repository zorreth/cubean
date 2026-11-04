'use client';

import { useFormatter, useTranslations } from 'next-intl';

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

import {
  CalendarHeatmap,
  CalendarHeatmapBlock,
  CalendarHeatmapBody,
  CalendarHeatmapFooter,
  CalendarHeatmapLegend,
} from './calendar-heatmap';

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ActivityHeatmap({ solves }: { solves: Solve[] }) {
  const t = useTranslations('Stats.activityHeatmap');
  const format = useFormatter();

  const counts = new Map<string, number>();

  for (const solve of solves) {
    const key = dateKey(new Date(solve.createdAt));
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const data = [];
  const date = new Date(today.getFullYear(), 0, 1);

  while (date <= today) {
    const key = dateKey(date);
    data.push({ date: key, value: counts.get(key) ?? 0 });
    date.setDate(date.getDate() + 1);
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
            <CalendarHeatmap data={data} weekStart={1} blockSize={12}>
              <CalendarHeatmapBody hideYearLabels>
                {({ activity, dayIndex, weekIndex }) => {
                  const [year, month, day] = activity.date
                    .split('-')
                    .map(Number);
                  const date = new Date(year, month - 1, day);
                  const formattedDate = format.dateTime(date, {
                    dateStyle: 'medium',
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
                <CalendarHeatmapLegend />
              </CalendarHeatmapFooter>
            </CalendarHeatmap>
          </TooltipProvider>
        </div>
      </CardContent>
    </Card>
  );
}
