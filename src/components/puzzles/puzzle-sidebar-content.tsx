import { Pencil, Trash } from 'lucide-react';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';

export function PuzzleSidebarContent() {
  const stats = [
    { label: 'BEST', value: '0.91' },
    { label: 'MEAN', value: '0.91' },
    { label: 'AO5', value: '—' },
    { label: 'AO12', value: '—' },
  ];

  return (
    <div className="flex flex-1 flex-col">
      <div className="grid grid-cols-2 gap-2 p-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col gap-1 p-2 rounded-lg border bg-accent"
          >
            <span className="font-bold text-xs tracking-widest text-muted-foreground">
              {s.label}
            </span>
            <span className="text-lg font-mono">{s.value}</span>
          </div>
        ))}
      </div>

      <Separator />

      <div className="flex-1"></div>

      <div className="flex items-center justify-between border-t px-4 py-2">
        <span className="text-xs text-muted-foreground">0 solves</span>

        <div className="flex gap-2">
          <Button variant="outline" size="icon">
            <Pencil />
          </Button>

          <Button variant="destructive" size="icon">
            <Trash />
          </Button>
        </div>
      </div>
    </div>
  );
}
