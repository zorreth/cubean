'use client';

import { Trash } from 'lucide-react';
import { Button } from '../ui/button';
import { solve } from '@/db/schema';
import { formatSolveTime } from '@/lib/solve';

interface SolvesListProps {
  solves: (typeof solve.$inferSelect)[];
}

export function SolvesList({ solves }: SolvesListProps) {
  return (
    <ul className="flex-1 p-2 overflow-y-auto min-h-0">
      {solves.map((s, idx) => (
        <li
          key={s.id}
          className="flex items-center py-2 px-3 rounded-xl transition-colors hover:bg-accent group"
        >
          <span className="text-xs text-muted-foreground font-mono mr-6">
            {solves.length - idx}
          </span>

          <span className="font-mono">{formatSolveTime(s.time)}</span>

          <div className="flex gap-1.5 items-center ml-auto transition-opacity opacity-0 group-hover:opacity-100">
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:bg-sidebar! text-xs"
            >
              +2
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:bg-sidebar! text-xs"
            >
              DNF
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:bg-sidebar! text-xs"
            >
              <Trash />
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
