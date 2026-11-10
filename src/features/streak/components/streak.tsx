import { Flame } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { cn } from '@/lib/cn';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

import type { UserStreak } from '../get-streak';

interface StreakProps {
  streak: UserStreak;
  className?: string;
}

export function Streak({ streak, className }: StreakProps) {
  const t = useTranslations('Streak');

  if (!streak.currentStreak) {
    return null;
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <div
            className={cn(
              'flex gap-1 items-center px-2 cursor-default',
              streak.solvedToday && 'text-orange-400',
              className,
            )}
          >
            <Flame fill="currentColor" />
            <span className="font-bold font-mono text-sm">
              {streak.currentStreak}
            </span>
          </div>
        }
      />
      <TooltipContent side="right" sideOffset={8}>
        <p>{t('tooltip', { streak: streak.currentStreak })}</p>
      </TooltipContent>
    </Tooltip>
  );
}
