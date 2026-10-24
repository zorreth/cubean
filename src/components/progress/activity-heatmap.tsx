'use client';

import {
  CalendarHeatmap,
  CalendarHeatmapBody,
  CalendarHeatmapBlock,
  CalendarHeatmapFooter,
  CalendarHeatmapLegend,
} from '@/components/heatmap/calendar-heatmap';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Solve } from '@/db/schema';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from '@/components/ui/tooltip';

interface ActivityHeatmapProps {
  solves: Solve[];
}

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ActivityHeatmap({ solves }: ActivityHeatmapProps) {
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
        <CardTitle>Daily solve activity</CardTitle>
        <CardDescription>
          Each square show how many solves were completed that day.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <TooltipProvider delay={0}>
          <CalendarHeatmap data={data} weekStart={1} blockSize={14}>
            <CalendarHeatmapBody hideYearLabels>
              {({ activity, dayIndex, weekIndex }) => {
                const [year, month, day] = activity.date.split('-').map(Number);
                const dateString = new Date(
                  year,
                  month - 1,
                  day,
                ).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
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
                      className="pointer-events-none text-xs"
                      sideOffset={6}
                    >
                      <p className="font-medium">{dateString}</p>
                      <p>
                        {activity.value} solve
                        {activity.value !== 1 ? 's' : ''}
                      </p>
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
      </CardContent>
    </Card>
  );
}
